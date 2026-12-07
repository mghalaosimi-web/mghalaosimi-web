import type {Metadata} from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {cookies} from 'next/headers';
import {
  ArrowUpLeft,
  ArrowUpRight,
  Award,
  BrainCircuit,
  Code2,
  Github,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import HomePageEnglish from './HomePageEnglish';
import './home.css';
import {projects} from '../data/projects';
import {localizedAlternates,localizedSocialMetadata} from '../lib/seo';
import DiariesExperience, {type DailyPost} from './diaries/DiariesExperience';
import StoryRail from './diaries/StoryRail';
import {getDailyPosts} from '../lib/mghal-api-runtime.mjs';
import SiteEditorialDepth from './components/SiteEditorialDepth';

export async function generateMetadata():Promise<Metadata>{
  const en=(await cookies()).get('portfolio-locale')?.value==='en';
  const title=en
    ?'M.GH.AL | Full-Stack Developer & Software Engineer'
    :'محمد غالب العصيمي | M.GH.AL';
  const description=en
    ?'The official profile of Mohammed Ghaleb Alaosimi (محمد غالب ناصر العصيمي), known as M.GH.AL — Full-Stack Developer, Software Engineer and Information Technology student in Yemen.'
    :'الملف الشخصي الرسمي لمحمد غالب العصيمي (محمد غالب ناصر العصيمي)، مطور برمجيات شامل ومهندس برمجيات وطالب تقنية معلومات في كلية المنار باليمن، تحت الهوية المهنية M.GH.AL.';
  return {
    title,
    description,
    alternates:localizedAlternates('/',en?'en':'ar'),
    ...localizedSocialMetadata('/',en?'en':'ar',title,description),
  };
}

const disciplines=[
  {
    icon:Code2,
    number:'01',
    title:'هندسة البرمجيات',
    text:'تصميم تطبيقات واضحة البنية، قابلة للاختبار والصيانة والتوسع، من واجهات الاستخدام إلى الخدمات وقواعد البيانات.',
  },
  {
    icon:Layers3,
    number:'02',
    title:'الأنظمة المؤسسية',
    text:'بناء حلول ERP وإدارة البيانات والصلاحيات وسير العمل، وربط الوحدات والعمليات ضمن منظومات متكاملة.',
  },
  {
    icon:BrainCircuit,
    number:'03',
    title:'الذكاء الاصطناعي وتجربة المستخدم',
    text:'تطوير تطبيقات معرفية وتجارب عربية ثنائية اللغة، مع اهتمام بالذكاء الاصطناعي التطبيقي وواجهات RTL.',
  },
];

const skillGroups=[
  {
    title:'Software Engineering',
    detail:'Architecture · Full-Stack · API Design · Testing · TypeScript',
  },
  {
    title:'Web & Application Development',
    detail:'JavaScript · React · Next.js · Node.js · Flutter · Python · C#',
  },
  {
    title:'Data & Cloud Systems',
    detail:'PostgreSQL · SQLite · Prisma · Firebase · Supabase · Docker · Vercel',
  },
];

function ProjectArtwork({slug,name,stack}:{slug:string;name:string;stack:string[]}){
  if(slug==='waynah'){
    return <div className="hv-art-academic">
      <MapPin size={48}/>
      <span>WAYNAH / YEMEN</span>
      <small>LOCAL DISCOVERY · OFFLINE-FIRST</small>
    </div>;
  }
  return <div className="hv-art-academic">
    <Layers3 size={48}/>
    <span>{name}</span>
    <small>{stack.slice(0,3).join(' · ')}</small>
  </div>;
}

function HomeArabic({posts}:{posts:DailyPost[]}){
  const featured=projects.filter(project=>project.featured).slice(0,3);
  return (
    <main id="main" className="home-v2">
      <StoryRail posts={posts}/>
      <section className="hv-hero" aria-labelledby="home-title">
        <div className="hv-hero-grid" aria-hidden="true"/>
        <div className="hv-hero-copy">
          <div className="hv-overline">
            <span className="hv-live-dot"/>
            OFFICIAL DIGITAL IDENTITY
            <span className="hv-overline-line"/>
          </div>
          <p className="hv-role">FULL-STACK DEVELOPMENT <i>×</i> SOFTWARE ENGINEERING</p>
          <h1 id="home-title">محمد غالب <span>العصيمي</span></h1>
          <a className="hv-hero-orcid" href="https://orcid.org/0009-0000-6007-3170" target="_blank" rel="noopener noreferrer">
            <span className="hv-orcid-mark">iD</span>
            <span>المعرّف الأكاديمي الدولي للباحث</span>
            <strong>0009-0000-6007-3170</strong>
            <ArrowUpRight size={14}/>
          </a>
          <h2>Building Systems.<br/><em>Engineering with Purpose.</em></h2>
          <p className="hv-intro">
            أنا المطور محمد غالب العصيمي، واسمي الكامل محمد غالب ناصر العصيمي، وأستخدم الهوية المهنية M.GH.AL. أدرس بكالوريوس تقنية المعلومات في كلية المنار للعلوم والتكنولوجيا باليمن، وأعمل في تطوير البرمجيات وهندسة الأنظمة وبناء تطبيقات الويب والأنظمة المؤسسية والمنتجات الرقمية.
          </p>
          <div className="hv-actions">
            <Link href="/projects" className="hv-button hv-button-primary">استكشف المشاريع <ArrowUpLeft size={17}/></Link>
            <Link href="/about" className="hv-button hv-button-ghost">اكتشف مساري <ArrowUpRight size={16}/></Link>
          </div>
          <div className="hv-hero-meta">
            <span>YEMEN</span><b/>
            <span>INFORMATION TECHNOLOGY</span><b/>
            <span>SOFTWARE ENGINEERING</span>
          </div>
        </div>

        <div className="hv-hero-visual hv-portrait-visual" aria-label="الصورة الشخصية لمحمد غالب العصيمي">
          <div className="hv-portrait-grid" aria-hidden="true"/>
          <Image
            src="/assets/images/mghal-profile-primary.jpg"
            alt="محمد غالب العصيمي — M.GH.AL"
            fill
            priority
            sizes="(max-width: 640px) 90vw, 42vw"
            className="hv-portrait-image"
          />
          <div className="hv-portrait-shade"/>
          <div className="hv-visual-top"><span>M.GH.AL / 01</span><span>ENGINEERING PROFILE</span></div>
          <div className="hv-portrait-stamp"><Code2 size={18}/><span>DESIGN<br/>BUILD<br/>DELIVER</span></div>
          <div className="hv-visual-foot"><span>MOHAMMED GHALEB ALAOSIMI</span><span>YEMEN · 2026</span></div>
        </div>
        <div id="mghal-home-follow-slot" className="hv-home-follow-slot"/>
        <div className="hv-scroll-cue"><span/> SCROLL TO EXPLORE</div>
      </section>

      <DiariesExperience posts={posts} compact hideStories/>

      <section className="hv-biography" aria-labelledby="biography-title">
        <div className="hv-section-top"><span>01 / PROFESSIONAL PROFILE</span><span>ABOUT THE ENGINEER</span></div>
        <div className="hv-biography-grid">
          <div className="hv-biography-heading">
            <p className="hv-kicker">WHO I AM</p>
            <h2 id="biography-title">أبني التقنية<br/><em>بعقلية هندسية.</em></h2>
            <span className="hv-biography-signature">MOHAMMED GHALEB ALAOSIMI · M.GH.AL</span>
          </div>
          <div className="hv-biography-copy">
            <p className="hv-biography-lead">أنا محمد غالب العصيمي، واسمي الكامل محمد غالب ناصر العصيمي، المعروف مهنياً باسم M.GH.AL. أدرس بكالوريوس تقنية المعلومات في كلية المنار للعلوم والتكنولوجيا باليمن، وأعمل كمطور برمجيات شامل على تحويل الأفكار والاحتياجات الواقعية إلى منتجات رقمية وأنظمة مترابطة قابلة للاستخدام والتطوير.</p>
            <p>أتعامل مع تطوير البرمجيات باعتباره دورة هندسية متكاملة تبدأ بفهم المشكلة وتحليل المتطلبات، ثم تصميم تجربة الاستخدام وبنية النظام، وبناء الواجهات والخدمات وواجهات API، وربط قواعد البيانات، وضبط الصلاحيات، والاختبار، والنشر، ومراقبة الجودة. لا أركز على شكل الواجهة وحده؛ بل أهتم بما يحدث خلفها من منطق أعمال، واتساق بيانات، وأمان، وأداء، وقابلية للصيانة.</p>
            <p>أهتم خصوصاً بالأنظمة المؤسسية وتطبيقات الإدارة وتخطيط موارد المؤسسات (ERP)، وبناء وحدات مترابطة لإدارة المستخدمين والأدوار والصلاحيات والعمليات والبيانات. كما أعمل على منتجات رقمية عربية تراعي اتجاه الكتابة من اليمين إلى اليسار (RTL)، وتدعم العربية والإنجليزية، وتضع سهولة الاستخدام وإمكانية الوصول في صميم التصميم.</p>
            <p>تشمل أدوات عملي وتقنياتي JavaScript وTypeScript وReact وNext.js وNode.js، إلى جانب Python وC# وFlutter، وقواعد البيانات PostgreSQL وSQLite، وأدوات Prisma وFirebase وSupabase، وتقنيات Docker وGit وبيئات النشر السحابي. أختار التقنية وفق متطلبات المشروع، وأتعامل معها ضمن بنية واضحة واختبارات قابلة للتكرار، لا لمجرد إضافة أسماء إلى قائمة المهارات.</p>
            <p>يمتد اهتمامي إلى الذكاء الاصطناعي التطبيقي وهندسة الأنظمة التي تستخدم الوكلاء الذكيين، خصوصاً في بيئات ERP التي تتطلب صلاحيات محدودة وتنفيذاً مضبوطاً ومراجعة بشرية للعمليات الحساسة. وأهتم كذلك بأمن التطبيقات، وتصميم قواعد البيانات، والأنظمة التي تعمل في ظروف اتصال محدودة، وتوثيق القرارات التقنية بصورة تساعد على فهم المشروع واستمراره.</p>
            <p>أطوّر مشاريعي من خلال دورات قصيرة من التخطيط والتنفيذ والتحقق والتحسين، وأفضّل توثيق حالة كل ميزة بوضوح، والتمييز بين ما هو تجريبي وما هو منشور وما اكتمل اختباره. هدفي بناء حلول عملية موثوقة، وهوية تقنية تعكس العمل الحقيقي، وتعاون مهني قائم على الوضوح والجودة والتعلّم المستمر.</p>
            <div className="hv-biography-tags"><span>FULL-STACK ENGINEERING</span><span>ERP & RBAC</span><span>APPLIED AI</span><span>ARABIC RTL</span><span>DATABASE DESIGN</span><span>CLOUD & DELIVERY</span></div>
          </div>
        </div>
      </section>

      <section className="hv-disciplines" aria-labelledby="disciplines-title">
        <div className="hv-section-top"><span>01 / PROFESSIONAL FOCUS</span><span>CORE DISCIPLINES</span></div>
        <div className="hv-section-intro">
          <div>
            <p className="hv-kicker">WHAT I BUILD</p>
            <h2 id="disciplines-title">ثلاثة مسارات،<br/><em>رؤية هندسية واحدة.</em></h2>
          </div>
          <p>أجمع بين هندسة البرمجيات والأنظمة المؤسسية وتجربة المستخدم لبناء حلول تقنية عملية، واضحة البنية، وقابلة للتطوير.</p>
        </div>
        <div className="hv-discipline-grid">
          {disciplines.map(item=>{
            const Icon=item.icon;
            return <article className="hv-discipline-card" key={item.number}>
              <div className="hv-card-head"><Icon size={23} strokeWidth={1.5}/><span>{item.number}</span></div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <div className="hv-card-rule"/>
            </article>;
          })}
        </div>
      </section>

      <section className="hv-work" id="featured" aria-labelledby="work-title">
        <div className="hv-section-top"><span>02 / SELECTED WORK</span><span>M.GH.AL PROJECT ARCHIVE</span></div>
        <div className="hv-section-intro">
          <div>
            <p className="hv-kicker">BUILT WITH INTENT</p>
            <h2 id="work-title">من الفكرة<br/><em>إلى التنفيذ.</em></h2>
          </div>
          <div className="hv-work-aside">
            <p>نماذج مختارة من المشاريع الشخصية والأكاديمية والتعاونية. لكل مشروع نطاقه ودوره وحالته الحالية، دون الإيحاء بأن جميعها منشورة أو مكتملة.</p>
            <Link href="/projects">عرض جميع المشاريع <ArrowUpLeft size={16}/></Link>
          </div>
        </div>
        <div className="hv-project-grid">
          {featured.map((project,index)=>(
            <div className="home-project-card" data-project-slug={project.slug} key={project.slug}><Link href={'/projects/'+project.slug} className={'hv-project-card hv-project-'+(index+1)}>
              <div className="hv-project-top"><span>0{index+1} / FEATURED</span><ArrowUpLeft size={18}/></div>
              <div className="hv-project-art">
                <ProjectArtwork slug={project.slug} name={project.name} stack={project.stack}/>
              </div>
              <div className="hv-project-copy">
                <span className="hv-project-label">{project.label}</span>
                <h3>{project.name}</h3>
                <p>{project.summary}</p>
              </div>
              <div className="hv-project-bottom">
                <span>{project.stack.slice(0,3).join(' / ')}</span>
                <b>EXPLORE <ArrowUpLeft size={14}/></b>
              </div>
            </Link></div>
          ))}
        </div>
      </section>

      <section className="hv-capabilities" aria-labelledby="capabilities-title">
        <div className="hv-section-top"><span>03 / TECHNICAL CAPABILITIES</span><span>TOOLS & METHODS</span></div>
        <div className="hv-cap-layout">
          <div>
            <p className="hv-kicker">TECHNICAL FOUNDATION</p>
            <h2 id="capabilities-title">معرفة تقنية<br/><em>تتحول إلى ممارسة.</em></h2>
            <p className="hv-cap-intro">مجالات وتقنيات أعمل على توظيفها في المشاريع والتطبيق العملي، مع تطوير مستمر للمهارات.</p>
            <Link href="/skills" className="hv-text-link">استعراض المهارات والتقنيات <ArrowUpLeft size={16}/></Link>
          </div>
          <div className="hv-skill-list">
            {skillGroups.map((group,index)=>(
              <div className="hv-skill-row" key={group.title}>
                <span>0{index+1}</span>
                <div><h3>{group.title}</h3><p>{group.detail}</p></div>
                <ArrowUpLeft size={17}/>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="hv-credentials" aria-labelledby="credentials-title">
        <div className="hv-credential-icon"><Award size={29}/></div>
        <div>
          <p className="hv-kicker">LEARNING / VALIDATION</p>
          <h2 id="credentials-title">التعلّم المستمر، <em>والتوثيق المهني.</em></h2>
          <p>السجل الأكاديمي والشهادات التقنية والاعتمادات المهنية، مع روابط التحقق المتاحة.</p>
        </div>
        <Link href="/credentials" className="hv-button hv-button-ghost">الشهادات والمؤهلات <ArrowUpLeft size={16}/></Link>
      </section>

      <section className="hv-contact" aria-labelledby="contact-title">
        <div className="hv-contact-orbit" aria-hidden="true"/>
        <div className="hv-contact-content">
          <p className="hv-kicker">04 / CONNECT & COLLABORATE</p>
          <h2 id="contact-title">لنبنِ شيئًا<br/><em>يستحق أن يُبنى.</em></h2>
          <p>للتواصل المهني، ومناقشة هندسة البرمجيات والأنظمة المؤسسية والذكاء الاصطناعي وفرص التعاون التقني.</p>
          <Link href="/contact" className="hv-button hv-button-primary">ابدأ التواصل <ArrowUpLeft size={17}/></Link>
        </div>
        <div className="hv-social-links">
          <a href="https://orcid.org/0009-0000-6007-3170" target="_blank" rel="noopener noreferrer">
            <span className="hv-orcid-mark">iD</span><span>ORCID</span><small>0009-0000-6007-3170</small><ArrowUpRight size={14}/>
          </a>
          <a href="https://github.com/mghalaosimi-web" target="_blank" rel="noopener noreferrer"><Github size={18}/> GitHub <ArrowUpRight size={14}/></a>
          <a href="https://www.linkedin.com/in/mohammed-alaosimi-038155443/" target="_blank" rel="noopener noreferrer"><Linkedin size={18}/> LinkedIn <ArrowUpRight size={14}/></a>
          <a href="https://www.credly.com/users/mohammed-ghaleb-al-aosimi" target="_blank" rel="noopener noreferrer"><GraduationCap size={18}/> Credly <ArrowUpRight size={14}/></a>
          <a href="mailto:m.gh.alaosimi@gmail.com"><Mail size={18}/> Email <ArrowUpRight size={14}/></a>
          <a href="https://wa.me/967776778675" target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/> WhatsApp <small>+967 776 778 675</small><ArrowUpRight size={14}/></a>
          <a href="tel:+967776778675"><Phone size={18}/> Call <small>+967 776 778 675</small><ArrowUpRight size={14}/></a>
          <a href="https://wa.me/967773775747" target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/> WhatsApp <small>+967 773 775 747</small><ArrowUpRight size={14}/></a>
          <a href="tel:+967773775747"><Phone size={18}/> Call <small>+967 773 775 747</small><ArrowUpRight size={14}/></a>
        </div>
        <div className="hv-contact-index">M.GH.AL<span> / 2026</span></div>
      </section>
        <SiteEditorialDepth section="home" locale="ar"/>
  
    <SiteEditorialDepth section="home" locale={'ar'}/>
</main>
  );
}

export default async function Home(){
  const locale=(await cookies()).get('portfolio-locale')?.value;
  const posts=await getDailyPosts(50);
  return locale==='en' ? <HomePageEnglish posts={posts}/> : <HomeArabic posts={posts}/>;
}
