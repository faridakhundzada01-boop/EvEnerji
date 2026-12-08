'use client';
import {useEffect,useRef,useState} from 'react';
import {Search,X} from 'lucide-react';
import {createPortal} from 'react-dom';
import {useLanguage} from '@/lib/language';

const pages=[
 ['Our story','The energy story','/#story','solar grid power electricity water energy hekayə enerji elektrik hikoya suv hikâye'],
 ['How it works','Your household coach','/#households','help guide coach bələdçi maslahat rehber'],
 ['Household profile','Household details','/onboarding/','signup sign up profile name setup home profil qeydiyyat kayıt ro‘yxat'],
 ['Dashboard','Household overview','/dashboard/','energy electricity gas water elektrik gaz qaz su suv'],
 ['Log usage','Monthly records','/dashboard/#usage','bills readings baseline electricity gas water hesab fatura hisob ölçüm sayğac'],
 ['Risk & alarms','Alarm control','/dashboard/#risk','risk alarm incident warning anomaly leak fault təhlükə xəbərdarlıq xavf ogohlantirish uyarı sızıntı'],
 ['Ranking','Household score','/dashboard/#ranking','leaderboard points rank score bal ball puan'],
 ['Community impact','Annual electricity savings','/dashboard/#impact','co2 carbon savings qənaət tejam tasarruf'],
 ['Settings','Model settings','/dashboard/#settings','tariffs electricity gas water price thresholds tarif qiymət narx fiyat hədd eşik'],
 ['Playback','Playback controls','/playback/','clock timeline speed calendar date time clock təqvim saat vaqt vaqt jadvali takvim zaman'],
 ['Live demo','2025 dataset and live meters','/demo/','simulation replay charts threshold csv electricity gas water demo simulyasiya simulyatsiya simülasyon məlumat verilər veri ma’lumot qrafik grafik'],
] as const;
function normalize(value:string){
 return value.toLowerCase().normalize('NFKD').replace(/\p{M}/gu,'').replace(/ə/g,'e').replace(/ı/g,'i').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
}

export default function SiteSearch({onOpenChange}:{onOpenChange:(open:boolean)=>void}){
 const {t}=useLanguage();
 const [query,setQuery]=useState('');
 const [mounted,setMounted]=useState(false);
 useEffect(()=>setMounted(true),[]);
 const dialog=useRef<HTMLDialogElement>(null);
 const trigger=useRef<HTMLButtonElement>(null);
 const field=useRef<HTMLInputElement>(null);
 const resultList=useRef<HTMLUListElement>(null);
 const terms=normalize(query).split(' ').filter(Boolean);
 const results=pages.map(([title,description,href,aliases])=>{
  const name=t(title),detail=t(description);
  const primary=normalize(name+' '+detail);
  const text=primary+' '+normalize(title+' '+description+' '+aliases);
  return {name,detail,href,score:terms.every(term=>text.includes(term))?terms.filter(term=>primary.includes(term)).length:-1};
 }).filter(item=>item.score>=0).sort((a,b)=>b.score-a.score);

 function open(){
  if(!dialog.current?.open){
   setQuery('');
   onOpenChange(true);
   dialog.current?.showModal();
  }
  field.current?.focus();
 }
 useEffect(()=>{
  function onKey(e:KeyboardEvent){
   if(!(e.ctrlKey||e.metaKey)||e.key.toLowerCase()!=='k'||e.repeat)return;
   e.preventDefault();
   open();
  }
  window.addEventListener('keydown',onKey);
  return ()=>window.removeEventListener('keydown',onKey);
 },[onOpenChange]);
 return <>
  <button ref={trigger} type="button" className="site-search-trigger" aria-label={t('Search EvEnerji')} aria-haspopup="dialog" onClick={open}><Search size={17} aria-hidden="true"/><span>{t('Search')}</span></button>
  {mounted&&createPortal(<dialog ref={dialog} className="site-search-dialog" aria-labelledby="site-search-title" onKeyDown={e=>{if(e.key==="Escape"){e.preventDefault();dialog.current?.close();}}} onClose={()=>{onOpenChange(false);trigger.current?.focus({preventScroll:true});}} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close();}}>
   <div className="site-search-content">
    <div className="site-search-heading"><h2 id="site-search-title">{t('Search EvEnerji')}</h2><button type="button" className="site-search-close" aria-label={t('Close search')} onClick={()=>dialog.current?.close()}><X size={20} aria-hidden="true"/></button></div>
    <form role="search" onSubmit={e=>{e.preventDefault();resultList.current?.querySelector('a')?.click();}}>
     <label htmlFor="site-search-input" className="sr-only">{t('Search pages and sections')}</label>
     <div className="site-search-field"><Search size={18} aria-hidden="true"/><input id="site-search-input" ref={field} type="search" autoComplete="off" placeholder={t('Search pages and sections')} value={query} onChange={e=>setQuery(e.target.value)} onKeyDown={e=>{if(e.key==='ArrowDown'){e.preventDefault();resultList.current?.querySelector('a')?.focus();}}}/></div>
    </form>
    <p className="site-search-status" role="status">{terms.length?t('{count} results',{count:results.length}):t('Browse pages and sections')}</p>
    {results.length?<ul ref={resultList} className="site-search-results" onKeyDown={e=>{
     if(e.key!=='ArrowDown'&&e.key!=='ArrowUp')return;
     const links=Array.from(resultList.current?.querySelectorAll('a')??[]);
     const index=links.indexOf(document.activeElement as HTMLAnchorElement);
     if(index<0)return;
     e.preventDefault();
     if(index===0&&e.key==='ArrowUp')field.current?.focus();
     else links[index+(e.key==='ArrowDown'?1:-1)]?.focus();
    }}>{results.map(item=><li key={item.href}><a href={item.href} onClick={()=>dialog.current?.close()}><strong>{item.name}</strong><small>{item.detail}</small></a></li>)}</ul>:<p className="site-search-empty">{t('No matching pages. Try another search.')}</p>}
   </div>
  </dialog>,document.body)}
 </>;
}


