import SiteEditorialDepth from '../components/SiteEditorialDepth';
import type {Metadata} from 'next';
import {cookies} from 'next/headers';
import AboutTabs from './AboutTabs';
import AboutTabsEnglish from './AboutTabsEnglish';
import {localizedAlternates,localizedSocialMetadata} from '../../lib/seo';
import {getPublicCatalogResource} from '../../lib/mghal-api-runtime.mjs';

export async function generateMetadata():Promise<Metadata>{
 const en=(await cookies()).get('portfolio-locale')?.value==='en';
 const title=en?'About Mohammed Ghaleb Alaosimi' :'محمد غالب ناصر العصيمي — النبذة الرسمية';
 const description=en
  ?'Mohammed Ghaleb Alaosimi: software engineer, Full-Stack developer, and founder of the M.GH.AL Technology Ecosystem, building enterprise systems, ERP solutions, academic platforms, and digital products.'
  :'محمد غالب ناصر العصيمي، مهندس برمجيات ومطوّر Full-Stack ومؤسس منظومة M.GH.AL التقنية؛ أعمل على هندسة الأنظمة المؤسسية وERP والمنصات الأكاديمية والمنتجات الرقمية والذكاء الاصطناعي.';
 return {
  title,
  description,
  alternates:localizedAlternates('/about',en?'en':'ar'),
  ...localizedSocialMetadata('/about',en?'en':'ar',title,description,'/profile-gallery/mghal-official-portrait-2026.png',en?'Mohammed Ghaleb Alaosimi':'محمد غالب ناصر العصيمي'),
 };
}
export default async function AboutPage({searchParams}:{searchParams?:Promise<{track?:string}>}){
 const [locale,params]=await Promise.all([cookies(),searchParams??Promise.resolve({} as {track?:string})]);
 const isEn=locale.get('portfolio-locale')?.value==='en';
 const initialTrack=params.track==='journey'?'personal':'professional';
 const localeKey=isEn?'en':'ar';
 const [identityRows,resumeRows]=await Promise.all([getPublicCatalogResource('identity'),getPublicCatalogResource('resume',localeKey)]);
 const initialProfile=identityRows.find((row:any)=>row.locale===localeKey)||null;
 return isEn?<AboutTabsEnglish initialTrack={initialTrack} initialProfile={initialProfile} initialResume={resumeRows}><SiteEditorialDepth section="about" locale="en"/></AboutTabsEnglish>:<AboutTabs initialTrack={initialTrack} initialProfile={initialProfile} initialResume={resumeRows}><SiteEditorialDepth section="about" locale="ar"/></AboutTabs>;
}
