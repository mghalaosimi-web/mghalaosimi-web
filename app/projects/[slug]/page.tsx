import type {Metadata} from 'next';
import Link from 'next/link';
import {cookies} from 'next/headers';
import {notFound} from 'next/navigation';
import '../../mghal-portfolio.css';
import {localizedAlternates,localizedSocialMetadata} from '../../../lib/seo';
const items=[
{slug:'abdulmalik-erp',name:'FixTrack | Phone Repair & POS',status:'In Progress · 72 tests reported in README',statusAr:'قيد التطوير · 72 اختباراً حسب README',summary:'A Windows and Android phone-shop system for repairs, POS, IMEI inventory, wallets, accounting and offline LAN workflows. The README reports 72 tests; commercial release and live-store acceptance have not been independently verified.',summaryAr:'نظام Windows وAndroid لإدارة محلات الهواتف، يجمع الصيانة ونقاط البيع والمخزون وIMEI والمحافظ والمحاسبة والعمل دون اتصال عبر شبكة المحل. يذكر README نجاح 72 اختباراً؛ لم يتم التحقق مستقلاً من الإصدار التجاري أو قبول التشغيل الفعلي.',stack:['Flutter','Dart','SQLite','Windows','Android','POS'],url:'https://github.com/mghalaosimi-web/ABDULMALIK-ERP'},
{slug:'abdulmalik-store-pro',name:'ABDULMALIK ERP | Phone Retail & Repair',status:'In Progress · Windows x64 target',statusAr:'قيد التطوير · إصدار Windows x64 مستهدف',summary:'Offline-first Windows ERP for phone retail and repair, with repairs, warranty, POS, inventory, IMEI, purchasing, customers, reports and backup/restore. Android is experimental and cloud sync is disabled by default in the documented release boundary.',summaryAr:'نظام Windows يعمل محلياً لإدارة الصيانة والضمان ونقاط البيع والمخزون وIMEI والمشتريات والعملاء والتقارير والنسخ الاحتياطي. Android تجريبي والمزامنة السحابية معطلة افتراضياً وفق حدود الإصدار الموثقة.',stack:['Flutter','Dart','SQLite','Windows x64','Inno Setup'],url:'https://github.com/mghalaosimi-web/ABDULMALIK-STORE-PRO'},
{slug:'ramzei-erp',name:'Ramzei ERP | Mobile & Electronics Store',status:'In Progress · stages 1–3 described in README',statusAr:'قيد التطوير · المراحل 1–3 حسب README',summary:'Arabic RTL Windows application documenting inventory, IMEI, barcode, POS, invoices, returns, customer balances, accounting and reports. Stage claims require independent verification.',summaryAr:'تطبيق Windows عربي RTL يوثق إدارة المنتجات والمخزون وIMEI والباركود ونقاط البيع والفواتير والمرتجعات والعملاء والمحاسبة والتقارير ضمن المراحل 1–3. ادعاءات المراحل تحتاج تحققاً مستقلاً.',stack:['Python','PySide6','SQLite','SQLAlchemy','Windows'],url:'https://github.com/mghalaosimi-web/ramzei.ERP'},
{slug:'manar-schedule-system',name:'Manar Schedule System',status:'Documented development · live operation unverified',statusAr:'تنفيذ موثق · التشغيل الحي غير متحقق',summary:'A university scheduling system with student and administration portals, schedule updates, role-based access and documented mobile synchronization. Its live operation has not been independently verified.',summaryAr:'نظام جداول جامعي ببوابات للطلاب والإدارة وتعديلات للجداول وصلاحيات حسب الدور ومزامنة هاتف موثقة. لم يتم التحقق مستقلاً من التشغيل الحي.',stack:['React','Vite','Node.js','Express','Prisma','PostgreSQL','JWT','CAPTCHA'],url:'https://github.com/mghalaosimi-web/manar-schedule-system'},
{slug:'waynah',name:'WAYNAH | وَيْنَه؟',status:'In Progress',statusAr:'قيد التطوير',summary:'A trusted local geographic discovery platform for Yemen, using PostgreSQL and PostGIS with a low-bandwidth-first experience.',summaryAr:'منصة استكشاف جغرافي محلية موثوقة لليمن، تعتمد PostgreSQL وPostGIS وتجربة تراعي الاتصال منخفض السرعة.',stack:['Next.js','TypeScript','PostgreSQL','PostGIS','Hono','Prisma'],url:'https://waynah.vercel.app'},
{slug:'mghal-digital-os',name:'M.GH.AL Digital OS',status:'Published · In Progress',statusAr:'منشور · قيد التطوير',summary:'A deployed workspace for projects, tasks, knowledge and content with PostgreSQL, owner authentication, audit logs and AI draft generation. Social publishing, multi-user access and background workers remain incomplete.',summaryAr:'تطبيق منشور لإدارة المشاريع والمهام والمعرفة والمحتوى مع PostgreSQL ومصادقة مالك وسجل تدقيق وتوليد مسودات AI. النشر الاجتماعي وتعدد المستخدمين والعمال الخلفيون ما زالت غير مكتملة.',stack:['Next.js','React','TypeScript','Prisma','PostgreSQL','Upstash Redis'],url:'https://mghal-digital-os.onrender.com'},
{slug:'mghal-content-os',name:'M.GH.AL Content Studio',status:'In Progress · 46 tests reported in README',statusAr:'قيد التطوير · 46 اختباراً حسب README',summary:'Arabic AI content workflow for planning, generation, review, RTL image design and platform variants for Facebook, Instagram and TikTok. External publishing requires connected accounts and end-to-end verification.',summaryAr:'منصة لتخطيط المحتوى العربي وتوليده ومراجعته وتصميم صوره RTL وإعداد نسخ لفيسبوك وإنستغرام وتيك توك. النشر الفعلي يحتاج حسابات مرتبطة واختباراً طرفياً.',stack:['Next.js','TypeScript','Gemini','Prisma','Vitest','Sharp','Meta Graph API','TikTok API'],url:'https://github.com/mghalaosimi-web/mghal-content-os'},
{slug:'debwan-live',name:'DEBWAN LIVE | Self-hosted Media',status:'Version 2.4.0 reported · deployment unverified',statusAr:'الإصدار 2.4.0 حسب README · النشر غير متحقق',summary:'Self-hosted live TV and VOD platform with M3U import, EPG, FFmpeg processing, web and native Android TV clients, PostgreSQL, Redis and Docker Compose.',summaryAr:'منصة ذاتية الاستضافة للبث المباشر وVOD، واستيراد M3U وEPG ومعالجة FFmpeg وواجهة ويب وتطبيق Android TV وPostgreSQL وRedis وDocker Compose.',stack:['Go','Fiber','PostgreSQL','Redis','Next.js','Kotlin','Jetpack Compose','FFmpeg','Docker Compose'],url:'https://github.com/mghalaosimi-web/debwan-live'},
{slug:'alnasr-supermarket-erp',name:'AL-NASR | النصر',status:'Foundation evaluation · not production-ready',statusAr:'تقييم الأساس التقني · غير جاهز للإنتاج',summary:'An independently branded supermarket and retail management system covering POS, products, inventory, purchasing, sales, accounting and branches. Its ERPNext/Frappe v16 and X POS v16 foundation remains under evaluation.',summaryAr:'نظام مستقل لإدارة السوبرماركت والتجزئة والجملة، يشمل نقاط البيع والمنتجات والمخزون والمشتريات والمبيعات والحسابات والفروع. ما زال تقييم أساس ERPNext/Frappe v16 ومرشح X POS v16 جارياً.',stack:['ERPNext','Frappe v16','X POS v16','Custom Frappe App'],url:'https://github.com/mghalaosimi-web/alnasr-supermarket-erp'},
{slug:'yemen-ai',name:'Yemen AI Platform',status:'Experimental · 186 tests reported in README',statusAr:'تجريبي · 186 اختباراً حسب README',summary:'A bilingual knowledge platform exploring applied AI, RAG, document research and model orchestration. Security review is required before public production use.',summaryAr:'منصة معرفية ثنائية اللغة لاستكشاف الذكاء الاصطناعي وRAG والبحث في المستندات وتنسيق النماذج. يلزم تدقيق أمني قبل الاستخدام الإنتاجي العام.',stack:['Python','FastAPI','RAG','Ollama','Vector Search'],url:'https://github.com/mghalaosimi-web/yemen-ai'},
{slug:'academic-os2',name:'Academic OS | Student Companion',status:'In Progress · build status unverified',statusAr:'قيد التطوير · حالة البناء غير متحققة',summary:'Flutter student companion for tasks, courses, schedules, exams, study planning, GPA tools, reminders, secure local storage and an academic AI assistant.',summaryAr:'تطبيق Flutter للمهام والمقررات والجداول والاختبارات وخطط الدراسة وحساب المعدل والتنبيهات والتخزين الآمن ومساعد أكاديمي بالذكاء الاصطناعي.',stack:['Flutter','Dart','Secure Storage','Local Notifications'],url:'https://github.com/mghalaosimi-web/AcademicOS2'},
{slug:'ciphersphere',name:'CipherSphere',status:'Experimental',statusAr:'تجريبي',summary:'An educational cryptography desktop lab for cipher analysis, AES/DES/RSA demonstrations and mathematical transformations.',summaryAr:'مختبر مكتبي تعليمي للتشفير وتحليل الشفرات وعرض AES/DES/RSA والتحويلات الرياضية.',stack:['Python','PyQt6','Cryptography','PyInstaller'],url:'https://github.com/mghalaosimi-web/CipherSphere'},
{slug:'abdulmalik-store-management',name:'Abdulmalik Store Management',status:'Foundation phase · not production-ready',statusAr:'مرحلة تأسيس · غير جاهز للإنتاج',summary:'Arabic-first offline Windows store-management foundation using Tauri 2, React, SQLite and Rust. No completed installer or live store deployment is claimed.',summaryAr:'مشروع تأسيسي لنظام متجر Windows عربي يعمل دون اتصال باستخدام Tauri 2 وReact وSQLite وRust. لا يوجد ادعاء بوجود مثبت مكتمل أو تشغيل تجاري فعلي.',stack:['Tauri 2','React','TypeScript','SQLite','Rust'],url:'https://github.com/mghalaosimi-web/abdulmalik-store-management'},
{slug:'academicos',name:'AcademicOS | Repository Mirror',status:'Duplicate repository candidate · source comparison needed',statusAr:'مستودع مكرر محتمل · يحتاج مطابقة المصدر',summary:'Included for repository inventory completeness. Its README currently reproduces the Manar Schedule System description and clone instructions; an independent product has not been established.',summaryAr:'أُدرج لاستكمال جرد المستودعات. README الحالي يكرر وصف وتعليمات استنساخ Manar Schedule System، ولم يثبت وجود منتج مستقل حتى الآن.',stack:['React','Node.js','Express','PostgreSQL'],url:'https://github.com/mghalaosimi-web/AcademicOS'},
{slug:'almanar-schedule-system',name:'Al-Manar Schedule System | Secondary Repository',status:'Documentation mismatch · verification needed',statusAr:'تعارض في التوثيق · يحتاج تحققاً',summary:'A separate repository describing an academic scheduling system, but its README points to the other repository in clone instructions. Keep identities separate until source comparison.',summaryAr:'مستودع منفصل يصف نظام جداول أكاديمية، لكن README يشير إلى المستودع الآخر في تعليمات الاستنساخ. يجب إبقاء الهويتين منفصلتين حتى مقارنة المصدر.',stack:['React','Node.js','Express','PostgreSQL','Prisma'],url:'https://github.com/mghalaosimi-web/almanar-schedule-system'},
{slug:'focusflow',name:'FocusFlow',status:'Incomplete · README only',statusAr:'غير مكتمل · README فقط',summary:'A Flutter productivity concept for tasks, Pomodoro focus sessions, habits and daily analytics. The public repository currently contains only a README.',summaryAr:'فكرة تطبيق Flutter للمهام وجلسات Pomodoro والعادات والتحليلات اليومية. يحتوي المستودع العام حالياً على README فقط.',stack:['Flutter','Dart'],url:'https://github.com/mghalaosimi-web/focusflow'},
{slug:'mghal-digital-automation',name:'M.GH.AL Digital Automation | Postiz Fork',status:'Archived source fork · AGPL-3.0',statusAr:'تفرع مصدر مؤرشف · AGPL-3.0',summary:'A repository based on the upstream Postiz social-media scheduling platform. It is presented as a fork/source study, not an independently authored M.GH.AL product.',summaryAr:'مستودع مبني على منصة Postiz الأصلية لجدولة الشبكات الاجتماعية. يعرض كتفرع ودراسة مصدر وليس كمنتج أصلي مستقل لـ M.GH.AL.',stack:['Postiz','Social Scheduling','AGPL-3.0'],url:'https://github.com/mghalaosimi-web/mghal-digital-automation'},
{slug:'mghal-official-website',name:'M.GH.AL Official Website',status:'Active · Production deployment READY',statusAr:'نشط · نشر الإنتاج READY',summary:'The official bilingual professional identity hub for profile, projects, credentials and contact channels, with structured metadata and Arabic RTL / English LTR support.',summaryAr:'مركز الهوية الرقمية المهنية ثنائي اللغة للملف الشخصي والمشاريع والشهادات ووسائل التواصل، مع بيانات منظمة ودعم العربية RTL والإنجليزية LTR.',stack:['Next.js','React','TypeScript','SEO','Vercel'],url:'https://mghalaosimi-web.vercel.app'},
{slug:'cryptolab-x',name:'CryptoLab-X',status:'Completed per owner confirmation · public evidence unavailable',statusAr:'مكتمل وفق إفادة المالك · التوثيق العام غير متاح',summary:'A separate project, distinct from CipherSphere, which its owner confirms as completed. No public source repository, implementation screenshots or release artifact were available in the reviewed evidence; technologies and implementation details are therefore not asserted.',summaryAr:'مشروع مستقل منفصل عن CipherSphere، أكد صاحبه اكتماله. لم يتوفر ضمن الأدلة التي تمت مراجعتها مستودع عام أو لقطات تنفيذ أو حزمة إصدار؛ لذلك لا تُنسب إليه تقنيات أو تفاصيل تنفيذ غير موثقة.',stack:[]},
];
type Props={params:Promise<{slug:string}>};
export async function generateStaticParams(){return items.map(item=>({slug:item.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {slug}=await params;
 const p=items.find(x=>x.slug===slug);
 if(!p)return {title:'Project not found',robots:{index:false,follow:false}};
 const en=(await cookies()).get('portfolio-locale')?.value==='en';
 const locale=en?'en':'ar';
 const description=en?p.summary:p.summaryAr;
 return {
  title:p.name,
  description,
  alternates:localizedAlternates(`/projects/${slug}`,locale),
  ...localizedSocialMetadata(`/projects/${slug}`,locale,p.name,description),
 };
}
const chapterLabels={
 ar:['نظرة عامة','السياق والمشكلة','النطاق والقدرات','التصميم والبنية','التقنيات المستخدمة','حالة التنفيذ','الأدلة والمصادر','الحدود والخطوات التالية'],
 en:['Overview','Context & problem','Scope & capabilities','Design & architecture','Technology stack','Implementation status','Evidence & sources','Limitations & next validation']
};
function ProjectChapters({p,en}:{p:(typeof items)[number];en:boolean}){
 const labels=en?chapterLabels.en:chapterLabels.ar;
 const body=en?[
  p.summary,
  'This section summarizes the purpose stated in the available project description. It is not an independent market or user-research claim.',
  'The scope below is limited to capabilities explicitly described in the project record and repository documentation.',
  'Only the documented technology choices are shown. Unverified service boundaries, deployment topology and internal diagrams are intentionally omitted.',
  p.stack.length?p.stack.join(' · '):'No technology stack has been independently documented for this entry.',
  p.status,
  p.url?'The linked repository or project page is the primary public reference. README statements remain attributed to that source.':'No public repository or deployment reference is currently linked for this entry.',
  'Production readiness, operational availability, security posture and contribution scope require independent verification where not explicitly evidenced.'
 ]:[
  p.summary,
  'يعرض هذا الفصل الغرض والسياق كما وردا في وصف المشروع المتاح، ولا يمثل ادعاءً بوجود دراسة سوق أو بحث مستخدمين مستقل.',
  'يقتصر النطاق على القدرات المذكورة صراحة في سجل المشروع والتوثيق المتاح، دون إضافة وظائف غير مثبتة.',
  'تُعرض التقنيات الموثقة فقط؛ ولا تُفترض بنية تشغيل أو خدمات داخلية أو مخططات لم تتوفر أدلتها.',
  p.stack.length?p.stack.join(' · '):'لم يتم توثيق مجموعة تقنيات عامة لهذا السجل حتى الآن.',
  p.status,
  p.url?'يمثل الرابط أدناه المصدر العام الأساسي. وتظل الادعاءات الواردة في README منسوبة إلى ذلك المصدر.':'لا يوجد حالياً رابط مستودع عام أو نشر مرتبط بهذا السجل.',
  'تحتاج جاهزية الإنتاج والتوفر التشغيلي والوضع الأمني ونطاق المساهمة إلى تحقق مستقل متى لم تتوفر أدلة صريحة عليها.'
 ];
 return <nav className="p2-chapter-nav" aria-label={en?'Jump to chapter':'الانتقال إلى فصل'}>{labels.map((label,i)=><a key={label} href={'#project-chapter-'+(i+1)}>{String(i+1).padStart(2,'0')}</a>)}</nav>;
}
export default async function ProjectDetail({params}:Props){
 const {slug}=await params,p=items.find(x=>x.slug===slug);if(!p)notFound();
 const en=(await cookies()).get('portfolio-locale')?.value==='en';
 const labels=en?chapterLabels.en:chapterLabels.ar;
 const description=en?p.summary:p.summaryAr;
 const chapterBody=en?[
  p.summary,
  'This section summarizes the purpose stated in the available project description. It is not an independent market or user-research claim.',
  'The scope below is limited to capabilities explicitly described in the project record and repository documentation.',
  'Only the documented technology choices are shown. Unverified service boundaries, deployment topology and internal diagrams are intentionally omitted.',
  p.stack.length?p.stack.join(' · '):'No technology stack has been independently documented for this entry.',
  p.status,
  p.url?'The linked repository or project page is the primary public reference. README statements remain attributed to that source.':'No public repository or deployment reference is currently linked for this entry.',
  'Production readiness, operational availability, security posture and contribution scope require independent verification where not explicitly evidenced.'
 ]:[
  p.summaryAr,
  'يعرض هذا الفصل الغرض والسياق كما وردا في وصف المشروع المتاح، ولا يمثل ادعاءً بوجود دراسة سوق أو بحث مستخدمين مستقل.',
  'يقتصر النطاق على القدرات المذكورة صراحة في سجل المشروع والتوثيق المتاح، دون إضافة وظائف غير مثبتة.',
  'تُعرض التقنيات الموثقة فقط؛ ولا تُفترض بنية تشغيل أو خدمات داخلية أو مخططات لم تتوفر أدلتها.',
  p.stack.length?p.stack.join(' · '):'لم يتم توثيق مجموعة تقنيات عامة لهذا السجل حتى الآن.',
  p.statusAr,
  p.url?'يمثل الرابط أدناه المصدر العام الأساسي. وتظل الادعاءات الواردة في README منسوبة إلى ذلك المصدر.':'لا يوجد حالياً رابط مستودع عام أو نشر مرتبط بهذا السجل.',
  'تحتاج جاهزية الإنتاج والتوفر التشغيلي والوضع الأمني ونطاق المساهمة إلى تحقق مستقل متى لم تتوفر أدلة صريحة عليها.'
 ];
 const jsonLd=JSON.stringify({'@context':'https://schema.org','@type':'CreativeWork','name':p.name,'description':description,'url':'https://mghalaosimi-web.vercel.app/projects/'+p.slug,'inLanguage':en?'en':'ar','author':{'@type':'Person','name':'Mohammed Ghaleb Alaosimi'},'isPartOf':{'@type':'WebSite','name':'M.GH.AL','url':'https://mghalaosimi-web.vercel.app'}}).replace(/</g,'\\u003c');
 return <main className="mghal-archive p2-detail" dir={en?'ltr':'rtl'}>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd}}/>
  <section className="mghal-archive-hero"><span className="mghal-eyebrow">M.GH.AL / PROJECT DETAIL</span><h1>{p.name}</h1><p>{description}</p><span className="mghal-status">{en?p.status:p.statusAr}</span></section>
  <div className="p2-detail-top"><div><span className="mghal-eyebrow">PROJECT DOCUMENTATION / 08 CHAPTERS</span><h2>{en?'Project technical file':'الملف الهندسي للمشروع'}</h2></div><Link href="/projects">{en?'Back to projects':'العودة إلى المشاريع'} ↗</Link></div>
  <ProjectChapters p={p} en={en}/>
  <section className="p2-chapters">{labels.map((label,i)=><details className="p2-chapter" id={'project-chapter-'+(i+1)} key={label} open={i===0}><summary><span>{String(i+1).padStart(2,'0')}</span><b>{label}</b><i>+</i></summary><div><p>{chapterBody[i]}</p>{i===4&&p.stack.length>0&&<div className="mghal-tags">{p.stack.map(x=><span key={x}>{x}</span>)}</div>}{i===6&&p.url&&<a href={p.url} target="_blank" rel="noreferrer">{en?'Open primary source':'فتح المصدر الأساسي'} ↗</a>}</div></details>)}</section>
  <section className="p2-evidence-note"><b>{en?'Evidence boundary':'حدود التوثيق'}</b><p>{en?'This page separates documented project information from claims that still require independent verification. No production status, user count, test result or individual contribution is inferred beyond the cited project record.':'تفصل هذه الصفحة بين المعلومات الموثقة والادعاءات التي ما زالت تحتاج إلى تحقق مستقل. لا يتم استنتاج حالة إنتاج أو عدد مستخدمين أو نتائج اختبارات أو مساهمة فردية خارج سجل المشروع المتاح.'}</p></section>
  <p style={{marginTop:28}}><Link href="/projects">{en?'← Back to all projects':'← العودة إلى جميع المشاريع'}</Link></p>
 </main>;
}