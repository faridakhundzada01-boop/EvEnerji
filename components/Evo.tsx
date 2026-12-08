'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useEffect,useRef,useState,type FormEvent} from 'react';
import {Bot, Send, X} from 'lucide-react';
import { bill,impact } from '@/lib/energy';
import { defaults } from '@/data/evenerji';
import {locales,useLanguage,type Language} from '@/lib/language';
import {getEvoReplay} from '@/lib/evo-replay';
import {riskDetails,riskTime} from '@/lib/risk';
import {loadReplay,metrics,type Trio} from '@/lib/replay';
import {readHousehold} from '@/lib/storage';

type Session={prompt:(text:string,options?:{signal?:AbortSignal})=>Promise<string>;destroy:()=>void};
type Model={availability:(options:ModelOptions)=>Promise<string>;create:(options:ModelOptions)=>Promise<Session>};
type ModelOptions={expectedInputs:{type:'text';languages:string[]}[];expectedOutputs:{type:'text';languages:string[]}[]};
type Message={id:number;text:string;role:'user'|'evo';link?:string};
const info={
 en:'Hello, I’m Evo. Ask me about the 2025 demo, your bills, limits or how to save at home.',
 az:'Salam, mən Evo-yam. 2025 demosu, hesablar, hədlər və evdə qənaət barədə soruşun.',
 uz:'Salom, men Evo. 2025 demosu, hisoblar, chegaralar yoki uyda tejash haqida so‘rang.',
 tr:'Merhaba, ben Evo. 2025 demosu, faturalar, eşikler veya evde tasarruf hakkında sorabilirsiniz.'
};
const groups={
 data:/dataset|2025|data|replay|simulation|demo|məlumat|veri|ma.lumot|simul/i,
 current:/\b(now|current|live|status|today|so far|right now|reading|readings)\b|hazır|indi|bugün|hozir|bugun|güncel|anlık|sar[fv]iyyat|istehlak|tüketim/i,
 alert:/alarm|alert|notification|message|call|xəbərdarlıq|bildiriş|mesaj|zəng|ogohlantirish|bildirishnoma|xabar|qo.ng.iroq|uyarı|bildirim|arama/i,
 reason:/why|which triggered|latest|last|caused|niyə|sonuncu|nega|oxirgi|neden|son alarm/i,
 limit:/limit|threshold|həd|chegara|eşik|sınır/i,
 bill:/bill|tariff|price|cost|hesab|tarif|qiymət|narx|fatura|fiyat/i,
 score:/score|rank|reytinq|reyting|sıralama|puan|ball?\b/i,
 impact:/impact|carbon|emission|karbon|təsir|ta.sir|etki|emisyon/i,
 water:/water|suv|\bsu\b|leak|sızma|sızıntı|oqish/i,
 gas:/\bgas\b|\bqaz\b|\bgaz\b|heater|ısıtma|isitmə|isitish/i,
 electricity:/power|electric|elektr|lighting|energy|enerji/i,
 help:/save|reduce|help|qənaət|teja|tasarruf|azalt/i
};
const modelOptions:ModelOptions={expectedInputs:[{type:'text',languages:['en']}],expectedOutputs:[{type:'text',languages:['en']}]};
const model=()=>(globalThis as typeof globalThis & {LanguageModel?:Model}).LanguageModel;
export default function Evo({open,close}:{open:boolean;close:()=>void}){
 const {t,fmt,language}=useLanguage();
 const path=usePathname(),inDemo=path==='/demo/'||path==='/demo';
 const [messages,setMessages]=useState<Message[]>([]),[draft,setDraft]=useState(''),[busy,setBusy]=useState(false),[ai,setAi]=useState(false);
 const promptInput=useRef<HTMLInputElement>(null),scroll=useRef<HTMLDivElement>(null),counter=useRef(0);
 const pending=useRef(false);
 useEffect(()=>{if(open)promptInput.current?.focus({preventScroll:true});},[open]);
 useEffect(()=>{if(scroll.current)scroll.current.scrollTop=scroll.current.scrollHeight;},[messages,open]);
 useEffect(()=>{
  let active=true;
  if(language!=='en'){setAi(false);return;}
  model()?.availability(modelOptions).then(status=>{if(active)setAi(status==='available');}).catch(()=>{});
  return ()=>{active=false;};
 },[language]);
 const suggestions=inDemo?['What is happening now?','What triggers an alarm?','What was the last alert?']:['What is in the 2025 dataset?','How are limits set?','How can I save water?'];
 async function grounded(question:string,lang:Language){
  const household=readHousehold(),settings=household?.settings??defaults;
  const snapshot=inDemo?getEvoReplay():null;
  const requested=[groups.electricity,groups.gas,groups.water].findIndex(pattern=>pattern.test(question));
  const meterList=(values:Trio,digits=6)=>metrics.map((meter,i)=>({i,line:t(meter.label)+' '+fmt(values[i],digits)+' '+meter.unit})).filter(({i})=>requested<0||requested===i).map(({line})=>line).join(' · ');
  if(inDemo&&groups.alert.test(question)){
   if(!snapshot)return {text:t('Select a dataset in Live Demo first so I can read its alarms and meters.')};
   if(groups.reason.test(question)){
    const alert=snapshot.latestAlert;
    if(!alert)return {text:t('No consumption notification has fired in this replay yet.')};
    const meter=metrics[alert.meter];
    return {text:t('At {time}, {meter} reached {reading} {unit} in one minute, above the {limit} {unit} threshold. Evo displayed a simulated {delivery}.',{time:riskTime(alert.position),meter:t(meter.label),reading:fmt(alert.value,6),unit:meter.unit,limit:fmt(alert.limit,6),delivery:t(alert.delivery==='call'?'Call':'Message').toLowerCase()})};
   }
   return {text:t(snapshot.alarmsEnabled?'Risk Alarm is set to {delivery}. A reading above its one-minute threshold triggers the alert. Thresholds: {values}.':'Consumption notifications are off. Your saved one-minute thresholds are {values}.',{values:meterList(snapshot.alarmLimits),delivery:t(snapshot.delivery==='call'?'Call':'Message')})};
  }
  if(inDemo&&groups.current.test(question)&&!groups.limit.test(question)&&!groups.score.test(question)&&!groups.bill.test(question)&&!groups.impact.test(question)){
   if(!snapshot)return {text:t('Select a dataset in Live Demo first so I can read its alarms and meters.')};
   const events=snapshot.activeEvents.map(item=>t(riskDetails(item.label).title)).join(', ');
   return {text:t('At {time}, replay is {state}. Latest minute: {minute}. Today so far: {today}.',{time:riskTime(snapshot.position),state:t(snapshot.playing?'Simulated live':'Paused').toLowerCase(),minute:meterList(snapshot.minute),today:meterList(snapshot.today,3)})+' '+t(events?'Active recorded incidents: {events}.':'No recorded incident is active at this minute.',{events})};
  }
  if(inDemo&&snapshot&&groups.score.test(question))return {text:t('The synthetic replay score is {score} out of 10,000 at {time}. It compares usage so far with the typical usage for the same months.',{score:fmt(snapshot.score,0),time:riskTime(snapshot.position)})};
  if(inDemo&&snapshot&&groups.limit.test(question)&&(requested>=0||groups.current.test(question)))return {text:t('The current {mode} chart limits are {values}. The separate one-minute notification thresholds are {alarms}.',{mode:t(snapshot.mode==='day'?'Day total':'Minute').toLowerCase(),values:meterList(snapshot.limits),alarms:meterList(snapshot.alarmLimits)})};
  if(groups.limit.test(question))return {text:t('Settings edits the meter chart limits. Risk Alarm edits the separate one-minute notification thresholds shown on its red chart line.')};
  if(groups.data.test(question)){
   try{
    const data=await loadReplay();
    return {text:t('The synthetic 2025 household has {days} daily totals and {minutes} minute readings. It used {e} kWh of electricity, {g} m³ of gas and {w} L of water over the year.',{days:fmt(data.rows,0),minutes:fmt(data.minutes,0),e:fmt(data.totals[0],2),g:fmt(data.totals[1],2),w:fmt(data.totals[2],2)}),link:'/demo/'};
   }catch{return {text:t('The dataset could not be loaded. Try again in Live demo.'),link:'/demo/'};}
  }
  if(groups.bill.test(question)){
   const rows=household?.history??[],latest=[...rows].sort((a,b)=>b.month.localeCompare(a.month))[0];
   if(latest){
    const amounts=bill(latest,rows,settings);
    const month=new Intl.DateTimeFormat(locales[lang],{year:'numeric',month:'long',timeZone:'UTC'}).format(new Date(latest.month+'-01T00:00:00Z'));
    return {text:t('Your {month} estimate is {e} AZN for electricity, {g} AZN for gas and {w} AZN for water. It uses your saved readings and tariff settings.',{month,e:fmt(amounts.electricity,2),g:fmt(amounts.gas,2),w:fmt(amounts.water,2)}),link:'/dashboard/'};
   }
   return {text:t('Add a monthly reading in the dashboard for a bill estimate. Electricity uses monthly tiers, gas uses annual tiers, and water uses your selected rate.'),link:'/dashboard/'};
  }
  if(groups.score.test(question))return {text:t('The household score compares matching months, accounts for household needs and rewards meeting your goals. Add bills for the current month and the same month last year to get started.'),link:'/dashboard/'};
  if(groups.impact.test(question)){
   const result=impact(settings.impactMid,settings);
   return {text:t('The expected scenario estimates {m} MWh and {co2} tCO₂ saved per year across {homes} homes. You can compare scenarios in the dashboard.',{m:fmt(result.mwh,2),co2:fmt(result.carbon,2),homes:fmt(settings.homes,0)}),link:'/dashboard/'};
  }
  if(groups.water.test(question))return {text:t('Check whether your water meter moves while all taps are closed. If it does, look for a running toilet or another leak. Shorter showers and full laundry loads can also reduce use.')};
  if(groups.gas.test(question))return {text:t('Try reducing the heating schedule when rooms are empty, while keeping the home comfortably warm. Keep vents clear and have gas appliances serviced by a qualified technician.')};
  if(groups.electricity.test(question)||groups.help.test(question))return {text:t('Start by comparing the same month year over year. Try switching off idle devices, using LED lighting, and tracking one change at a time on your dashboard.'),link:'/dashboard/'};
  return null;
 }
 async function send(text:string){
  const question=text.trim().slice(0,400);
  if(!question||pending.current)return;
  pending.current=true;
  setMessages(current=>[...current,{id:++counter.current,text:question,role:'user'}].slice(-30) as Message[]);
  setDraft('');setBusy(true);
  let reply:{text:string;link?:string}={text:t('I can help with the demo, chart thresholds, bills, household scores and energy or water savings. Try asking about one of those topics.')};
  try{
   const known=await grounded(question,language);
   if(known)reply=known;
   else if(ai&&language==='en'){
    const session=await model()?.create(modelOptions);
    if(session){
     try{
      const answer=await session.prompt('You are Evo, a concise household utility coach inside EvEnerji. Answer only questions about household energy, gas, water, or the simulation. Be practical and do not invent local tariffs, measurements, or household data. If unknown say you do not know. User question: '+question,{signal:AbortSignal.timeout(12000)});
      if(answer.trim())reply={text:answer.trim().slice(0,1200)};
     }finally{session.destroy();}
    }
   }
  }catch{}finally{
   pending.current=false;setBusy(false);
   setMessages(current=>[...current,{id:++counter.current,role:'evo',...reply}].slice(-30) as Message[]);
  }
 }
 return <section id="evo-panel" className="evo-panel" hidden={!open} aria-label="Evo" onKeyDown={e=>{if(e.key==='Escape'){e.stopPropagation();close();}}}>
 <header className="evo-head"><div className="evo-avatar"><Bot size={20}/></div><div><strong>Evo</strong><small>{t('Household assistant')}</small></div><button type="button" aria-label={t('Close Evo')} onClick={close}><X size={21}/></button></header>
 <div className="evo-messages" ref={scroll} role="log" aria-live="polite"><p className="evo-message evo-reply">{info[language]}</p>
 {messages.map(message=><p className={'evo-message '+(message.role==='user'?'evo-user':'evo-reply')} key={message.id}>{message.text}{message.link&&<Link href={message.link} onClick={close}>{t(message.link==='/demo/'?'Live demo':'Dashboard')}</Link>}</p>)}
 {busy&&<p className="evo-message evo-reply">{t('Evo is thinking…')}</p>}</div>
 {messages.length===0&&<div className="evo-suggestions">{suggestions.map(question=><button key={question} type="button" onClick={()=>void send(t(question))}>{t(question)}</button>)}</div>}
 <form className="evo-form" onSubmit={(e:FormEvent)=>{e.preventDefault();void send(draft);}}><label className="sr-only" htmlFor="evo-input">{t('Ask Evo')}</label><input id="evo-input" ref={promptInput} value={draft} maxLength={400} autoComplete="off" onChange={e=>setDraft(e.target.value)} placeholder={t('Ask Evo')}/><button type="submit" disabled={!draft.trim()||busy} aria-label={t('Send message')}><Send size={18}/></button></form>
 <div className="evo-private">{t(ai?'Local answers and on-device AI when available.':'Answers are generated from local app data and built-in guidance.')}</div>
 </section>;
}
