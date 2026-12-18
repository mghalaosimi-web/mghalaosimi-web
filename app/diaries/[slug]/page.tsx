import type {Metadata} from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {cookies} from 'next/headers';
import {notFound} from 'next/navigation';
import '../../mghal-portfolio.css';
import {getDailyPostBySlug} from '../../../lib/mghal-api-runtime.mjs';
import {localizedAlternates,localizedSocialMetadata} from '../../../lib/seo';

type Props={params:Promise<{slug:string}>};
type DailyPost={id:string;slug:string;title:string;body:string;tag:string;location:string|null;imageUrl:string|null;createdAt:string;mediaType?:'image'|'video';projectUrl?:string|null};

export async function generateDiaryMetadata({params}:Props,forcedLocale?:'ar'|'en'):Promise<Metadata>{
 const {slug}=await params;
 const post=await getDailyPostBySlug(slug) as DailyPost|null;
 if(!post)return {title:'Diary not found',robots:{index:false,follow:false}};
 const en=forcedLocale?forcedLocale==='en':(await cookies()).get('portfolio-locale')?.value==='en';
 const locale=en?'en':'ar';
 const title=post.title;
 const description=post.body.slice(0,180);
 const path='/diaries/'+post.slug;
 return {title,description,alternates:localizedAlternates(path,locale),...localizedSocialMetadata(path,locale,title,description),robots:{index:true,follow:true}};
}

export async function generateMetadata(props:Props):Promise<Metadata>{return generateDiaryMetadata(props);}

export default async function DiaryDetailPage({params,localeOverride}:{params:Promise<{slug:string}>;localeOverride?:'ar'|'en'}){
 const {slug}=await params;
 const post=await getDailyPostBySlug(slug) as DailyPost|null;
 if(!post)notFound();
 const en=localeOverride?localeOverride==='en':(await cookies()).get('portfolio-locale')?.value==='en';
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
