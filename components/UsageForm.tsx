'use client';
import { useLanguage } from '@/lib/language';
import { useState,type FormEvent } from 'react';
import { utilities, utilityInfo, type Month, type Settings } from '@/data/evenerji';
import { currentMonth } from '@/lib/storage';
import { awayAdjusted } from '@/lib/energy';
export default function UsageForm({history,baseline,settings,onSave}:{history:Month[];baseline:Month[];settings:Settings;onSave:(row:Month,isBaseline:boolean)=>boolean}){
 const {t,fmt}=useLanguage();
 const initial=history.find(row=>row.month===currentMonth());
 const [kind,setKind]=useState('actual'),[month,setMonth]=useState(currentMonth),[values,setValues]=useState(()=>initial?utilities.map(k=>String(initial[k])):['','','']),[away,setAway]=useState(()=>initial?.awayHours?.join(' ')??''),[status,setStatus]=useState('');
 const isBaseline=kind==='baseline';
 function select(date:string,type:string){
  const row=(type==='baseline'?baseline:history).find(x=>x.month===date);
  setValues(row?utilities.map(k=>String(row[k])):['','','']);
  setAway(row?.awayHours?.join(' ')??'');setStatus('');
 }
 const hours=away.trim()?away.trim().split(/[\s,]+/).map(Number):[];
 const preview=hours.length===24&&hours.every(n=>Number.isFinite(n)&&n>=0)?awayAdjusted(Number(values[0]),hours,settings):null;
 function submit(e:FormEvent){
  e.preventDefault();
  if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)||(+month.slice(0,4)<2000||month>currentMonth())||values.some(v=>v===''||!Number.isFinite(+v)||+v<0)){setStatus(t("Enter a valid month and three nonnegative readings."));return;}
  if(!isBaseline&&away.trim()&&(!preview||preview.exceedsMonth)){setStatus(t("Enter 24 nonnegative hourly readings that add up to no more than the monthly electricity total."));return;}
  const row={month,electricity:+values[0],gas:+values[1],water:+values[2],...(!isBaseline&&preview?{awayHours:hours}:{})};
  setStatus(onSave(row,isBaseline)?t("Monthly reading saved."):'This browser could not save the reading.');
 }
 return <form className="panel dash-panel" onSubmit={submit}><h2>{t("Log monthly usage")}</h2><p className="muted">{t("Use the totals on your utility bills. To build a personal baseline, add the bills for the matching months from last year.")}</p>
 <div className="form-grid settings-fields">
 <div className="field"><label htmlFor="entry-type">{t("Reading type")}</label><select id="entry-type" value={kind} onChange={e=>{setKind(e.target.value);select(month,e.target.value);}}><option value="actual">{t("Current usage")}</option><option value="baseline">{t("Historical baseline")}</option></select></div>
 <div className="field"><label htmlFor="entry-month">{t("Billing month")}</label><input type="month" required min="2000-01" max={currentMonth()} id="entry-month" value={month} onChange={e=>{setMonth(e.target.value);select(e.target.value,kind);}}/></div>
 {utilities.map((key,i)=><div className="field" key={key}><label htmlFor={key}>{t(utilityInfo[key].label)} ({utilityInfo[key].unit})</label><input id={key} min="0" max="1000000" step=".001" required type="number" value={values[i]} onChange={e=>setValues(values.map((v,j)=>i===j?e.target.value:v))}/></div>)}</div>
 {!isBaseline&&<details><summary>{t("Exclude an away day from electricity scoring")}</summary><div className="field away-field"><label htmlFor="away">{t("24 hourly electricity readings in kWh, starting at 00:00")}</label><textarea rows={3} id="away" value={away} onChange={e=>setAway(e.target.value)} aria-describedby="away-note" placeholder={t("Separate each reading with a space or comma")}/>
 <small id="away-note">{t("Away day help: {min}–{max} quiet hours from {start}:00 to {end}:00. Longer gaps also count. Bills and charts keep the full total.",{min:settings.awayMin,max:settings.awayMax,start:settings.awayStart,end:settings.awayEnd})}</small>
 {preview&&<p className="muted">{preview.exceedsMonth?t("The daily readings exceed the monthly total."):preview.qualifies?t("{hours} quiet hours. Scoring uses {use} kWh this month.",{hours:preview.longest,use:fmt(preview.adjusted,3)}):t("No qualifying inactive period found.")}</p>}</div></details>}
 <div className="form-actions"><button className="button primary">{t("Save reading")}</button><span role="status">{t(status)}</span></div></form>;
}
