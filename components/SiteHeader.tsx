'use client';
import {useEffect,useState,type ReactNode} from 'react';
import {ChevronDown} from 'lucide-react';
import Brand from './Brand';
import LanguageSelect from './LanguageSelect';
import SiteSearch from './SiteSearch';
import {useLanguage} from '@/lib/language';

export default function SiteHeader({children,center}:{children?:ReactNode;center?:ReactNode}){
 const {t}=useLanguage();
 const [hidden,setHidden]=useState(false);
 const [searching,setSearching]=useState(false);
 useEffect(()=>{
  let lastY=Math.max(0,window.scrollY);
  function onScroll(){
   const y=Math.max(0,window.scrollY);
   if(y<=80){setHidden(false);lastY=y;return;}
   if(Math.abs(y-lastY)<8)return;
   setHidden(y>lastY);
   lastY=y;
  }
  function onPointer(e:PointerEvent){
   if(e.pointerType==='mouse'&&e.clientY<22)setHidden(false);
  }
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('pointermove',onPointer,{passive:true});
  return ()=>{window.removeEventListener('scroll',onScroll);window.removeEventListener('pointermove',onPointer);};
 },[]);
 return <header className="top site-header" data-hidden={hidden&&!searching} onFocusCapture={()=>setHidden(false)}>
  {hidden&&!searching&&<button className="header-reveal" type="button" aria-label={t('Show navigation')} onPointerEnter={e=>{if(e.pointerType==='mouse')setHidden(false);}} onClick={()=>setHidden(false)}><ChevronDown size={16} aria-hidden="true"/></button>}
  <div className="wrap top-inner site-header-bar">
   <Brand/>{center}
   <div className="header-actions">{children}<SiteSearch onOpenChange={setSearching}/><LanguageSelect/></div>
  </div>
 </header>;
}
