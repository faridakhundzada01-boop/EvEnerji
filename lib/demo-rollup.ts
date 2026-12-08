import {minutesPerDay,metrics,type Replay,type Trio,type Minute} from './replay';
export const zero=():Trio=>[0,0,0];
export type Period={label:string;actual:Trio;baseline:Trio};
const powerPrice=.091,carbonFactor=.4066;
export function demoRollup(replay:Replay,position:number,today:Trio){
 const day=Math.floor(position/minutesPerDay), fraction=(position%minutesPerDay+1)/minutesPerDay;
 const typical=Array.from({length:12},(_,month)=>metrics.map((_,i)=>{
  const days=replay.daily.filter(row=>!row[2]&&+row[0].slice(5,7)===month+1);
  const values=days.map(row=>Number(row[i+3])).sort((a,b)=>a-b);
  return values[Math.floor(values.length/2)]??0;
 }) as Trio);
 const total=zero(),expected=zero(), records=new Map<string,Period>();
 const days=replay.daily.slice(0,day+1).map((row,i)=>{
  const label=row[0],month=label.slice(0,7),actual=i===day?today:row.slice(3,6) as Trio;
  const baseline=typical[+label.slice(5,7)-1].map(value=>value*(i===day?fraction:1)) as Trio;
  const period=records.get(month)??{label:month,actual:zero(),baseline:zero()};
  metrics.forEach((_,k)=>{period.actual[k]+=actual[k];period.baseline[k]+=baseline[k];total[k]+=actual[k];expected[k]+=baseline[k];});
  records.set(month,period);
  return {label,actual,baseline};
 });
 const weights=[.35,.30,.35];
 const parts=metrics.map((_,i)=>expected[i]>0?Math.max(0,Math.min(1,.5+(expected[i]-total[i])/expected[i]*2.5)):0);
 const score=Math.round(parts.reduce((n,value,i)=>n+value*weights[i],0)*10000);
 const delta=expected[0]-total[0];
 return {total,expected,days,months:[...records.values()],score,parts,delta,azn:delta*powerPrice,co2:delta*carbonFactor/1000};
}
export type Delivery='message'|'call';
export type ConsumptionAlert={meter:number;value:number;limit:number;position:number;delivery:Delivery};
export function scanAlerts(readings:Minute[],start:number,from:number,through:number,limits:Trio,delivery:Delivery,seen:Set<string>){
 const found:ConsumptionAlert[]=[];
 for(let index=Math.max(from,start);index<=Math.min(through,start+readings.length-1);index++){
  const sample=readings[index-start];
  metrics.forEach((_,meter)=>{
   const key=Math.floor(index/minutesPerDay)+':'+meter, value=Number(sample[meter+3]),limit=limits[meter];
   if(value>limit&&!seen.has(key)){seen.add(key);found.push({meter,value,limit,position:index,delivery});}
  });
 }
 return found;
}

