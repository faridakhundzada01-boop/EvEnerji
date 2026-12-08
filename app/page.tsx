'use client';
import { useLanguage } from '@/lib/language';
import Link from 'next/link';
import { useRef } from 'react';
import { motion, useReducedMotion, useScroll } from 'framer-motion';
import { ArrowUpRight, Droplets, Flame, Globe2, Leaf, Zap } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import Brand from '@/components/Brand';
import Tree from '@/components/Tree';
import { stats, waterShares } from '@/data/evenerji';

const intro = [
 {value:stats.electricity.value,unit:'million kWh',label:'Household electricity in Azerbaijan · 2025',icon:Zap},
 {value:stats.yearlyHome.value,unit:'kWh / year',label:'Average electricity use per home',icon:Flame},
 {value:stats.carbon.value,unit:'tCO₂ / MWh',label:'Estimated grid emissions factor',icon:Leaf}
];
export default function Home(){
 const {t,fmt}=useLanguage();
 const story=useRef<HTMLElement>(null);
 const {scrollYProgress}=useScroll({target:story,offset:['start start','end end']});
 const reduce=useReducedMotion();
 const reveal=reduce?{}:{initial:{opacity:.65,y:15},whileInView:{opacity:1,y:0},viewport:{once:true,amount:.15},transition:{duration:.55}};
 return <>
  <SiteHeader center={<nav aria-label={t("Main navigation")}><a href="#story">{t("Our story")}</a><a href="#households">{t("How it works")}</a></nav>}><Link className="text-link top-demo-link" href="/demo/">{t("Live demo")}</Link><Link className="button small outline" href="/dashboard/">{t("Dashboard")}</Link></SiteHeader>
  <main id="main" ref={story}>
   <section className="hero">
    <div className="hero-frame wrap">
     <div className="hero-copy">
       <div className="eyebrow pill"><span/> {t("AZERBAIJAN HOUSEHOLD PILOT")}</div>
       <h1>{t("Small habits.")}<br/><em>{t("Big impact.")}</em></h1>
       <p>{t("Understand your home’s electricity, gas and water use. Build better habits today and grow a greener tomorrow.")}</p>
       <div className="hero-actions"><Link href="/onboarding/" className="button primary">{t("Start your household journey")} <ArrowUpRight size={17}/></Link><Link className="text-link" href="/demo/">{t("Live demo")}</Link></div>
     </div>
     <div className="hero-landscape"><Tree progress={scrollYProgress}/><div className="scene-tag"><Leaf size={15}/> {t("A greener home begins here")}</div></div>
    </div>
   </section>
   <section id="story" className="stats-section wrap" aria-labelledby="energy-title">
    <motion.div {...reveal} className="section-intro"><span className="eyebrow"><span/> {t("THE ENERGY STORY")}</span><h2 id="energy-title">{t("Every home is part of the bigger picture.")}</h2><p>{t("Energy powers daily life across the world. In Azerbaijan, the electricity we use at home adds up.")}</p></motion.div>
    <div className="stats-grid">{intro.map(({value,unit,label,icon:Icon})=><motion.article {...reveal} className="stat" key={label}><div className="stat-icon"><Icon size={21}/></div><div className="stat-value">{fmt(value,4)} <span>{t(unit)}</span></div><p>{t(label)}</p></motion.article>)}</div>
    <details className="source-note"><summary>{t("About these figures")}</summary><p>{t("The pilot brief lists about {monthly} kWh per home per month and a reference price of {price} AZN/kWh. These figures are unverified and separate from the billing tiers.",{monthly:fmt(stats.monthlyHome.value,2),price:fmt(stats.impactPrice.value,3)})}</p></details>
   </section>
   <section className="water-section">
    <motion.div className="wrap split" {...reveal}><div><span className="eyebrow"><Droplets size={15}/> {t("THE WATER STORY")}</span><h2>{t("Every drop has a home.")}</h2><p>{t("The pilot estimates average use at 116 litres a day and renewable water availability at 3,529 m³ per person per year. Both figures are unverified.")}</p><img className="water-landscape" src="/forest-stream.webp" width="1050" height="700" loading="lazy" alt=""/></div>
    <figure className="water-chart"><figcaption>{t("Water shares in the pilot brief")}</figcaption><p>{t("The brief does not label the categories. The final row shows the remainder.")}</p>{waterShares.map((s,i)=><div className="bar-row" key={s.label}><span>{i===5?t("Unlisted share"):t("Share {n}",{n:i+1})}</span><div><motion.i initial={reduce?false:{scaleX:0}} whileInView={{scaleX:1}} viewport={{once:true}} style={{width:`${s.value*2}%`,opacity:1-i*.10}}/></div><b>{fmt(s.value,1)}%</b></div>)}</figure></motion.div>
   </section>
   <section className="earth-section"><motion.div {...reveal} className="wrap split"><div><span className="eyebrow"><Globe2 size={15}/> {t("WHEN RESOURCES RUN LOW")}</span><h2>{t("A home feels the change first.")}</h2><p>{t("When water runs short or energy is unreliable, everyday routines get harder. Rivers, soils and trees feel the pressure too. The habits we build at home are one place to start.")}</p></div><div className="season-scene dry-scene"><Tree progress={scrollYProgress} season={1}/></div></motion.div></section>
   <section id="households" className="wrap how"><div className="section-intro"><span className="eyebrow"><span/> {t("YOUR HOUSEHOLD COACH")}</span><h2>{t("Make your next bill a little lighter.")}</h2><p>{t("Set up your home, log your monthly usage and see your progress against a baseline that accounts for your household.")}</p><Link href="/onboarding/" className="button primary">{t("Start your household journey")} <ArrowUpRight size={17}/></Link></div></section>
  </main>
  <footer className="footer"><div className="wrap"><Brand/><span>{t("Household utility coach · Azerbaijan pilot")}</span><Link href="/dashboard/">{t("Open dashboard")}</Link></div></footer>
 </>;
}


