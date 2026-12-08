'use client';
import {Bar,BarChart,CartesianGrid,Line,LineChart,ReferenceDot,ResponsiveContainer,Tooltip,XAxis,YAxis} from 'recharts';
import {useState} from 'react';
import {useLanguage} from '@/lib/language';

type Activity={label:string;temperature:number;occupied:number;alarms:number;date:string};
type Counts={label:string;high:number;warning:number};
export default function RiskCharts({counts,activity}:{counts:Counts[];activity:Activity[]}){
 const {t,fmt}=useLanguage();
 const [view,setView]=useState<'temperature'|'occupied'>('temperature');
 const temperature=view==='temperature',unit=temperature?' °C':'%';
 const flagged=activity.filter(row=>row.alarms>0);
 const labels=new Map(activity.map(row=>[row.date,row.label]));
 return <div className="alarm-charts">
  <figure className="panel alarm-chart-card">
   <figcaption>{t('Incidents by month')}</figcaption>
   <div className="alarm-legend"><span className="alarm-high">{t('High priority')}</span><span className="alarm-warn">{t('Warning')}</span></div>
   <div className="alarm-chart"><ResponsiveContainer width="100%" height="100%">
    <BarChart data={counts} margin={{top:8,right:5,left:-26,bottom:0}}><CartesianGrid vertical={false} stroke="#e1e9e1" strokeDasharray="3 4"/><XAxis dataKey="label" minTickGap={10} tick={{fontSize:11,fill:'#506358'}} tickLine={false} axisLine={false}/><YAxis allowDecimals={false} domain={[0,Math.max(1,...counts.map(row=>row.high+row.warning))]} tick={{fontSize:11,fill:'#506358'}} tickLine={false} axisLine={false}/><Tooltip/><Bar dataKey="high" name={t('High priority')} stackId="events" fill="#ab4030" isAnimationActive={false} maxBarSize={30}/><Bar dataKey="warning" name={t('Warning')} stackId="events" fill="#bd792c" isAnimationActive={false} maxBarSize={30}/></BarChart>
   </ResponsiveContainer></div>
  </figure>
  <figure className="panel alarm-chart-card">
   <figcaption><span className="segmented" aria-label={t('Chart mode')}><button type="button" aria-pressed={temperature} onClick={()=>setView('temperature')}>{t('Outdoor temperature')}</button><button type="button" aria-pressed={!temperature} onClick={()=>setView('occupied')}>{t('Home occupancy')}</button></span></figcaption>
   <div className="alarm-legend"><span className="alarm-temp">{t(temperature?'Daily mean':'Share of elapsed day')} ·{unit}</span><span className="alarm-high">{t('Incident started')}</span></div>
   <div className="alarm-chart"><ResponsiveContainer width="100%" height="100%">
    <LineChart data={activity} margin={{top:8,right:8,left:-20,bottom:0}}><CartesianGrid vertical={false} stroke="#e1e9e1" strokeDasharray="3 4"/><XAxis dataKey="date" minTickGap={22} tick={{fontSize:11,fill:'#506358'}} tickLine={false} axisLine={false} tickFormatter={date=>labels.get(date)??date}/><YAxis domain={temperature?['auto','auto']:[0,100]} tick={{fontSize:11,fill:'#506358'}} tickLine={false} axisLine={false}/><Tooltip labelFormatter={date=>labels.get(date)??date} formatter={(value:number)=>[fmt(value,1)+unit,t(temperature?'Daily mean':'Home occupancy')]}/><Line dataKey={view} stroke="#33725b" strokeWidth={2} dot={activity.length===1} isAnimationActive={false}/>{flagged.map(row=><ReferenceDot key={row.date} x={row.date} y={row[view]} r={5} fill="#ab4030" stroke="#fff" strokeWidth={1.5}/>)}</LineChart>
   </ResponsiveContainer></div>
  </figure>
 </div>;
}
