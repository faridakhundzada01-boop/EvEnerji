'use client';
import { useLanguage } from '@/lib/language';
import { useState, type FormEvent } from 'react';
import { defaults, parameters, type Parameter, type Settings as Values } from '@/data/evenerji';
export default function Settings({settings,onSave}:{settings:Values;onSave:(value:Values)=>boolean}){
 const {t}=useLanguage();
 const [draft,setDraft]=useState<Record<Parameter,string>>(Object.fromEntries(Object.entries(settings).map(([key,value])=>[key,String(value)])) as Record<Parameter,string>);
 const [notice,setNotice]=useState('');
 function submit(e:FormEvent){
  e.preventDefault();
  const next=Object.fromEntries(Object.entries(draft).map(([key,value])=>[key,Number(value)])) as Values;
  if(next.elecCut2<=next.elecCut1||next.gasCut2<=next.gasCut1){setNotice('Each second tier must end above its first tier.');return;}
  if(next.awayStart>=next.awayEnd||next.awayMin>next.awayMax||next.awayMin>next.awayEnd-next.awayStart||[next.awayStart,next.awayEnd,next.awayMin,next.awayMax].some(n=>!Number.isInteger(n))){setNotice('Enter whole hours and a valid away window and duration.');return;}
  if(next.starterGoal>next.steadyGoal||next.steadyGoal>next.stretchGoal||next.impactLow>next.impactMid||next.impactMid>next.impactHigh||next.marginLow>next.marginHigh){setNotice('Enter goals, scenarios and uncertainty bounds in ascending order.');return;}
  if(next.electricityWeight+next.gasWeight+next.waterWeight<=0||next.progressWeight+next.levelWeight+next.consistencyWeight<=0){setNotice('Each group of score weights needs at least one positive value.');return;}
  setNotice(onSave(next)?t("Settings saved."):'Settings could not be saved in this browser.');
 }
 return <form className="panel dash-panel settings" onSubmit={submit}><h2>{t("Model settings")}</h2><p className="muted">{t("Water pricing is unresolved in the pilot brief. Use the price printed on your bill. The alternative is a reference.")}</p>
 {Object.entries(parameters).map(([label,group],i)=><details key={label} open={i===0?true:undefined}><summary>{t(label)}</summary><div className="form-grid settings-fields">
 {Object.entries(group).map(([key,item])=>{const id=key as Parameter,changed=Number(draft[id])!==item.value;
 return <div className="field" key={key}><label htmlFor={key}>{t(item.label)}</label><input id={key} type="number" required min={item.min} max={item.max} step={item.step} value={draft[id]} onChange={e=>setDraft({...draft,[id]:e.target.value})}/>
 <span className="evidence">{changed?t("Own estimate"):item.source?<a href={item.source} target="_blank" rel="noreferrer">{t(item.status)}</a>:t(item.status)}</span></div>;})}</div></details>)}
 <div className="form-actions"><button type="submit" className="button primary">{t("Save settings")}</button><button className="button outline" type="button" onClick={()=>{setDraft(Object.fromEntries(Object.entries(defaults).map(([k,v])=>[k,String(v)])) as typeof draft);setNotice(t("Defaults ready. Save settings to apply."));}}>{t("Restore defaults")}</button><span role="status">{t(notice)}</span></div></form>;
}
