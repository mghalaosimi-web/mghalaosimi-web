"use client";
import Image from "next/image";
import {useCallback,useEffect,useRef,useState} from "react";
import {Bookmark,ChevronLeft,ChevronRight,ExternalLink,Heart,Pause,Play,Share2,X} from "lucide-react";

export type StoryViewerItem={
 id:string;src:string;titleAr:string;titleEn:string;altAr:string;altEn:string;
 mediaType?:"image"|"video";shareUrl?:string;detailUrl?:string;
};
type Props={items:StoryViewerItem[];startIndex?:number;onClose:()=>void;en?:boolean};
const LIKE_KEY="mghal:story-likes:v2",SAVE_KEY="mghal:story-saves:v2";
function readSet(key:string):Set<string>{try{const x=JSON.parse(localStorage.getItem(key)||"[]");return new Set(Array.isArray(x)?x.filter((v):v is string=>typeof v==="string"):[])}catch{return new Set()}}
function writeSet(key:string,x:Set<string>){try{localStorage.setItem(key,JSON.stringify([...x]))}catch{/* Storage can be unavailable. */}}
export default function StoryViewer({items,startIndex=0,onClose,en=false}:Props){
 const [index,setIndex]=useState(Math.max(0,Math.min(startIndex,items.length-1)));
 const dialogRef=useRef<HTMLDivElement>(null);
 const returnFocusRef=useRef<HTMLElement|null>(null);
 useEffect(()=>{
  returnFocusRef.current=document.activeElement instanceof HTMLElement?document.activeElement:null;
  const previousOverflow=document.body.style.overflow;
  document.body.style.overflow="hidden";
  const getFocusable=()=>Array.from(dialogRef.current?.querySelectorAll<HTMLElement>('button:not([disabled]),a[href],[tabindex]:not([tabindex="-1"])')??[]).filter((node)=>!node.hidden&&node.getAttribute("aria-hidden")!=="true"&&node.getClientRects().length>0);
  const focusFirst=()=>getFocusable()[0]?.focus()??dialogRef.current?.focus();
  const containFocus=(event:FocusEvent)=>{if(dialogRef.current&&!dialogRef.current.contains(event.target as Node))focusFirst()};
  document.addEventListener("focusin",containFocus,true);
  focusFirst();
  return()=>{document.removeEventListener("focusin",containFocus,true);document.body.style.overflow=previousOverflow;returnFocusRef.current?.focus()};
 },[]);
 const [paused,setPaused]=useState(false),[progress,setProgress]=useState(0);
 const [liked,setLiked]=useState<Set<string>>(new Set()),[saved,setSaved]=useState<Set<string>>(new Set()),[notice,setNotice]=useState("");
 const item=items[index];
 const localizedPath=(path:string)=>en&&path.startsWith("/")&&!path.startsWith("/en/")?"/en"+path:path;
 useEffect(()=>{setLiked(readSet(LIKE_KEY));setSaved(readSet(SAVE_KEY))},[]);
 useEffect(()=>setProgress(0),[index]);

 const next=useCallback(()=>setIndex(i=>(i+1)%items.length),[items.length]);
 const prev=useCallback(()=>setIndex(i=>(i-1+items.length)%items.length),[items.length]);
 useEffect(()=>{if(paused||!items.length||item?.mediaType==="video")return;const timer=window.setInterval(()=>setProgress(p=>{if(p>=96){next();return 0}return p+4}),160);return()=>window.clearInterval(timer)},[paused,next,items.length,item?.mediaType]);
 useEffect(()=>{const key=(e:KeyboardEvent)=>{
  if(e.key==="Escape"){e.preventDefault();onClose();return}
  if(e.key==="ArrowRight"){en?next():prev();return}
  if(e.key==="ArrowLeft"){en?prev():next();return}
  if(e.key===" "&&!(e.target instanceof HTMLButtonElement)){e.preventDefault();setPaused(p=>!p)}
  if(e.key==="Tab"){
   const nodes=Array.from(dialogRef.current?.querySelectorAll<HTMLElement>('button:not([disabled]),a[href],[tabindex]:not([tabindex="-1"])')??[]).filter((node)=>!node.hidden&&node.getAttribute("aria-hidden")!=="true"&&node.getClientRects().length>0);
   if(!nodes.length){e.preventDefault();dialogRef.current?.focus();return;}
   const first=nodes[0],last=nodes[nodes.length-1];
   if(!dialogRef.current?.contains(document.activeElement)){e.preventDefault();first.focus();return;}
   if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
   else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  }
 };window.addEventListener("keydown",key);return()=>window.removeEventListener("keydown",key)},[en,next,onClose,prev]);
 const toggle=(key:string,id:string,setter:(v:Set<string>)=>void,current:Set<string>)=>{const n=new Set(current);n.has(id)?n.delete(id):n.add(id);setter(n);writeSet(key,n)};
 async function share(){if(!item)return;const url=new URL(localizedPath(item.shareUrl||"/diaries"),window.location.origin).toString();try{if(navigator.share)await navigator.share({title:en?item.titleEn:item.titleAr,text:en?item.altEn:item.altAr,url});else if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(url);else throw new Error("share unavailable");setNotice(en?"Link ready to share.":"تم تجهيز رابط المشاركة.")}catch(error){if(error instanceof Error&&error.name==="AbortError")return;setNotice(en?"Could not share this story.":"تعذرت مشاركة القصة.")}}
 if(!item)return null;
 return <div ref={dialogRef} className="mghal-story-overlay" role="dialog" aria-modal="true" aria-label={en?"Stories":"القصص"} tabIndex={-1}>
  <div className="mghal-story-progress">{items.map((x,i)=><span key={x.id}><i style={{width:i<index?"100%":i===index?progress+"%":"0%"}}/></span>)}</div>
  <header className="mghal-story-top"><span>{index+1} / {items.length}</span><div><button type="button" onClick={()=>setPaused(p=>!p)} aria-label={paused?(en?"Resume":"استئناف"):(en?"Pause":"إيقاف مؤقت")}>{paused?<Play/>:<Pause/>}</button><button type="button" onClick={onClose} aria-label={en?"Close":"إغلاق"}><X/></button></div></header>
  <button type="button" className="mghal-story-nav mghal-story-prev" onClick={prev} aria-label={en?"Previous":"السابق"}><ChevronLeft/></button>
  <article className="mghal-story-content"><div className="mghal-story-image">{item.mediaType==="video"?<video src={item.src} autoPlay={!paused} muted playsInline loop controls={paused} aria-label={en?item.altEn:item.altAr}/>:<Image src={item.src} alt={en?item.altEn:item.altAr} fill sizes="100vw" priority/>}</div>
   <div className="mghal-story-caption"><h2>{en?item.titleEn:item.titleAr}</h2><p>{en?item.altEn:item.altAr}</p>
    <div className="mghal-story-actions">
     <button type="button" className={liked.has(item.id)?"is-active":""} onClick={()=>toggle(LIKE_KEY,item.id,setLiked,liked)} aria-pressed={liked.has(item.id)} aria-label={en?"Like":"إعجاب"}><Heart fill={liked.has(item.id)?"currentColor":"none"}/></button>
     <button type="button" className={saved.has(item.id)?"is-active":""} onClick={()=>toggle(SAVE_KEY,item.id,setSaved,saved)} aria-pressed={saved.has(item.id)} aria-label={en?"Save":"حفظ"}><Bookmark fill={saved.has(item.id)?"currentColor":"none"}/></button>
     <button type="button" onClick={share} aria-label={en?"Share":"مشاركة"}><Share2/></button>
     {item.detailUrl&&<a href={localizedPath(item.detailUrl)}><ExternalLink/>{en?"Open details":"فتح التفاصيل"}</a>}
    </div>{notice&&<small role="status">{notice}</small>}
   </div>
  </article>
  <button type="button" className="mghal-story-nav mghal-story-next" onClick={next} aria-label={en?"Next":"التالي"}><ChevronRight/></button>
 </div>;
}
