"use client";
import Image from 'next/image';
import {useCallback,useEffect,useState} from 'react';
import {Bookmark,ChevronLeft,ChevronRight,Heart,Pause,Play,X} from 'lucide-react';
export type StoryViewerItem={id:string;src:string;titleAr:string;titleEn:string;altAr:string;altEn:string};
type Props={items:StoryViewerItem[];startIndex?:number;onClose:()=>void;en?:boolean};
const LIKE_KEY='mghal:photo-likes:v1',SAVE_KEY='mghal:photo-saves:v1';
function readSet(key:string):Set<string>{try{const x=JSON.parse(localStorage.getItem(key)||'[]');return new Set(Array.isArray(x)?x.filter((v):v is string=>typeof v==='string'):[])}catch{return new Set()}}
function writeSet(key:string,x:Set<string>){try{localStorage.setItem(key,JSON.stringify([...x]))}catch{/* Storage can be unavailable. */}}
export default function StoryViewer({items,startIndex=0,onClose,en=false}:Props){
 const [index,setIndex]=useState(Math.max(0,Math.min(startIndex,items.length-1))),[paused,setPaused]=useState(false),[progress,setProgress]=useState(0),[liked,setLiked]=useState<Set<string>>(new Set()),[saved,setSaved]=useState<Set<string>>(new Set());
 const item=items[index];
 useEffect(()=>{setLiked(readSet(LIKE_KEY));setSaved(readSet(SAVE_KEY))},[]);
 useEffect(()=>setProgress(0),[index]);
 useEffect(()=>{const previousOverflow=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{document.body.style.overflow=previousOverflow}},[]);
 const next=useCallback(()=>setIndex(i=>(i+1)%items.length),[items.length]),prev=useCallback(()=>setIndex(i=>(i-1+items.length)%items.length),[items.length]);
 useEffect(()=>{if(paused||!items.length)return;const timer=window.setInterval(()=>setProgress(p=>{if(p>=96){next();return 0}return p+4}),160);return()=>window.clearInterval(timer)},[paused,next,items.length]);
 useEffect(()=>{const key=(e:KeyboardEvent)=>{if(e.key==='Escape')onClose();if(e.key==='ArrowRight')en?next():prev();if(e.key==='ArrowLeft')en?prev():next();if(e.key===' '){e.preventDefault();setPaused(p=>!p)}};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[en,next,onClose,prev]);
 const toggle=(key:string,id:string,setter:(v:Set<string>)=>void,current:Set<string>)=>{const n=new Set(current);n.has(id)?n.delete(id):n.add(id);setter(n);writeSet(key,n);if(key===LIKE_KEY)window.dispatchEvent(new Event('mghal:photo-like-change'))};
 if(!item)return null;
 return <div className="mghal-story-overlay" role="dialog" aria-modal="true" aria-label={en?'Photo stories':'قصص الصور'}>
  <div className="mghal-story-progress">{items.map((x,i)=><span key={x.id}><i style={{width:i<index?'100%':i===index?progress+'%':'0%'}}/></span>)}</div>
  <header className="mghal-story-top"><span>{index+1} / {items.length}</span><div><button type="button" onClick={()=>setPaused(p=>!p)} aria-label={paused?(en?'Resume':'استئناف'):(en?'Pause':'إيقاف مؤقت')}>{paused?<Play/>:<Pause/>}</button><button type="button" onClick={onClose} aria-label={en?'Close':'إغلاق'}><X/></button></div></header>
  <button type="button" className="mghal-story-nav mghal-story-prev" onClick={prev} aria-label={en?'Previous':'السابق'}><ChevronLeft/></button>
  <article className="mghal-story-content"><div className="mghal-story-image"><Image src={item.src} alt={en?item.altEn:item.altAr} fill sizes="100vw" priority/></div><div className="mghal-story-caption"><h2>{en?item.titleEn:item.titleAr}</h2><p>{en?item.altEn:item.altAr}</p><div><button type="button" className={liked.has(item.id)?'is-active':''} onClick={()=>toggle(LIKE_KEY,item.id,setLiked,liked)} aria-pressed={liked.has(item.id)} aria-label={en?'Like photo':'إعجاب بالصورة'}><Heart fill={liked.has(item.id)?'currentColor':'none'}/></button><button type="button" className={saved.has(item.id)?'is-active':''} onClick={()=>toggle(SAVE_KEY,item.id,setSaved,saved)} aria-pressed={saved.has(item.id)} aria-label={en?'Save photo':'حفظ الصورة'}><Bookmark fill={saved.has(item.id)?'currentColor':'none'}/></button></div></div></article>
  <button type="button" className="mghal-story-nav mghal-story-next" onClick={next} aria-label={en?'Next':'التالي'}><ChevronRight/></button>
 </div>;
}
