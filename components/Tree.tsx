'use client';
import { useId } from 'react';
import { motion, type MotionValue, useReducedMotion, useTransform } from 'framer-motion';
const lobes = [[411,208,79,48],[461,169,86,60],[526,145,101,67],[589,174,94,66],[639,224,76,48],[463,228,108,56],[560,218,113,67],[587,257,82,45],[424,260,77,41],[515,187,126,48]];
const leaves = Array.from({length:92},(_,i)=>{const t=i*2.39996;const r=Math.sqrt((i+.5)/92);return [520+Math.cos(t)*r*171,201+Math.sin(t)*r*92, i*137%360, 3+i%6]});
export default function Tree({progress,season=0}:{progress:MotionValue<number>;season?:number}){
 const id=useId();
 const reduced=useReducedMotion();
 const phase=useTransform(progress,value=>Math.min(1,season+value*(1-season)*.65));
 const canopy=useTransform(phase,[0,.22,.62,1],[1,1,.61,0]);
 const dry=useTransform(phase,[0,.32,.75,1],[0,0,.72,1]);
 const grow=useTransform(phase,[0,.4,1],[1,1.035,1]);
 return <svg className="tree-art" viewBox="0 0 800 565" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of a spreading tree and a small home in the foothills">
  <defs>
   <linearGradient id={id+"-sky"} x2="0" y2="1"><stop stopColor="#edf5e6"/><stop offset="1" stopColor="#eaf1dc"/></linearGradient>
   <linearGradient id={id+"-trunk"}><stop stopColor="#4a4d32"/><stop offset="1" stopColor="#73744a"/></linearGradient>
   <pattern id={id+"-paper"} width="17" height="17" patternUnits="userSpaceOnUse"><path d="M2 4h1m10 8h1M7 16h1" stroke="#31513a" opacity=".2" strokeWidth=".65"/></pattern>
  </defs>
  <path fill={'url(#'+id+'-sky)'} d="M0 0h800v565H0z"/>
  <circle cx="661" cy="117" r="48" fill="#f3df96" opacity=".85"/>
  <g fill="none" stroke="#708367" opacity=".58" strokeWidth="2" strokeLinecap="round"><path d="M151 151q7-9 14 0 7-9 14 0m19-28q5-6 10 0 5-6 10 0m483 67q6-8 12 0 6-8 12 0"/></g>
  <path fill="#d1dfc6" d="M0 345q107-92 193-57t174 22q106-86 206-49t227 1v303H0z"/>
  <path fill="#b6cba9" d="M0 393q112-92 235-43t239 17q182-90 326-19v217H0z"/>
  <path fill="#9bb790" d="M0 440q135-53 275-19t249-34q130-65 276-20v198H0z"/>
  <path fill="#789b72" d="M0 491q123-39 280-11t271-41q116-56 249-34v160H0z"/>
  <path fill="#628864" d="M0 527q162-15 285 0t237-31q171-66 278-48v117H0z"/>
  <path d="M263 565q75-54 134-87" fill="none" stroke="#dce4b8" strokeWidth="15" opacity=".73"/>
  <path d="M0 0h800v565H0z" fill={'url(#'+id+'-paper)'}/>
  <motion.path style={{opacity:reduced?season:dry}} d="M0 0h800v565H0z" fill="#bd8a56" opacity=".8"/>
  <g transform="translate(309 434)"><path d="M0 12 24-6l28 18v24H0z" fill="#f5edcc"/><path d="m-4 15 28-24 31 24" fill="none" stroke="#755b42" strokeWidth="5"/><path d="M20 36V22h11v14M6 20h8v8H6m30-8h8v8h-8" fill="#6d826c"/></g>
  <motion.g style={{scale:reduced?1:grow,transformOrigin:'523px 470px'}}>
   <ellipse cx="536" cy="468" rx="105" ry="14" fill="#476c49" opacity=".35"/>
   <path d="M480 469c24-12 28-25 32-55 4-27 5-59 1-83-7-28-25-48-47-63l3-7c27 13 46 30 56 50 8-20 14-41 14-69l9-1c4 28 0 51-5 74 17-17 42-32 71-39l4 8c-32 15-53 30-64 53-12 27-13 65-6 100 3 16 14 24 31 32z" fill={'url(#'+id+'-trunk)'}/>
   <path d="M524 448q13-44 10-97m-15-4q-12-36-39-57m62 55q17-30 46-43" fill="none" stroke="#a3a071" strokeWidth="2" opacity=".65"/>
   <g fill="none" stroke="#5f6242" strokeLinecap="round"><path d="M529 332q-16-73-88-111m95 104q-8-77 18-141m-14 145q30-70 83-103m-121 56q-9-44-32-65m107 60q20-11 50-11" strokeWidth="7"/><path d="M456 234l-35-1m131-40 25-19m30 66 31-5m-172-12-4-21m65 71-17-43" strokeWidth="3.5"/></g>
   <motion.g style={{opacity:reduced?1-season:canopy}}>{lobes.map(([cx,cy,rx,ry],i)=><ellipse key={i} {...{cx,cy,rx,ry}} fill={['#426e48','#537d4d','#6c9052','#57834d','#366b48','#527e49','#628b50','#3e7048','#487849','#779b5a'][i]}/>)}{leaves.map(([x,y,rot,r],i)=><ellipse key={i} cx={x} cy={y} rx={r} ry={r*.36} transform={`rotate(${rot} ${x} ${y})`} fill={i%3===0?'#dbdf9d':'#b0c67a'} opacity={i%3===0?.8:.53}/>)}</motion.g>
  </motion.g>
  <g stroke="#deebbd" strokeWidth="2" opacity=".7" fill="none" strokeLinecap="round">{[[82,473],[152,501],[226,453],[429,505],[670,455],[729,509],[604,522]].map(([x,y])=><path key={x} d={`M${x} ${y}q-5-9-9-10m9 10q0-12 4-15m-4 15q6-8 11-9`}/>)}</g>
 </svg>;
}

