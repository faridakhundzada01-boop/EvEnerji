'use client';

import {useEffect,useState} from 'react';
import SiteHeader from '@/components/SiteHeader';
import PlaybackPanel from '@/components/PlaybackPanel';
import {minutesPerDay,replayDays} from '@/lib/replay';
import {useLanguage} from '@/lib/language';

const lastMinute=replayDays*minutesPerDay-1;
const speeds=[1,15,60,1440];

export default function PlaybackPage(){
 const {t}=useLanguage();
 const [position,setPosition]=useState(0),[playing,setPlaying]=useState(false),[speed,setSpeed]=useState(15);
 useEffect(()=>{
  if(!playing)return;
  const timer=window.setInterval(()=>setPosition(minute=>Math.min(lastMinute,minute+speed)),450);
  return ()=>window.clearInterval(timer);
 },[playing,speed]);
 useEffect(()=>{if(position===lastMinute)setPlaying(false);},[position]);
 return <>
  <SiteHeader center={<span className="dash-head-label">{t('Playback')}</span>}/>
  <main id="main" className="wrap standalone-playback">
   <h1 className="sr-only">{t('Playback')}</h1>
   <PlaybackPanel position={position} end={lastMinute} step={speed} playing={playing} loaded sample={false}
    speedOptions={speeds} onSpeedChange={setSpeed}
    onToggle={()=>{if(position===lastMinute)setPosition(0);setPlaying(value=>!value);}}
    onRestart={()=>{setPosition(0);setPlaying(false);}}
    onSeek={minute=>{setPosition(minute);setPlaying(false);}}/>
  </main>
 </>;
}
