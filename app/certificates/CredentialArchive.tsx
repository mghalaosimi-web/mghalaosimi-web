'use client';
import Image from 'next/image';
import Link from 'next/link';
import {useEffect,useMemo,useState} from 'react';
import {BookOpen,ChevronLeft,ChevronRight,ExternalLink,Pause,Play,X} from 'lucide-react';
import type {CredentialWithSlug} from './credentials-data';
import CredentialActions from './CredentialActions';
const providers=['all','Cisco','Edraak','OpenJS','EMC'] as const;
type Provider=typeof providers[number];
const labels:Record<Provider,{ar:string;en:string}>={all:{ar:'الكل',en:'All'},Cisco:{ar:'Cisco',en:'Cisco'},Edraak:{ar:'إدراك',en:'Edraak'},OpenJS:{ar:'OpenJS',en:'OpenJS'},EMC:{ar:'EMC شِراع',en:'EMC Shiraa'}};
const credly='https://www.credly.com/users/mohammed-ghaleb-al-aosimi';
const openjs='https://training.linuxfoundation.org/certification/jsnad/';
function imageOf(item:CredentialWithSlug){const value=item.preview||item.badgeImage;return value?(value.startsWith('https://')?value:'/assets/certificates/'+value):null}
function issuer(item:CredentialWithSlug){return item.provider==='Cisco'?'Cisco Networking Academy':item.provider==='Edraak'?'Edraak':item.provider==='OpenJS'?'OpenJS Foundation · The Linux Foundation':'Master EMC · Shiraa 2026'}
function verify(item:CredentialWithSlug){return item.verification||(item.provider==='Cisco'?credly:item.provider==='OpenJS'?openjs:'https://forms.edumc.nl/')}
function StoryViewer({items,start,onClose,en}:{items:CredentialWithSlug[];start:number;onClose:()=>void;en:boolean}){
 const [index,setIndex]=useState(start),[paused,setPaused]=useState(false),[progress,setProgress]=useState(0);
 const item=items[index],image=imageOf(item);
 useEffect(()=>setProgress(0),[index]);
 useEffect(()=>{if(paused)return;const timer=window.setInterval(()=>setProgress(v=>{if(v>=96){setIndex(i=>(i+1)%items.length);return 0}return v+4}),160);return()=>window.clearInterval(timer)},[paused,items.length]);
 useEffect(()=>{const key=(e:KeyboardEvent)=>{if(e.key==='Escape')onClose();if(e.key==='ArrowRight')setIndex(i=>(i+1)%items.length);if(e.key==='ArrowLeft')setIndex(i=>(i-1+items.length)%items.length);if(e.key===' '){e.preventDefault();setPaused(v=>!v)}};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[items.length,onClose]);
 return <div className="credential-story-overlay" role="dialog" aria-modal="true" aria-label={en?'Credential stories':'قصص الشهادات'}>
  <div className="credential-story-progress">{items.map((x,i)=><span key={x.slug}><i style={{width:i<index?'100%':i===index?progress+'%':'0%'}}/></span>)}</div>
  <header className="credential-story-top"><span>{index+1} / {items.length}</span><div><button onClick={()=>setPaused(v=>!v)} type="button" aria-label={paused?'Resume':'Pause'}>{paused?<Play/>:<Pause/>}</button><button onClick={onClose} type="button" aria-label="Close"><X/></button></div></header>
  <button type="button" className="credential-story-nav previous" onClick={()=>setIndex(i=>(i-1+items.length)%items.length)} aria-label="Previous"><ChevronLeft/></button>
  <article className="credential-story-content"><div className="credential-story-image">{image?<Image src={image} alt={(en?'Certificate or badge for ':'صورة الشهادة أو الشارة لـ ')+(en?item.nameEn:item.name)} fill sizes="90vw" unoptimized priority/>:<span>{item.provider}</span>}</div><p className="credential-story-issuer">{issuer(item)}</p><h2>{en?item.nameEn:item.name}</h2><p>{en?item.dateEn:item.date}</p><div className="credential-story-actions"><CredentialActions credential={item} en={en}/><Link href={'/certificates/'+item.slug}>{en?'Open credential page':'فتح صفحة الشهادة'} <ExternalLink size={15}/></Link></div></article>
  <button type="button" className="credential-story-nav next" onClick={()=>setIndex(i=>(i+1)%items.length)} aria-label="Next"><ChevronRight/></button>
 </div>
}
export default function CredentialArchive({credentials,en}:{credentials:CredentialWithSlug[];en:boolean}){
 const [provider,setProvider]=useState<Provider>('all'),[story,setStory]=useState<number|null>(null);
 const filtered=useMemo(()=>provider==='all'?credentials:credentials.filter(x=>x.provider===provider),[credentials,provider]);
 const stories=provider==='all'?credentials:filtered;
 return <div className="credential-archive-client">
  <section className="credential-stories-rail" aria-label={en?'Credential stories':'قصص الشهادات'}><button className="credential-story-launch" type="button" onClick={()=>setStory(0)}><span><BookOpen/></span><b>{en?'View credentials as stories':'عرض الشهادات كقصص'}</b></button>{credentials.slice(0,8).map(item=><button className="credential-story-circle" type="button" key={item.slug} onClick={()=>setStory(credentials.indexOf(item))} aria-label={(en?'View ':'عرض ')+(en?item.nameEn:item.name)}><span>{imageOf(item)?<Image src={imageOf(item)!} alt="" width={56} height={56} unoptimized/>:<b>M</b>}</span><small>{item.provider}</small></button>)}</section>
  <nav className="credential-provider-filters" aria-label={en?'Filter by issuer':'تصفية حسب الجهة'}>{providers.map(p=><button type="button" key={p} className={provider===p?'active':''} aria-pressed={provider===p} onClick={()=>setProvider(p)}>{labels[p][en?'en':'ar']}</button>)}</nav>
  <p className="credential-results-count">{en?filtered.length+' credentials':filtered.length+' شهادة واعتماد'}</p>
  <div className="credential-compact-grid">{filtered.map(item=>{const image=imageOf(item);return <article className="credential-compact-card" key={item.id}><Link className="credential-compact-thumb" href={'/certificates/'+item.slug}>{image?<Image src={image} alt={(en?'Thumbnail of credential ':'صورة مصغرة لشهادة ')+(en?item.nameEn:item.name)} fill sizes="(max-width:600px) 34vw, 160px" unoptimized/>:<span>{item.provider}</span>}</Link><div className="credential-compact-copy"><span className="credential-compact-provider">{item.provider}</span><h2><Link href={'/certificates/'+item.slug}>{en?item.nameEn:item.name}</Link></h2><p>{issuer(item)}</p><time>{en?item.dateEn:item.date}</time></div><footer className="credential-compact-footer"><Link className="credential-details-link" href={'/certificates/'+item.slug}>{en?'Details':'التفاصيل'}</Link><a className="credential-verify-link" href={verify(item)} target="_blank" rel="noopener noreferrer">{item.verification?(en?'Verify':'تحقق'):(item.provider==='OpenJS'?'Official reference':en?'Issuer profile':'ملف الجهة')} ↗</a><CredentialActions credential={item} en={en}/></footer></article>})}</div>
  {story!==null&&<StoryViewer items={stories} start={Math.min(story,stories.length-1)} onClose={()=>setStory(null)} en={en}/>}
 </div>
}
