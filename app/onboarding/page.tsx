'use client';
import { useLanguage } from '@/lib/language';
import {useEffect,useState,type FormEvent} from 'react';
import Link from 'next/link';
import {useRouter} from 'next/navigation';
import {ArrowLeft, ArrowUpRight, House, ShieldCheck} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import { regions, type Profile } from '@/data/evenerji';
import { emptyHousehold, readHousehold, saveHousehold } from '@/lib/storage';

const initial={name:'',region:'',communalId:'',occupants:'',area:'',floors:'1',heating:'',building:'',medical:false,office:false};
type Values=typeof initial;
type TextKey=Exclude<keyof Values,'medical'|'office'>;
export default function Onboarding(){
 const {t}=useLanguage();
 const [form,setForm]=useState(initial),[errors,setErrors]=useState<Partial<Record<TextKey,string>>>({}),[storageError,setStorageError]=useState(''),[editing,setEditing]=useState(false);
 const router=useRouter();
 useEffect(()=>{const existing=readHousehold();if(existing){const p=existing.profile;setForm({...p,occupants:String(p.occupants),area:String(p.area),floors:String(p.floors)});setEditing(true);}},[]);
 function field(key:TextKey, label:string, placeholder:string, options?:[string,string][], numeric?:{min:number;max:number;step:number}){
  const props={id:key,value:form[key],onChange:(e:React.ChangeEvent<HTMLInputElement|HTMLSelectElement>)=>{setForm(previous=>({...previous,[key]:e.target.value}));setErrors(previous=>({...previous,[key]:undefined}));},'aria-invalid':!!errors[key],'aria-describedby':errors[key]?`${key}-error`:undefined,required:true};
  return <div className="field"><label htmlFor={key}>{label}</label>{options?<select {...props}><option value="">{placeholder}</option>{options.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select>:<input {...props} {...numeric} type={numeric?'number':'text'} maxLength={numeric?undefined:70} placeholder={placeholder} autoComplete={key==='name'?'name':'off'}/>}
  {errors[key]&&<small id={`${key}-error`} className="error">{errors[key]}</small>}</div>;
 }
 function submit(e:FormEvent){
  e.preventDefault();
  const next:typeof errors={};
  if(form.name.trim().length<2)next.name=t("Enter at least two characters.");
  if(!regions.includes(form.region))next.region=t("Choose a city or region.");
  if(!/^[\p{L}\d][\p{L}\d -]{2,29}$/u.test(form.communalId.trim()))next.communalId=t("Enter 3–30 letters, numbers, spaces or hyphens.");
  if(!Number.isInteger(+form.occupants)||+form.occupants<1||+form.occupants>30)next.occupants=t("Enter a whole number between 1 and 30.");
  if(!Number.isFinite(+form.area)||+form.area<10||+form.area>3000)next.area=t("Enter an area between 10 and 3,000 m².");
  if(!Number.isInteger(+form.floors)||+form.floors<1||+form.floors>30)next.floors=t("Enter a whole number between 1 and 30.");
  if(!form.heating)next.heating=t("Choose a heating type.");
  if(!form.building)next.building=t("Choose a building type.");
  setErrors(next);
  const first=Object.keys(next)[0];
  if(first){requestAnimationFrame(()=>document.getElementById(first)?.focus());return;}
  const profile:Profile={...form,name:form.name.trim(),communalId:form.communalId.trim(),occupants:+form.occupants,area:+form.area,floors:+form.floors};
  try { saveHousehold({...readHousehold()??emptyHousehold(profile),profile});router.push('/dashboard/'); } catch {setStorageError(t("This browser could not save your profile. Allow local storage and try again."));}
 }
 return <><SiteHeader><Link className="text-link" href={editing?'/dashboard/':'/'}><ArrowLeft size={16}/> {editing?t("Back to dashboard"):t("Back to home")}</Link></SiteHeader>
 <main id="main" className="wrap setup-grid"><aside className="setup-aside"><span className="eyebrow"><House size={15}/> {t("HOUSEHOLD PROFILE")}</span><h1>{editing?t("Update your home."):t("Let’s meet your home.")}</h1><p>{t("Your household details help EvEnerji compare utility use across homes with similar needs.")}</p><img className="setup-landscape" src="/caucasus-cottage.webp" width="1050" height="700" alt=""/><div className="privacy"><ShieldCheck size={19}/><span>{t("Your profile stays in this browser. You can use a demo ID for the pilot.")}</span></div></aside>
 <form className="panel setup-form" noValidate onSubmit={submit}>
 <h2>{t("Household details")}</h2><p className="muted">{t("Fill in the details below to personalize your dashboard.")}</p>
 <div className="form-grid">
 {field('name',t("Your name"),'e.g. Samir Aliyev')}
 {field('region',t("City or region"),t("Choose a region"),regions.map(value=>[value,value]))}
 {field('communalId',t("Communal ID"),'e.g. DEMO-001')}
 {field('occupants',t("Household occupants"),'e.g. 4',undefined,{min:1,max:30,step:1})}
 {field('area',t("Home area (m²)"),'e.g. 85',undefined,{min:10,max:3000,step:.1})}
 {field('floors',t("Floors in your home"),'e.g. 1',undefined,{min:1,max:30,step:1})}
 {field('heating',t("Heating type"),t("Choose heating"),[['gas',t("Gas")],['electric',t("Electric")],['district',t("District heating")],['other',t("Other")]])}
 {field('building',t("Building type"),t("Choose building"),[['apartment',t("Apartment")],['house',t("Detached house")],['townhouse',t("Townhouse")]])}
 </div>
 <fieldset className="checks"><legend>{t("Household needs")}</legend>
 <label><input type="checkbox" checked={form.medical} onChange={e=>setForm({...form,medical:e.target.checked})}/> {t("Powered medical equipment")}</label>
 <label><input type="checkbox" checked={form.office} onChange={e=>setForm({...form,office:e.target.checked})}/> {t("Home office")}</label></fieldset>
 {storageError&&<p role="alert" className="error">{storageError}</p>}
 <button className="button primary" type="submit">{editing?t("Save household profile"):t("Continue to dashboard")} <ArrowUpRight size={16}/></button>
 </form></main></>;
}
