import { utilities, type Month, type Profile, type Settings, type Totals, type Utility } from '@/data/evenerji';
import { monthRange } from './storage';
const bounded=(x:number)=>Math.max(0,Math.min(1,x));
export const number = (value:number, digits=1)=>new Intl.NumberFormat('en',{maximumFractionDigits:digits}).format(value);
export function expected(month:Month,p:Profile,s:Settings):Totals {
 const area=p.area/85, people=p.occupants/4;
 return {
  electricity:month.electricity*area**s.elecArea*people**s.elecPeople*(p.medical?s.medicalFactor:1)*(p.office?s.officeFactor:1)*(p.heating==='electric'?s.electricHeat:1),
  gas:month.gas*area**s.gasArea*people**s.gasPeople*(p.heating==='district'?s.districtGas:p.heating==='electric'?s.electricGas:1)*(p.building==='apartment'?s.apartmentGas:1)*(p.region==='Quba'||p.region==='Shaki'||p.region==='Nakhchivan'?s.coolClimate:1)*(1+(p.floors-1)*s.extraFloor),
  water:month.water*area**s.waterArea*people**s.waterPeople
 };
}
function tiers(amount:number,low:number,high:number,prices:number[]) {
 return Math.min(amount,low)*prices[0]+Math.max(0,Math.min(amount,high)-low)*prices[1]+Math.max(0,amount-high)*prices[2];
}
export function bill(entry:Month, history:Month[], s:Settings):Totals {
 const prior=history.filter(row=>row.month.slice(0,4)===entry.month.slice(0,4)&&row.month<entry.month).reduce((sum,row)=>sum+row.gas,0);
 const gas=(x:number)=>tiers(x,s.gasCut1,s.gasCut2,[s.gasLow,s.gasMid,s.gasHigh]);
 return {
  electricity:s.elecFixed+tiers(entry.electricity,s.elecCut1,s.elecCut2,[s.elecLow,s.elecMid,s.elecHigh]),
  gas:gas(prior+entry.gas)-gas(prior),water:entry.water*s.water
 };
}
export function impact(percent:number,s:Settings) {
 const mwh=(percent/100)*s.homes*s.annualPower/1000;
 return {mwh,azn:mwh*1000*s.referencePrice,carbon:mwh*s.carbon};
}
const sum=(rows:Month[],utility:Utility)=>rows.reduce((total,row)=>total+row[utility],0);
export function compare(end:string,count:number,actual:Month[],baseline:Month[],p:Profile,s:Settings,goal:number,matchedHistory:boolean) {
 const months=monthRange(end,count);
 const matched=months.flatMap(month=>{
  const row=actual.find(item=>item.month===month);
  const referenceMonth=matchedHistory?month:`${Number(month.slice(0,4))-1}${month.slice(4)}`;
  const reference=baseline.find(item=>item.month===referenceMonth);
  const adjusted=row?.awayHours?awayAdjusted(row.electricity,row.awayHours,s):null;
  const scored=row&&adjusted?.qualifies&&!adjusted.exceedsMonth?{...row,electricity:adjusted.adjusted}:row;
  if(!scored||!reference)return [];
  const [year,calendarMonth]=month.split('-').map(Number);
  const days=new Date(Date.UTC(year,calendarMonth,0)).getUTCDate();
  const scoredBaseline={...reference,month};
  if(adjusted?.qualifies&&!adjusted.exceedsMonth)scoredBaseline.electricity*=(days-1)/days;
  return [{actual:scored,baseline:scoredBaseline,expected:expected(scoredBaseline,p,s)}];
 });
 if(!matched.length) return null;
 const weights=[s.electricityWeight,s.gasWeight,s.waterWeight];
 const parts=utilities.map((key,i)=>{
  const a=sum(matched.map(row=>row.actual),key), b=sum(matched.map(row=>row.baseline),key);
  const e=matched.reduce((total,row)=>total+row.expected[key],0);
  const progress=b>0?bounded((b-a)/(b*s.progressCap/100)):0;
  const level=a>0?bounded(e/(s.levelDivisor*a)):e>0?1:0;
  const consistency=matched.filter(row=>row.expected[key]>0&&row.actual[key]<=row.expected[key]*(1-goal/100)).length/matched.length;
  const score=(s.progressWeight*progress+s.levelWeight*level+s.consistencyWeight*consistency)/(s.progressWeight+s.levelWeight+s.consistencyWeight);
  return {key,score,weight:weights[i],actual:a,baseline:b,expected:e};
 });
 const score=Math.round(10000*parts.reduce((total,x)=>total+x.score*x.weight,0)/weights.reduce((a,b)=>a+b,0));
 return {score,parts,matched:matched.length};
}
export function awayAdjusted(total:number,hours:number[],s:Settings) {
 let longest=0, consecutive=0;
 for(let hour=s.awayStart;hour<s.awayEnd;hour++){
  consecutive=hours[hour]<=s.baseLoad?consecutive+1:0;
  longest=Math.max(longest,consecutive);
 }
 const qualifies=longest>=s.awayMin;
 const usage=hours.reduce((sum,hour)=>sum+hour,0);
 return { qualifies, longest, outsideRange:longest>s.awayMax, exceedsMonth:usage>total+1e-8, adjusted:Math.round(Math.max(0,total-usage)*1000)/1000 };
}


