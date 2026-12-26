import type { Metadata } from 'next';
import { Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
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
import './home.css';
import HomeHeroActions from './components/HomeHeroActions';
import { projects } from '../data/projects';
import { credentials } from '../lib/credentials-data';
import { credlySkillsWallet } from '../lib/credly-skills-wallet';
import { localizedAlternates, localizedSocialMetadata } from '../lib/seo';
import HomeDiarySections, { HomeDiarySectionsFallback } from './diaries/HomeDiarySections';
import SiteEditorialDepth from './components/SiteEditorialDepth';
import EcosystemOrganizations from './components/EcosystemOrganizations';
import InstitutionsSection from './components/InstitutionsSection';

export function generateHomeMetadata(locale: 'ar' | 'en'): Metadata {
  const en = locale === 'en';
  const title = en
    ? 'M.GH.AL | Full-Stack Developer & Software Engineer'
    : 'محمد غالب ناصر العصيمي | M.GH.AL';
  const description = en
    ? 'The official profile of Mohammed Ghaleb Alaosimi (محمد غالب ناصر العصيمي), known as M.GH.AL — Full-Stack Developer, Software Engineer and Information Technology student in Yemen.'
    : 'الملف الشخصي الرسمي لمحمد غالب العصيمي (محمد غالب ناصر العصيمي)، مطور برمجيات شامل ومهندس برمجيات وطالب تقنية معلومات في كلية المنار باليمن، تحت الهوية المهنية M.GH.AL.';
  return {
    title,
    description,
    alternates: localizedAlternates('/', locale),
    ...localizedSocialMetadata('/', locale, title, description),
  };
}

const disciplines = [
  {
    icon: Code2,
    number: '01',
    title: 'هندسة البرمجيات',
    text: 'تصميم تطبيقات واضحة البنية، قابلة للاختبار والصيانة والتوسع، من واجهات الاستخدام إلى الخدمات وقواعد البيانات.',
  },
  {
    icon: Layers3,
    number: '02',
    title: 'الأنظمة المؤسسية',
    text: 'بناء حلول ERP وإدارة البيانات والصلاحيات وسير العمل، وربط الوحدات والعمليات ضمن منظومات متكاملة.',
  },
  {
    icon: BrainCircuit,
    number: '03',
    title: 'الذكاء الاصطناعي وتجربة المستخدم',
    text: 'تطوير تطبيقات معرفية وتجارب عربية ثنائية اللغة، مع اهتمام بالذكاء الاصطناعي التطبيقي وواجهات RTL.',
  },
];

const skillGroups = [
  {
    title: 'Software Engineering',
    detail: 'Architecture · Full-Stack · API Design · Testing · TypeScript',
  },
  {
    title: 'Web & Application Development',
    detail: 'JavaScript · React · Next.js · Node.js · Flutter · Python · C#',
  },
  {
    title: 'Data & Cloud Systems',
    detail: 'PostgreSQL · SQLite · Prisma · Firebase · Supabase · Docker · Vercel',
  },
];

function ProjectArtwork({ slug, name, stack }: { slug: string; name: string; stack: string[] }) {
  if (slug === 'waynah') {
    return (
      <div className="hv-art-academic">
        <MapPin size={48} />
        <span>WAYNAH / YEMEN</span>
        <small>LOCAL DISCOVERY · OFFLINE-FIRST</small>
      </div>
    );
  }
  return (
    <div className="hv-art-academic">
      <Layers3 size={48} />
      <span>{name}</span>
      <small>{stack.slice(0, 3).join(' · ')}</small>
    </div>
  );
}

export default function HomePageArabic() {
  const featured = ['waynah', 'mghal-digital-os', 'alnasr-supermarket-erp'].flatMap((slug) => {
    const project = projects.find((item) => item.slug === slug);
    return project ? [project] : [];
  });

  return (
    <main id="main" className="home-v2">
            <section className="hv-hero" aria-labelledby="home-title">
        <div className="hv-hero-grid" aria-hidden="true" />

        <div className="hv-hero-copy">
          <p className="hv-role" dir="ltr">
            SOFTWARE ENGINEERING • FULL-STACK • ENTERPRISE SYSTEMS
          </p>

          <h1 id="home-title">محمد غالب ناصر العصيمي</h1>

          <p className="hv-hero-title">
            مهندس برمجيات • مطوّر Full-Stack • مهندس أنظمة مؤسسية • مؤسس M.GH.AL
          </p>

          <p className="hv-intro">
            أعمل على تحليل المتطلبات وتصميم معمارية الأنظمة وبناء تطبيقات الويب
            والحلول المؤسسية ومنتجات رقمية متكاملة. أركز على هندسة البرمجيات
            وجودة التنفيذ وقابلية الصيانة والتوسع، ضمن الهوية التقنية M.GH.AL.
          </p>

          <div className="hv-facts" aria-label="الملف الأكاديمي والمهني">
            <div className="hv-fact-card">
              <GraduationCap size={22} aria-hidden="true" />
              <strong>طالب تقنية معلومات</strong>
              <span>كلية المنار للعلوم والتكنولوجيا</span>
            </div>
            <div className="hv-fact-card">
              <Layers3 size={22} aria-hidden="true" />
              <strong>مؤسس منظومة M.GH.AL</strong>
              <span>Technology &amp; Innovation</span>
            </div>
            <div className="hv-fact-card">
              <Code2 size={22} aria-hidden="true" />
              <strong>هندسة البرمجيات وERP</strong>
              <span>Software &amp; Enterprise Systems</span>
            </div>
            <a
              className="hv-fact-card hv-fact-link"
              href="https://orcid.org/0009-0000-6007-3170"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="hv-orcid-mark">iD</span>
              <strong>ORCID</strong>
              <span dir="ltr">0009-0000-6007-3170</span>
            </a>
          </div>

          <HomeHeroActions locale="ar" />
        </div>

        <div className="hv-portrait-shell">
          <div className="hv-hero-visual hv-portrait-visual" aria-label="الصورة الشخصية لمحمد غالب العصيمي">
            <Image
              src="/profile-gallery/mghal-official-portrait-2026.png"
              alt="محمد غالب ناصر العصيمي — M.GH.AL"
              fill
              priority
              sizes="(max-width: 640px) 100vw, 42vw"
              className="hv-portrait-image"
            />
            <div className="hv-portrait-shade" aria-hidden="true" />
            <div className="hv-identity-glass" dir="ltr">
              <GraduationCap size={25} aria-hidden="true" />
              <div>
                <strong>Mohammed Ghaleb Alaosimi</strong>
                <b>M.GH.AL</b>
                <span>Technology | Innovation | Excellence</span>
              </div>
              <Code2 size={25} aria-hidden="true" />
            </div>
          </div>
        </div>

        <div id="mghal-home-follow-slot" className="hv-home-follow-slot" />
        <div className="hv-scroll-cue"><span /> SCROLL TO EXPLORE</div>
      </section>

      <section className="hv-biography" aria-labelledby="biography-title">
        <div className="hv-section-top"><span>01 / PROFESSIONAL PROFILE</span><span>ABOUT THE ENGINEER</span></div>
        <div className="hv-biography-grid">
          <div className="hv-biography-heading">
            <p className="hv-kicker">WHO I AM</p>
            <h2 id="biography-title">أبني التقنية<br /><em>بعقلية هندسية.</em></h2>
            <span className="hv-biography-signature">MOHAMMED GHALEB ALAOSIMI · M.GH.AL</span>
          </div>
          <div className="hv-biography-copy">
            <p className="hv-biography-lead">أدرس تقنية المعلومات في كلية المنار للعلوم والتكنولوجيا، وأطوّر البرمجيات والأنظمة الرقمية ضمن الهوية التقنية M.GH.AL.</p>
            <p>أبدأ عملي بفهم المشكلة والمتطلبات، ثم أصمم بنية قابلة للصيانة وأطوّر تطبيقات الويب وواجهات API وأربط قواعد البيانات لبناء حلول عملية. وأحرص على وضوح حالة كل عمل والتمييز بين ما نُشر وما يزال قيد التطوير.</p>
            <Link href="/about" className="hv-text-link">التعرّف على السيرة والمسار الشخصي والأكاديمي <ArrowUpLeft size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="hv-work" id="featured" aria-labelledby="work-title">
        <div className="hv-section-top"><span>02 / SELECTED WORK</span><span>M.GH.AL PROJECT ARCHIVE</span></div>
        <div className="hv-section-intro">
          <div>
            <p className="hv-kicker">BUILT WITH INTENT</p>
            <h2 id="work-title">من الفكرة<br /><em>إلى التنفيذ.</em></h2>
          </div>
          <div className="hv-work-aside">
            <p>نماذج مختارة من المشاريع الشخصية والأكاديمية والتعاونية. لكل مشروع نطاقه ودوره وحالته الحالية، دون الإيحاء بأن جميعها منشورة أو مكتملة.</p>
            <Link href="/projects">عرض جميع المشاريع <ArrowUpLeft size={16} /></Link>
          </div>
        </div>
        <div className="hv-project-grid">
          {featured.map((project, index) => (
            <div className="home-project-card" data-project-slug={project.slug} key={project.slug}>
              <Link href={'/projects/' + project.slug} className={'hv-project-card hv-project-' + (index + 1)}>
                <div className="hv-project-art">
                  <img src={`/assets/projects/unified/${project.slug}.svg`} alt={project.name} loading="lazy" />
                </div>
                <div className="hv-project-content">
                  <div className="hv-project-top"><span>0{index + 1} / FEATURED</span><ArrowUpLeft size={18} /></div>
                  <div className="hv-project-copy">
                    <span className="hv-project-label">{project.label}</span>
                    <h3>{project.name}</h3>
                    <small className="hv-project-status">{project.status}</small>
                    <p>{project.summary}</p>
                  </div>
                  <div className="hv-project-bottom">
                    <span>{project.stack.slice(0, 3).join(' / ')}</span>
                    <b>EXPLORE <ArrowUpLeft size={14} /></b>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </section>

      <EcosystemOrganizations locale="ar" />
      <InstitutionsSection locale="ar" />

      <section className="hv-disciplines" aria-labelledby="disciplines-title">
        <div className="hv-section-top"><span>03 / PROFESSIONAL FOCUS</span><span>CORE DISCIPLINES</span></div>
        <div className="hv-section-intro">
          <div>
            <p className="hv-kicker">WHAT I BUILD</p>
            <h2 id="disciplines-title">ثلاثة مسارات،<br /><em>رؤية هندسية واحدة.</em></h2>
          </div>
          <p>أجمع بين هندسة البرمجيات والأنظمة المؤسسية وتجربة المستخدم لبناء حلول تقنية عملية، واضحة البنية، وقابلة للتطوير.</p>
        </div>
        <div className="hv-discipline-grid">
          {disciplines.map((item) => {
            const Icon = item.icon;
            return (
              <article className="hv-discipline-card" key={item.number}>
                <div className="hv-card-head"><Icon size={23} strokeWidth={1.5} /><span>{item.number}</span></div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <div className="hv-card-rule" />
              </article>
            );
          })}
        </div>
      </section>

      <section className="hv-capabilities" aria-labelledby="capabilities-title">
        <div className="hv-section-top"><span>04 / TECHNICAL CAPABILITIES</span><span>TOOLS & METHODS</span></div>
        <div className="hv-cap-layout">
          <div>
            <p className="hv-kicker">TECHNICAL FOUNDATION</p>
            <h2 id="capabilities-title">معرفة تقنية<br /><em>تتحول إلى ممارسة.</em></h2>
            <p className="hv-cap-intro">مجالات وتقنيات أعمل على توظيفها في المشاريع والتطبيق العملي، مع تطوير مستمر للمهارات.</p>
            <Link href="/skills" className="hv-text-link">استعراض المهارات والتقنيات <ArrowUpLeft size={16} /></Link>
          </div>
          <div className="hv-skill-list">
            {skillGroups.map((group, index) => (
              <div className="hv-skill-row" key={group.title}>
                <span>0{index + 1}</span>
                <div><h3>{group.title}</h3><p>{group.detail}</p></div>
                <ArrowUpLeft size={17} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="hv-credentials" aria-labelledby="credentials-title">
        <div className="hv-credential-icon"><Award size={29} /></div>
        <div>
          <p className="hv-kicker">LEARNING / VALIDATION</p>
          <h2 id="credentials-title">التعلّم المستمر، <em>والتوثيق المهني.</em></h2>
          <p>دراسة بكالوريوس تقنية المعلومات في كلية المنار للعلوم والتكنولوجيا، إلى جانب الشهادات التقنية والمؤهلات وروابط التحقق المتاحة.</p>
          <p>السجل يضم {credentials.length} اعتماداً وشهادة: {credentials.filter((item) => item.provider === 'Cisco').length} شارة Cisco، و{credentials.filter((item) => item.provider === 'Edraak').length} شهادات إدراك، و{credentials.filter((item) => item.provider === 'EMC').length} شهادات إتمام من شِراع، و{credentials.filter((item) => item.provider === 'OpenJS').length} اعتماد OpenJS. وتُعرض محفظة Credly بصورة مستقلة وتضم {credlySkillsWallet.length} مهارة.</p>
        </div>
        <Link href="/credentials" className="hv-button hv-button-ghost">الشهادات والمؤهلات <ArrowUpLeft size={16} /></Link>
      </section>

      <Suspense fallback={<HomeDiarySectionsFallback locale="ar" />}>
        <HomeDiarySections locale="ar" />
      </Suspense>
      <SiteEditorialDepth section="home" locale="ar" />

      <section className="hv-contact" aria-labelledby="contact-title">
        <div className="hv-contact-orbit" aria-hidden="true" />
        <div className="hv-contact-content">
          <p className="hv-kicker">05 / CONNECT & COLLABORATE</p>
          <h2 id="contact-title">لنبنِ شيئًا<br /><em>يستحق أن يُبنى.</em></h2>
          <p>للتواصل المهني، ومناقشة هندسة البرمجيات والأنظمة المؤسسية والذكاء الاصطناعي وفرص التعاون التقني.</p>
          <Link href="/contact" className="hv-button hv-button-primary">ابدأ التواصل <ArrowUpLeft size={17} /></Link>
        </div>
        <div className="hv-social-links">
          <a href="https://orcid.org/0009-0000-6007-3170" target="_blank" rel="noopener noreferrer">
            <span className="hv-orcid-mark">iD</span><span>ORCID</span><small>0009-0000-6007-3170</small><ArrowUpRight size={14} />
          </a>
          <a href="https://github.com/mghalaosimi-web" target="_blank" rel="noopener noreferrer"><Github size={18} /> GitHub <ArrowUpRight size={14} /></a>
          <a href="https://www.linkedin.com/in/mohammed-alaosimi-038155443/" target="_blank" rel="noopener noreferrer"><Linkedin size={18} /> LinkedIn <ArrowUpRight size={14} /></a>
          <a href="https://www.credly.com/users/mohammed-ghaleb-al-aosimi" target="_blank" rel="noopener noreferrer"><GraduationCap size={18} /> Credly <ArrowUpRight size={14} /></a>
          <a href="mailto:m.gh.alaosimi@gmail.com"><Mail size={18} /> Email <ArrowUpRight size={14} /></a>
          <a href="https://wa.me/967776778675" target="_blank" rel="noopener noreferrer"><MessageCircle size={18} /> WhatsApp <small>+967 776 778 675</small><ArrowUpRight size={14} /></a>
          <a href="tel:+967776778675"><Phone size={18} /> Call <small>+967 776 778 675</small><ArrowUpRight size={14} /></a>
          <a href="https://wa.me/967773775747" target="_blank" rel="noopener noreferrer"><MessageCircle size={18} /> WhatsApp <small>+967 773 775 747</small><ArrowUpRight size={14} /></a>
          <a href="tel:+967773775747"><Phone size={18} /> Call <small>+967 773 775 747</small><ArrowUpRight size={14} /></a>
        </div>
        <div className="hv-contact-index">M.GH.AL<span> / 2026</span></div>
      </section>
    </main>
  );
}
