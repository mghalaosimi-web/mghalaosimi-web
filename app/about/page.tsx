import SiteEditorialDepth from '../components/SiteEditorialDepth';
import type {Metadata} from 'next';
import {cookies} from 'next/headers';
import AboutTabs from './AboutTabs';
import AboutTabsEnglish from './AboutTabsEnglish';
import {localizedAlternates,localizedSocialMetadata} from '../../lib/seo';
import {canonicalIdentity} from '../../lib/identity';

export async function generateMetadata():Promise<Metadata>{
 const en=(await cookies()).get('portfolio-locale')?.value==='en';
 const title=en?'About '+canonicalIdentity.names.en :canonicalIdentity.names.ar+' — النبذة الرسمية';
 const description=en
  ?'Mohammed Ghaleb Alaosimi: software engineer, Full-Stack developer, and founder of the M.GH.AL Technology Ecosystem, building enterprise systems, ERP solutions, academic platforms, and digital products.'
  :'محمد غالب ناصر العصيمي، مهندس برمجيات ومطوّر Full-Stack ومؤسس منظومة M.GH.AL التقنية؛ أعمل على هندسة الأنظمة المؤسسية وERP والمنصات الأكاديمية والمنتجات الرقمية والذكاء الاصطناعي.';
 return {
  title,
  description,
  alternates:localizedAlternates('/about',en?'en':'ar'),
  ...localizedSocialMetadata('/about',en?'en':'ar',title,description,'/profile-gallery/mghal-cultural-portrait-2026.png',en?canonicalIdentity.names.en:canonicalIdentity.names.ar),
 };
}
export default async function AboutPage({searchParams}:{searchParams?:Promise<{track?:string}>}){
 const [locale,params]=await Promise.all([cookies(),searchParams??Promise.resolve({} as {track?:string})]);
 const isEn=locale.get('portfolio-locale')?.value==='en';
 const initialTrack=params.track==='journey'?'personal':'professional';
 return isEn?<AboutTabsEnglish initialTrack={initialTrack}><SiteEditorialDepth section="about" locale="en"/></AboutTabsEnglish>:<AboutTabs initialTrack={initialTrack}><SiteEditorialDepth section="about" locale="ar"/></AboutTabs>;
}
