'use client';
import dynamic from 'next/dynamic';
import {useRef,useState} from 'react';
import {Bot, X} from 'lucide-react';
import {useLanguage} from '@/lib/language';
const Evo=dynamic(()=>import('./Evo'),{ssr:false});
export default function EvoLauncher(){
 const {t}=useLanguage();
 const [open,setOpen]=useState(false),[loaded,setLoaded]=useState(false);
 const toggle=useRef<HTMLButtonElement>(null);
 function close(){setOpen(false);toggle.current?.focus();}
 return <div className="evo-dock">
 {loaded&&<Evo open={open} close={close}/>}
 <button ref={toggle} type="button" className="evo-launch" aria-expanded={open} aria-controls={loaded?'evo-panel':undefined} onClick={()=>{setLoaded(true);setOpen(value=>!value);}}>
 {open?<X size={22}/>:<Bot size={23}/>} <span>{open?t('Close Evo'):'Evo'}</span></button>
 </div>;
}
