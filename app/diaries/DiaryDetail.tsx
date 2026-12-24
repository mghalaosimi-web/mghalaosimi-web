import type {Metadata} from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {cookies} from 'next/headers';
import {notFound} from 'next/navigation';
import '../mghal-portfolio.css';
import {getPublicDiaryBySlug} from '../../lib/public-data/articles.server';
import {localizedAlternates,localizedSocialMetadata} from '../../lib/seo';

export type DiaryDetailProps={params:Promise<{slug:string}>};
const hasArabicScript=(value:string)=>/[\u0600-\u06FF]/.test(value);
type DailyPost={id:string;slug:string;title:string;body:string;tag:string;location:string|null;imageUrl:string|null;createdAt:string;mediaType?:'image'|'video';projectUrl?:string|null};

export async function generateDiaryMetadata({params}:DiaryDetailProps,forcedLocale?:'ar'|'en'):Promise<Metadata>{
 const {slug}=await params;
 const post=await getPublicDiaryBySlug(slug) as DailyPost|null;
 if(!post)return {title:'Diary not found',robots:{index:false,follow:false}};
 const en=forcedLocale?forcedLocale==='en':(await cookies()).get('portfolio-locale')?.value==='en';
 const locale=en?'en':'ar',title=post.title,description=post.body.slice(0,180),path='/diaries/'+post.slug;
 if(en&&hasArabicScript(title+' '+post.body))return {title:'Diary not available in English',robots:{index:false,follow:false}};
 const alternates=hasArabicScript(title+' '+post.body)?{canonical:path}:localizedAlternates(path,locale);
 return {title,description,alternates,...localizedSocialMetadata(path,locale,title,description),robots:{index:true,follow:true}};
}

export default async function DiaryDetail({params,localeOverride}:{params:Promise<{slug:string}>;localeOverride?:'ar'|'en'}){
 const {slug}=await params;
 const post=await getPublicDiaryBySlug(slug) as DailyPost|null;
 if(!post)notFound();
 const en=localeOverride?localeOverride==='en':(await cookies()).get('portfolio-locale')?.value==='en';
 if(en&&hasArabicScript(post.title+' '+post.body))notFound();
 const date=new Intl.DateTimeFormat(en?'en':'ar',{dateStyle:'long',timeZone:'UTC'}).format(new Date(post.createdAt));
 return <main className="mghal-archive mghal-diaries-page">
  <header className="mghal-archive-hero"><span className="mghal-eyebrow">M.GH.AL / PERSONAL JOURNAL</span><h1>{post.title}</h1><p>{post.tag} · {date}{post.location?' · '+post.location:''}</p></header>
  <article className="mghal-diary-card" style={{maxWidth:900,margin:'0 auto'}}>
   {post.imageUrl&&(post.mediaType==='video'?<video src={post.imageUrl} controls playsInline preload="metadata" style={{width:'100%',borderRadius:12}}/>:<div className="mghal-diary-card-image" style={{position:'relative',minHeight:260}}><Image src={post.imageUrl} alt={post.title} fill sizes="(max-width:900px) 100vw,900px" unoptimized style={{objectFit:'contain'}}/></div>)}
   <div className="mghal-diary-body" style={{whiteSpace:'pre-wrap',lineHeight:2.1}}>{post.body}</div>
   {post.projectUrl&&<p><Link href={post.projectUrl}>{en?'Related project':'المشروع المرتبط'}</Link></p>}
   <footer style={{marginTop:24}}><Link href={en?'/en/diaries':'/diaries'}>{en?'← Back to diaries':'العودة إلى أرشيف اليوميات ←'}</Link></footer>
  </article>
 </main>;
}
