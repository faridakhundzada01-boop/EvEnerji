'use client';
import {Bell,MessageSquare,PhoneIncoming,X} from 'lucide-react';
import {metrics} from '@/lib/replay';
import {riskTime} from '@/lib/risk';
import {useLanguage} from '@/lib/language';
import type {ConsumptionAlert} from '@/lib/demo-rollup';

export default function PhoneAlarm({alert,count,onClose}:{alert:ConsumptionAlert;count:number;onClose:()=>void}){
 const {t,fmt}=useLanguage();
 const meter=metrics[alert.meter],call=alert.delivery==='call';
 return <aside className={'phone-alarm'+(call?' phone-call':'')} role="alert">
  <div className="phone-top"><span><Bell size={14} aria-hidden="true"/> EvEnerji · {t('Simulated notification')}</span><button type="button" aria-label={t('Dismiss notification')} onClick={onClose}><X size={19}/></button></div>
  <div className="phone-body">{call?<PhoneIncoming size={26}/>:<MessageSquare size={24}/>}<div><strong>{t(call?'Incoming simulated call':'Simulated message')}</strong><p>{t('{meter} exceeded its alarm threshold.',{meter:t(meter.label)})}</p></div></div>
  <div className="phone-reading"><b>{fmt(alert.value,6)} {meter.unit}</b> · {t('Alarm threshold')} {fmt(alert.limit,6)} {meter.unit}<small>{riskTime(alert.position)}{count>1?' · '+t('{n} queued',{n:count-1}):''}</small></div>
  <button className="button primary small" type="button" onClick={onClose}>{t(call?'Answer simulation':'Mark as read')}</button>
 </aside>;
}
