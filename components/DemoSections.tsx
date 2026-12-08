'use client';
import dynamic from 'next/dynamic';
import {useState} from 'react';
import {BarChart3,Droplets,Flame,Leaf,Trophy,Zap} from 'lucide-react';
import {locales,useLanguage} from '@/lib/language';
import type {demoRollup} from '@/lib/demo-rollup';
import {metrics} from '@/lib/replay';

export const demoTabs=['Overview','Usage','Ranking','Impact','Settings','Risk Alarm'] as const;
export type DemoTab=typeof demoTabs[number];
const Chart=dynamic(()=>import('./UsageChart'),{ssr:false});
const icons=[Zap,Flame,Droplets];
export default function DemoSections({tab,report}:{tab:DemoTab;report:ReturnType<typeof demoRollup>}){
 const {t,fmt,language}=useLanguage();
 const [utility,setUtility]=useState(0);
 const dateFmt=new Intl.DateTimeFormat(locales[language],{month:'short',day:'numeric',timeZone:'UTC'});
 const chartRows=report.days.slice(-30).map(row=>({label:dateFmt.format(new Date(row.label+'T00:00:00Z')),actual:+row.actual[utility].toFixed(3),baseline:+row.baseline[utility].toFixed(3)}));
 if(tab==='Ranking')return <section className="panel dash-panel demo-rank"><Trophy size={24}/><h2>{t('Replay score')}</h2><p className="muted">{t('A synthetic score compares consumption so far with a typical day for each month. It updates with the replay.')}</p><p className="large-number">{fmt(report.score,0)} <small>/ 10,000</small></p>{metrics.map((item,i)=><div className="demo-score-row" key={item.key}><strong>{t(item.label)}</strong><progress value={report.parts[i]} max={1} aria-label={t(item.label)}/><span>{fmt(report.parts[i]*100,1)}%</span></div>)}</section>;
 if(tab==='Impact')return <section className="panel dash-panel"><Leaf size={24}/><h2>{t('Impact so far')}</h2><p className="muted">{t('Positive values are below the synthetic reference. Negative values show extra consumption.')}</p><div className="impact-grid">{[[report.delta,'kWh',3],[report.azn,'AZN',2],[report.co2,'tCO₂',4]].map(([value,unit,precision])=><article key={unit}><strong>{fmt(+value,+precision)}</strong><span>{unit}</span></article>)}</div><div className="demo-score-row"><strong>{t('Electricity')}</strong><progress value={report.total[0]} max={Math.max(1,report.total[0],report.expected[0])} aria-label={t('Electricity')}/><span>{fmt(report.total[0],3)} kWh</span></div></section>;
 if(tab!=='Overview'&&tab!=='Usage')return null;
 return <>
  <div className="utility-grid demo-rollup">{metrics.map((item,i)=>{const Icon=icons[i];return <article className="panel utility" key={item.key}><div className="utility-top"><Icon color={item.color} size={21}/><h2>{t(item.label)}</h2></div><p className="utility-value">{fmt(report.total[i],3)} <span>{item.unit}</span></p><div className="utility-foot">{t('Synthetic reference')}: {fmt(report.expected[i],3)} {item.unit}</div></article>;})}</div>
  <section className="panel dash-panel"><div className="panel-head"><div><h2>{t('Replay usage over time')}</h2><p className="muted">{t('Last 30 days through the simulated clock.')}</p></div><div className="segmented" aria-label={t('Chart utility')}>{metrics.map((item,i)=><button type="button" key={item.key} aria-pressed={utility===i} onClick={()=>setUtility(i)}>{t(item.label)}</button>)}</div></div><Chart rows={chartRows} unit={metrics[utility].unit}/></section>
  {tab==='Usage'&&<section className="panel dash-panel"><div className="panel-head"><h2>{t('Monthly replay totals')}</h2><BarChart3 size={19}/></div><table><thead><tr><th>{t('Month')}</th>{metrics.map(item=><th key={item.key}>{t(item.label)} ({item.unit})</th>)}</tr></thead><tbody>{report.months.map(row=><tr key={row.label}><th>{row.label}</th>{row.actual.map((value,i)=><td key={i}>{fmt(value,3)}</td>)}</tr>)}</tbody></table></section>}
 </>;
}
