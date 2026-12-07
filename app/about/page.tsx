import SiteEditorialDepth from '../components/SiteEditorialDepth';
import type {Metadata} from 'next';
import {cookies} from 'next/headers';
import AboutTabs from './AboutTabs';
import AboutTabsEnglish from './AboutTabsEnglish';
import {localizedAlternates,localizedSocialMetadata} from '../../lib/seo';

export async function generateMetadata():Promise<Metadata>{
 const en=(await cookies()).get('portfolio-locale')?.value==='en';
 const title=en?'About Me':'نبذة عني';
 const description=en
  ?'Mohammed Ghaleb Alaosimi: personal journey, academic path, software engineering, enterprise systems, projects, and documented credentials.'
  :'محمد غالب العصيمي: المسيرة الشخصية والأكاديمية، هندسة البرمجيات، الأنظمة المؤسسية، المشاريع، والشهادات الموثقة.';
 return {
  title,
  description,
  alternates:localizedAlternates('/about',en?'en':'ar'),
  ...localizedSocialMetadata('/about',en?'en':'ar',title,description,'/profile-gallery/mghal-cultural-portrait-2026.png',en?'Mohammed Ghaleb Alaosimi':'محمد غالب العصيمي'),
 };
}
export default async function AboutPage({searchParams}:{searchParams?:Promise<{track?:string}>}){
 const [locale,params]=await Promise.all([cookies(),searchParams??Promise.resolve({} as {track?:string})]);
 const isEn=locale.get('portfolio-locale')?.value==='en';
 const initialTrack=params.track==='journey'?'personal':'professional';
 return isEn?<AboutTabsEnglish initialTrack={initialTrack}><SiteEditorialDepth section="about" locale="en"/></AboutTabsEnglish>:<AboutTabs initialTrack={initialTrack}><SiteEditorialDepth section="about" locale="ar"/></AboutTabs>;
}
