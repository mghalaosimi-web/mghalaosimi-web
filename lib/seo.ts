import type {Metadata} from 'next';
import {resolveLocalizedAlternates} from './seo-paths.mjs';
import {canonicalIdentity} from './identity';

export type SiteLocale='ar'|'en';

export function localizedAlternates(path:string,locale:SiteLocale):Metadata['alternates']{
 return resolveLocalizedAlternates(path,locale);
}

export function localizedSocialMetadata(
 path:string,
 locale:SiteLocale,
 title:string,
 description:string,
 image=canonicalIdentity.portrait,
 imageAlt=`${canonicalIdentity.names.en} — M.GH.AL`,
):Pick<Metadata,'openGraph'|'twitter'>{
 const localizedPath=locale==='en'?(path==='/'?'/en':`/en${path}`):path;
 const url=`${canonicalIdentity.website}${localizedPath}`;
 return {
  openGraph:{
   type:'website',
   locale:locale==='en'?'en_US':'ar_YE',
   url,
   siteName:'M.GH.AL',
   title,
   description,
   images:[{url:image,alt:imageAlt}],
  },
  twitter:{
   card:'summary_large_image',
   title,
   description,
   images:[image],
  },
 };
}
