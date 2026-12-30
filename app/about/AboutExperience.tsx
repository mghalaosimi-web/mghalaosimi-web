"use client";
import { OFFICIAL_PORTRAIT_SRC } from '../../lib/profile-portrait';

import {useEffect,useState} from "react";
import Image from "next/image";
import Link from "next/link";
import {ArrowDownToLine,ArrowUpLeft,ArrowUpRight,BookOpen,Compass,ExternalLink,FileText,GraduationCap,Layers,Share2,Target,Workflow} from "lucide-react";

type Locale="ar"|"en";
type Track="professional"|"personal";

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
  role:"مهندس برمجيات · مطوّر Full-Stack · مهندس أنظمة مؤسسية · مؤسس M.GH.AL",
  intro:"أنا محمد غالب ناصر العصيمي؛ مهندس برمجيات ومطوّر Full-Stack وطالب تقنية معلومات من اليمن. أُهندس الأنظمة الرقمية وأطوّر المنتجات البرمجية من تحليل الفكرة والمتطلبات إلى تصميم المعمارية وبناء الواجهات والخدمات وقواعد البيانات واختبار الحلول. أعمل على منظومة M.GH.AL التقنية التي تجمع مشاريعي ومؤسساتي ومبادراتي وتعاوناتي تحت هوية واحدة متعددة التخصصات.",
  facts:["طالب تقنية معلومات — كلية المنار للعلوم والتكنولوجيا","مؤسس منظومة M.GH.AL التقنية","هندسة البرمجيات والأنظمة المؤسسية وERP","ORCID 0009-0000-6007-3170"],
  contact:"بطاقة الاتصال",cv:"تنزيل السيرة الذاتية PDF",share:"مشاركة الملف",github:"GitHub ↗",
  professional:"المسيرة المهنية والأكاديمية",personal:"مسيرتي الشخصية",
  professionalSub:"هويتي التقنية، خلفيتي الأكاديمية، مجالات عملي، ومنظومة مشاريعي",personalSub:"محطات صنعت التجربة وشكّلت الرؤية",
  quote:"أبني بالمعرفة، وأتقدم بالعمل، وأحوّل الأفكار والتحديات إلى أنظمة وحلول تقنية تصنع قيمة حقيقية.",
  timeline:"محطات من رحلتي",closing:"التطوير والبناء رحلة مستمرة؛ وهذه المحطات توثق مسيرتي وتجربتي.",
  sections:["نظرة عامة","المسار الأكاديمي","مجالات الاهتمام","المشاريع والمنظومة","التعلم والتطوير","الرؤية والمنهجية"],
  introTitle:"أهندس الأنظمة وأحوّل الأفكار إلى منتجات رقمية",
  introText:"أنا محمد غالب ناصر العصيمي، مهندس برمجيات ومطوّر Full-Stack وطالب تقنية معلومات. أعمل على تحليل المشكلات وتصميم الأنظمة وبناء تطبيقات الويب والحلول المؤسسية المتكاملة، مع اهتمام بجودة المعمارية وسلامة البيانات وتجربة المستخدم وقابلية التوسع.",
  academicTitle:"المسار الأكاديمي",
  academicText:"أدرس تقنية المعلومات في كلية المنار للعلوم والتكنولوجيا، وأدمج دراستي الأكاديمية بالتطبيق العملي في تحليل وتصميم النظم، وتطوير البرمجيات، والحوسبة السحابية، وإدارة المشاريع التقنية، والتحقيق الجنائي الرقمي، وتطوير الويب وأمنه. الأمن السيبراني مجال اهتمام وتعلّم أعمل على تنمية معرفتي فيه، وليس تخصص درجتي الأكاديمية. وأحوّل المعرفة النظرية إلى أنظمة ومشاريع قابلة للاستخدام والتطوير.",
  focusTitle:"مجالات الاهتمام والعمل",
  focusText:"تشمل مجالات عملي هندسة البرمجيات وتطوير Full-Stack باستخدام JavaScript وTypeScript وReact وNext.js وNode.js، وهندسة الواجهات البرمجية، وقواعد البيانات مثل PostgreSQL وPrisma وFirebase، ومعمارية الأنظمة، وتطبيقات ERP وإدارة الأعمال، والمنصات الأكاديمية والجغرافية، والذكاء الاصطناعي التطبيقي، والحوسبة السحابية، وأمن التطبيقات.",
  workTitle:"المشاريع والعمل — منظومة M.GH.AL",
  workText:"أجمع أعمالي تحت M.GH.AL Technology Ecosystem، بهوية واحدة وفروع متخصصة: M.GH.AL Business Systems للأنظمة التجارية والمؤسسية، وM.GH.AL Education & Technology للتعليم والتقنية الأكاديمية، إلى جانب المنتجات والمنصات الرقمية، والذكاء الاصطناعي والبحث، والبنية التحتية الرقمية. وتشمل محفظة أعمالي: Humanity System، WAYNAH، Yemen AI، M.GH.AL Content OS، M.GH.AL Digital OS، DEBWAN LIVE، NASR MARKET PRO، FocusFlow، M.GH.AL Digital Automation، FixTrack، ABDULMALIK ERP، Abdulmalik Store Management، AL-NASR، Procurax Enterprise، Al-Manar College Portal، Yemen Universities Student System، CampusOS (مشروع مشترك مع عرفات الكاملي)، CipherSphere، وAcademicOS. أعرض هذه الأعمال ضمن منظومة واحدة مع الحفاظ على طبيعة كل مشروع ومساهميه وعلاقته بالمشاريع الأخرى.",
  learningTitle:"التعلم والبحث والتطوير",
  learningText:"أطوّر خبرتي باستمرار من خلال الدراسة الأكاديمية، وبناء المنتجات، والبحث والتجربة، والتوثيق المهني. أتعلم التقنيات بعمق من خلال فهم مبادئها وهندسة حلول بها، وأهتم بتوسيع معرفتي في هندسة البرمجيات والذكاء الاصطناعي والحوسبة السحابية وأمن التطبيقات والأنظمة المؤسسية.",
  principlesTitle:"الرؤية والمنهجية الهندسية",
  principlesText:"أبدأ بفهم المشكلة وسياقها وتحليل المتطلبات، ثم أصمم المعمارية ونموذج البيانات وتكامل المكونات، وأبني الحل وأختبره وأوثقه. أركز على جودة الكود، وسلامة البيانات، وأمن التطبيقات، والأداء، وقابلية الصيانة والتوسع. رؤيتي بناء منظومة تقنية تنطلق من اليمن وتقدم منتجات وحلولاً موثوقة تخدم الأفراد والمؤسسات.",
  credentials:"مركز الشهادات",projects:"مركز المشاريع",shareDone:"تم نسخ رابط الصفحة",shareFailed:"تعذر مشاركة الرابط من هذا المتصفح",
  locale:"ar"
 },
 en:{
  eyebrow:"OFFICIAL PROFILE · M.GH.AL",
  role:"Software Engineer · Full-Stack Developer · Enterprise Systems Engineer · Founder of M.GH.AL",
  intro:"I am Mohammed Ghaleb Alaosimi, a software engineer, Full-Stack developer, and Information Technology student from Yemen. I engineer digital systems and develop software products from requirements analysis and architecture through interfaces, services, databases, testing, and continuous improvement. Through M.GH.AL, I bring my projects, organizations, initiatives, and collaborations together under one multidisciplinary technology identity.",
  facts:["Information Technology Student — Al-Manar College","Founder of M.GH.AL Technology Ecosystem","Software Engineering · Enterprise Systems · ERP","ORCID 0009-0000-6007-3170"],
  contact:"Contact card (.vcf)",cv:"Download CV (PDF)",share:"Share profile",github:"GitHub ↗",
  professional:"Professional & Academic",personal:"My Journey",
  professionalSub:"My technical identity, academic background, areas of practice, and ecosystem",personalSub:"The milestones that shaped my experience and outlook",
  quote:"I build through knowledge, advance through execution, and turn ideas and challenges into technology systems that create meaningful value.",
  timeline:"Milestones along my journey",closing:"Engineering and building are continuous journeys; these milestones document my path and experience.",
  sections:["Overview","Academic Journey","Areas of Practice","Projects & Ecosystem","Learning & Research","Vision & Methodology"],
  introTitle:"Engineering systems. Turning ideas into digital products.",
  introText:"I am Mohammed Ghaleb Alaosimi, a software engineer, Full-Stack developer, and Information Technology student. I analyze problems, design systems, and build web applications and integrated enterprise solutions, with a focus on architecture, data integrity, user experience, and scalability.",
  academicTitle:"Academic Journey",
  academicText:"I study Information Technology at Al-Manar College for Science and Technology. I connect academic learning with practical work in systems analysis and design, software development, cloud computing, IT project management, digital forensics, and web development and security. Cybersecurity is an additional area of interest and learning, not my academic degree specialization. My goal is to turn theoretical knowledge into practical systems and products.",
  focusTitle:"Areas of Practice",
  focusText:"My areas of work include software engineering and Full-Stack development with JavaScript, TypeScript, React, Next.js, and Node.js; API engineering; databases including PostgreSQL, Prisma, and Firebase; system architecture; ERP and business management applications; academic and geographic platforms; applied AI; cloud computing; and application security.",
  workTitle:"Projects & Work — M.GH.AL Ecosystem",
  workText:"I bring my work together under M.GH.AL Technology Ecosystem: one identity with specialized branches, including M.GH.AL Business Systems for enterprise and business software, M.GH.AL Education & Technology for academic solutions, alongside digital products and platforms, AI and research, and digital infrastructure. My portfolio includes Humanity System, WAYNAH, Yemen AI, M.GH.AL Content OS, M.GH.AL Digital OS, DEBWAN LIVE, NASR MARKET PRO, FocusFlow, M.GH.AL Digital Automation, FixTrack, ABDULMALIK ERP, Abdulmalik Store Management, AL-NASR, Procurax Enterprise, Al-Manar College Portal, Yemen Universities Student System, CampusOS (a collaborative project with Arafat Al-Kamali), CipherSphere, and AcademicOS. These works are presented within one ecosystem while preserving each project's nature, contributors, and relationships.",
  learningTitle:"Learning, Research & Development",
  learningText:"I continuously develop my capabilities through academic study, product engineering, research, experimentation, and professional documentation. I focus on understanding technologies deeply and applying their underlying principles to software engineering, artificial intelligence, cloud computing, application security, and enterprise systems.",
  principlesTitle:"Vision & Engineering Methodology",
  principlesText:"I begin by understanding the problem and its context, then analyze requirements, design the architecture and data model, integrate components, and build, test, and document the solution. I prioritize code quality, data integrity, application security, performance, maintainability, and scalability. My vision is to build a technology ecosystem originating in Yemen and delivering dependable products and solutions for people and organizations.",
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

export default function AboutExperience({locale,initialTrack,children}:{locale:Locale;initialTrack:Track;children?:import('react').ReactNode}){
 const isEn=locale==="en";
 const t=isEn?copy.en:copy.ar;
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
 return <main id="main" className="content-page ab2" dir={isEn?"ltr":"rtl"} lang={locale}>
  <div className="ab2-shell">
   <div className="ab2-eyebrow"><span>{t.eyebrow}</span><span>M.GH.AL / PROFILE 001</span></div>
   <section className="ab2-hero">
    <div className="ab2-copy">
     <span className="ab2-kicker">SOFTWARE ENGINEERING · FULL-STACK · ENTERPRISE SYSTEMS</span>
     <h1>{isEn?"Mohammed Ghaleb Alaosimi":"محمد غالب ناصر العصيمي"}</h1>
     <h2>{t.role}</h2>
     <p>{t.intro}</p>
     <div className="ab2-facts" aria-label={isEn?"Key profile highlights":"أبرز المعلومات المهنية"}>
      {t.facts.map((fact,i)=>(
       <div className="ab2-fact-card" key={i}>
        <span className="ab2-fact-index">{String(i+1).padStart(2,"0")}</span>
        <span className="ab2-fact-value">{fact}</span>
       </div>
      ))}
     </div>
     <div className="ab2-actions">
      <Link className="ab2-button ab2-button-primary" href={isEn?"/en/cv":"/cv"}><FileText size={16}/>{isEn?"Interactive CV":"السيرة الذاتية التفاعلية"}</Link>
      <a className="ab2-button ab2-button-primary ab2-cv-link" href={isEn?"/en/resume.html":"/resume.html"}><FileText size={16}/>{t.cv}</a>
      <a className="ab2-button" href="/mghal-contact.vcf" download><ArrowDownToLine size={16}/>{t.contact}</a>
      <a className="ab2-button" href="https://github.com/mghalaosimi-web" target="_blank" rel="noreferrer">{t.github}<ExternalLink size={14}/></a>
      <button className="ab2-button" type="button" onClick={shareProfile}><Share2 size={16}/>{t.share}</button>
     </div>
     {shareMessage?<p className="ab2-feedback" role="status">{shareMessage}</p>:null}
    </div>
    <figure className="ab2-portrait">
     <div className="ab2-portrait-frame">
      <Image src={OFFICIAL_PORTRAIT_SRC} alt={isEn?"Portrait of Mohammed Ghaleb Alaosimi":"الصورة الشخصية لمحمد غالب ناصر العصيمي"} width={640} height={640} priority/>
     </div>
     <figcaption className="ab2-portrait-glass">
      <div>
       <b>M.GH.AL</b>
       <small>{isEn?"Software & Systems Architect":"مهندس برمجيات وأنظمة مؤسسية"}</small>
      </div>
      <span>{isEn?"YEMEN · IT L3":"اليمن · تقنية معلومات"}</span>
     </figcaption>
    </figure>
   </section>
   <nav className="ab2-track" aria-label={isEn?"Choose profile journey":"اختر المسار الذي تريد عرضه"}>
    <button type="button" className={track==="professional"?"is-active":""} aria-pressed={track==="professional"} onClick={()=>selectTrack("professional")}><span>01</span><b>{t.professional}</b><small>{t.professionalSub}</small></button>
    <button type="button" className={track==="personal"?"is-active":""} aria-pressed={track==="personal"} onClick={()=>selectTrack("personal")}><span>02</span><b>{t.personal}</b><small>{t.personalSub}</small></button>
   </nav>
   {track==="professional"?(
    <section id="ab2-professional" className="ab2-professional" aria-label={t.professional}>
     <div className="ab2-section-heading"><div><span>01 / PROFESSIONAL PROFILE</span><h2>{t.professional}</h2></div><p>{t.professionalSub}</p></div>
     <nav className="ab2-section-nav" aria-label={isEn?"Professional profile sections":"أقسام المسيرة المهنية"}>{sections.map(({id,title},i)=><a key={id} href={"#ab2-section-"+id}><span>{String(i+1).padStart(2,"0")}</span>{title}</a>)}</nav>
     <div className="ab2-timeline ab2-professional-timeline" aria-label={isEn?"Professional development sequence":"تسلسل المسيرة المهنية والأكاديمية"}>{sections.map(({id,title,text,Icon},i)=><article id={"ab2-section-"+id} className="ab2-milestone" key={id}><div className="ab2-marker"><span>{String(i+1).padStart(2,"0")}</span></div><div className="ab2-milestone-card"><span className="ab2-stage-label">{isEn?`STAGE ${String(i+1).padStart(2,"0")}`:`المرحلة ${String(i+1).padStart(2,"0")}`}</span><div className="ab2-stage-title"><span className="ab2-panel-icon"><Icon size={20}/></span><h3>{title}</h3></div><p>{text}</p><div className="ab2-panel-links"><Link href={isEn?"/en/credentials":"/credentials"}>{t.credentials}<Arrow size={14}/></Link><Link href={isEn?"/en/projects":"/projects"}>{t.projects}<Arrow size={14}/></Link></div></div></article>)}</div>
    </section>
   ):(
    <section id="ab2-personal" className="ab2-personal" aria-label={t.personal}>
     <blockquote className="ab2-quote"><span>MY JOURNEY / STATEMENT</span><p>“{t.quote}”</p></blockquote>
     <div className="ab2-section-heading"><div><span>02 / PERSONAL HISTORY</span><h2>{t.timeline}</h2></div></div>
     <div className="ab2-timeline">{(isEn?personalEn:personalAr).map((item,i)=><article className="ab2-milestone" key={item.date}><div className="ab2-marker"><span>{String(i+1).padStart(2,"0")}</span></div><div className="ab2-milestone-card"><time dir="ltr" className="inline-block">{item.date}</time><h3>{item.title}</h3><p>{item.body}</p></div></article>)}</div>
     <p className="ab2-closing">{t.closing}</p>
    </section>
   )}
{children}
<footer className="ab2-footer"><b>M.GH.AL</b><span>Building Systems. Engineering with Purpose.</span><Link href={isEn?"/en/contact":"/contact"}>{isEn?"Professional Contact":"للتواصل المهني"}<Arrow size={14}/></Link></footer>
  </div>
 
    
</main>;
}
