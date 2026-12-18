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
import {projects as staticProjects} from '../data/projects';
import {credentials as staticCredentials} from '../lib/credentials-data';
import {credlySkillsWallet as staticWallet} from '../lib/credly-skills-wallet';
import {localizedAlternates,localizedSocialMetadata} from '../lib/seo';
import DiariesExperience, {type DailyPost} from './diaries/DiariesExperience';
import StoryRail from './diaries/StoryRail';
import {getDailyPosts,getPublicCatalogResource} from '../lib/mghal-api-runtime.mjs';
import SiteEditorialDepth from './components/SiteEditorialDepth';
import EcosystemOrganizations from './components/EcosystemOrganizations';
import InstitutionsSection from './components/InstitutionsSection';

export async function generateMetadata():Promise<Metadata>{
  const en=(await cookies()).get('portfolio-locale')?.value==='en';
  const title=en
    ?'M.GH.AL | Full-Stack Developer & Software Engineer'
    :'محمد غالب ناصر العصيمي | M.GH.AL';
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

type HomeCatalog={identity:any[];projects:any[];credentials:any[];wallet:any[];skills:any[];organizations:any[];organizationRepositories:any[];institutions:any[];institutionPeople:any[];institutionRepositories:any[]};
function mapHomeProjects(rows:any[]){return rows.map(row=>({slug:row.slug==='abdulmalik-erp'?'fixtrack':row.slug,name:row.name,label:row.label_ar||row.label_en||row.category_ar||'',status:row.status_label_ar||row.status,statusEn:row.status_label_en||row.status,summary:row.short_description_ar||row.short_description||'',summaryEn:row.short_description||'',stack:Array.isArray(row.stack_json)?row.stack_json:[],repository:row.repository_url||'',readme:row.readme_url||'',liveUrl:row.live_url||undefined,division:row.division||'personal'}));}
function mapHomeSkills(rows:any[]){const groups=[{keys:['Programming','Frontend','Backend'],title:'Software Engineering'},{keys:['Database','Systems'],title:'Data & Systems'},{keys:['Tooling','Deployment','DevOps','Mobile'],title:'Tools & Platforms'}];return groups.map(group=>({title:group.title,detail:rows.filter(row=>group.keys.includes(row.category)).map(row=>row.name).join(' · ')})).filter(group=>group.detail);}
function HomeArabic({posts,catalog}:{posts:DailyPost[];catalog:HomeCatalog}){
  const profile=catalog.identity.find(row=>row.locale==='ar');
  const projects=catalog.projects.length?mapHomeProjects(catalog.projects):staticProjects;
  const credentials=catalog.credentials.length?catalog.credentials.map(row=>({provider:row.provider_key||row.provider})):staticCredentials;
  const credlySkillsWallet=catalog.wallet.length?catalog.wallet:staticWallet;
  const homeSkills=mapHomeSkills(catalog.skills);
  const featured=['waynah','mghal-digital-os','alnasr-supermarket-erp'].flatMap(slug=>{
    const project=projects.find(item=>item.slug===slug);
    return project?[project]:[];
  });
  return (
    <main id="main" className="home-v2">
      <section className="hv-hero" aria-labelledby="home-title">
        <div className="hv-hero-grid" aria-hidden="true"/>
        <div className="hv-hero-copy">
          <div className="hv-overline">
            <span className="hv-live-dot"/>
            OFFICIAL DIGITAL IDENTITY
            <span className="hv-overline-line"/>
          </div>
          <p className="hv-role">{profile?.professional_title || 'مطور برمجيات شامل | مهندس برمجيات | طالب تقنية معلومات'}</p>
          <h1 id="home-title">{profile?.full_name || 'محمد غالب العصيمي'}</h1>
          <a className="hv-hero-orcid" href="https://orcid.org/0009-0000-6007-3170" target="_blank" rel="noopener noreferrer">
            <span className="hv-orcid-mark">iD</span>
            <span>معرّف ORCID</span>
            <strong>0009-0000-6007-3170</strong>
            <ArrowUpRight size={14}/>
          </a>
          <h2>Building Systems.<br/><em>Engineering with Purpose.</em></h2>
          <p className="hv-intro">
            {profile?.biography || 'طالب تقنية معلومات ومطور برمجيات شامل ضمن منظومة M.GH.AL.'}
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
            src={profile?.avatar_url || "/profile-gallery/mghal-official-portrait-2026.png"}
            alt="محمد غالب ناصر العصيمي — M.GH.AL"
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



      <section className="hv-biography" aria-labelledby="biography-title">
        <div className="hv-section-top"><span>01 / PROFESSIONAL PROFILE</span><span>ABOUT THE ENGINEER</span></div>
        <div className="hv-biography-grid">
          <div className="hv-biography-heading">
            <p className="hv-kicker">WHO I AM</p>
            <h2 id="biography-title">أبني التقنية<br/><em>بعقلية هندسية.</em></h2>
            <span className="hv-biography-signature">MOHAMMED GHALEB ALAOSIMI · M.GH.AL</span>
          </div>
          <div className="hv-biography-copy">
            <p className="hv-biography-lead">أدرس تقنية المعلومات في كلية المنار للعلوم والتكنولوجيا، وأطوّر البرمجيات والأنظمة الرقمية ضمن الهوية التقنية M.GH.AL.</p>
            <p>أبدأ عملي بفهم المشكلة والمتطلبات، ثم أصمم بنية قابلة للصيانة وأطوّر تطبيقات الويب وواجهات API وأربط قواعد البيانات لبناء حلول عملية. وأحرص على وضوح حالة كل عمل والتمييز بين ما نُشر وما يزال قيد التطوير.</p>
            <Link href="/about" className="hv-text-link">التعرّف على السيرة والمسار الشخصي والأكاديمي <ArrowUpLeft size={16}/></Link>
          </div>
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
                <small className="hv-project-status">{project.status}</small>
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

<EcosystemOrganizations locale="ar" initialOrganizations={catalog.organizations}/>
<InstitutionsSection locale="ar" initialInstitutions={catalog.institutions} initialPeople={catalog.institutionPeople} initialRepositories={catalog.institutionRepositories}/>

<section className="hv-disciplines" aria-labelledby="disciplines-title">
        <div className="hv-section-top"><span>03 / PROFESSIONAL FOCUS</span><span>CORE DISCIPLINES</span></div>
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

      <section className="hv-capabilities" aria-labelledby="capabilities-title">
        <div className="hv-section-top"><span>04 / TECHNICAL CAPABILITIES</span><span>TOOLS & METHODS</span></div>
        <div className="hv-cap-layout">
          <div>
            <p className="hv-kicker">TECHNICAL FOUNDATION</p>
            <h2 id="capabilities-title">معرفة تقنية<br/><em>تتحول إلى ممارسة.</em></h2>
            <p className="hv-cap-intro">مجالات وتقنيات أعمل على توظيفها في المشاريع والتطبيق العملي، مع تطوير مستمر للمهارات.</p>
            <Link href="/skills" className="hv-text-link">استعراض المهارات والتقنيات <ArrowUpLeft size={16}/></Link>
          </div>
          <div className="hv-skill-list">
            {(homeSkills.length?homeSkills:skillGroups).map((group,index)=>(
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
          <p>دراسة بكالوريوس تقنية المعلومات في كلية المنار للعلوم والتكنولوجيا، إلى جانب الشهادات التقنية والمؤهلات وروابط التحقق المتاحة.</p>
          <p>السجل يضم {credentials.length} اعتماداً وشهادة: {credentials.filter(item=>item.provider==='Cisco').length} شارة Cisco، و{credentials.filter(item=>item.provider==='Edraak').length} شهادات إدراك، و{credentials.filter(item=>item.provider==='EMC').length} شهادات إتمام من شِراع، و{credentials.filter(item=>item.provider==='OpenJS').length} اعتماد OpenJS. وتُعرض محفظة Credly بصورة مستقلة وتضم {credlySkillsWallet.length} مهارة.</p>
        </div>
        <Link href="/credentials" className="hv-button hv-button-ghost">الشهادات والمؤهلات <ArrowUpLeft size={16}/></Link>
      </section>

      <StoryRail posts={posts}/>
      <DiariesExperience posts={posts} compact hideStories/>
      <SiteEditorialDepth section="home" locale={'ar'}/>
  <section className="hv-contact" aria-labelledby="contact-title">
        <div className="hv-contact-orbit" aria-hidden="true"/>
        <div className="hv-contact-content">
          <p className="hv-kicker">05 / CONNECT & COLLABORATE</p>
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
        

    
</main>
  );
}

export default async function Home(){
  // Locale lookup and the optional diary query are independent. Resolve them
  // concurrently so a slow database read does not add its latency after the
  // request-cookie lookup on the homepage critical path.
  const [cookieStore,posts,identityRows,projectsRows,credentialsRows,walletRows,skillsRows,organizationsRows,organizationRepositoriesRows,institutionsRows,institutionPeopleRows,institutionRepositoriesRows]=await Promise.all([
    cookies(),getDailyPosts(50),getPublicCatalogResource('identity'),getPublicCatalogResource('projects'),getPublicCatalogResource('certificates'),getPublicCatalogResource('credly-wallet'),getPublicCatalogResource('skills'),getPublicCatalogResource('organizations'),getPublicCatalogResource('organization-repositories'),getPublicCatalogResource('institutions'),getPublicCatalogResource('institution-people'),getPublicCatalogResource('institution-repositories')
  ]);
  const locale=cookieStore.get('portfolio-locale')?.value;
  const catalog:HomeCatalog={identity:identityRows,projects:projectsRows,credentials:credentialsRows,wallet:walletRows,skills:skillsRows,organizations:organizationsRows,organizationRepositories:organizationRepositoriesRows,institutions:institutionsRows,institutionPeople:institutionPeopleRows,institutionRepositories:institutionRepositoriesRows};
  return locale==='en' ? <HomePageEnglish posts={posts} catalog={catalog}/> : <HomeArabic posts={posts} catalog={catalog}/>;
}
