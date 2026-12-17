"use client";
import Image from 'next/image';
import {useEffect,useMemo,useState} from 'react';
import {Heart,Images,Palette,UserRound} from 'lucide-react';
import StoryViewer,{type StoryViewerItem} from '../components/StoryViewer';
type Photo=StoryViewerItem&{kind:'personal'|'identity'};
const LIKE_KEY='mghal:photo-likes:v1';
function readLikes():Set<string>{try{const x=JSON.parse(localStorage.getItem(LIKE_KEY)||'[]');return new Set(Array.isArray(x)?x.filter((v):v is string=>typeof v==='string'):[])}catch{return new Set()}}
function saveLikes(x:Set<string>){try{localStorage.setItem(LIKE_KEY,JSON.stringify([...x]))}catch{/* Storage can be unavailable. */}}
export default function PhotosGalleryClient({photos,en}:{photos:readonly Photo[];en:boolean}){
 const [tab,setTab]=useState<'all'|'personal'|'identity'>('all'),[storyOpen,setStoryOpen]=useState(false),[storyStart,setStoryStart]=useState(0),[likes,setLikes]=useState<Set<string>>(new Set());
 useEffect(()=>{setLikes(readLikes());const sync=()=>setLikes(readLikes());window.addEventListener('mghal:photo-like-change',sync);return()=>window.removeEventListener('mghal:photo-like-change',sync)},[]);
 const filtered=useMemo(()=>tab==='all'?photos:photos.filter(p=>p.kind===tab),[photos,tab]);
 const toggle=(id:string)=>{const next=new Set(likes);next.has(id)?next.delete(id):next.add(id);setLikes(next);saveLikes(next)};
 const open=(id?:string)=>{setStoryStart(id?Math.max(0,filtered.findIndex(p=>p.id===id)):0);setStoryOpen(true)};
 return <section className="mghal-photo-gallery" aria-label={en?'Photo archive':'أرشيف الصور'}>
  <div className="mghal-photo-toolbar">
   <div className="mghal-photo-tabs" role="tablist" aria-label={en?'Gallery categories':'تصنيفات المعرض'}>
    <button type="button" role="tab" id="photos-tab-all" aria-controls="photos-panel" aria-selected={tab==='all'} className={tab==='all'?'is-active':''} onClick={()=>setTab('all')}>{en?'All images':'كل الصور'}</button>
    <button type="button" role="tab" id="photos-tab-personal" aria-controls="photos-panel" aria-selected={tab==='personal'} className={tab==='personal'?'is-active':''} onClick={()=>setTab('personal')}><UserRound size={17}/>{en?'Personal photos':'صور شخصية'}</button>
    <button type="button" role="tab" id="photos-tab-identity" aria-controls="photos-panel" aria-selected={tab==='identity'} className={tab==='identity'?'is-active':''} onClick={()=>setTab('identity')}><Palette size={17}/>{en?'Identity & project designs':'تصاميم الهوية والمشاريع'}</button>
   </div>
   <button type="button" className="mghal-photo-story-launch" onClick={()=>open()}><Images size={17}/>{en?'Play as stories ▶':'تشغيل كقصص ▶'}</button>
  </div>
  <div id="photos-panel" role="tabpanel" aria-labelledby={tab==='all'?'photos-tab-all':tab==='personal'?'photos-tab-personal':'photos-tab-identity'} tabIndex={0} className="mghal-photo-grid">{filtered.map(photo=>{const liked=likes.has(photo.id);return <article className="mghal-photo-card" key={photo.id}>
   <button type="button" className="mghal-photo-open" onClick={()=>open(photo.id)} aria-label={en?'Open photo story: '+photo.titleEn:'فتح قصة الصورة: '+photo.titleAr}><Image src={photo.src} alt={en?photo.altEn:photo.altAr} fill sizes="(max-width:640px) 50vw,(max-width:1000px) 33vw,260px"/></button>
   <button type="button" className={'mghal-photo-like'+(liked?' is-active':'')} onClick={()=>toggle(photo.id)} aria-label={liked?(en?'Unlike photo':'إلغاء الإعجاب'):(en?'Like photo':'أعجبني')} aria-pressed={liked}><Heart size={17} fill={liked?'currentColor':'none'}/></button>
   <div className="mghal-photo-caption"><strong>{en?photo.titleEn:photo.titleAr}</strong><span>{en?photo.altEn:photo.altAr}</span></div>
  </article>})}</div>
  {storyOpen&&<StoryViewer items={[...filtered]} startIndex={storyStart} onClose={()=>setStoryOpen(false)} en={en}/>}
 </section>;
}
