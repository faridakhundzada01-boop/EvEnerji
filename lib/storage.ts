import { defaults, type Month, type Profile, type Settings } from '@/data/evenerji';
export type Household = {profile:Profile; history:Month[]; baseline:Month[]; settings:Settings};
const KEY='evenerji-household-v1';
export const emptyHousehold = (profile:Profile):Household => ({profile,history:[],baseline:[],settings:{...defaults}});
export function readHousehold():Household|null {
 try {
  const value=JSON.parse(localStorage.getItem(KEY) ?? 'null') as Household|null;
  if (!value?.profile || !Array.isArray(value.history) || !Array.isArray(value.baseline)) return null;
  return {...value,settings:{...defaults,...value.settings}};
 } catch { return null; }
}
export function saveHousehold(household:Household) {
 localStorage.setItem(KEY,JSON.stringify(household));
}
export function currentMonth(){
 return new Intl.DateTimeFormat("sv-SE",{year:"numeric",month:"2-digit",timeZone:"Asia/Baku"}).format(new Date());
}
export function monthLabel(month:string, year=false, locale="en"){
 const [y,m]=month.split('-').map(Number);
 return new Intl.DateTimeFormat(locale,{month:'short',...(year?{year:'numeric'}:{}),timeZone:'UTC'}).format(new Date(Date.UTC(y,m-1,1)));
}
export function monthRange(end:string, length:number){
 const [y,m]=end.split('-').map(Number);
 return Array.from({length},(_,i)=>new Date(Date.UTC(y,m-length+i,1)).toISOString().slice(0,7));
}
