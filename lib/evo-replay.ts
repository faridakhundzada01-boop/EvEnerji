import type {ConsumptionAlert,Delivery} from './demo-rollup';
import type {RiskEvent,Trio} from './replay';

export type EvoReplay={
 position:number; playing:boolean; minute:Trio; mode:"minute"|"day"; today:Trio; total:Trio; limits:Trio;
 alarmsEnabled:boolean; delivery:Delivery; alarmLimits:Trio;
 activeEvents:RiskEvent[]; latestAlert:ConsumptionAlert|null; score:number;
};
let current:EvoReplay|null=null;
export function updateEvoReplay(value:EvoReplay|null){current=value;}
export function getEvoReplay(){return current;}
