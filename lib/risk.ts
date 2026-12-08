import {dateFor,minuteClock,minutesPerDay,type Replay,type RiskEvent} from './replay';

export const riskTags={
 water_leak:{title:'Water leak',priority:'High priority',note:'Check the water trace for sustained flow.'},
 fridge_compressor_stuck:{title:'Refrigerator compressor stuck',priority:'Warning',note:'Check the electricity trace for sustained draw.'},
 heater_left_on:{title:'Heater left on',priority:'High priority',note:'Compare the gas trace with the occupancy data.'}
} as const;
export function riskDetails(label:string){
 return riskTags[label as keyof typeof riskTags]??{title:'Recorded anomaly',priority:'Warning',note:'Inspect the readings around this timestamp.'};
}
export function findHighPriority(replay:Replay,after:number,through:number){
 return replay.riskEvents.find(event=>event.start>after&&event.start<=through&&riskDetails(event.label).priority==='High priority');
}
export const riskTime=(index:number)=>dateFor(Math.floor(index/minutesPerDay))+' '+minuteClock(index);
export const riskKey=(event:RiskEvent)=>event.label+':'+event.start;

