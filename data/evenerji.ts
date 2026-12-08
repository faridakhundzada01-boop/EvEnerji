export type Evidence = 'Verified' | 'Partly' | 'Unverified' | 'Own estimate';
type Setting = { label: string; value: number; status: Evidence; min: number; max: number; step: string; source?: string };
const electricity = 'https://tariff.gov.az/post/bir-sira-kommunal-xidmetler-ve-derman-vasiteleri-uzre-qiymetler-mueyyenlesdirilib';
const fixed = 'https://tariff.gov.az/post/elektrik-enerjisinin-olkedaxili-tariflerinin-tenzimlenmesi-barede-azerbaycan-respublikasi-tarif-qiymet-surasinin-2024-cu-il-29-dekabr-tarixli-19-nomreli-qerarinda-deyisiklik-edilmesi-haqqinda';
const rate = (label: string, value: number, status: Evidence, source?: string): Setting => ({ label, value, status, min: 0, max: 100, step: '0.0001', source });
const model = (label: string, value: number, max = 100, min = 0): Setting => ({ label, value, status: 'Own estimate', min, max, step: 'any' });
export const parameters = {
  'Bill tariffs': {
    elecLow:rate('Electricity tier 1 · AZN/kWh',.084,'Verified',electricity), elecMid:rate('Electricity tier 2 · AZN/kWh',.10,'Verified',electricity), elecHigh:rate('Electricity tier 3 · AZN/kWh',.15,'Verified',electricity), elecFixed:rate('Electricity fixed · AZN/month',1,'Verified',fixed),
    elecCut1:model('Electricity tier 1 ends · kWh/month',200,100000,1), elecCut2:model('Electricity tier 2 ends · kWh/month',300,100000,2),
    gasLow:rate('Gas tier 1 · AZN/m³',.125,'Verified',electricity), gasMid:rate('Gas tier 2 · AZN/m³',.22,'Verified',electricity), gasHigh:rate('Gas tier 3 · AZN/m³',.30,'Verified',electricity),
    gasCut1:model('Gas tier 1 ends · m³/year',1200,100000,1), gasCut2:model('Gas tier 2 ends · m³/year',2500,100000,2),
    water:rate('Water price · AZN/m³',.7,'Partly'), waterAlternative:rate('Alternative water price · AZN/m³',1,'Partly')
  },
  'Community impact': {
    homes:model('Participating homes',1000,10000000,1), annualPower:{...model('Annual electricity · kWh/home',3069,100000,1),status:'Unverified' as Evidence},
    referencePrice:rate('Impact electricity price · AZN/kWh',.091,'Unverified'), carbon:rate('Grid factor · tCO₂/MWh',.4066,'Unverified'),
    impactLow:model('Conservative savings · %',.9), impactMid:model('Expected savings · %',1.8), impactHigh:model('Stretch savings · %',2.9),
    marginLow:model('Lower uncertainty · %',35), marginHigh:model('Upper uncertainty · %',45)
  },
  'Scoring and goals': {
    electricityWeight:model('Electricity weight',.35,1), gasWeight:model('Gas weight',.30,1), waterWeight:model('Water weight',.35,1),
    progressWeight:model('Progress weight',.5,1), levelWeight:model('Consumption level weight',.3,1), consistencyWeight:model('Consistency weight',.2,1),
    progressCap:model('Progress cap · %',20,100,1), levelDivisor:model('Consumption level divisor',2,10,.01),
    starterGoal:model('Starter reduction · %',5,99), steadyGoal:model('Steady reduction · %',10,99), stretchGoal:model('Stretch reduction · %',15,99),
    elecArea:model('Electricity area exponent',.3,2), elecPeople:model('Electricity occupants exponent',.5,2),
    gasArea:model('Gas area exponent',.8,2), gasPeople:model('Gas occupants exponent',.3,2),
    waterArea:model('Water area exponent',0,2), waterPeople:model('Water occupants exponent',1,2),
    medicalFactor:model('Medical equipment electricity multiplier',1.15,3,.1), officeFactor:model('Home office electricity multiplier',1.08,3,.1),
    apartmentGas:model('Apartment gas multiplier',.9,3,.1), districtGas:model('District heating gas multiplier',.6,3,.1),
    electricGas:model('Electric heating gas multiplier',.45,3,.1), electricHeat:model('Electric heating electricity multiplier',1.28,3,.1),
    coolClimate:model('Cool climate gas multiplier',1.18,3,.1), extraFloor:model('Gas adjustment per additional floor',.03,1),
    awayStart:model('Away window starts · hour',6,23), awayEnd:model('Away window ends · hour',23,24,1),
    awayMin:model('Minimum inactive hours',3,24,1), awayMax:model('Maximum qualifying inactive hours',4,24,1), baseLoad:model('Base load · kWh per hour',.08,10)
  }
} satisfies Record<string, Record<string,Setting>>;
type Keys<T> = T extends T ? keyof T : never;
export type Parameter = Keys<(typeof parameters)[keyof typeof parameters]>;
export type Settings = Record<Parameter,number>;
export const defaults = Object.fromEntries(Object.values(parameters).flatMap(group => Object.entries(group).map(([key, entry]) => [key,entry.value]))) as Settings;
export const stats = {
  population: {value:10273450,status:'Unverified'}, households: {value:2133944,status:'Unverified'}, householdSize: {value:4.12,status:'Unverified'},
  electricity: {value:7040.8,status:'Unverified'}, yearlyHome: {value:3069,status:'Unverified'}, monthlyHome: {value:3069/12,status:'Unverified'},
  waterDaily: {value:116,status:'Unverified'}, renewableWater: {value:3529,status:'Unverified'}, impactPrice: {value:.091,status:'Unverified'}, carbon: {value:.4066,status:'Unverified'}
} as const;
export const waterShares = [{label:'Share 1',value:45.1},{label:'Share 2',value:25.1},{label:'Share 3',value:12.3},{label:'Share 4',value:7.5},{label:'Share 5',value:2.1},{label:'Unlisted share',value:12.9}].map(item=>({...item,status:'Unverified' as const}));
export const utilities = ['electricity','gas','water'] as const;
export type Utility = typeof utilities[number];
export type Totals = Record<Utility,number>;
export type Month = Totals & {month:string; awayHours?:number[]};
export const utilityInfo = { electricity:{label:'Electricity',unit:'kWh',color:'#b47c1e'},gas:{label:'Gas',unit:'m³',color:'#c36745'},water:{label:'Water',unit:'m³',color:'#3d769c'} };
export type Profile = { name:string; region:string; communalId:string; occupants:number; area:number; floors:number; heating:string; building:string; medical:boolean; office:boolean };
export const demoProfile:Profile = {name:'Samir',region:'Baku',communalId:'DEMO-001',occupants:4,area:85,floors:1,heating:'gas',building:'apartment',medical:false,office:false};
export const regions = ['Baku','Absheron','Ganja','Sumqayit','Lankaran','Quba','Shaki','Nakhchivan','Other'];
const patterns:Record<Utility,number[]> = {
 electricity:[281,269,254,239,230,245,268,278,249,230,254,272],
 gas:[146,129,101,70,46,28,24,25,35,61,103,139],
 water:[12.6,12.1,12.4,12.3,13.1,14.2,14.8,14.1,13.2,12.7,12.8,12.9]
};
export function sampleMonths(end: string) {
 const [year,endMonth]=end.split('-').map(Number);
 return Array.from({length:12},(_,i)=>{
  const date=new Date(Date.UTC(year,endMonth-12+i,1));
  const index=date.getUTCMonth();
  const month=date.toISOString().slice(0,7);
  const baseline={month,electricity:patterns.electricity[index],gas:patterns.gas[index],water:patterns.water[index]};
  const actual={month,electricity:Math.round(baseline.electricity*(.87+.025*(i%5))),gas:Math.round(baseline.gas*(.89+.028*(i%4))),water:Math.round(baseline.water*(.93+.022*(i%3))*10)/10};
  return {baseline,actual};
 });
}


