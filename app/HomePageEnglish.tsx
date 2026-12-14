import SiteEditorialDepth from './components/SiteEditorialDepth';
import EcosystemOrganizations from './components/EcosystemOrganizations';
import Link from 'next/link';
import Image from 'next/image';
import {ArrowUpRight,Code2,GraduationCap,Layers3,Github,Linkedin,Award,MessageCircle,Phone} from 'lucide-react';
import {projects} from '../data/projects';
import DiariesExperience, {type DailyPost} from './diaries/DiariesExperience';
import StoryRail from './diaries/StoryRail';

const projectCopy:Record<string,{label:string;summary:string;status?:string}>={
'abdulmalik-erp':{label:'Phone Repair & Point of Sale',summary:'A Windows and Android product under development for repair tickets, point of sale, inventory, device identifiers, customer accounts, and offline workflows. Its README reports 72 passing tests; commercial release and real-store acceptance have not been independently verified.'},
'abdulmalik-store-pro':{label:'Phone Retail & Repair Management',summary:'A local Windows x64 system documented for repair, warranty, point of sale, accessories, inventory, purchases, customers, and reporting. Android remains experimental and cloud synchronization is disabled by default in the documented scope.'},
'ramzei-erp':{label:'Mobile & Electronics Retail ERP',summary:'An Arabic RTL desktop application documented for product and inventory management, IMEI, barcode, point of sale, invoices, returns, customers, accounting, and reporting. The repository describes development stages 1–3; a final installer or live commercial operation is not independently verified.'},
'waynah':{label:'Local Geographic Discovery',summary:'A Yemen-focused platform for local geographic information and discovery. The project record documents a team contribution rather than sole ownership.',status:'Under development · team project'},
'mghal-digital-os':{label:'Project & Knowledge Operations',summary:'A published personal workspace for projects, tasks, knowledge, and content, with owner authentication and audit records. Background workers and multi-user capabilities remain under development.',status:'Published · ongoing development'},
'alnasr-supermarket-erp':{label:'Supermarket & Retail ERP',summary:'A supermarket and retail ERP project assessing ERPNext, Frappe v16, X POS v16, and a custom application. It is not ready for production.',status:'Technical evaluation · not production-ready'},
'mghal-content-os':{label:'Content Operations',summary:'A system for Arabic content planning, drafting, review, and RTL-oriented visual preparation. External account publishing integrations are described as planned and are not claimed as operational.'},
'manar-schedule-system':{label:'Academic Systems',summary:'A collaborative academic scheduling project documented with React, Node.js, PostgreSQL, and Prisma. Its live operational state and individual contribution scope have not been independently verified.'}
};
const disciplines=[
 {number:'01',title:'Software Engineering',text:'Designing and building maintainable applications with clear architecture, reliable APIs, and attention to code quality.'},
 {number:'02',title:'Enterprise Systems',text:'Connecting interfaces, services, databases, and role-based permissions into practical administrative and business workflows.'},
 {number:'03',title:'User Experience & RTL',text:'Creating clear, responsive Arabic and English interfaces with consistent interaction patterns and accessibility in mind.'}
];
const skillGroups=[
 {title:'Software Engineering',detail:'Architecture · Full-Stack · API Design · Testing'},
 {title:'Web Development',detail:'JavaScript · TypeScript · React · Next.js · Node.js'},
 {title:'Data & Systems',detail:'PostgreSQL · SQLite · Prisma · Firebase · Supabase · Docker'}
];
export default function HomePageEnglish({posts}:{posts:DailyPost[]}){
 const featured=['waynah','mghal-digital-os','alnasr-supermarket-erp'].flatMap(slug=>{
  const project=projects.find(item=>item.slug===slug);
  return project?[project]:[];
 });
 return <main id="main" className="home-v2" dir="ltr">
  <section className="hv-hero" aria-labelledby="home-title">
   <div className="hv-hero-grid" aria-hidden="true"/>
   <div className="hv-hero-copy">
    <div className="hv-overline"><span className="hv-live-dot"/> INDEPENDENT TECHNOLOGY PORTFOLIO <span className="hv-overline-line"/></div>
    <p className="hv-role">FULL-STACK DEVELOPER <i>×</i> SOFTWARE ENGINEER <i>×</i> IT STUDENT</p>
    <h1 id="home-title">Mohammed Ghaleb <span>Alaosimi</span></h1>
    <a className="hv-hero-orcid" href="https://orcid.org/0009-0000-6007-3170" target="_blank" rel="noopener noreferrer"><span className="hv-orcid-mark">iD</span><span>ORCID researcher identifier</span><strong>0009-0000-6007-3170</strong><ArrowUpRight size={14}/></a>
    <h2>Building Systems.<br/><em>Engineering with Purpose.</em></h2>
    <p className="hv-intro">I am Mohammed Ghaleb Alaosimi (محمد غالب ناصر العصيمي), an undergraduate Information Technology student at Al-Manar College for Science and Technology in Yemen and a Full-Stack Developer focused on software engineering and enterprise systems. Through M.GH.AL, I work across requirements analysis, system architecture, web applications, APIs, and digital products.</p>
    <div className="hv-actions">
     <Link href="/projects" className="hv-button hv-button-primary">Explore Projects <ArrowUpRight size={17}/></Link>
     <Link href="/about" className="hv-button hv-button-ghost">About My Journey <ArrowUpRight size={16}/></Link>
    </div>
    <div className="hv-hero-meta"><span>YEMEN</span><b/><span>INFORMATION TECHNOLOGY</span><b/><span>SOFTWARE ENGINEERING</span></div>
   </div>
   <div className="hv-hero-visual hv-portrait-visual" aria-label="Portrait of Mohammed Ghaleb Alaosimi">
    <div className="hv-portrait-grid" aria-hidden="true"/>
    <Image src="/profile-gallery/mghal-official-portrait-2026.png" alt="Mohammed Ghaleb Alaosimi" fill priority sizes="(max-width: 640px) 90vw, 42vw" className="hv-portrait-image"/>
    <div className="hv-portrait-shade"/>
    <div className="hv-visual-top"><span>M.GH.AL / 01</span><span>ENGINEERING PROFILE</span></div>
    <div className="hv-portrait-stamp"><Code2 size={18}/><span>DESIGN<br/>BUILD<br/>DELIVER</span></div>
    <div className="hv-visual-foot"><span>M.GH.AL</span><span>YEMEN · 2026</span></div>
   </div>
   <div id="mghal-home-follow-slot" className="hv-home-follow-slot"/>
   <div className="hv-scroll-cue"><span/> SCROLL TO EXPLORE</div>
  </section>

  <section className="hv-biography" aria-labelledby="biography-title">
   <div className="hv-section-top"><span>01 / PROFESSIONAL PROFILE</span><span>ABOUT THE ENGINEER</span></div>
   <div className="hv-biography-grid">
    <div className="hv-biography-heading"><p className="hv-kicker">WHO I AM</p><h2 id="biography-title">Engineering ideas<br/><em>into useful systems.</em></h2><span className="hv-biography-signature">MOHAMMED GHALEB ALAOSIMI · M.GH.AL</span></div>
    <div className="hv-biography-copy">
     <p className="hv-biography-lead">I study Information Technology at Al-Manar College for Science and Technology and build software and digital systems under the M.GH.AL identity.</p>
     <p>My work spans requirements analysis, maintainable architecture, web applications, APIs, database-backed workflows, ERP systems, and bilingual Arabic-English experiences with RTL support. I distinguish published work from projects that remain under development.</p>
     <Link href="/about" className="hv-text-link">Explore my biography and academic journey <ArrowUpRight size={16}/></Link>
    </div>
   </div>
  </section>
  <section className="hv-work" id="featured" aria-labelledby="work-title">
   <div className="hv-section-top"><span>02 / SELECTED WORK</span><span>ENGINEERING ARCHIVE</span></div>
   <div className="hv-section-intro"><div><p className="hv-kicker">BUILT WITH INTENT</p><h2 id="work-title">From concept<br/><em>to implementation.</em></h2></div><div className="hv-work-aside"><p>A selection of personal and academic projects. Each project has a defined scope, role, and supporting documentation.</p><Link href="/projects">Browse all projects <ArrowUpRight size={16}/></Link></div></div>
   <div className="hv-project-grid">{featured.map((project,index)=><div className="home-project-card" data-project-slug={project.slug} key={project.slug}><Link href={'/en/projects/'+project.slug} className={'hv-project-card hv-project-'+(index+1)}>
    <div className="hv-project-top"><span>0{index+1} / FEATURED</span><ArrowUpRight size={18}/></div>
    <div className="hv-project-art"><div className="hv-art-academic"><Layers3 size={48}/><span>{project.name}</span><small>{project.stack.slice(0,3).join(' · ')}</small></div></div>
    <div className="hv-project-copy"><span className="hv-project-label">{projectCopy[project.slug]?.label||'Documented Software Project'}</span><h3>{project.name}</h3><small className="hv-project-status">{projectCopy[project.slug]?.status||'Documented project'}</small><p>{projectCopy[project.slug]?.summary||'See the project record for its documented scope, repository, current status, and contribution boundaries.'}</p></div>
    <div className="hv-project-bottom"><span>{project.stack.slice(0,3).join(' / ')}</span><b>EXPLORE <ArrowUpRight size={14}/></b></div>
   </Link></div>)}</div>
  </section>

<EcosystemOrganizations locale="en"/>
<section className="hv-disciplines" aria-labelledby="disciplines-title">
   <div className="hv-section-top"><span>03 / AREAS OF FOCUS</span><span>CORE DISCIPLINES</span></div>
   <div className="hv-section-intro"><div><p className="hv-kicker">WHAT I WORK ON</p><h2 id="disciplines-title">Three disciplines.<br/><em>One engineering mindset.</em></h2></div><p>I bring together software engineering, enterprise systems, and user experience to build practical, maintainable technical solutions.</p></div>
   <div className="hv-discipline-grid">{disciplines.map(item=><article className="hv-discipline-card" key={item.number}><div className="hv-card-head"><Code2 size={23} strokeWidth={1.5}/><span>{item.number}</span></div><h3>{item.title}</h3><p>{item.text}</p><div className="hv-card-rule"/></article>)}</div>
  </section>
  <section className="hv-capabilities" aria-labelledby="capabilities-title">
   <div className="hv-section-top"><span>04 / TECHNICAL CAPABILITIES</span><span>TOOLS & METHODS</span></div>
   <div className="hv-cap-layout"><div><p className="hv-kicker">TECHNICAL FOUNDATION</p><h2 id="capabilities-title">Technical knowledge<br/><em>put into practice.</em></h2><p className="hv-cap-intro">Areas and tools I apply in projects and practical work, while continuously developing my skills.</p><Link href="/skills" className="hv-text-link">Explore skills & technologies <ArrowUpRight size={16}/></Link></div>
    <div className="hv-skill-list">{skillGroups.map((group,index)=><div className="hv-skill-row" key={group.title}><span>0{index+1}</span><div><h3>{group.title}</h3><p>{group.detail}</p></div><ArrowUpRight size={17}/></div>)}</div>
   </div>
  </section>
  <section className="hv-credentials" aria-labelledby="credentials-title">
   <div className="hv-credential-icon"><Award size={29}/></div>
   <div><p className="hv-kicker">LEARNING / VALIDATION</p><h2 id="credentials-title">Continuous learning,<em> documented progress.</em></h2><p>Information Technology bachelor’s studies at Al-Manar College for Science and Technology, supported by documented technical credentials.</p></div>
   <Link href="/credentials" className="hv-button hv-button-ghost">Credentials & Education <ArrowUpRight size={16}/></Link>
  </section>
  <StoryRail en posts={posts}/>
  <DiariesExperience posts={posts} compact en hideStories/>
  <SiteEditorialDepth section="home" locale={'en'}/>
  <section className="hv-contact" aria-labelledby="contact-title">
   <div className="hv-contact-orbit" aria-hidden="true"/>
   <div className="hv-contact-content"><p className="hv-kicker">05 / CONNECT & COLLABORATE</p><h2 id="contact-title">Let’s build something<br/><em>worth building.</em></h2><p>For professional connections, software engineering discussions, project collaboration, and technical opportunities.</p><Link href="/contact" className="hv-button hv-button-primary">Get in Touch <ArrowUpRight size={17}/></Link></div>
   <div className="hv-social-links"><a href="https://orcid.org/0009-0000-6007-3170" target="_blank" rel="noopener noreferrer"><span className="hv-orcid-mark">iD</span><span>ORCID</span><small>0009-0000-6007-3170</small><ArrowUpRight size={14}/></a><a href="https://github.com/mghalaosimi-web" target="_blank" rel="noopener noreferrer"><Github size={18}/> GitHub <ArrowUpRight size={14}/></a><a href="https://www.linkedin.com/in/mohammed-alaosimi-038155443/" target="_blank" rel="noopener noreferrer"><Linkedin size={18}/> LinkedIn <ArrowUpRight size={14}/></a><a href="https://www.credly.com/users/mohammed-ghaleb-al-aosimi" target="_blank" rel="noopener noreferrer"><GraduationCap size={18}/> Credly <ArrowUpRight size={14}/></a>
    <a href="https://wa.me/967776778675" target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/> WhatsApp <small>+967 776 778 675</small><ArrowUpRight size={14}/></a>
    <a href="tel:+967776778675"><Phone size={18}/> Call <small>+967 776 778 675</small><ArrowUpRight size={14}/></a>
    <a href="https://wa.me/967773775747" target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/> WhatsApp <small>+967 773 775 747</small><ArrowUpRight size={14}/></a>
    <a href="tel:+967773775747"><Phone size={18}/> Call <small>+967 773 775 747</small><ArrowUpRight size={14}/></a></div>
   <div className="hv-contact-index">M.GH.AL<span> / 2026</span></div>
  </section>
 
    
</main>;
}
