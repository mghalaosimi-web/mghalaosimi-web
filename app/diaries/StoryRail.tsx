"use client";
import Image from "next/image";
import {useState} from "react";
import StoryViewer,{type StoryViewerItem} from "../components/StoryViewer";

type Props={en?:boolean};
const stories:StoryViewerItem[]=[
 {id:"story-diaries",src:"/profile-gallery/mghal-reading-portrait-2026.jpg",titleAr:"يومياتي",titleEn:"My diaries",altAr:"محطات من التعلّم والعمل وتطوير المنتجات الرقمية.",altEn:"Milestones from learning, engineering and building digital products.",detailUrl:"/diaries",shareUrl:"/diaries"},
 {id:"story-credentials",src:"/profile-gallery/mghal-professional-poster-01.png",titleAr:"الشهادات",titleEn:"Credentials",altAr:"أرشيف الشهادات والاعتمادات المهنية وروابط التحقق.",altEn:"Professional credentials and verification links.",detailUrl:"/certificates",shareUrl:"/certificates"},
 {id:"story-photos",src:"/profile-gallery/mghal-cultural-portrait-2026.png",titleAr:"الصور",titleEn:"Photos",altAr:"معرض الصور والهوية البصرية.",altEn:"Photo gallery and visual identity.",detailUrl:"/photos",shareUrl:"/photos"},
 {id:"story-waynah",src:"/assets/projects/waynah.svg",titleAr:"وَيْنَه؟",titleEn:"WAYNAH?",altAr:"مشروع دليل محلي للاكتشاف والوصول إلى الأماكن والخدمات في اليمن.",altEn:"A local discovery guide for places and services in Yemen.",detailUrl:"/projects/waynah",shareUrl:"/projects/waynah"}
];
export default function StoryRail({en=false}:Props){
 const [open,setOpen]=useState(false),[index,setIndex]=useState(0);
 return <section className="mghal-story-rail-shell" aria-label={en?"Featured stories":"القصص المميزة"}>
  <div className="mghal-diary-stories">
   {stories.map((story,i)=><button type="button" className="mghal-diary-story" key={story.id} onClick={()=>{setIndex(i);setOpen(true)}}>
    <span className="mghal-diary-story-ring w-16 h-16 aspect-square shrink-0 rounded-full overflow-hidden"><Image className="w-full h-full object-cover" src={story.src} alt="" width={64} height={64} unoptimized/></span><span className="mt-1.5">{en?story.titleEn:story.titleAr}</span>
   </button>)}
  </div>
  {open&&<StoryViewer items={stories} startIndex={index} onClose={()=>setOpen(false)} en={en}/>}
 </section>;
}
