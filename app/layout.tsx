import type { Metadata } from 'next';
import {LanguageProvider,SkipLink} from '@/lib/language';
import EvoLauncher from '@/components/EvoLauncher';
import '@fontsource-variable/inter';
import './globals.css';
import './extensions.css';
import './site-header.css';
import './risk.css';
import './nature.css';
export const metadata: Metadata = {
  title: { default: 'EvEnerji — Small habits. Big impact.', template: '%s | EvEnerji' },
  description: 'A household utility coach for Azerbaijan. Track electricity, gas and water, and replay a year of household data.',
  icons: { icon: [{url:'/evenerji-mark.svg',type:'image/svg+xml',sizes:'any'},{url:'/evenerji-icon.png',type:'image/png',sizes:'48x48'},{url:'/favicon.ico',sizes:'32x32'}], apple: [{url:'/apple-touch-icon.png',sizes:'180x180'}] }
};
export default function Layout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body><LanguageProvider><SkipLink/>{children}<EvoLauncher/></LanguageProvider></body></html>;
}

