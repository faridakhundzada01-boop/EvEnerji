'use client';
import { Area,CartesianGrid,ComposedChart,ReferenceLine,ResponsiveContainer,Tooltip,XAxis,YAxis } from 'recharts';
import {useId} from 'react';
import {useLanguage} from '@/lib/language';
export type ReplayPoint={label:string;value:number};
type Props={points:ReplayPoint[];label:string;color:string;unit:string;limit:number;digits:number;thresholdText?:string};
export default function ReplayChart({points,label,color,unit,limit,digits,thresholdText}:Props){
 const {t,fmt}=useLanguage();
 const fill=useId();
 const high=Math.max(limit,...points.map(point=>point.value),.000001);
 return <div className="replay-chart" role="img" aria-label={t('{utility} chart with a red threshold',{utility:label})}>
 <ResponsiveContainer width="100%" height="100%" minWidth={0}>
 <ComposedChart data={points} margin={{top:13,right:11,bottom:4,left:0}}>
 <defs><linearGradient id={fill} x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor={color} stopOpacity={.23}/><stop offset="100%" stopColor={color} stopOpacity={.025}/></linearGradient></defs>
 <CartesianGrid vertical={false} stroke="#e5ece5" strokeDasharray="3 4"/>
 <XAxis dataKey="label" tick={{fontSize:11,fill:'#52685a'}} minTickGap={20} tickLine={false} axisLine={false}/>
 <YAxis tickFormatter={(n:number)=>fmt(n,digits)} width={49} tickCount={4} tick={{fontSize:10,fill:'#52685a'}} tickLine={false} axisLine={false} domain={[0,high*1.12]}/>
 <Tooltip formatter={(value:number)=>[fmt(value,digits)+' '+unit,label]} labelStyle={{color:'#183d30'}}/>
 <Area dataKey="value" stroke={color} strokeWidth={2} fill={'url(#'+fill+')'} type="linear" dot={points.length===1} isAnimationActive={false}/>
 <ReferenceLine y={limit} stroke="#bb2929" strokeWidth={2} strokeDasharray="5 4" label={thresholdText?{value:thresholdText,position:"insideTopRight",fill:"#942b25",fontSize:11}:undefined} isFront/>
 </ComposedChart>
 </ResponsiveContainer></div>;
}
