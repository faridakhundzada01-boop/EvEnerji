'use client';

import {useEffect,useRef,useState} from 'react';
import {EyeOff,Pause,Play,RotateCcw,Trash2} from 'lucide-react';
import {locales,useLanguage} from '@/lib/language';
import {dateFor,minuteClock,minutesPerDay} from '@/lib/replay';

export type PlaybackPanelMode='shown'|'hidden'|'deleted';
const storageKey='evenerji-playback-panel';
export function usePlaybackPanel(){
 const [mode,setMode]=useState<PlaybackPanelMode>('hidden');
 useEffect(()=>{
  try{
   const saved=localStorage.getItem(storageKey);
   if(saved==='shown'||saved==='hidden'||saved==='deleted')setMode(saved);
  }catch{}
 },[]);
 function changeMode(next:PlaybackPanelMode){
  setMode(next);
  try{localStorage.setItem(storageKey,next);}catch{}
 }
 return [mode,changeMode] as const;
}
type Props={
 position:number; end:number; step:number; playing:boolean; loaded:boolean; sample:boolean;
 onToggle:()=>void; onRestart:()=>void; onSeek:(minute:number)=>void;
 onHide?:()=>void; onDelete?:()=>void;
 speedOptions?:number[]; onSpeedChange?:(step:number)=>void;
};
export default function PlaybackPanel({position,end,step,playing,loaded,sample,onToggle,onRestart,onSeek,onHide,onDelete,speedOptions,onSpeedChange}:Props){
 const {t,fmt,language}=useLanguage();
 const [preview,setPreview]=useState<number|null>(null);
 const drag=useRef(false);
 const current=preview??position, day=dateFor(Math.floor(current/minutesPerDay));
 const dateText=new Intl.DateTimeFormat(locales[language],{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).format(new Date(day+'T00:00:00Z'));
 return <section id="optional-playback" className="panel optional-playback" aria-label={t('Playback controls')}>
  <div className="optional-playback-status"><span className={'replay-state'+(playing&&loaded?' running':'')}>{t(playing&&loaded?'Simulated live':position===end?'Complete':'Paused')}</span><strong>{dateText} {minuteClock(current)}</strong><small>{t('Azerbaijan time · UTC+4')}</small></div>
  <div className="optional-playback-actions">
   <button type="button" className="button primary small" disabled={!loaded} onClick={onToggle}>{playing?<Pause size={16}/>:<Play size={16}/>} {t(playing?'Pause':'Play')}</button>
   <button type="button" className="button outline small" onClick={onRestart}><RotateCcw size={16}/>{t('Restart')}</button>
   {onHide&&<button type="button" className="button outline small" onClick={onHide}><EyeOff size={16}/>{t('Hide')}</button>}
   {onDelete&&<button type="button" className="button outline small optional-delete" onClick={onDelete}><Trash2 size={16}/>{t('Delete')}</button>}
  </div>
  <div className="replay-toolbar replay-fields optional-playback-fields">
   {speedOptions&&onSpeedChange?<label>{t('Playback speed')}<select value={step} onChange={e=>onSpeedChange(+e.target.value)}>{speedOptions.map(n=><option key={n} value={n}>{t(n===1440?'1 day per tick':'{n} min per tick',{n})}</option>)}</select></label>:<div><strong>{t('Playback speed')}</strong><p>{t('{n} min per tick',{n:step})}</p></div>}
   <label>{t('Jump to date')}<input type="date" value={day} min="2025-01-01" max={sample?'2025-01-01':'2025-12-31'} disabled={sample} onChange={event=>{
    const raw=event.target.value;
    if(!/^2025-\d{2}-\d{2}$/.test(raw))return;
    const offset=(Date.parse(raw+'T00:00:00Z')-Date.UTC(2025,0,1))/60000;
    if(Number.isFinite(offset)&&offset>=0&&offset<=end)onSeek(offset);
   }}/></label>
  </div>
  <div className="replay-progress"><input aria-label={t('Replay progress')} aria-valuetext={day+' '+minuteClock(current)} type="range" min={0} max={end} value={current} onPointerDown={()=>{drag.current=true;setPreview(position);}} onPointerUp={e=>{drag.current=false;onSeek(+e.currentTarget.value);setPreview(null);}} onPointerCancel={()=>{drag.current=false;setPreview(null);}} onChange={e=>{if(drag.current)setPreview(+e.currentTarget.value);else onSeek(+e.currentTarget.value);}}/><span>{fmt(current/end*100,1)}%</span></div>
 </section>;
}
