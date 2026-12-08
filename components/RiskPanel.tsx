'use client';
import dynamic from 'next/dynamic';

import {useEffect,useMemo,useState} from 'react';
import {Bell,ChevronRight,Clock3,House,ShieldAlert} from 'lucide-react';
import {dateFor,loadReplay,minutesPerDay,type Replay,type RiskEvent} from '@/lib/replay';
import {riskDetails,riskKey,riskTime} from '@/lib/risk';
import {locales,useLanguage} from '@/lib/language';

const Charts=dynamic(()=>import('./RiskCharts'),{ssr:false});
const STORAGE_KEY='evenerji-risk-acknowledged-v1';
type Live={replay:Replay;position:number;onJump:(minute:number)=>void;canJump:boolean;pauseOnAlarm:boolean;onPauseChange:(value:boolean)=>void;overLimits:string[];monitorLimits:boolean;onMonitorChange:(value:boolean)=>void;daySoFar:{temperature:number;occupancy:number}|null};
export default function RiskPanel({live}:{live?:Live}){
 const {t,language,fmt}=useLanguage();
 const [catalog,setCatalog]=useState<Replay|null>(null),[error,setError]=useState(false),[attempt,setAttempt]=useState(0);
 const [ack,setAck]=useState<string[]>([]),[filter,setFilter]=useState('all'),[notice,setNotice]=useState('');
 const preview=Boolean(live);
 useEffect(()=>{
  try{const saved=JSON.parse(localStorage.getItem(STORAGE_KEY)??'[]');if(Array.isArray(saved))setAck(saved.filter(value=>typeof value==='string'));}catch{}
 },[]);
 useEffect(()=>{
  if(preview)return;
  let active=true;
  loadReplay().then(data=>{if(active)setCatalog(data);}).catch(()=>{if(active)setError(true);});
  return ()=>{active=false;};
 },[preview,attempt]);
 const summary=live?.replay??catalog;
 const position=live?.position??(summary?summary.minutes-1:0);
 const day=Math.floor(position/minutesPerDay);
 const events=summary?.riskEvents??[];
 const visible=events.filter(event=>event.start<=position);
 const active=live?visible.filter(event=>event.end>=position):[];
 const next=live?.canJump?events.find(event=>event.start>position):null;
 const unreviewed=visible.filter(event=>!ack.includes(riskKey(event))).length;
 const shown=visible.filter(event=>filter==='all'||(filter==='new'?!ack.includes(riskKey(event)):riskDetails(event.label).priority==='High priority')).reverse();
 const countRows=useMemo(()=>{
  const monthFmt=new Intl.DateTimeFormat(locales[language],{month:'short',timeZone:'UTC'});
  return Array.from({length:12},(_,month)=>{
   const entries=visible.filter(event=>Number(dateFor(Math.floor(event.start/minutesPerDay)).slice(5,7))===month+1);
   const high=entries.filter(event=>riskDetails(event.label).priority==='High priority').length;
   return {label:monthFmt.format(new Date(Date.UTC(2025,month,1))),high,warning:entries.length-high};
  });
 },[summary,visible.length,language]);
 const activity=useMemo(()=>{
  const dateFmt=new Intl.DateTimeFormat(locales[language],{month:'short',day:'numeric',timeZone:'UTC'});
  const first=live?Math.max(0,day-29):0;
  const through=live&&!live.daySoFar?day:day+1;
  return (summary?.daily??[]).slice(first,through).map((row,i)=>{
   const index=first+i;
   const alarms=visible.filter(event=>Math.floor(event.start/minutesPerDay)===index).length;
   return {date:row[0],label:dateFmt.format(new Date(row[0]+'T00:00:00Z')),temperature:index===day&&live?.daySoFar?live.daySoFar.temperature:row[1],occupied:index===day&&live?.daySoFar?live.daySoFar.occupancy:summary!.occupiedMinutes[index]/minutesPerDay*100,alarms};
  });
 },[summary,day,preview,visible.length,language,live?.daySoFar]);
 function acknowledge(event:RiskEvent){
  const key=riskKey(event),has=ack.includes(key),next=has?ack.filter(item=>item!==key):[...ack,key];
  setAck(next);
  setNotice(has?'Alarm marked unreviewed.':'Alarm acknowledged.');
  try{localStorage.setItem(STORAGE_KEY,JSON.stringify(next));}catch{}
 }
 const occupied=live?null:(summary?.occupiedMinutes.reduce((sum,value)=>sum+value,0)??0);
 return <section className="alarm-section" id="risk-alarms" aria-labelledby="alarm-title">
  <div className="alarm-heading"><span className="alarm-emblem"><ShieldAlert size={23} aria-hidden="true"/></span><div><h2 id="alarm-title">{t('Alarm control')}</h2><p className="alarm-simulated">{t('Only simulated alarms are shown here.')}</p><p className="muted">{t(live?'Review simulated incidents and watch for readings above your chart limits.':'Review the incidents recorded in the synthetic 2025 household and open them in the live demo.')}</p></div></div>
  {!summary&&<div className="panel dash-panel" role="status">{t(error?'Could not load the replay data.':'Loading replay data…')}{error&&<button className="button outline small" onClick={()=>{setError(false);setAttempt(n=>n+1);}}>{t('Retry')}</button>}</div>}
  {summary&&<>
   <div className="alarm-overview">
    <div className="panel alarm-stat"><Bell size={18} aria-hidden="true"/><span>{t(live?'Incidents so far':'Recorded incidents')}</span><strong>{fmt(visible.length,0)}</strong></div>
    <div className="panel alarm-stat"><ShieldAlert size={18} aria-hidden="true"/><span>{t('Unreviewed alarms')}</span><strong>{fmt(unreviewed,0)}</strong></div>
    <div className="panel alarm-stat">{live?<Clock3 size={18} aria-hidden="true"/>:<House size={18} aria-hidden="true"/>}<span>{t(live?'Active incidents':'Time someone was home')}</span><strong>{live?fmt(active.length,0):fmt((occupied??0)/summary.minutes*100,1)+'%'}</strong></div>
   </div>
   {live&&<div className="panel alarm-controls">
    <label><input type="checkbox" checked={live.pauseOnAlarm} onChange={e=>live.onPauseChange(e.target.checked)}/>{t('Pause at high priority alarms')}</label>
    <label><input type="checkbox" checked={live.monitorLimits} onChange={e=>live.onMonitorChange(e.target.checked)}/>{t('Monitor chart limits')}</label>
    {live.monitorLimits&&<p>{live.overLimits.length?t('Over chart limit: {meters}',{meters:live.overLimits.map(tKey=>t(tKey)).join(', ')}):t('No meter currently exceeds its limit.')}</p>}
   </div>}
   <Charts counts={countRows} activity={activity}/>
   <section className="panel alarm-log" aria-labelledby="alarm-log-title"><div className="panel-head"><h3 id="alarm-log-title">{t('Incident log')}</h3><label>{t('Filter incidents')} <select value={filter} onChange={e=>setFilter(e.target.value)}><option value="all">{t('All incidents')}</option><option value="new">{t('Unreviewed')}</option><option value="high">{t('High priority')}</option></select></label></div>
   <div className="sr-only" role="status">{t(notice)}</div>
   {!shown.length&&<p className="muted">{t(visible.length?'No incidents match this filter.':'No incidents have been reached in this replay.')}</p>}
   <ul>{shown.map(event=>{
    const details=riskDetails(event.label),checked=ack.includes(riskKey(event));
    return <li className="alarm-entry" key={riskKey(event)}>
     <div><div className="alarm-entry-title"><strong>{t(details.title)}</strong><span className={details.priority==='High priority'?'alarm-high':'alarm-warn'}>{t(details.priority)}</span>{checked&&<span className="alarm-reviewed">{t('Acknowledged')}</span>}</div>
     <small>{riskTime(event.start)} · {t('{n} min',{n:fmt(event.end-event.start+1,0)})}</small><p>{t(details.note)}</p></div>
     <div className="alarm-entry-actions">{live?<button type="button" className="button outline small" onClick={()=>live.onJump(event.start)}>{t('Replay incident')}</button>:<a className="button outline small" href={'/demo/?event='+event.start+'#risk-alarms'}>{t('Replay incident')}<ChevronRight size={14} aria-hidden="true"/></a>}
     <button type="button" className="button outline small" onClick={()=>acknowledge(event)}>{t(checked?'Mark unreviewed':'Acknowledge')}</button></div>
    </li>;
   })}</ul>
   {live&&next&&<button type="button" className="button primary small" onClick={()=>live.onJump(next.start)}>{t('Jump to next incident')}</button>}
   </section>
  </>}
 </section>;
}

