"use client";
import Image from "next/image";
import {useEffect,useMemo,useState} from "react";
import {UserPlus,UserCheck} from "lucide-react";
import StoryViewer,{type StoryViewerItem} from "../components/StoryViewer";

type RailPost={id:string;slug:string;title:string;body:string;imageUrl:string|null;isStory:boolean;createdAt:string;mediaType?:"image"|"video";projectUrl?:string|null;projectSlug?:string|null};
type Props={en?:boolean;posts?:RailPost[]};
const VISITOR_KEY="mghal_visitor_v1";
const hasArabicScript=(value:string)=>/[\u0600-\u06FF]/.test(value);
const staticStories:StoryViewerItem[]=[
 {id:"story-credentials",src:"/profile-gallery/mghal-professional-poster-01.png",titleAr:"الشهادات",titleEn:"Credentials",altAr:"أرشيف الشهادات والاعتمادات المهنية وروابط التحقق.",altEn:"Professional credentials and verification links.",detailUrl:"/certificates",shareUrl:"/certificates"},
 {id:"story-photos",src:"/profile-gallery/mghal-cultural-portrait-2026.png",titleAr:"الصور",titleEn:"Photos",altAr:"معرض الصور والهوية البصرية.",altEn:"Photo gallery and visual identity.",detailUrl:"/photos",shareUrl:"/photos"}
];
function projectSlug(post:RailPost){return post.projectSlug||post.projectUrl?.match(/^\/projects\/([a-z0-9-]+)/)?.[1]||null}
function projectName(slug:string,en:boolean){
 const names:Record<string,[string,string]>={
  "waynah":["وَيْنَه؟","WAYNAH"],
  "yemen-ai":["منصة اليمن للذكاء الاصطناعي","Yemen AI"],
  "mghal-content-os":["منظومة المحتوى","M.GH.AL Content OS"],
  "manar-schedule-system":["جداول كلية المنار","Al-Manar Schedule"],
  "ciphersphere":["مختبر التشفير","CipherSphere"],
  "focusflow":["فوكس فلو","FocusFlow"],
  "mghal-official-website":["الموقع الرسمي","Official Website"],
  "almanar-schedule-system":["مستودع الجداول الثاني","Schedule Repository 2"],
  "abdulmalik-erp":["FixTrack للصيانة ونقاط البيع","FixTrack ERP"],
  "abdulmalik-store-pro":["نظام عبدالملك ERP","ABDULMALIK ERP"],
  "ramzei-erp":["رمزي ERP","Ramzei ERP"],
  "mghal-digital-os":["منظومة التشغيل الرقمية","M.GH.AL Digital OS"],
  "debwan-live":["ديوان لايف","DEBWAN LIVE"],
  "alnasr-supermarket-erp":["نظام النصر للسوبرماركت","AL-NASR Retail ERP"],
  "academic-os2":["المرافق الأكاديمي","Academic OS"],
  "abdulmalik-store-management":["إدارة متجر عبدالملك","Abdulmalik Store"],
  "academicos":["نسخة AcademicOS","AcademicOS Mirror"],
  "mghal-digital-automation":["أتمتة المحتوى (تفرع Postiz)","Digital Automation (Postiz Fork)"],
  "cryptolab-x":["مختبر CryptoLab-X","CryptoLab-X"]
 };
 return names[slug]?.[en?1:0]||slug.split("-").map(x=>x[0]?.toUpperCase()+x.slice(1)).join(" ");
}
function toStory(post:RailPost):StoryViewerItem{return{id:"post-"+post.id,src:post.imageUrl||"/profile-gallery/mghal-reading-portrait-2026.jpg",titleAr:post.title,titleEn:post.title,altAr:post.body,altEn:post.body,mediaType:post.mediaType||"image",detailUrl:post.projectUrl||"/diaries#"+post.slug,shareUrl:"/diaries#"+post.slug}}
export default function StoryRail({en=false,posts=[]}:Props){
 const [open,setOpen]=useState(false),[activeItems,setActiveItems]=useState<StoryViewerItem[]>([]),[followed,setFollowed]=useState<Set<string>>(new Set()),[visitorToken,setVisitorToken]=useState(""),[busy,setBusy]=useState<string|null>(null),[notice,setNotice]=useState("");
 const localizedPosts=en?posts.filter(post=>!hasArabicScript(post.title+' '+post.body)):posts;
 const groups=useMemo(()=>{
  const sorted=[...localizedPosts].filter(p=>p.isStory).sort((a,b)=>Date.parse(b.createdAt)-Date.parse(a.createdAt)||a.slug.localeCompare(b.slug));
  const projectMap=new Map<string,RailPost[]>(),personal:RailPost[]=[];
  for(const post of sorted){const slug=projectSlug(post);if(!slug){personal.push(post);continue}projectMap.set(slug,[...(projectMap.get(slug)||[]),post])}
  return {personal,projects:[...projectMap.entries()].map(([slug,items])=>({slug,items,stories:items.map(toStory)})).sort((a,b)=>Date.parse(b.items[0]?.createdAt||"")-Date.parse(a.items[0]?.createdAt||"")||a.slug.localeCompare(b.slug))};
 },[localizedPosts]);
 useEffect(()=>{let cancelled=false;(async()=>{try{const win=window as unknown as {__mghalVisitorPromise?:Promise<string>|null};let token=localStorage.getItem(VISITOR_KEY)||"";if(token.length<32){if(win.__mghalVisitorPromise){token=await win.__mghalVisitorPromise}else{win.__mghalVisitorPromise=(async()=>{const response=await fetch("/api/public/visitors",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({visitorToken:null,path:location.pathname})});const data=await response.json();if(!response.ok||!data.visitorToken)throw new Error("Visitor session unavailable");localStorage.setItem(VISITOR_KEY,data.visitorToken);return data.visitorToken as string})();try{token=await win.__mghalVisitorPromise}catch{win.__mghalVisitorPromise=null;return}}}if(cancelled||!token||token.length<32)return;setVisitorToken(token);const response=await fetch("/api/public/project-follows?visitorToken="+encodeURIComponent(token),{cache:"no-store"});const data=await response.json();if(response.ok&&!cancelled)setFollowed(new Set(Array.isArray(data.data)?data.data:[]))}catch{/* Follow controls remain available and report API errors on action. */}})();return()=>{cancelled=true}},[]);
 const openStories=(items:StoryViewerItem[])=>{if(!items.length)return;setActiveItems(items);setOpen(true)};
 async function toggleFollow(slug:string){if(!visitorToken){setNotice(en?"Preparing visitor session. Try again in a moment.":"يتم تجهيز جلسة المتابعة؛ حاول بعد لحظة.");return}if(busy)return;setBusy(slug);setNotice("");const isFollowing=followed.has(slug);try{const response=await fetch("/api/public/projects/"+encodeURIComponent(slug)+"/follow",{method:isFollowing?"DELETE":"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({visitorToken})});const data=await response.json().catch(()=>({}));if(!response.ok||data.success!==true)throw new Error(data.error?.message||(en?"Could not update follow.":"تعذر تحديث المتابعة."));setFollowed(current=>{const next=new Set(current);isFollowing?next.delete(slug):next.add(slug);return next});setNotice(isFollowing?(en?"Project unfollowed.":"تم إلغاء متابعة المشروع."):(en?"Following this project.":"أصبحت تتابع هذا المشروع."))}catch(error){setNotice(error instanceof Error?error.message:(en?"Follow failed.":"فشلت المتابعة."))}finally{setBusy(null)}}
 const personalStories=groups.personal.map(toStory);
 const localizedStatic=staticStories.map(s=>en?{...s,detailUrl:s.detailUrl?'/en'+s.detailUrl:undefined,shareUrl:s.shareUrl?'/en'+s.shareUrl:undefined}:s);
 const rail=[...(personalStories.length?[{id:"personal",label:en?"My diary":"يومياتي",src:groups.personal[0]?.imageUrl||"/profile-gallery/mghal-reading-portrait-2026.jpg",stories:personalStories,slug:null as string|null}]:[]),...groups.projects.map(g=>({id:g.slug,label:projectName(g.slug,en),src:g.items[0]?.imageUrl||"/profile-gallery/mghal-reading-portrait-2026.jpg",stories:g.stories,slug:g.slug})),...localizedStatic.map(s=>({id:s.id,label:en?s.titleEn:s.titleAr,src:s.src,stories:[s],slug:null as string|null}))];
 return <section className="mghal-story-rail-shell" aria-label={en?"Stories by creator and project":"قصص منفصلة حسب صاحبها ومشروعها"}>
  <div className="mghal-story-rail-heading"><strong>{en?"Stories":"القصص"}</strong><a href={en?"/en/diaries":"/diaries"}>{en?"All stories":"كل القصص"} ↗</a></div>
  <div className="mghal-diary-stories">
   {rail.map(item=><div className="mghal-story-rail-item" key={item.id}>
    <button type="button" className="mghal-diary-story" onClick={()=>openStories(item.stories)} aria-label={(en?"Open stories: ":"عرض قصص: ")+item.label}>
     <span className="mghal-diary-story-ring w-16 h-16 aspect-square shrink-0 rounded-full overflow-hidden">{item.src.match(/\.(mp4|webm|mov)(\?|$)/i)?<video src={item.src} muted playsInline/>:<Image className="w-full h-full object-cover" src={item.src} alt="" width={64} height={64} unoptimized/>}</span><span className="mt-1.5 leading-normal py-0.5 mb-1">{item.label}</span>
    </button>
    {item.slug&&<button type="button" className="mghal-project-follow" onClick={()=>toggleFollow(item.slug!)} disabled={busy===item.slug} aria-pressed={followed.has(item.slug)}>{followed.has(item.slug)?<UserCheck size={13}/>:<UserPlus size={13}/>} {followed.has(item.slug)?(en?"Following":"تتابعه"):(en?"Follow":"متابعة")}</button>}
   </div>)}
  </div>
  {notice&&<p className="mghal-project-follow-notice" role="status">{notice}</p>}
  {open&&<StoryViewer items={activeItems} onClose={()=>setOpen(false)} en={en}/>}
 </section>;
}
