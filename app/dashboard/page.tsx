'use client';
import { locales,useLanguage } from '@/lib/language';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useEffect,useState } from 'react';
import { Activity, BarChart3, CircleHelp, Droplets, Flame, House, Leaf, Plus, Settings2, ShieldAlert, Trophy, Zap } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import RiskPanel from '@/components/RiskPanel';
import Settings from '@/components/Settings';
import UsageForm from '@/components/UsageForm';
import { demoProfile, defaults, sampleMonths, utilities, utilityInfo,type Month,type Utility } from '@/data/evenerji';
import { bill,compare,expected,impact } from '@/lib/energy';
import { currentMonth,monthLabel,monthRange,readHousehold,saveHousehold,type Household } from '@/lib/storage';

function ChartLoading(){const {t}=useLanguage();return <div className="chart loading" role="status">{t("Loading usage chart…")}</div>}
const UsageChart=dynamic(()=>import('@/components/UsageChart'),{ssr:false,loading:ChartLoading});
const icons={electricity:Zap,gas:Flame,water:Droplets};
const navigation=[['Overview',House],['Usage',BarChart3],['Ranking',Trophy],['Impact',Leaf],['Settings',Settings2],['Risk & alarms',ShieldAlert]] as const;
type Tab=typeof navigation[number][0];
const sectionHash=(section:Tab)=>section==='Risk & alarms'?'risk':section.toLowerCase();
const peers=[{name:'Caspian household',score:8230,own:false},{name:'Foothill household',score:7160,own:false},{name:'Garden household',score:5870,own:false}];

export default function Dashboard(){
 const {t,fmt,language}=useLanguage();
 const [house,setHouse]=useState<Household|null>(null),[ready,setReady]=useState(false),[demoSettings,setDemoSettings]=useState(defaults),[tab,setTab]=useState<Tab>('Overview'),[utility,setUtility]=useState<Utility>('electricity'),[windowMonths,setWindow]=useState(12),[goalIndex,setGoal]=useState(1),[scenario,setScenario]=useState(1),[notice,setNotice]=useState('');
 const [now,setNow]=useState('2026-12');
 useEffect(()=>{setHouse(readHousehold());setNow(currentMonth());setReady(true);},[]);
 useEffect(()=>{
  function readSection(){
   const hash=window.location.hash.slice(1).toLowerCase();
   if(hash==='main')return;
   setTab(navigation.find(([name])=>sectionHash(name)===hash)?.[0]??'Overview');
  }
  readSection();
  window.addEventListener('hashchange',readSection);
  return ()=>window.removeEventListener('hashchange',readSection);
 },[]);
 function openSection(section:Tab){
  const target=section==='Overview'?window.location.pathname:'#'+sectionHash(section);
  window.history.replaceState(window.history.state,'',target);
  setTab(section);
  if(window.scrollY>100)window.scrollTo({top:0,behavior:'instant'});
 }
 function save(next:Household){
  try {saveHousehold(next);setHouse(next);setNotice('');return true;} catch {setNotice('This browser could not save changes.');return false;}
 }
 function log(row:Month,baseline:boolean){
  if(!house)return false;
  const key=baseline?'baseline':'history';
  return save({...house,[key]:[...house[key].filter(x=>x.month!==row.month),row]});
 }
 const isDemo=!house,profile=house?.profile??demoProfile, settings=house?.settings??demoSettings;
 const samples=sampleMonths(now);
 const history=house?.history??samples.map(row=>row.actual);
 const baseline=house?.baseline??samples.map(row=>row.baseline);
 const end=[...history].sort((a,b)=>b.month.localeCompare(a.month))[0]?.month??now;
 const months=monthRange(end,windowMonths);
 const latest=history.find(e=>e.month===end);
 const latestBill=latest?bill(latest,history,settings):null;
 const goals=[settings.starterGoal,settings.steadyGoal,settings.stretchGoal];
 const goal=goals[goalIndex];
 const scores=compare(end,windowMonths,history,baseline,profile,settings,goal,isDemo);
 const impactRates=[settings.impactLow,settings.impactMid,settings.impactHigh];
 const projection=impact(impactRates[scenario],settings);
 const reference=(month:string)=>baseline.find(row=>row.month===(isDemo?month:`${Number(month.slice(0,4))-1}${month.slice(4)}`));
 const chartRows=months.map(month=>({label:monthLabel(month,false,locales[language]),actual:history.find(row=>row.month===month)?.[utility]??null,baseline:reference(month)?.[utility]??null}));
 const limitBase=reference(end);
 const limit=limitBase?expected(limitBase,profile,settings):null;
 const yearlyGas=history.filter(row=>row.month.startsWith(end.slice(0,4))&&row.month<end).reduce((total,row)=>total+row.gas,0);
 const gasBudget=Math.max(0,(yearlyGas<settings.gasCut1?settings.gasCut1:settings.gasCut2)-yearlyGas);
 const topLimits=limit&&{
   electricity:Math.min(limit.electricity*(1-goal/100),limit.electricity>settings.elecCut2?settings.elecCut2:settings.elecCut1),
   gas:gasBudget>0?Math.min(limit.gas*(1-goal/100),gasBudget):limit.gas*(1-goal/100),
   water:limit.water*(1-goal/100)
 };
 const candidates=scores?[...peers,{name:isDemo?'Your demo household':'Your household',score:scores.score,own:true}]:peers;
 const ranks=[...candidates].sort((a,b)=>b.score-a.score).map(row=>({...row,rank:1+candidates.filter(other=>other.score>row.score).length}));
 return <>
  <SiteHeader center={<span className="dash-head-label">{t("Household dashboard")}</span>}><Link href="/demo/" className="text-link top-demo-link">{t("Live demo")}</Link>{isDemo?<Link href="/onboarding/" className="button outline small">{t("Set up home")}</Link>:<Link href="/onboarding/" className="profile-link"><span>{profile.name.charAt(0).toUpperCase()}</span> {t("Edit profile")}</Link>}</SiteHeader>
  <div className="wrap dash-layout">
  <aside className="dash-side"><div className="side-label">{t("WORKSPACE")}</div><nav className="dash-nav" aria-label={t("Dashboard navigation")}>{navigation.map(([name,Icon])=><button key={name} className={tab===name?'active':''} aria-pressed={tab===name} onClick={()=>openSection(name)}><Icon size={18}/>{t(name)}</button>)}<Link className="demo-nav-link" href="/demo/"><Activity size={18}/>{t("Live demo")}</Link></nav><div className="side-note"><Leaf size={17}/><span>{t("Azerbaijan household pilot")}</span></div></aside>
  <main id="main" className="dash-main" aria-busy={!ready}>
  <div className="dash-heading"><div><div className="eyebrow"><span/> {isDemo?t("DEMO HOUSEHOLD"):profile.region.toUpperCase()}</div><h1>{tab==="Overview"?(isDemo?t("Household overview"):t("Welcome, {name}",{name:profile.name.split(" ")[0]})):t(tab)}</h1><p>{tab==='Overview'?t("See how your household uses energy and water."):tab==='Usage'?t("Add monthly bills and review your household history."):tab==='Ranking'?t("See how your household score is calculated."):tab==='Impact'?t("Explore what small savings could add up to."):tab==='Risk & alarms'?t('Review recorded anomalies and replay the moments they started.'):t("Adjust the assumptions behind the pilot.")}</p></div>{house?<button className="button primary small" onClick={()=>openSection('Usage')}><Plus size={17}/> {t("Log usage")}</button>:<Link href="/onboarding/" className="button primary small"><Plus size={17}/> {t("Add your household")}</Link>}</div>
  {notice&&<p role="alert" className="error">{t(notice)}</p>}
  {isDemo&&<div className="demo-note"><CircleHelp size={17}/><span>{t("Sample bills and example households are shown in demo mode.")}</span></div>}
  {(tab==='Overview'||tab==='Ranking')&&<div className="filters"><div className="segmented" aria-label={t("Comparison window")}>{[1,3,12].map(n=><button aria-pressed={windowMonths===n} key={n} onClick={()=>setWindow(n)}>{t("{n} mo",{n})}</button>)}</div><label>{t("Reduction goal")} <select value={goalIndex} onChange={e=>setGoal(+e.target.value)}>{goals.map((g,i)=><option key={i} value={i}>{g}%</option>)}</select></label></div>}
  {tab==='Overview'&&<>
  <div className="utility-grid">{utilities.map(key=>{const Icon=icons[key],info=utilityInfo[key];return <article className={`panel utility ${key}`} key={key}><div className="utility-top"><span className="utility-icon"><Icon size={21}/></span><h2>{t(info.label)}</h2></div><p className="utility-value">{latest?fmt(latest[key]):'—'} <span>{info.unit}</span></p><div className="utility-foot"><span>{topLimits?t("Goal ≤ {value} {unit}",{value:fmt(topLimits[key]),unit:info.unit}):t("Baseline needed")}</span>{latestBill&&<strong>{fmt(latestBill[key],2)} AZN</strong>}</div></article>;})}</div>
  <section className="panel dash-panel"><div className="panel-head"><div><h2>{t("Usage over time")}</h2><p className="muted">{t("Monthly totals and matching baseline")}</p></div><div className="segmented" aria-label={t("Chart utility")}>{utilities.map(key=><button key={key} onClick={()=>setUtility(key)} aria-pressed={utility===key}>{t(utilityInfo[key].label)}</button>)}</div></div>
  {chartRows.some(row=>row.actual!==null||row.baseline!==null)?<><div className="chart-legend"><span>{t("Usage")}</span><span>{t("Baseline")}</span></div><UsageChart rows={chartRows} unit={utilityInfo[utility].unit}/><details><summary>{t("View values as a table")}</summary><table><caption className="sr-only">{t("Monthly {utility} in {unit}",{utility:t(utilityInfo[utility].label),unit:utilityInfo[utility].unit})}</caption><thead><tr><th>{t("Month")}</th><th>{t("Usage")}</th><th>{t("Baseline")}</th></tr></thead><tbody>{chartRows.map((x,i)=><tr key={months[i]}><th>{monthLabel(months[i],true,locales[language])}</th><td>{x.actual??'—'}</td><td>{x.baseline??'—'}</td></tr>)}</tbody></table></details></>:<div className="empty">{t("Log a bill to start your usage chart.")}</div>}</section>
  <div className="paired"><section className="panel dash-panel"><div className="feature-icon"><Trophy size={21}/></div><h2>{t("Household score")}</h2><p className="large-number">{scores?fmt(scores.score,0):'—'} <small>/ 10,000</small></p><button className="text-link" onClick={()=>openSection('Ranking')}>{t("See ranking and score details")}</button></section><section className="panel dash-panel"><div className="feature-icon"><Leaf size={21}/></div><h2>{t("Community impact")}</h2><p className="large-number">{fmt(projection.mwh)} <small>{t("MWh / year")}</small></p><button className="text-link" onClick={()=>openSection('Impact')}>{t("Explore the savings scenarios")}</button></section></div>
  <section className="panel dash-panel"><h2>{t("Billing thresholds")}</h2><p className="muted">{t("Electricity changes tiers at {e1} and {e2} kWh each month. Gas changes tiers after {g1} and {g2} m³ in a calendar year. Gas estimates use logged bills. Water uses {w} AZN/m³.",{e1:fmt(settings.elecCut1),e2:fmt(settings.elecCut2),g1:fmt(settings.gasCut1),g2:fmt(settings.gasCut2),w:fmt(settings.water,2)})}</p></section>
  </>}
  {tab==='Usage'&&(house?<UsageForm history={history} baseline={baseline} settings={settings} onSave={log}/>:<section className="panel dash-panel"><h2>{t("Start tracking your bills")}</h2><p className="muted">{t("Set up your household profile to save actual usage and baseline readings in this browser.")}</p><Link className="button primary" href="/onboarding/">{t("Set up household")}</Link></section>)}
  {tab==='Usage'&&<section className="panel dash-panel"><h2>{t("Monthly records")}</h2>{!history.length&&!baseline.length?<div className="empty">{t("Your saved readings will appear here.")}</div>:<table><caption className="sr-only">Monthly electricity, gas and water records</caption><thead><tr><th>{t("Month")}</th><th>{t("Record")}</th><th>{t("Power")}<br/>kWh</th><th>{t("Gas")}<br/>m³</th><th>{t("Water")}<br/>m³</th></tr></thead><tbody>{[...history.map(row=>({...row,type:'Usage'})),...baseline.map(row=>({...row,type:'Baseline'}))].sort((a,b)=>b.month.localeCompare(a.month)).map(row=><tr key={row.month+row.type}><th>{monthLabel(row.month,true,locales[language])}</th><td>{t(row.type)}</td><td>{fmt(row.electricity)}</td><td>{fmt(row.gas)}</td><td>{fmt(row.water)}</td></tr>)}</tbody></table>}</section>}
  {tab==='Ranking'&&<><section className="panel dash-panel"><h2>{t("Household leaderboard")}</h2><p className="muted">{t("Comparison households are illustrative. Your score stays in this browser.")}</p>{!scores&&<p className="empty">{t("Add current readings and matching bills from last year to calculate your score.")}</p>}
  <table><thead><tr><th>{t("Rank")}</th><th>{t("Household")}</th><th>{t("Points")}</th></tr></thead><tbody>{ranks.map(row=><tr key={row.name} className={row.own?'own-rank':''}><td>{row.rank}</td><th>{t(row.name)}</th><td>{fmt(row.score,0)}</td></tr>)}</tbody></table></section>
  <section className="panel dash-panel"><h2>{t("How your score works")}</h2><p className="muted">{t("The 10,000 point score combines improvement over your baseline, usage relative to the expected amount, and how often you meet your goal. This pilot assumes consistency means the share of matched months that meet the selected goal.")}</p><p className="muted">{t("Expected use accounts for floor area, occupants, floors, heating, building type, a regional climate estimate, powered medical equipment and home office use.")}</p>{scores&&<><p>{t("{count} of {total} months have matching readings.",{count:scores.matched,total:windowMonths})}</p><div className="score-grid">{scores.parts.map(item=><div key={item.key}><strong>{t(utilityInfo[item.key].label)}</strong><div>{t("{n}% of available points",{n:fmt(item.score*100,0)})}</div></div>)}</div></>}</section></>}
  {tab==='Impact'&&<section className="panel dash-panel"><div className="panel-head"><div><h2>{t("Annual electricity savings")}</h2><p className="muted">{t("A model for {homes} homes at {power} kWh per home per year.",{homes:fmt(settings.homes,0),power:fmt(settings.annualPower,0)})}</p></div></div><div className="segmented scenarios" aria-label={t("Impact scenario")}>{['Conservative','Expected','Stretch'].map((label,i)=><button key={label} aria-pressed={scenario===i} onClick={()=>setScenario(i)}>{t(label)}</button>)}</div><div className="impact-grid">{[[projection.mwh,'MWh saved'],[projection.azn,'AZN saved'],[projection.carbon,'tCO₂ avoided']].map(([v,label])=><article key={label}><strong>{fmt(Number(v),2)}</strong><span>{t(String(label))}</span></article>)}</div><p className="muted">{t("Scenario savings of {rate}% use {price} AZN/kWh and {carbon} tCO₂/MWh. Estimated uncertainty is ±{low}–{high}%.",{rate:fmt(impactRates[scenario]),price:fmt(settings.referencePrice,4),carbon:fmt(settings.carbon,4),low:fmt(settings.marginLow),high:fmt(settings.marginHigh)})}</p></section>}
  {tab==='Risk & alarms'&&<RiskPanel/>}
  {tab==='Settings'&&<Settings settings={settings} onSave={next=>{if(house)return save({...house,settings:next});setDemoSettings(next);return true;}}/>}
  </main></div>
 </>;
}


