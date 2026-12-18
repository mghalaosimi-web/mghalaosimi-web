/**
 * Canonical, owner-approved public identity facts for M.GH.AL.
 *
 * Keep only facts supported by the owner's supplied identity and current
 * repository records. Dynamic administrative identity records are a separate
 * phase and must not be introduced until PostgreSQL migration governance is
 * unified and reviewed.
 */
export const canonicalIdentity = {
  brand: 'M.GH.AL',
  names: {
    ar: 'محمد غالب ناصر العصيمي',
    arCommon: 'محمد غالب العصيمي',
    arShort: 'محمد العصيمي',
    en: 'Mohammed Ghaleb Alaosimi',
    enShort: 'Mohammed Alaosimi',
  },
  nameParts: { ar: { given: 'محمد غالب ناصر', family: 'العصيمي' } },
  identifiers: { orcid: '0009-0000-6007-3170' },
  alternateNames: [
    'محمد غالب العصيمي',
    'محمد غالب ناصر العصيمي',
    'محمد العصيمي',
    'Mohammed Ghaleb Alaosimi',
    'Mohammed Alaosimi',
    'M.GH.AL',
  ],
  role: 'Full-Stack Developer | Software Engineer | IT Student',
  roleAr: 'مطور برمجيات شامل | مهندس برمجيات | طالب تقنية معلومات',
  academicField: 'Information Technology',
  institution: {
    en: 'Al-Manar College for Science and Technology',
    ar: 'كلية المنار للعلوم والتكنولوجيا',
    country: 'YE',
  },
  location: 'Yemen',
  website: 'https://mghalaosimi-web.vercel.app',
  portrait: '/profile-gallery/mghal-official-portrait-2026.png',
  links: {
    github: 'https://github.com/mghalaosimi-web',
    linkedin: 'https://www.linkedin.com/in/mohammed-alaosimi-038155443/',
    orcid: 'https://orcid.org/0009-0000-6007-3170',
    credly: 'https://www.credly.com/users/mohammed-ghaleb-al-aosimi',
    instagram: 'https://www.instagram.com/q_v94/',
    tiktok: 'https://www.tiktok.com/@m.gh.al.2006',
  },
  descriptions: {
    ar: 'محمد غالب ناصر العصيمي، المعروف أيضاً باسم محمد غالب العصيمي ومحمد العصيمي، طالب تقنية معلومات ومطور برمجيات شامل يعمل على بناء تطبيقات الويب والأنظمة المؤسسية والمنتجات الرقمية ضمن الهوية التقنية M.GH.AL.',
    en: 'Mohammed Ghaleb Alaosimi, also known as Mohammed Alaosimi, is an Information Technology student and Full-Stack Developer building web applications, enterprise systems, and digital products under the M.GH.AL identity.',
  },
} as const;

export type CanonicalIdentity = typeof canonicalIdentity;
