import {canonicalIdentity} from '../../lib/identity';
import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import Link from 'next/link';
import PhotosGalleryClient from './PhotosGalleryClient';
import { localizedAlternates, localizedSocialMetadata } from '../../lib/seo';
const site = 'https://mghalaosimi-web.vercel.app';
const photos = [
  {
    id: "eid-portrait",
    src: "/profile-gallery/mghal-eid-portrait-2026.png",
    kind: "personal",
    titleAr: "صورة شخصية في مناسبة العيد",
    titleEn: "Eid occasion portrait",
    altAr: "canonicalIdentity.names.arCommon في صورة شخصية خلال مناسبة العيد",
    altEn: "canonicalIdentity.names.en in a personal portrait during an Eid celebration"
  },
  {
    id: "cultural-portrait",
    src: "/profile-gallery/mghal-cultural-portrait-2026.png",
    kind: "personal",
    titleAr: "بورتريه بطابع تراثي",
    titleEn: "Heritage-style portrait",
    altAr: "بورتريه لcanonicalIdentity.names.arCommon ضمن جلسة تصوير بطابع تراثي",
    altEn: "A heritage-inspired portrait of canonicalIdentity.names.en"
  },
  {
    id: "official-portrait-2026",
    src: "/profile-gallery/mghal-official-portrait-2026.png",
    kind: "personal",
    titleAr: "الصورة الشخصية الرسمية الجديدة",
    titleEn: "New official portrait",
    altAr: "الصورة الشخصية الرسمية الجديدة لcanonicalIdentity.names.ar — M.GH.AL",
    altEn: "The newly approved official portrait of canonicalIdentity.names.en — M.GH.AL"
  },
  {
    id: "reading-portrait",
    src: "/profile-gallery/mghal-reading-portrait-2026.jpg",
    kind: "personal",
    titleAr: "لحظة قراءة",
    titleEn: "Reading moment",
    altAr: "canonicalIdentity.names.arCommon أثناء القراءة في لحظة شخصية هادئة",
    altEn: "canonicalIdentity.names.en reading in a quiet personal moment"
  },
  {
    id: "with-companion",
    src: "/profile-gallery/mghal-with-companion-2026.jpg",
    kind: "personal",
    titleAr: "صورة من مناسبة",
    titleEn: "Event photograph",
    altAr: "canonicalIdentity.names.arCommon برفقة شخص آخر في صورة من مناسبة اجتماعية",
    altEn: "canonicalIdentity.names.en with another person in an event photograph"
  },
  {
    id: "july-portrait",
    src: "/profile-gallery/mghal-photo-2026-07-28-b.jpg",
    kind: "personal",
    titleAr: "صورة شخصية — يوليو 2026",
    titleEn: "Personal portrait — July 2026",
    altAr: "صورة شخصية لcanonicalIdentity.names.arCommon من أرشيف يوليو 2026 بالملابس البنية",
    altEn: "canonicalIdentity.names.en in a brown-jacket portrait from the July 2026 photo archive"
  },
  {
    id: "professional-poster",
    src: "/profile-gallery/mghal-professional-poster-01.png",
    kind: "identity",
    titleAr: "ملصق الهوية المهنية",
    titleEn: "Professional identity poster",
    altAr: "ملصق تعريفي للهوية المهنية M.GH.AL يتضمن اسم canonicalIdentity.names.arCommon وصورته",
    altEn: "M.GH.AL professional identity poster featuring the name and portrait of canonicalIdentity.names.en"
  },
  {
    id: "brand-visual",
    src: "/profile-gallery/mghal-brand-visual-01.png",
    kind: "identity",
    titleAr: "بانر الهوية البصرية M.GH.AL",
    titleEn: "M.GH.AL visual identity banner",
    altAr: "تصميم بانر أزرق لهوية M.GH.AL يعرض الاسم والعناصر البصرية للعلامة الشخصية",
    altEn: "Blue M.GH.AL visual identity banner presenting the personal brand name and graphic elements"
  },
  {
    id: "brand-portrait",
    src: "/profile-gallery/mghal-brand-portrait-visual.png",
    kind: "identity",
    titleAr: "بورتريه الهوية البصرية",
    titleEn: "Brand portrait visual",
    altAr: "تصميم بورتريه فني ضمن الهوية البصرية الشخصية M.GH.AL",
    altEn: "Artistic portrait artwork created for the M.GH.AL personal visual identity"
  }
] as const;
export async function generateMetadata(): Promise<Metadata> {
 const en=(await cookies()).get('portfolio-locale')?.value==='en';
 const title=en?`Photo Gallery | ${canonicalIdentity.names.en}`:`معرض صور ${canonicalIdentity.names.arCommon}`;
 const description=en?`Personal photographs and selected M.GH.AL identity and project visuals from the official digital profile of ${canonicalIdentity.names.en}.`:`الصور الشخصية والتصاميم المختارة لهوية M.GH.AL ومشاريعه ضمن الملف الرقمي الرسمي لـ${canonicalIdentity.names.arCommon}.`;
 return {title,description,alternates:localizedAlternates('/photos', en ? 'en' : 'ar'),...localizedSocialMetadata('/photos',en?'en':'ar',title,description,`${site}/profile-gallery/mghal-official-portrait-2026.png`,en?`${canonicalIdentity.names.en} — M.GH.AL`:`${canonicalIdentity.names.arCommon} — M.GH.AL`)};
}
export default async function PhotosPage(){
 const en=(await cookies()).get('portfolio-locale')?.value==='en';
 const jsonLd={'@context':'https://schema.org','@type':'ImageGallery',name:en?'canonicalIdentity.names.en — Official Image Gallery':'معرض صور canonicalIdentity.names.arCommon — M.GH.AL',url:`${site}${en?'/en/photos':'/photos'}`,inLanguage:en?'en':'ar',about:{'@type':'Person',name:'canonicalIdentity.names.en',alternateName:['canonicalIdentity.names.arCommon','canonicalIdentity.names.ar','M.GH.AL'],url:site},image:photos.map(p=>({'@type':'ImageObject',contentUrl:`${site}${p.src}`,name:en?p.titleEn:p.titleAr,caption:en?p.altEn:p.altAr,description:en?p.altEn:p.altAr}))};
 return <main dir={en?'ltr':'rtl'} lang={en?'en':'ar'} className="mghal-photo-page" style={{ color: 'var(--mghal-dark-text, #EEE9DF)' }}>
  <header className="mghal-photo-header"><p className="mghal-photo-kicker">M.GH.AL · OFFICIAL IMAGE ARCHIVE</p><h1>{en?'canonicalIdentity.names.en — Photo Gallery':'معرض صور canonicalIdentity.names.arCommon'}</h1><p>{en?'A curated archive of personal photographs and selected visual identity and project artwork. Photographs and designed brand assets are separated for clarity.':'أرشيف منتقى للصور الشخصية والتصاميم المختارة للهوية والمشاريع. فُصلت الصور الفوتوغرافية عن الأعمال التصميمية لتسهيل التصفح.'}</p></header>
  <Link href={en?'/en':'/'} style={{ display: 'inline-block', marginTop: 8, color: '#BCA477' }}>{en?'Return to the home page →':'العودة إلى الصفحة الرئيسية ←'}</Link>
  <PhotosGalleryClient photos={[...photos]} en={en}/>
  <p className="mghal-photo-rights">{en?'Some items are designed identity artwork rather than original photographs. Image rights remain with their respective owners.':'بعض العناصر تصاميم للهوية وليست صورًا فوتوغرافية أصلية. حقوق الصور والتصاميم لأصحابها.'}</p>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd).replace(/</g,'\\u003c')}}/>
 </main>;
}
