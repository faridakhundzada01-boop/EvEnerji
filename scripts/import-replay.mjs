import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';

const [dailyFile,minuteFile]=process.argv.slice(2);
if (!dailyFile||!minuteFile) throw Error('Usage: node scripts/import-replay.mjs <daily.csv> <minute.csv>');
const out=new URL('../public/replay/',import.meta.url);
mkdirSync(out,{recursive:true});
const read=(path,header)=>{
 const [first,...lines]=readFileSync(path,'utf8').trimEnd().split(/\r?\n/);
 if(first.replace(/^\uFEFF/,'')!==header)throw Error('Unexpected columns in '+path);
 return lines.map(line=>line.split(','));
};
const clean=(v)=>{if(!v.trim()||!Number.isFinite(+v))throw Error('Invalid numeric field '+v);return +v;};
const start=Date.UTC(2025,0,1);
const date=(index)=>new Date(start+index*86400000).toISOString().slice(0,10);
const monthOf=(index)=>+date(index).slice(5,7)-1;
const daily=read(dailyFile,'date,avg_temp_C,away_day,electricity_kWh,gas_m3,water_L').map(([d,temp,away,e,g,w],index)=>{
 if(d!==date(index))throw Error('Daily index mismatch '+d);
 return [d,clean(temp),clean(away),clean(e),clean(g),clean(w)];
});
const shards=Array.from({length:12},()=>[]);
const anomalies=[];
const riskEvents=[];
const occupiedMinutes=Array(365).fill(0);
let previousEvent;
const values=[[],[],[]];
const daySums=Array.from({length:365},()=>[0,0,0]);
read(minuteFile,'timestamp,outdoor_temp_C,anyone_home,away_day,electricity_kWh,gas_m3,water_L,anomaly_label').forEach(([stamp,temp,home,away,e,g,w,label],index)=>{
 const day=Math.floor(index/1440), minute=index%1440;
 const clock=String(Math.floor(minute/60)).padStart(2,'0')+':'+String(minute%60).padStart(2,'0');
 if(stamp!==date(day)+' '+clock||!daily[day])throw Error('Minute index mismatch '+stamp);
 const row=[clean(temp),clean(home),clean(away),clean(e),clean(g),clean(w)];
 if(row.slice(3).some(v=>v<0)||![0,1].includes(row[1])||![0,1].includes(row[2]))throw Error('Invalid minute reading '+stamp);
 if(label){if(!anomalies.includes(label))anomalies.push(label);row.push(anomalies.indexOf(label)+1);}
 shards[monthOf(day)].push(row);
 occupiedMinutes[day]+=row[1];
 if(label){
  if(previousEvent?.label===label&&previousEvent.end===index-1)previousEvent.end=index;
  else{previousEvent={label,start:index,end:index};riskEvents.push(previousEvent);}
 }
 row.slice(3,6).forEach((v,i)=>{if(v>0&&row[2]===0&&!label)values[i].push(v);daySums[day][i]+=v;});
});
const rows=daily.length,minutes=shards.reduce((n,items)=>n+items.length,0);
if(rows!==365||minutes!==525600)throw Error('Unexpected dataset dimensions');
const percentile=(values,p)=>{const sorted=[...values].sort((a,b)=>a-b);return sorted[Math.ceil(sorted.length*p)-1];};
const instant=values.map(data=>percentile(data,.95));
const dailyLimits=shards.map((_,month)=>[3,4,5].map(key=>{
 const sameMonth=daily.filter((row,i)=>monthOf(i)===month&&row[2]===0);
 return percentile(sameMonth.map(row=>row[key]),.9);
}));
const totals=[3,4,5].map(key=>daily.reduce((sum,row)=>sum+row[key],0));
const monthly=dailyLimits.map((_,month)=>[3,4,5].map(key=>daily.reduce((sum,row,i)=>sum+(monthOf(i)===month?row[key]:0),0)));
writeFileSync(new URL('2025.json',out),JSON.stringify({daily,instant,dailyLimits,totals,monthly,anomalies,rows,minutes,riskEvents,occupiedMinutes}));
shards.forEach((items,month)=>writeFileSync(new URL('2025-'+String(month+1).padStart(2,'0')+'.json',out),JSON.stringify(items)));
console.log(JSON.stringify({rows,minutes,anomalies,instant,totals,dailySumMaxDifference:totals.map((_,k)=>Math.max(...daily.map((row,i)=>Math.abs(row[k+3]-daySums[i][k]))))},null,2));
