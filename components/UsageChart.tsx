'use client';
import { useLanguage } from '@/lib/language';
import { Area, CartesianGrid, ComposedChart, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
export type ChartRow={label:string;actual:number|null;baseline:number|null};
export default function UsageChart({rows,unit}:{rows:ChartRow[];unit:string}){
 const {t}=useLanguage();
 return <div className="chart" role="img" aria-label={t("Monthly usage chart in {unit}. The values are also available as a table.",{unit})}>
 <ResponsiveContainer width="100%" height="100%"><ComposedChart data={rows} margin={{top:12,right:16,bottom:5,left:-15}}><defs><linearGradient id="usage-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#8bbd8c" stopOpacity={.42}/><stop offset="100%" stopColor="#8bbd8c" stopOpacity={.04}/></linearGradient></defs><CartesianGrid vertical={false} stroke="#e7ebe5" strokeDasharray="4 5"/><XAxis dataKey="label" axisLine={false} tickLine={false} tick={{fill:'#68776c',fontSize:12}} minTickGap={16}/><YAxis axisLine={false} tickLine={false} tick={{fill:'#68776c',fontSize:12}}/><Tooltip labelStyle={{color:'#173a2c'}} formatter={(value:number,name:string)=>[`${value} ${unit}`,name==='actual'?t("Usage"):t("Baseline")]}/><Area type="monotone" dataKey="actual" stroke="#2e744c" strokeWidth={3} fill="url(#usage-fill)" dot={{r:3,fill:'#297247',strokeWidth:0}} isAnimationActive={false}/><Line type="monotone" stroke="#8a958d" strokeDasharray="5 5" dataKey="baseline" dot={false} strokeWidth={2} isAnimationActive={false}/></ComposedChart></ResponsiveContainer></div>;
}
