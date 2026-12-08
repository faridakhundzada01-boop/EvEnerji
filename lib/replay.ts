export type Metric = 'electricity'|'gas'|'water';
export type Trio = [number,number,number];
export type Daily = [date:string,temperature:number,away:number,electricity:number,gas:number,water:number];
export type Minute = [temperature:number,home:number,away:number,electricity:number,gas:number,water:number,anomaly?:number];
export type RiskEvent = {label:string;start:number;end:number};
export type Replay = { daily:Daily[]; instant:Trio; dailyLimits:Trio[]; totals:Trio;monthly:Trio[]; anomalies:string[]; rows:number;minutes:number;riskEvents:RiskEvent[];occupiedMinutes:number[] };
export const metrics = [
 {key:'electricity',label:'Electricity',unit:'kWh',color:'#246e48'},
 {key:'gas',label:'Gas',unit:'m³',color:'#a65325'},
 {key:'water',label:'Water',unit:'L',color:'#27729d'}
] as const;
export const minutesPerDay=1440;
const dayMillis=86400000;
const start=Date.UTC(2025,0,1);
export const replayDays=365;
export const dateFor=(day:number)=>new Date(start+day*dayMillis).toISOString().slice(0,10);
export const minuteClock=(minute:number)=>String(Math.floor(minute%1440/60)).padStart(2,'0')+':'+String(minute%60).padStart(2,'0');
export const monthOf=(day:number)=>new Date(start+day*dayMillis).getUTCMonth();
const offsets=Array.from({length:12},(_,month)=>Math.round((Date.UTC(2025,month,1)-start)/dayMillis));
export const offsetFor=(month:number)=>offsets[month]*minutesPerDay;
const files=new Map<string,Promise<unknown>>();
function load<T>(name:string):Promise<T>{
 const cached=files.get(name);
 if(cached)return cached as Promise<T>;
 const request=fetch('/replay/'+name).then(r=>{if(!r.ok)throw Error('Replay file unavailable');return r.json();}).catch(error=>{files.delete(name);throw error;});
 files.set(name,request);
 return request as Promise<T>;
}
export const loadReplay=()=>load<Replay>('2025.json');
export const loadMinutes=(month:number)=>load<Minute[]>('2025-'+String(month+1).padStart(2,'0')+'.json');

