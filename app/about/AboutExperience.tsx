"use client";

import {useEffect,useState} from "react";
import Image from "next/image";
import Link from "next/link";
import {ArrowDownToLine,ArrowUpLeft,ArrowUpRight,BookOpen,Compass,ExternalLink,FileText,GraduationCap,Layers,Share2,Target,Workflow} from "lucide-react";

type Locale="ar"|"en";
type Section="overview"|"academic"|"focus"|"work"|"learning"|"principles";
type Track="professional"|"personal";

const tabs=[
 {id:"overview" as const,ar:"نظرة عامة",en:"Overview",Icon:Compass},
 {id:"academic" as const,ar:"المسار الأكاديمي",en:"Academic Journey",Icon:GraduationCap},
 {id:"focus" as const,ar:"مجالات الاهتمام",en:"Focus Areas",Icon:Layers},
 {id:"work" as const,ar:"المشاريع والعمل",en:"Projects & Work",Icon:Workflow},
 {id:"learning" as const,ar:"التعلم والتطوير",en:"Learning",Icon:BookOpen},
 {id:"principles" as const,ar:"الرؤية والمنهجية",en:"Principles",Icon:Target},
];

const personalAr=[
 {date:"28 ديسمبر 2006",title:"الجذور والانطلاقة المبكرة",body:"في الثامن والعشرين من ديسمبر عام 2006، بدأت قصتي في قلب الطبيعة الجبلية الصلبة بمحافظة حجة (مديرية حجة – الشراقي – عزلة الغزي). نشأتُ كأصغر إخوتي في كنف أسرة مترابطة، وتعلمت منذ خطواتي الأولى أن الطموح لا ينتظر بلوغ سن معينة. التحقت بالصف الأول الابتدائي وأنا في الخامسة من عمري فقط، ولم يكن صغر السن يوماً عائقاً، بل كان دافعاً لترسيخ عقلية لا تقبل إلا بالامتياز، ولا ترى في التحدي إلا مساحة لإثبات الذات."},
 {date:"9 أغسطس 2016",title:"المنعطف المفصلي والنضج قبل الأوان",body:"في التاسع من أغسطس عام 2016، وأنا في التاسعة من عمري، توقف الزمن للحظة برحيل والدي (رحمه الله). في تلك اللحظة، انتهت الطفولة التقليدية وبدأ الوعي الحقيقي بمعنى المسؤولية. كنت محظوظاً بعائلة شكلت حولي جداراً صلباً لم يسمح للانكسار أن يتسلل إلينا؛ حمل أخي الأكبر \"ربيش\" الراية مبكراً، وتجلى دور عمي \"عثمان العصيمي\" كأبٍ بعد الأب وسندٍ لا يلين، إلى جانب عمي \"دبوان\" وبقية الأسرة. لم يكتفوا بالدعم العابر، بل صنعوا المستحيل لضمان استقرارنا ومواصلة طريقنا. من هذا الموقف، أدركت درساً مبكراً ما زال يحكمني حتى اليوم: الوفاء ليس كلمات تُقال، بل نجاح يُبنى ليكون ردّاً حقيقياً للجميل."},
 {date:"2018 – 2022",title:"مدرسة الحياة والاعتماد على الذات",body:"بين الثانية عشرة والسادسة عشرة من عمري، اخترت ألا أكون مجرد متفرج على الحياة. خضت تجارب ميدانية قاسية خارج مسقط رأسي، وتنقلت للعمل في مجالات متنوعة بين صنعاء وعمران. كانت تلك السنوات بمثابة مصنع حقيقي صقل انضباطي، وعلّمني قراءة الواقع، والاعتماد الكلي على نفسي في أصعب الظروف. في خضم تلك التجارب، بدأت عملي كمصور برفقة عمي \"عثمان\" في مبادراته المجتمعية والإنسانية. لم تكن الكاميرا مجرد أداة توثيق، بل كانت نافذتي الأولى على عالم التقنية، والاهتمام بالتفاصيل، وفهم كيف يمكن للصورة والتقنية أن تلامس حياة الناس."},
 {date:"2023 – 2024",title:"الشغف التقني.. والعودة من حافة الموت",body:"في عام 2023، اتخذ شغفي التقني مساراً عملياً منظماً بدراستي لصيانة وبرمجة الهواتف الذكية. وفي عام 2024، أنهيت المرحلة الثانوية، لأجد نفسي مباشرة أمام أقسى اختبار في حياتي. تعرضتُ لحادث مروري مروع وضعني وجهاً لوجه مع الموت، ودخلت على إثره في غيبوبة كاملة استمرت 18 يوماً في العناية المركزة. في تلك الأيام الحالكة، تجلى معدن عمي \"عثمان\" مرة أخرى؛ وقف بجانبي في كل لحظة، وتكفل برحلة العلاج المعقدة والعمليات الجراحية حتى استعدت عافيتي بالكامل. لم أخرج من ذلك الحادث كما دخلته. النجاة بعد 18 يوماً من الغيبوبة لم تكن مجرد صدفة، بل كانت ميلاداً جديداً ويقيناً قاطعاً بأن الوقت أثمن من أن يُهدر في الهوامش، وأنني نجوت لأبني شيئاً يبقى."},
 {date:"2024 – الحاضر",title:"الهندسة، القيادة، وصناعة الأثر",body:"دخلت كلية المنار الجامعية لدراسة تقنية المعلومات، وأنا اليوم في المستوى الثالث ومندوب لدفعتي. منذ اليوم الأول، تجاوزت عقلية الطالب الذي يدرس لاجتياز الاختبارات فقط، ووجهت كامل طاقتي نحو الهدف العملي: هندسة الأنظمة وبناء حلول برمجية حقيقية. في هذه الرحلة الأكاديمية والعملية الشاقة، كان ولا يزال صديقي ورفيق دربي \"عرفات الكاملي\" هو الملهم والمحفز الدائم؛ معه أسهر، وأجتهد، وأخطط، كشريك نجاح وأخٍ أثبتت الأيام معدنه ولم تغيره الظروف. اليوم، تتجسد هويتي المهنية تحت العلامة (M.GH.AL) كمهندس برمجيات متكامل (Full-Stack Developer) ومعماري لأنظمة المؤسسات (ERP). أؤمن بأن العمل الحقيقي يتحدث عن نفسه دون الحاجة إلى استعراض؛ لذلك تركت حسابي على منصة GitHub ليكون السجل المفتوح الذي يضم عشرات الأنظمة والمنصات والمشاريع التي طورتها بجهد متواصل وشغف لا يهدأ. ورغم كل هذا التطور التقني والتعمق في هندسة البرمجيات، لا زلت حتى هذه اللحظة مستمراً بفخر في عملي كمصور مع عمي عثمان؛ لأن النضج الحقيقي يعني ألا تنسى الجذور التي صنعتك، وأن تدرك أن أعظم الأنظمة البرمجية لا قيمة لها ما لم تكن في خدمة الإنسان."}
];

const personalEn=[
 {date:"28 December 2006",title:"Roots and an early beginning",body:"My story began on 28 December 2006, amid the rugged mountain landscape of Hajjah Governorate (Hajjah District – Al-Sharaqi – Al-Ghazi Uzlah). I grew up as the youngest of my siblings in a close-knit family, and from my earliest steps I learned that ambition does not wait for a certain age. I entered the first grade of primary school at just five years old. My young age was never an obstacle; it became a motivation to build a mindset that accepts nothing less than excellence and sees every challenge as an opportunity to prove itself."},
 {date:"9 August 2016",title:"A defining turning point and growing up early",body:"On 9 August 2016, when I was nine years old, time seemed to stop for a moment when my father passed away (may God have mercy on him). Traditional childhood ended in that moment, and a true awareness of responsibility began. I was fortunate to have a family that formed a solid wall around me and would not let hardship break us. My older brother, Rabish, took up the responsibility early. My uncle, Othman Al-Aosimi, became a father after my father and an unwavering source of support, alongside my uncle Dabwan and the rest of the family. They did not offer only passing support; they did everything possible to secure our stability and allow us to continue our path. From this experience, I learned an early lesson that still guides me: loyalty is not words spoken; it is success built as a genuine way of giving back."},
 {date:"2018 – 2022",title:"The school of life and self-reliance",body:"Between the ages of twelve and sixteen, I chose not to be a mere spectator in life. I went through demanding field experiences away from my hometown and moved between different kinds of work in Sana’a and Amran. Those years became a true workshop that strengthened my discipline, taught me to read reality, and made me rely entirely on myself in difficult circumstances. During those experiences, I began working as a photographer alongside my uncle Othman in his community and humanitarian initiatives. The camera was not merely a documentation tool; it was my first window into technology, attention to detail, and understanding how images and technology can touch people's lives."},
 {date:"2023 – 2024",title:"A passion for technology—and a return from the edge of death",body:"In 2023, my interest in technology took a structured, practical direction through studying smartphone maintenance and programming. In 2024, I completed secondary school and immediately faced the hardest test of my life. I was involved in a devastating traffic accident that brought me face to face with death. As a result, I fell into a complete coma that lasted 18 days in intensive care. During those dark days, my uncle Othman showed his true character once again. He stood beside me at every moment and took responsibility for the complex treatment journey and surgical operations until I fully recovered. I did not leave that accident as the same person who entered it. Surviving 18 days in a coma was not merely chance; it was a new birth and an unshakable conviction that time is too precious to waste on the margins, and that I survived to build something lasting."},
 {date:"2024 – Present",title:"Engineering, leadership, and creating impact",body:"I joined Al-Manar College to study Information Technology, and today I am in the third level and serve as the representative of my cohort. From the first day, I moved beyond the mindset of a student who studies only to pass exams and directed my energy toward a practical goal: engineering systems and building real software solutions. Throughout this demanding academic and practical journey, my friend and companion, Arafat Al-Kamali, has been—and remains—a constant source of inspiration and motivation. We stay up late, work hard, and plan together as partners in success and brothers whose bond has stood the test of time and circumstances. Today, my professional identity takes shape under the M.GH.AL brand as a Full-Stack Developer and an architect of enterprise systems (ERP). I believe genuine work speaks for itself without the need for display; therefore, I have left my GitHub account as an open record containing dozens of systems, platforms, and projects that I have developed through continuous effort and unceasing passion. Despite this technical growth and deeper engagement with software engineering, I still proudly continue working as a photographer with my uncle Othman. True maturity means never forgetting the roots that shaped you, and understanding that the greatest software systems have no value unless they serve people."}
];

const copy={
 ar:{
  eyebrow:"الملف الشخصي الرسمي · M.GH.AL",
  role:"طالب تقنية معلومات · مطوّر Full-Stack · مهندس برمجيات",
  intro:"أبني أنظمة برمجية وحلولاً رقمية، وأجمع بين الدراسة الأكاديمية والتطبيق العملي، مع اهتمام بهندسة البرمجيات والأنظمة المؤسسية وتجربة المستخدم.",
  facts:["كلية المنار — المستوى الثالث ومندوب الدفعة","26 شهادة موثقة","19 مشروعاً","ORCID 0009-0000-6007-3170"],
  contact:"بطاقة الاتصال",cv:"تنزيل السيرة الذاتية PDF",share:"مشاركة الملف",github:"GitHub ↗",
  professional:"المسيرة المهنية والأكاديمية",personal:"مسيرتي الشخصية",
  professionalSub:"المعرفة الأكاديمية، مجالات العمل، والمشاريع",personalSub:"محطات صنعت التجربة وشكّلت الرؤية",
  quote:"لا تُقاس الأعمار بعدد السنوات التي نعيشها، بل بحجم المسؤوليات التي نحملها مبكراً، وبقدرتنا على تحويل الانكسارات إلى أنظمة متماسكة تصنع أثراً حقيقياً.",
  timeline:"محطات من رحلتي",closing:"ولا زال التطوير والبناء مستمراً... يوثق هذا النص مسيرتي حتى تاريخ اليوم: 3 ديسمبر 2026 (2026/12/03).",
  sections:["نظرة عامة","المسار الأكاديمي","مجالات الاهتمام","المشاريع والعمل","التعلم والتطوير","الرؤية والمنهجية"],
  introTitle:"أدرس تقنية المعلومات وأبني أنظمة برمجية",
  introText:"أنا محمد غالب العصيمي، طالب تقنية معلومات ومطوّر برمجيات شامل من اليمن. أعمل على بناء تطبيقات ويب وأنظمة مؤسسية، وأهتم بهندسة البرمجيات وقواعد البيانات والذكاء الاصطناعي التطبيقي.",
  academicTitle:"المسار الأكاديمي",
  academicText:"أدرس بكالوريوس تقنية المعلومات في كلية المنار للعلوم والتكنولوجيا، وأنا في المستوى الثالث ومندوب دفعتي. أركز على تحويل المعرفة الأكاديمية إلى تطبيقات ومشاريع عملية.",
  focusTitle:"مجالات الاهتمام",
  focusText:"هندسة البرمجيات، تطوير Full-Stack، الأنظمة المؤسسية وERP، قواعد البيانات، الذكاء الاصطناعي التطبيقي، وتجربة المستخدم. الأمن السيبراني مجال اهتمام وتعلّم، وليس تخصص الدرجة الأكاديمية.",
  workTitle:"المشاريع والعمل",
  workText:"سجل عملي يضم 19 مشروعاً وفق بيانات الملف، من بينها أنظمة ومنصات وتطبيقات أعمل على بنائها وتطويرها. راجع مركز المشاريع للاطلاع على التفاصيل والحالة الحالية لكل مشروع.",
  learningTitle:"التعلم والتطوير",
  learningText:"أواصل تطوير مهاراتي عبر الدراسة الجامعية والتطبيق العملي والشهادات والاعتمادات الموثقة. يعرض مركز الشهادات السجل المتاح وروابط التحقق.",
  principlesTitle:"الرؤية والمنهجية",
  principlesText:"أبدأ بفهم المشكلة والمتطلبات، ثم تصميم النظام وتنفيذه واختباره وتوثيقه. أقدّم الدليل على الادعاء، وأبني حلولاً قابلة للصيانة والتوسع وتخدم الإنسان.",
  credentials:"مركز الشهادات",projects:"مركز المشاريع",shareDone:"تم نسخ رابط الصفحة",shareFailed:"تعذر مشاركة الرابط من هذا المتصفح",
  locale:"ar"
 },
 en:{
  eyebrow:"OFFICIAL PROFILE · M.GH.AL",
  role:"Information Technology Student · Full-Stack Developer · Software Engineer",
  intro:"I build software systems and digital solutions, combining academic study with practical engineering in software, enterprise systems, and user experience.",
  facts:["Al-Manar College — Level 3 & Cohort Representative","26 documented credentials","19 projects","ORCID 0009-0000-6007-3170"],
  contact:"Contact card (.vcf)",cv:"Download CV (PDF)",share:"Share profile",github:"GitHub ↗",
  professional:"Professional & Academic",personal:"My Journey",
  professionalSub:"Academic learning, areas of practice, and projects",personalSub:"The milestones that shaped my experience and outlook",
  quote:"Age is not measured by the number of years we live, but by the weight of the responsibilities we carry early, and by our ability to turn setbacks into coherent systems that create real impact.",
  timeline:"Milestones along my journey",closing:"Development and building are still ongoing... This text documents my journey up to 3 December 2026 (2026/12/03).",
  sections:["Overview","Academic Journey","Focus Areas","Projects & Work","Learning & Development","Vision & Methodology"],
  introTitle:"Studying IT. Building software systems.",
  introText:"I’m Mohammed Ghaleb Alaosimi, an Information Technology student and Full-Stack Developer from Yemen. I build web applications and enterprise systems, with interests in software engineering, databases, and applied AI.",
  academicTitle:"Academic Journey",
  academicText:"I am studying for a Bachelor’s degree in Information Technology at Al-Manar College for Science and Technology. I am currently in Level 3 and serve as my cohort representative, focusing on turning academic knowledge into practical work.",
  focusTitle:"Focus Areas",
  focusText:"Software engineering, Full-Stack development, enterprise systems and ERP, databases, applied AI, and user experience. Cybersecurity is an area of personal learning interest, not my academic degree specialization.",
  workTitle:"Projects & Work",
  workText:"My work record includes 19 projects, according to the profile information, spanning systems, platforms, and applications I build and develop. Visit the projects center for each project's details and current status.",
  learningTitle:"Learning & Development",
  learningText:"I continue to develop through university study, practical work, and documented credentials. The credentials center provides the available record and verification links.",
  principlesTitle:"Vision & Methodology",
  principlesText:"I begin by understanding the problem and requirements, then design, implement, test, and document the system. I value evidence over claims and build maintainable, scalable solutions that serve people.",
  credentials:"Credentials Center",projects:"Projects Center",shareDone:"Page link copied",shareFailed:"This browser could not share the link",
  locale:"en"
 }
};

const contentBySection=(t:typeof copy.ar)=>[
 {id:"overview",title:t.introTitle,text:t.introText,Icon:Compass},
 {id:"academic",title:t.academicTitle,text:t.academicText,Icon:GraduationCap},
 {id:"focus",title:t.focusTitle,text:t.focusText,Icon:Layers},
 {id:"work",title:t.workTitle,text:t.workText,Icon:Workflow},
 {id:"learning",title:t.learningTitle,text:t.learningText,Icon:BookOpen},
 {id:"principles",title:t.principlesTitle,text:t.principlesText,Icon:Target}
];

export default function AboutExperience({locale,initialTrack}:{locale:Locale;initialTrack:Track}){
 const isEn=locale==="en";
 const t=isEn?copy.en:copy.ar;
 const [section,setSection]=useState<Section>("overview");
 const [track,setTrack]=useState<Track>(initialTrack);
 const [shareMessage,setShareMessage]=useState("");
 const Arrow=isEn?ArrowUpRight:ArrowUpLeft;
 const sections=contentBySection(t);
 useEffect(()=>{
  const syncTrack=()=>setTrack(new URL(window.location.href).searchParams.get("track")==="journey"?"personal":"professional");
  window.addEventListener("popstate",syncTrack);
  return ()=>window.removeEventListener("popstate",syncTrack);
 },[]);
 function selectTrack(next:Track){
  setTrack(next);
  const url=new URL(window.location.href);
  if(next==="personal")url.searchParams.set("track","journey");
  else url.searchParams.delete("track");
  window.history.pushState({track:next},"",url);
 }
 async function shareProfile(){
  const url=window.location.href;
  try{
   if(navigator.share){await navigator.share({title:isEn?"Mohammed Ghaleb Alaosimi — M.GH.AL":"محمد غالب العصيمي — M.GH.AL",url});return;}
   await navigator.clipboard.writeText(url);
   setShareMessage(t.shareDone);
  }catch{
   try{await navigator.clipboard.writeText(url);setShareMessage(t.shareDone);}
   catch{setShareMessage(t.shareFailed);}
  }
 }
 return <main className="content-page ab2" dir={isEn?"ltr":"rtl"} lang={locale}>
  <div className="ab2-shell">
   <div className="ab2-eyebrow"><span>{t.eyebrow}</span><span>M.GH.AL / PROFILE 001</span></div>
   <section className="ab2-hero">
    <div className="ab2-copy">
     <span className="ab2-kicker">SOFTWARE ENGINEERING · FULL-STACK · ENTERPRISE SYSTEMS</span>
     <h1>{isEn?"Mohammed Ghaleb Alaosimi":"محمد غالب العصيمي"}</h1>
     <h2>{t.role}</h2>
     <p>{t.intro}</p>
     <div className="ab2-facts">{t.facts.map((fact,i)=><span key={i}>{fact}</span>)}</div>
     <div className="ab2-actions">
      <a className="ab2-button ab2-button-primary ab2-cv-link" href={isEn?"/en/resume.html":"/resume.html"}><FileText size={16}/>{t.cv}</a>
      <a className="ab2-button ab2-button-primary" href="/mghal-contact.vcf" download><ArrowDownToLine size={16}/>{t.contact}</a>
      <button className="ab2-button" type="button" onClick={shareProfile}><Share2 size={16}/>{t.share}</button>
      <a className="ab2-button" href="https://github.com/mghalaosimi-web" target="_blank" rel="noreferrer">{t.github}<ExternalLink size={14}/></a>
     </div>
     {shareMessage?<p className="ab2-feedback" role="status">{shareMessage}</p>:null}
    </div>
    <figure className="ab2-portrait">
     <Image src="/profile-gallery/mghal-cultural-portrait-2026.png" alt={isEn?"Heritage-inspired portrait of Mohammed Ghaleb Alaosimi":"الصورة التراثية لمحمد غالب العصيمي"} width={640} height={640} priority/>
     <figcaption><b>M.GH.AL</b><span>{isEn?"SOFTWARE × SYSTEMS":"هندسة البرمجيات × الأنظمة"}</span></figcaption>
    </figure>
   </section>
   <nav className="ab2-track" aria-label={isEn?"Choose profile journey":"اختر المسار الذي تريد عرضه"}>
    <button type="button" className={track==="professional"?"is-active":""} aria-pressed={track==="professional"} onClick={()=>selectTrack("professional")}><span>01</span><b>{t.professional}</b><small>{t.professionalSub}</small></button>
    <button type="button" className={track==="personal"?"is-active":""} aria-pressed={track==="personal"} onClick={()=>selectTrack("personal")}><span>02</span><b>{t.personal}</b><small>{t.personalSub}</small></button>
   </nav>
   {track==="professional"?(
    <section id="ab2-professional" className="ab2-professional" aria-label={t.professional}>
     <div className="ab2-section-heading"><div><span>01 / PROFESSIONAL PROFILE</span><h2>{t.professional}</h2></div><p>{t.professionalSub}</p></div>
     <div className="ab2-pills" role="tablist" aria-label={isEn?"Professional sections":"أقسام المسيرة المهنية والأكاديمية"}>{tabs.map(({id,ar,en,Icon})=><button key={id} type="button" role="tab" aria-selected={section===id} aria-controls="ab2-panel" id={"ab2-tab-"+id} tabIndex={section===id?0:-1} className={section===id?"is-active":""} onClick={()=>setSection(id)}><Icon size={16}/><span>{isEn?en:ar}</span></button>)}</div>
     <div className="ab2-panel" role="tabpanel" id="ab2-panel" aria-labelledby={"ab2-tab-"+section}>
      {sections.filter(item=>item.id===section).map(({id,title,text,Icon})=><article key={id}><span className="ab2-panel-icon"><Icon size={22}/></span><div><span className="ab2-index">M.GH.AL / {String(tabs.findIndex(tab=>tab.id===id)+1).padStart(2,"0")}</span><h3>{title}</h3><p>{text}</p><div className="ab2-panel-links"><Link href="/credentials">{t.credentials}<Arrow size={14}/></Link><Link href="/projects">{t.projects}<Arrow size={14}/></Link></div></div></article>)}
     </div>
    </section>
   ):(
    <section id="ab2-personal" className="ab2-personal" aria-label={t.personal}>
     <blockquote className="ab2-quote"><span>MY JOURNEY / STATEMENT</span><p>“{t.quote}”</p></blockquote>
     <div className="ab2-section-heading"><div><span>02 / PERSONAL HISTORY</span><h2>{t.timeline}</h2></div></div>
     <div className="ab2-timeline">{(isEn?personalEn:personalAr).map((item,i)=><article className="ab2-milestone" key={item.date}><div className="ab2-marker"><span>{String(i+1).padStart(2,"0")}</span></div><div className="ab2-milestone-card"><time dir="ltr" className="inline-block">{item.date}</time><h3>{item.title}</h3><p>{item.body}</p></div></article>)}</div>
     <p className="ab2-closing">{t.closing}</p>
    </section>
   )}
   <footer className="ab2-footer"><b>M.GH.AL</b><span>Building Systems. Engineering with Purpose.</span><Link href={isEn?"/en/contact":"/contact"}>{isEn?"Professional Contact":"للتواصل المهني"}<Arrow size={14}/></Link></footer>
  </div>
 </main>;
}
