'use client';
import {Globe2} from 'lucide-react';
import {languages,useLanguage,type Language} from '@/lib/language';
export default function LanguageSelect(){
 const {language,changeLanguage,t}=useLanguage();
 return <label className="language-control"><Globe2 size={17} aria-hidden="true"/><span className="sr-only">{t('Language')}</span><select value={language} onChange={e=>changeLanguage(e.target.value as Language)}>
 {Object.entries(languages).map(([code,name])=><option key={code} value={code} lang={code} title={name}>{code.toUpperCase()}</option>)}
 </select></label>;
}
