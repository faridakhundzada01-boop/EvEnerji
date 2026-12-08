'use client';
import dynamic from 'next/dynamic';
import {useEffect,useMemo,useRef,useState,type FormEvent} from 'react';
import {Activity,BarChart3,Bell,Leaf,Settings2,Trophy,CalendarDays,Droplets,Flame,Play,Pause,House,Thermometer,Zap} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import RiskPanel from '@/components/RiskPanel';
import {updateEvoReplay} from '@/lib/evo-replay';
import DemoSections,{demoTabs,type DemoTab} from '@/components/DemoSections';
import PhoneAlarm from '@/components/PhoneAlarm';
import PlaybackPanel,{usePlaybackPanel,type PlaybackPanelMode} from '@/components/PlaybackPanel';
import {demoRollup,scanAlerts,type ConsumptionAlert,type Delivery} from '@/lib/demo-rollup';
import {findHighPriority} from '@/lib/risk';
import {loadMinutes,loadReplay,metrics,minuteClock,minutesPerDay,monthOf,offsetFor,type Minute,type Replay,type Trio} from '@/lib/replay';
import {locales,useLanguage} from '@/lib/language';
import type {ReplayPoint} from '@/components/ReplayChart';

const Chart=dynamic(()=>import('@/components/ReplayChart'),{ssr:false});
const icons=[Zap,Flame,Droplets];
const tabIcons=[House,BarChart3,Trophy,Leaf,Settings2,Bell];
const playbackStep=15;
type Mode='minute'|'day';
const MINUTE_END=525599;
const dateOption='2025';
export default function Demo(){
 const {t,fmt,language}=useLanguage();
 const [panelMode,setPanelMode]=usePlaybackPanel();
 const [panelNotice,setPanelNotice]=useState(false);
 const panelTrigger=useRef<HTMLButtonElement>(null),playTrigger=useRef<HTMLButtonElement>(null);
 const [selection,setSelection]=useState(''),[replay,setReplay]=useState<Replay|null>(null),[packet,setPacket]=useState<{month:number;readings:Minute[]}|null>(null);
 const [position,setPosition]=useState(0),[playing,setPlaying]=useState(false),[mode,setMode]=useState<Mode>('minute'),[packetError,setPacketError]=useState(false),[loadError,setLoadError]=useState(false),[attempt,setAttempt]=useState(0);
 const [thresholdVersion,setThresholdVersion]=useState(0),[custom,setCustom]=useState<Partial<Record<Mode,Partial<Record<number,number>>>>>({});

 const [tab,setTab]=useState<DemoTab>('Overview'),[delivery,setDelivery]=useState<Delivery>('message'),[alarms,setAlarms]=useState<ConsumptionAlert[]>([]),[latestAlert,setLatestAlert]=useState<ConsumptionAlert|null>(null),[alarmEnabled,setAlarmEnabled]=useState(true),[alarmMeter,setAlarmMeter]=useState(0),[alarmCustom,setAlarmCustom]=useState<Partial<Record<number,number>>>({});
 const seen=useRef(new Set<string>());
 const alarmLimits=useMemo(()=>replay?.instant.map((value,i)=>alarmCustom[i]??Number((value*3).toFixed(6))) as Trio|undefined,[replay,alarmCustom]);
 const [pauseOnAlarm,setPauseOnAlarm]=useState(true),[monitorLimits,setMonitorLimits]=useState(true);
 useEffect(()=>{
  const params=new URLSearchParams(window.location.search),event=params.get('event');
  if(window.location.hash==='#risk-alarms')setTab('Risk Alarm');
  if(event&&/^\d+$/.test(event)&&+event<=MINUTE_END){setSelection(dateOption);setPosition(+event);}
  else if(window.location.hash==='#risk-alarms'){setSelection(dateOption);}
 },[]);
 useEffect(()=>{
  if(!replay||!selection||window.location.hash!=='#risk-alarms')return;
  const frame=requestAnimationFrame(()=>document.getElementById('risk-alarms')?.scrollIntoView());
  return ()=>cancelAnimationFrame(frame);
 },[replay,selection]);
 const day=Math.floor(position/minutesPerDay), month=monthOf(day);
 const minute=position%minutesPerDay, localIndex=position-offsetFor(month);
 const end=selection==='sample'?minutesPerDay-1:MINUTE_END;
 const readings=packet?.month===month?packet.readings:null;
 const reading=readings?.[localIndex];
 useEffect(()=>{
  if(!selection)return;
  let active=true;
  loadReplay().then(data=>{if(active)setReplay(data);}).catch(()=>{if(active)setLoadError(true);});
  return ()=>{active=false;};
 },[selection,attempt]);
 useEffect(()=>{
  if(!selection)return;
  let active=true;
  loadMinutes(month).then(data=>{if(active){setPacket({month,readings:data});setPacketError(false);} }).catch(()=>{if(active){setPacketError(true);setPlaying(false);}});
  return ()=>{active=false;};
 },[selection,month,attempt]);
 useEffect(()=>{
  if(playing&&replay&&readings&&position<end){
   const timer=setTimeout(()=>{
    const offset=offsetFor(month),lastMinute=offset+readings.length-1;
    const next=Math.min(end,position<lastMinute?Math.min(lastMinute,position+playbackStep):position+1);
    const alarm=pauseOnAlarm?findHighPriority(replay,position,next):null;
    const stop=alarm?.start??next;
    if(alarmEnabled&&alarmLimits){
     const pending=scanAlerts(readings,offset,position,stop,alarmLimits,delivery,seen.current);
     if(pending.length){setAlarms(previous=>[...previous,...pending].slice(-12));setLatestAlert(pending[pending.length-1]);}
    }
    setPosition(stop);
    if(alarm)setPlaying(false);
   },450);
   return ()=>clearTimeout(timer);
  }
 },[playing,replay,readings,end,position,pauseOnAlarm,month,alarmEnabled,alarmLimits,delivery]);
 useEffect(()=>{if(position===end)setPlaying(false);},[position,end]);
 useEffect(()=>{
  if(selection===dateOption&&readings&&month<11&&localIndex>=readings.length-1440){void loadMinutes(month+1).catch(()=>{});}
 },[selection,readings,month,localIndex]);

 const loaded=Boolean(reading&&replay);
 const defaults=replay?(mode==='minute'?replay.instant:replay.dailyLimits[month]):null;
 const limits=defaults?.map((value,i)=>custom[mode]?.[i]??value) as Trio|undefined;
 const daySoFar=useMemo(()=>{
  const values:Trio=[0,0,0];
  if(!readings)return null;
  let sumTemperature=0,occupiedMinutes=0;
  for(let i=localIndex-minute;i<=localIndex;i++){
   const row=readings[i];sumTemperature+=row[0];occupiedMinutes+=row[1];
   for(let k=0;k<3;k++)values[k]+=Number(row[k+3]);
  }
  return {values,temperature:sumTemperature/(minute+1),occupancy:occupiedMinutes/(minute+1)*100};
 },[readings,localIndex,minute]);
 const totals=daySoFar?.values??[0,0,0];
 const overLimits=limits&&reading?metrics.filter((_,i)=>(mode==='day'?totals[i]:Number(reading[i+3]))>limits[i]).map(item=>item.label):[];
 const report=useMemo(()=>replay&&daySoFar?demoRollup(replay,position,daySoFar.values):null,[replay,position,daySoFar]);
 useEffect(()=>()=>updateEvoReplay(null),[]);
 useEffect(()=>{
  if(!selection){updateEvoReplay(null);return;}
  if(!reading||!replay||!report||!daySoFar||!alarmLimits||!limits){updateEvoReplay(null);return;}
  updateEvoReplay({position,playing,mode,minute:[reading[3],reading[4],reading[5]],today:daySoFar.values,total:report.total,limits,alarmsEnabled:alarmEnabled,delivery,alarmLimits,activeEvents:replay.riskEvents.filter(item=>item.start<=position&&item.end>=position),latestAlert,score:report.score});
 },[selection,position,playing,reading,replay,report,daySoFar,limits,alarmEnabled,delivery,alarmLimits,latestAlert,mode]);
 const alarmPoints=useMemo(()=>readings?.slice(Math.max(0,localIndex-89),localIndex+1).map((row,i)=>({label:minuteClock(offsetFor(month)+Math.max(0,localIndex-89)+i),value:Number(row[alarmMeter+3])}))??[],[readings,localIndex,month,alarmMeter]);
 const series=useMemo<ReplayPoint[][]>(()=>{
  if(!replay||!readings)return [[],[],[]];
  return metrics.map((_,k)=>{
   if(mode==='day'){
    const start=selection==='sample'?day:Math.max(0,day-29);
    return replay.daily.slice(start,day+1).map((row,i)=>({
     label:new Intl.DateTimeFormat(locales[language],{day:'numeric',month:'short',timeZone:'UTC'}).format(new Date(row[0]+'T00:00:00Z')),
     value:start+i===day?totals[k]:Number(row[k+3])
    }));
   }
   const start=Math.max(0,localIndex-89);
   return readings.slice(start,localIndex+1).map((row,i)=>({label:minuteClock(offsetFor(month)+start+i),value:Number(row[k+3])}));
  });
 },[replay,readings,mode,selection,day,totals,localIndex,month,language]);
 function restart(){setPosition(0);setPlaying(false);seen.current.clear();setAlarms([]);setLatestAlert(null);}
 function togglePlayback(){
  if(position===end){setPosition(0);seen.current.clear();setAlarms([]);setLatestAlert(null);}
  setPlaying(value=>!value);
 }
 function changePanel(mode:PlaybackPanelMode){
  setPanelMode(mode);setPanelNotice(mode==='deleted');
  requestAnimationFrame(()=>{
   if(mode==='hidden')panelTrigger.current?.focus({preventScroll:true});
   else if(mode==='deleted')playTrigger.current?.focus({preventScroll:true});
   else document.getElementById('optional-playback')?.querySelector('button')?.focus({preventScroll:true});
  });
 }
 function select(value:string){
  seen.current.clear();setAlarms([]);setLatestAlert(null);setSelection(value);setPosition(0);setPlaying(Boolean(value));setLoadError(false);setPacketError(false);setCustom({});
 }
 function goRisk(){
  setTab('Risk Alarm');
  if(!selection)setSelection(dateOption);
  window.history.replaceState(window.history.state,'','#risk-alarms');
 }
 function chooseTab(value:DemoTab){
  setTab(value);
  if(window.location.hash)window.history.replaceState(window.history.state,'',window.location.pathname+window.location.search);
 }
 function setThreshold(e:FormEvent<HTMLFormElement>){
  e.preventDefault();
  const form=new FormData(e.currentTarget);
  const next:Partial<Record<number,number>>={};
  metrics.forEach(({key},i)=>{const value=form.get(key);if(typeof value==='string'&&value.trim()&&Number.isFinite(+value)&&+value>=0)next[i]=+value;});
  setCustom(current=>({...current,[mode]:next}));
 }
 const dataError=loadError||packetError;
 const anomaly=reading?.[6]&&replay?.anomalies[reading[6]-1];
 const anomalyName=anomaly==='water_leak'?'Water leak':anomaly==='fridge_compressor_stuck'?'Refrigerator compressor stuck':'Heater left on';
 return <>
 <SiteHeader center={<span className="dash-head-label">{t("Live demo")}</span>}/>
 <main id="main" className="wrap replay-main">
  <section className="replay-hero">
   <div className="demo-hero-copy"><span className="eyebrow"><Activity size={16}/> {t('SIMULATION LAB')}</span><h1>{t('A year at home, in motion.')}</h1><p>{t('Replay real timestamps from a synthetic Azerbaijan household. Watch the meters react as the simulated day unfolds.')}</p>
   <div className="replay-source"><label htmlFor="replay-source">{t('Dataset')}</label><select id="replay-source" value={selection} onChange={e=>select(e.target.value)}><option value="">{t('Choose a dataset')}</option><option value={dateOption}>{t('Azerbaijan home · Full year 2025')}</option><option value="sample">{t('Quick sample · 1 January 2025')}</option></select><div className="demo-quick-actions">{selection&&<button className="button primary small" type="button" ref={playTrigger} disabled={!loaded||dataError} onClick={togglePlayback}>{playing?<Pause size={17}/>:<Play size={17}/>} {t(playing?"Pause":"Play")}</button>}<button className="text-link" type="button" onClick={goRisk}>{t("Risk Alarm")}</button>{selection&&panelMode==="hidden"&&<button ref={panelTrigger} type="button" className="text-link" onClick={()=>changePanel("shown")}>{t("Show playback panel")}</button>}</div>{panelNotice&&<p className="sr-only" role="status">{t("Playback panel removed.")}</p>}</div></div><img className="demo-landscape" src="/caucasus-cottage.webp" width="1050" height="700" alt=""/>
  </section>
  {selection&&panelMode==='shown'&&<PlaybackPanel position={position} end={end} step={playbackStep} playing={playing} loaded={loaded&&!dataError} sample={selection==='sample'} onToggle={togglePlayback} onRestart={restart} onSeek={minute=>{setPlaying(false);setPosition(minute);}} onHide={()=>changePanel('hidden')} onDelete={()=>changePanel('deleted')}/>}
  {!selection&&<section className="panel dash-panel replay-empty"><Activity size={32}/><h2>{t('Ready to replay')}</h2><p className="muted">{t('Choose the full year or a one-day sample to start the simulated meters.')}</p></section>}
  {selection&&dataError&&<div className="panel dash-panel" role="alert"><p>{t('Could not load the replay data.')}</p><button className="button outline" onClick={()=>{setLoadError(false);setPacketError(false);setAttempt(n=>n+1);}}>{t('Retry')}</button></div>}
  {selection&&!loaded&&!dataError&&<p className="demo-note" role="status">{t('Loading replay data…')}</p>}
  {selection&&<div className="demo-workspace">
   <aside className="dash-side demo-sidebar"><div className="side-label">{t('WORKSPACE')}</div><nav className="dash-nav" aria-label={t('Demo navigation')}>{demoTabs.map((item,i)=>{const Icon=tabIcons[i];return <button type="button" key={item} className={tab===item?'active':''} aria-pressed={tab===item} onClick={()=>chooseTab(item)}><Icon size={18}/>{t(item)}</button>;})}</nav></aside>
   <div className="demo-workspace-content">
  {loaded&&limits&&replay&&reading&&<>
   <div className="replay-context"><div><Thermometer size={17}/>{fmt(reading[0])} °C</div><div><House size={17}/>{t(reading[2]?'Away day':reading[1]?'Someone home':'Nobody home')}</div><div><CalendarDays size={17}/>{t('{days} days · {readings} minute readings',{days:fmt(replay.rows,0),readings:fmt(replay.minutes,0)})}</div>{anomaly&&<strong className="replay-event">{t(anomalyName)}</strong>}</div>
   {tab==='Overview'&&<section className="replay-grid-section" aria-labelledby="replay-meters">
    <div className="panel-head"><div><h2 id="replay-meters">{t('Live meters')}</h2><p className="muted">{t(mode==='minute'?'Each point shows usage during one simulated minute.':'Today’s total grows as the simulated readings arrive.')}</p></div><div className="segmented" aria-label={t('Chart mode')}><button aria-pressed={mode==='minute'} onClick={()=>setMode('minute')}>{t('Minute')}</button><button aria-pressed={mode==='day'} onClick={()=>setMode('day')}>{t('Day total')}</button></div></div>
    <div className="replay-grid">{metrics.map((metric,i)=>{
     const Icon=icons[i],value=mode==='day'?totals[i]:Number(reading[i+3]),limit=limits[i],digits=mode==='minute'?(i===2?3:6):(i===2?1:3);
     return <article className="panel replay-meter" key={metric.key}><div className="meter-title"><Icon color={metric.color} size={20}/><h3>{t(metric.label)}</h3></div><div className="meter-value" tabIndex={0}>{fmt(value,digits)} <span>{metric.unit}</span></div><div className={'meter-threshold'+(value>limit?' over':'')}><span/><b>{t('Limit')}</b> {fmt(limit,digits)} {metric.unit} · {t(value>limit?'Above limit':'Within limit')}</div><Chart points={series[i]} label={t(metric.label)} unit={metric.unit} digits={digits} limit={limit} color={metric.color}/></article>;
    })}</div>
   </section>}
   {report&&<DemoSections tab={tab} report={report}/>}
   {tab==='Settings'&&<section className="panel dash-panel"><h2>{t('Demo settings')}</h2>{panelMode==='deleted'&&<button className="button outline small optional-restore" type="button" onClick={()=>changePanel('shown')}>{t('Restore playback panel')}</button>}<p className="muted">{t('Chart limits apply to the replay. Notification thresholds are set separately in Risk Alarm.')}</p><div className="segmented" aria-label={t('Chart mode')}><button type="button" aria-pressed={mode==='minute'} onClick={()=>setMode('minute')}>{t('Minute')}</button><button type="button" aria-pressed={mode==='day'} onClick={()=>setMode('day')}>{t('Day total')}</button></div><details className="replay-limits" open><summary>{t('Change chart limits')}</summary><p className="muted">{t(mode==='minute'?'Defaults use the 95th percentile of nonzero minutes, excluding flagged anomalies and away days.':'Defaults use the 90th percentile of occupied-day totals for the current month.')}</p>
    <form key={mode+'-'+month+'-'+thresholdVersion} onSubmit={setThreshold} onReset={e=>{e.preventDefault();setCustom(current=>({...current,[mode]:{}}));setThresholdVersion(value=>value+1);}}><div className="form-grid settings-fields">{metrics.map((item,i)=><div className="field" key={item.key}><label htmlFor={'limit-'+item.key}>{t(item.label)} ({item.unit})</label><input id={'limit-'+item.key} name={item.key} type="number" min="0" step="any" placeholder={String(defaults?.[i])} defaultValue={custom[mode]?.[i]}/></div>)}</div><div className="form-actions"><button className="button primary small">{t('Apply limits')}</button><button type="reset" className="button outline small">{t('Clear custom limits')}</button></div></form></details>
</section>}
  </>}
 {replay&&alarmLimits&&tab==='Risk Alarm'&&<section className="panel dash-panel demo-alarm-settings" id="notification-alarms"><h2>{t('Consumption notifications')}</h2><p className="muted">{t('A simulated notification appears when a one-minute reading exceeds the red line. One notification per meter per simulated day.')}</p>
 <div className="alarm-controls"><label><input type="checkbox" checked={alarmEnabled} onChange={e=>setAlarmEnabled(e.target.checked)}/>{t('Enable consumption alarms')}</label><label>{t('Receive as')} <select value={delivery} onChange={e=>setDelivery(e.target.value as Delivery)}><option value="message">{t('Message')}</option><option value="call">{t('Call')}</option></select></label></div>
 <form key={alarmLimits.join(':')} onSubmit={e=>{e.preventDefault();const data=new FormData(e.currentTarget);setAlarmCustom(Object.fromEntries(metrics.map((item,i)=>[i,Number(data.get(item.key))])));}}><div className="form-grid settings-fields">{metrics.map((item,i)=><div className="field" key={item.key}><label htmlFor={'alarm-'+item.key}>{t(item.label)} ({item.unit}/{t('Minute').toLowerCase()})</label><input required id={'alarm-'+item.key} name={item.key} type="number" min="0" step="any" defaultValue={alarmLimits[i]}/></div>)}</div><div className="form-actions"><button className="button primary small" type="submit">{t('Save alarm thresholds')}</button><button className="button outline small" type="button" onClick={()=>setAlarmCustom({})}>{t('Restore defaults')}</button></div></form>
 <div className="panel-head alarm-threshold-heading"><strong>{t('Alarm threshold')}: {alarmLimits[alarmMeter]} {metrics[alarmMeter].unit} / {t('Minute').toLowerCase()}</strong><div className="segmented" aria-label={t('Chart utility')}>{metrics.map((item,i)=><button type="button" aria-pressed={alarmMeter===i} key={item.key} onClick={()=>setAlarmMeter(i)}>{t(item.label)}</button>)}</div></div>
 {alarmPoints.length>0&&<Chart points={alarmPoints} label={t(metrics[alarmMeter].label)} unit={metrics[alarmMeter].unit} limit={alarmLimits[alarmMeter]} color={metrics[alarmMeter].color} digits={6} thresholdText={alarmLimits[alarmMeter]+" "+metrics[alarmMeter].unit}/>}</section>}
 {selection&&replay&&tab==='Risk Alarm'&&<RiskPanel live={{replay,position,canJump:selection===dateOption,onJump:minute=>{setPlaying(false);setPosition(minute);},pauseOnAlarm,onPauseChange:setPauseOnAlarm,overLimits,monitorLimits,onMonitorChange:setMonitorLimits,daySoFar}}/>}
   </div></div>}
 {alarms[0]&&<PhoneAlarm alert={alarms[0]} count={alarms.length} onClose={()=>setAlarms(list=>list.slice(1))}/>}
 </main></>;
}
