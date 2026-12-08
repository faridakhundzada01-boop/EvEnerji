'use client';
import {createContext,useContext,useEffect,useMemo,useState} from 'react';
import {dictionary} from './dictionary';
export type Language='en'|'az'|'uz'|'tr';
type Vars=Record<string,string|number>;
export const languages: Record<Language,string>={az:'Azərbaycanca',en:'English',uz:'O‘zbekcha',tr:'Türkçe'};
export const locales: Record<Language,string>={az:'az-AZ',en:'en',uz:'uz-UZ',tr:'tr-TR'};
const key='evenerji-language';
type State={language:Language;changeLanguage:(value:Language)=>void;t:(key:string,vars?:Vars)=>string;fmt:(value:number,digits?:number)=>string};
const Context=createContext<State|null>(null);
export function LanguageProvider({children}:{children:React.ReactNode}){
 const [language,setLanguage]=useState<Language>('en');
 useEffect(()=>{try{const saved=localStorage.getItem(key);if(saved&&Object.hasOwn(languages,saved))setLanguage(saved as Language);}catch{}},[]);
 useEffect(()=>{document.documentElement.lang=language;},[language]);
 const value=useMemo<State>(()=>({
  language,changeLanguage(next){setLanguage(next);try{localStorage.setItem(key,next);}catch{}},
  t(key,vars){const localized=language==='en'?key:dictionary[key]?.[language]??key;return localized.replace(/\{(\w+)\}/g,(match,id)=>String(vars?.[id]??match));},
  fmt(n,digits=1){return new Intl.NumberFormat(locales[language],{maximumFractionDigits:digits}).format(n);}
 }),[language]);
 return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useLanguage(){
 const value=useContext(Context);if(!value)throw Error('LanguageProvider is missing');return value;
}
export function SkipLink(){const {t}=useLanguage();return <a className="skip" href="#main">{t('Skip to content')}</a>;}

