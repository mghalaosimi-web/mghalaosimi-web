import type { Metadata } from 'next';
import Link from 'next/link';
import ContactPageEnglish from './ContactPageEnglish';
import { localizedAlternates, localizedSocialMetadata } from '../../lib/seo';
import {
  ArrowLeft, ArrowUpLeft, ArrowUpRight, BrainCircuit, Code2, Github,
  GraduationCap, Instagram, Layers3, Linkedin, LockKeyhole, Mail,
  MessageSquareText, Microscope, Video, MessageCircle, Phone,
} from 'lucide-react';
import ContactForm from '../../components/ContactForm';
import PublicCard from '../components/ui/PublicCard';
import SiteEditorialDepth from '../components/SiteEditorialDepth';
import EcosystemOrganizations from '../components/EcosystemOrganizations';
import styles from './contact.module.css';

export function generateContactMetadata(locale: 'ar' | 'en'): Metadata {
  const en = locale === 'en';
  const title = en ? 'Professional Contact | Mohammed Ghaleb Alaosimi' : 'التواصل المهني | محمد غالب العصيمي';
  const description = en
    ? 'Connect with Mohammed Ghaleb Alaosimi about software engineering, enterprise systems, applied AI, and professional collaboration.'
    : 'تواصل مع محمد غالب العصيمي بشأن هندسة البرمجيات والأنظمة المؤسسية والذكاء الاصطناعي التطبيقي والتعاون المهني.';
  return {
    title,
    description,
    alternates: localizedAlternates('/contact', locale),
    ...localizedSocialMetadata('/contact', locale, title, description),
  };
}

const channels = [
  { name: 'LinkedIn', detail: 'التواصل المهني والفرص', value: 'Mohammed Ghaleb Alaosimi', href: 'https://www.linkedin.com/in/mohammed-alaosimi-038155443/', icon: Linkedin },
  { name: 'GitHub', detail: 'المشاريع والشيفرات البرمجية', value: 'mghalaosimi-web', href: 'https://github.com/mghalaosimi-web', icon: Github },
  { name: 'Email', detail: 'للاستفسارات والرسائل المباشرة', value: 'm.gh.alaosimi@gmail.com', href: 'mailto:m.gh.alaosimi@gmail.com', icon: Mail },
  { name: 'WhatsApp · Primary', detail: 'مراسلة مباشرة عبر واتساب', value: '+967 776 778 675', href: 'https://wa.me/967776778675', icon: MessageCircle },
  { name: 'Call · Primary', detail: 'اتصال هاتفي مباشر', value: '+967 776 778 675', href: 'tel:+967776778675', icon: Phone },
  { name: 'WhatsApp · Secondary', detail: 'رقم واتساب بديل', value: '+967 773 775 747', href: 'https://wa.me/967773775747', icon: MessageCircle },
  { name: 'Call · Secondary', detail: 'اتصال على الرقم البديل', value: '+967 773 775 747', href: 'tel:+967773775747', icon: Phone },
  { name: 'ORCID', detail: 'الهوية والسجل البحثي', value: '0009-0000-6007-3170', href: 'https://orcid.org/0009-0000-6007-3170', icon: Microscope },
  { name: 'Credly', detail: 'الشارات والاعتمادات المهنية', value: 'عرض الشهادات الرقمية', href: 'https://www.credly.com/users/mohammed-ghaleb-al-aosimi', icon: GraduationCap },
  { name: 'Instagram', detail: 'التحديثات الشخصية والمهنية', value: '@q_v94', href: 'https://www.instagram.com/q_v94/', icon: Instagram },
  { name: 'TikTok', detail: 'محتوى تقني وشخصي قصير', value: '@m.gh.al.2006', href: 'https://www.tiktok.com/@m.gh.al.2006', icon: Video },
];

function ContactPageArabic() {
  return (
    <main id="main" className={styles.page}>
      <div className={styles.topline}><span>CONTACT / PROFESSIONAL NETWORK</span><span>M.GH.AL <i /></span></div>
      <section className={styles.hero}>
        <div className={styles.heroGrid} aria-hidden="true" />
        <div className={styles.heroCopy}>
          <span className={styles.kicker}><span /> OPEN CHANNEL FOR PROFESSIONAL CONNECTION</span>
          <p className={styles.overline}>LET’S CONNECT</p>
          <h1>لنتواصل ونبني<br /><em>أنظمة ذات قيمة.</em></h1>
          <p className={styles.intro}>أرحّب بالتواصل حول هندسة البرمجيات وتطوير Full-Stack والأنظمة المؤسسية والذكاء الاصطناعي التطبيقي وفرص التعاون التقني.</p>
          <div className={styles.heroActions}>
            <a className={styles.primaryAction} href="#send-message">أرسل رسالة <ArrowUpLeft size={17} /></a>
            <a className={styles.secondaryAction} href="mailto:m.gh.alaosimi@gmail.com">تواصل عبر البريد <ArrowUpRight size={16} /></a>
          </div>
        </div>
        <div className={styles.heroMark} aria-label="رمز هوية M.GH.AL">
          <div className={`${styles.orbit} ${styles.orbitOne}`} /><div className={`${styles.orbit} ${styles.orbitTwo}`} />
          <div className={styles.markCore}><span>M.GH.AL</span><small>CONNECT / 01</small></div>
          <div className={styles.markFoot}>BUILDING SYSTEMS.<br />ENGINEERING WITH PURPOSE.</div>
        </div>
        <div className={styles.heroFooter}><span>SOFTWARE ENGINEERING</span><span>ENTERPRISE SYSTEMS</span><span>APPLIED AI</span><span>COLLABORATION</span></div>
      </section>

      <section className={styles.channelsSection} aria-labelledby="channels-title">
        <div className={styles.sectionHeading}><div><span className={styles.sectionIndex}>01 / PROFESSIONAL & DIRECT CHANNELS</span><h2 id="channels-title">اختر قناة التواصل المناسبة</h2><p>الشبكات المهنية والبحثية، إلى جانب قنوات التواصل المباشر.</p></div><span className={styles.headingCode}>CONNECT · 11</span></div>
        <div className={styles.channelGrid}>
          {channels.map((item, index) => {
            const Icon = item.icon;
            return (
              <a className={styles.channelCard} href={item.href} key={item.name} target={item.href.startsWith('https://') ? '_blank' : '_self'} rel={item.href.startsWith('https://') ? 'noopener noreferrer' : undefined}>
                <div className={styles.cardTop}><span className={styles.cardNumber}>{String(index + 1).padStart(2, '0')}</span><span className={styles.cardIcon}><Icon size={19} /></span><ArrowUpRight className={styles.cardArrow} size={16} /></div>
                <div className={styles.cardText}><h3>{item.name}</h3><p>{item.detail}</p><strong>{item.value}</strong></div>
              </a>
            );
          })}
        </div>
      </section>

      <section id="mghal-contact-follow-slot" className={styles.channelsSection} aria-label="المتابعة عبر Google" />
      <EcosystemOrganizations locale="ar" />
      <section className={styles.messageSection} id="send-message">
        <div className={styles.messageIntro}>
          <span className={styles.sectionIndex}>02 / SEND A MESSAGE</span>
          <div className={styles.messageIcon}><MessageSquareText size={22} /></div>
          <h2>لديك فكرة أو<br /><em>موضوع للنقاش؟</em></h2>
          <p>اكتب تفاصيل رسالتك وسأطّلع عليها. يُرجى توضيح موضوع التواصل وإضافة المعلومات الضرورية فقط.</p>
          <div className={styles.privacyNote}><LockKeyhole size={17} /><span><b>خصوصية وأمان</b><small>لا نطلب صلاحية الوصول إلى بريدك أو ملفاتك. تُحفظ الرسالة في صندوق تواصل آمن داخل قاعدة البيانات، ولا يطّلع عليها إلا المخولون في لوحة الإدارة.</small></span></div>
          <div className={styles.messageTopics}><span><Code2 size={14} /> Software Engineering</span><span><Layers3 size={14} /> Enterprise Systems</span><span><BrainCircuit size={14} /> Applied AI</span><span><Microscope size={14} /> Research</span></div>
        </div>
        <PublicCard as="div" variant="surface" className={styles.formPanel}><div className={styles.formPanelHead}><span>CONTACT FORM</span><span><i /> SECURE INBOX</span></div><ContactForm locale="ar" /></PublicCard>
      </section>

      <SiteEditorialDepth section="contact" locale="ar" />
      <footer className={styles.footer}><span>M.GH.AL</span><span>Building Systems. Engineering with Purpose.</span><Link href="/">العودة إلى الرئيسية <ArrowLeft size={14} /></Link></footer>
    </main>
  );
}

export default function ContactPageView({ locale }: { locale: 'ar' | 'en' }) {
  return locale === 'en' ? <ContactPageEnglish /> : <ContactPageArabic />;
}
