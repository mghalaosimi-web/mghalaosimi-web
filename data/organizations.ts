export type OrganizationProject = {
  id: string;
  productName: string;
  productNameAr: string;
  repository: string;
  url: string;
  description: string;
  descriptionAr: string;
  category: string;
  categoryAr: string;
  status: string;
  statusAr: string;
  image?: string;
  imageAlt?: string;
  note?: string;
  noteAr?: string;
  visibility: 'public';
  archived: false;
  defaultBranch: 'main';
};

export type OrganizationRecord = {
  slug: string;
  name: string;
  nameAr: string;
  tagline: string;
  taglineAr: string;
  description: string;
  descriptionAr: string;
  mission: string;
  missionAr: string;
  github: string;
  logo: string;
  email: string;
  focus: string[];
  focusAr: string[];
  publicRepositoryCount: number;
  projectCount: number;
  projects: OrganizationProject[];
};

const businessOrg = 'M-GH-AL-Business-Systems';
const educationOrg = 'Alosimi-Education-Technology';

export const organizations: OrganizationRecord[] = [
  {
    slug: 'alaosimi-business-systems',
    name: 'Alaosimi Business Systems',
    nameAr: 'العصيمي للأنظمة التجارية',
    tagline: 'Engineering Business Software. Empowering Operations.',
    taglineAr: 'هندسة برمجيات الأعمال وتمكين العمليات.',
    description: 'A software engineering initiative within the M.GH.AL ecosystem, focused on dependable business and enterprise systems.',
    descriptionAr: 'مبادرة هندسية ضمن منظومة M.GH.AL، تركز على بناء أنظمة الأعمال والأنظمة المؤسسية العملية والموثوقة.',
    mission: 'Build practical, secure, and maintainable business software that improves operational clarity, data reliability, and decision-making.',
    missionAr: 'تقديم برمجيات أعمال عملية وآمنة وقابلة للصيانة، ترفع وضوح العمليات وموثوقية البيانات وتدعم اتخاذ القرار.',
    github: `https://github.com/${businessOrg}`,
    logo: 'https://raw.githubusercontent.com/M-GH-AL-Business-Systems/.github/main/assets/brand/organization-logo.svg',
    email: 'm.gh.alaosimi@gmail.com',
    focus: ['ERP & enterprise operations', 'Retail & POS', 'Finance & accounting', 'Inventory & procurement', 'Business workflow software'],
    focusAr: ['أنظمة ERP والعمليات المؤسسية', 'التجزئة ونقاط البيع', 'المالية والمحاسبة', 'المخزون والمشتريات', 'برمجيات سير العمل التجاري'],
    publicRepositoryCount: 6,
    projectCount: 5,
    projects: [
      {
        id: 'abdulmalik-store-pro',
        productName: 'ABDULMALIK ERP',
        productNameAr: 'ABDULMALIK ERP',
        repository: 'ABDULMALIK-STORE-PRO',
        url: `https://github.com/${businessOrg}/ABDULMALIK-STORE-PRO`,
        description: 'Offline-first Windows x64 ERP for phone retail and repair operations, including repairs, POS, inventory, IMEI tracking, purchases, cash management, reports, roles, audit history, and backup/restore.',
        descriptionAr: 'نظام ERP مكتبي يعمل محلياً على Windows x64 لإدارة متاجر بيع وصيانة الهواتف، ويشمل الصيانة ونقاط البيع والمخزون وتتبع IMEI والمشتريات وإدارة النقد والتقارير والصلاحيات وسجل التدقيق والنسخ الاحتياطي.',
        category: 'Retail & POS',
        categoryAr: 'التجزئة ونقاط البيع',
        status: 'Windows x64 release target; Android is documented as experimental. Production security and licensing readiness are not established by the README.',
        statusAr: 'الإصدار المستهدف Windows x64؛ وAndroid موصوف كتجريبي. لا يثبت README اكتمال مراجعة أمن الإنتاج أو تفعيل الترخيص التجاري.',
        image: 'https://raw.githubusercontent.com/M-GH-AL-Business-Systems/ABDULMALIK-STORE-PRO/main/source/test_visual/shots/dashboard_desktop.png',
        imageAlt: 'ABDULMALIK ERP desktop dashboard screenshot from its repository README',
        visibility: 'public',
        archived: false,
        defaultBranch: 'main',
      },
      {
        id: 'abdulmalik-store-management',
        productName: 'Abdulmalik Store Management System',
        productNameAr: 'نظام إدارة متجر عبدالملك',
        repository: 'abdulmalik-store-management',
        url: `https://github.com/${businessOrg}/abdulmalik-store-management`,
        description: 'An Arabic-first, offline-first Windows desktop system for a telecommunications and electronics store. Its README identifies this as a foundation phase and not production-ready.',
        descriptionAr: 'نظام مكتبي عربي أولاً ويعمل محلياً لإدارة متجر اتصالات وإلكترونيات. يصف README المشروع بأنه في المرحلة التأسيسية وغير جاهز للإنتاج.',
        category: 'Business Systems',
        categoryAr: 'أنظمة الأعمال',
        status: 'Foundation phase — not production-ready (per README).',
        statusAr: 'مرحلة تأسيسية — غير جاهز للإنتاج وفق README.',
        visibility: 'public',
        archived: false,
        defaultBranch: 'main',
      },
      {
        id: 'opens2p',
        productName: 'OpenS2P',
        productNameAr: 'OpenS2P',
        repository: 'procurax-enterprise',
        url: `https://github.com/${businessOrg}/procurax-enterprise`,
        description: 'An enterprise Source-to-Pay platform. The repository is named procurax-enterprise, while its README presents the product as OpenS2P; the two names are intentionally shown separately.',
        descriptionAr: 'منصة مؤسسية لدورة Source-to-Pay. اسم المستودع procurax-enterprise بينما يعرض README اسم المنتج OpenS2P؛ لذلك يظهر الاسمان منفصلين.',
        category: 'ERP & Procurement',
        categoryAr: 'الأنظمة المؤسسية والمشتريات',
        status: 'README describes v0.7 Enterprise MVP as feature-complete; production readiness has not been independently verified.',
        statusAr: 'يصف README إصدار v0.7 Enterprise MVP بأنه مكتمل الميزات؛ ولم يتم التحقق مستقلاً من جاهزية الإنتاج.',
        note: 'Product name differs from repository name: OpenS2P → procurax-enterprise.',
        noteAr: 'اسم المنتج يختلف عن اسم المستودع: OpenS2P ← procurax-enterprise.',
        visibility: 'public',
        archived: false,
        defaultBranch: 'main',
      },
      {
        id: 'fixtrack',
        productName: 'FixTrack',
        productNameAr: 'FixTrack',
        repository: 'FixTrack.m.gh.al',
        url: `https://github.com/${businessOrg}/FixTrack.m.gh.al`,
        description: 'Offline-first phone repair shop and POS management software for Windows and Android, with repair workflows, cashier, inventory, IMEI, wallets, reports, and branch-related features documented in the README.',
        descriptionAr: 'نظام لإدارة محلات صيانة وبيع الهواتف ونقاط البيع، يعمل محلياً على Windows وAndroid، ويوثق README مسارات الصيانة والكاشير والمخزون وIMEI والمحافظ والتقارير والفروع.',
        category: 'Retail & POS',
        categoryAr: 'التجزئة ونقاط البيع',
        status: 'README documents version 1.0.0 and 72 passing tests; live deployment and release acceptance were not independently tested.',
        statusAr: 'يوثق README الإصدار 1.0.0 ونجاح 72 اختباراً؛ ولم يتم اختبار النشر الفعلي أو قبول الإصدار مستقلاً.',
        image: 'https://raw.githubusercontent.com/M-GH-AL-Business-Systems/FixTrack.m.gh.al/main/source/test_visual/shots/dashboard_desktop.png',
        imageAlt: 'FixTrack desktop dashboard screenshot from its repository README',
        visibility: 'public',
        archived: false,
        defaultBranch: 'main',
      },
      {
        id: 'alnasr-supermarket-erp',
        productName: 'AL-NASR Supermarket ERP',
        productNameAr: 'النصر — نظام إدارة السوبرماركت',
        repository: 'alnasr-supermarket-erp',
        url: `https://github.com/${businessOrg}/alnasr-supermarket-erp`,
        description: 'An independently branded supermarket and retail management product covering POS, catalog, inventory, purchasing, accounting, multi-warehouse operations, Arabic/English UI, and controlled offline workflows.',
        descriptionAr: 'منتج مستقل لإدارة السوبرماركت والتجزئة، يوثق نطاقاً يشمل نقاط البيع والكتالوج والمخزون والمشتريات والمحاسبة والمستودعات المتعددة وواجهتي العربية والإنجليزية والعمل دون اتصال بصورة مضبوطة.',
        category: 'Supermarket ERP',
        categoryAr: 'أنظمة السوبرماركت',
        status: 'Foundation evaluation — not production-ready (per README).',
        statusAr: 'تقييم وتأسيس المنصة — غير جاهزة للإنتاج وفق README.',
        visibility: 'public',
        archived: false,
        defaultBranch: 'main',
      },
    ],
  },
  {
    slug: 'alaosimi-education-technology',
    name: 'Alaosimi Education & Technology',
    nameAr: 'العصيمي للتعليم والتقنية',
    tagline: 'Independent Academic Software & Educational Technology Projects',
    taglineAr: 'مشاريع مستقلة للأنظمة الأكاديمية وتقنيات التعليم',
    description: 'An independent initiative within the M.GH.AL ecosystem focused on academic operations, student productivity, educational services, applied computing, and digital learning.',
    descriptionAr: 'مبادرة مستقلة ضمن منظومة M.GH.AL، تهتم بالأنظمة الأكاديمية وإنتاجية الطالب والخدمات التعليمية والحوسبة التطبيقية والتعلم الرقمي.',
    mission: 'An independent initiative within the M.GH.AL ecosystem focused on academic operations, student productivity, educational services, applied computing, and digital learning.',
    missionAr: 'مبادرة مستقلة ضمن منظومة M.GH.AL، تركز على العمليات الأكاديمية وإنتاجية الطلاب والخدمات التعليمية والحوسبة التطبيقية والتعلم الرقمي.',
    github: `https://github.com/${educationOrg}`,
    logo: 'https://raw.githubusercontent.com/Alosimi-Education-Technology/.github/main/assets/brand/organization-logo.svg',
    email: 'm.gh.alaosimi@gmail.com',
    focus: ['Academic information systems', 'Student information systems', 'Campus software', 'Educational technology', 'Applied computing'],
    focusAr: ['أنظمة المعلومات الأكاديمية', 'أنظمة معلومات الطلاب', 'برمجيات الحرم الجامعي', 'تقنيات التعليم', 'الحوسبة التطبيقية'],
    publicRepositoryCount: 6,
    projectCount: 5,
    projects: [
      {
        id: 'almanar-college-portal',
        productName: 'Al-Manar College Portal',
        productNameAr: 'بوابة كلية المنار الأكاديمية',
        repository: 'almanar-college-portal',
        url: `https://github.com/${educationOrg}/almanar-college-portal`,
        description: 'A dedicated academic portal for Al-Manar College with student schedules, administrative schedule management, authentication, role-based access, and institutional notifications. Its README explicitly distinguishes it from the broader Yemen Universities Student System.',
        descriptionAr: 'بوابة أكاديمية مخصصة لكلية المنار، تشمل جداول الطلاب وإدارة الجداول إدارياً وتسجيل الدخول والصلاحيات القائمة على الأدوار والإشعارات المؤسسية. ويميز README بينها وبين نظام طلاب الجامعات اليمنية الأوسع.',
        category: 'Academic Systems',
        categoryAr: 'الأنظمة الأكاديمية',
        status: 'Documented implementation; deployment readiness requires separate environment and acceptance testing.',
        statusAr: 'تنفيذ موثق؛ وتتطلب جاهزية النشر فحص البيئة واختبارات القبول بصورة مستقلة.',
        image: 'https://raw.githubusercontent.com/Alosimi-Education-Technology/almanar-college-portal/main/docs/images/schedule_dashboard.png',
        imageAlt: 'Al-Manar College Portal student timetable dashboard from repository documentation',
        visibility: 'public',
        archived: false,
        defaultBranch: 'main',
      },
      {
        id: 'campusos',
        productName: 'Academic OS',
        productNameAr: 'Academic OS — المساعد الأكاديمي الشخصي',
        repository: 'CampusOS',
        url: `https://github.com/${educationOrg}/CampusOS`,
        description: 'A Flutter application for organizing university life, including tasks, courses, timetables, study planning, focus sessions, exams, GPA tools, reminders, local storage, and Arabic/English support.',
        descriptionAr: 'تطبيق Flutter لتنظيم الحياة الجامعية، ويشمل المهام والمقررات والجداول وخطط المذاكرة وجلسات التركيز والاختبارات وأدوات المعدل والتنبيهات والتخزين المحلي ودعم العربية والإنجليزية.',
        category: 'Education Technology',
        categoryAr: 'تقنيات التعليم',
        status: 'Application scope and architecture are documented in the repository; release/deployment status was not independently verified.',
        statusAr: 'يوثق المستودع نطاق التطبيق وبنيته؛ ولم يتم التحقق مستقلاً من حالة الإصدار أو النشر.',
        visibility: 'public',
        archived: false,
        defaultBranch: 'main',
      },
      {
        id: 'yemen-universities-student-system',
        productName: 'Yemen Universities Student System',
        productNameAr: 'نظام طلاب الجامعات اليمنية',
        repository: 'yemen-universities-student-system',
        url: `https://github.com/${educationOrg}/yemen-universities-student-system`,
        description: 'A student and academic-management platform whose current documented codebase covers student records, schedules, role-based administration, authentication, and notifications. Multi-institution workflows are described as product direction, not confirmed delivered functionality.',
        descriptionAr: 'منصة لإدارة الطلاب والعمليات الأكاديمية، ويوثق الكود الحالي سجلات الطلاب والجداول والإدارة القائمة على الأدوار وتسجيل الدخول والإشعارات. أما سير العمل متعدد الجامعات فيُعرض كتوجه للمنتج وليس وظيفة منفذة مؤكدة.',
        category: 'Student Information Systems',
        categoryAr: 'أنظمة معلومات الطلاب',
        status: 'Existing academic scheduling/student-management foundation; multi-university delivery is not established by the README.',
        statusAr: 'قاعدة حالية لإدارة الجداول والطلاب؛ ولا يثبت README اكتمال وظائف إدارة جامعات متعددة.',
        visibility: 'public',
        archived: false,
        defaultBranch: 'main',
      },
      {
        id: 'ciphersphere',
        productName: 'CipherSphere',
        productNameAr: 'CipherSphere — مختبر التشفير التطبيقي',
        repository: 'CipherSphere',
        url: `https://github.com/${educationOrg}/CipherSphere`,
        description: 'A Python and PyQt6 desktop learning environment for applied cryptography, with interactive visualizations for classical ciphers, AES/DES demonstrations, number theory, RSA, and algorithm inspection.',
        descriptionAr: 'بيئة تعليمية مكتبية باستخدام Python وPyQt6 لاستكشاف التشفير التطبيقي، مع عروض تفاعلية للشيفرات التقليدية وAES/DES ونظرية الأعداد وRSA وتتبع خطوات الخوارزميات.',
        category: 'Applied Computing',
        categoryAr: 'الحوسبة التطبيقية',
        status: 'Desktop learning application documented; executable/build status was not independently tested.',
        statusAr: 'تطبيق تعليمي مكتبي موثق؛ ولم يتم اختبار حالة الملف التنفيذي أو البناء مستقلاً.',
        image: 'https://raw.githubusercontent.com/Alosimi-Education-Technology/CipherSphere/main/docs/images/gui.png',
        imageAlt: 'CipherSphere cryptography desktop interface screenshot from repository documentation',
        visibility: 'public',
        archived: false,
        defaultBranch: 'main',
      },
      {
        id: 'academicos',
        productName: 'Manar Schedule System',
        productNameAr: 'Manar Schedule System — نظام الجداول الجامعية',
        repository: 'AcademicOS',
        url: `https://github.com/${educationOrg}/AcademicOS`,
        description: 'The repository name is AcademicOS, but its README identifies the product as Manar Schedule System and describes a university scheduling/student-management system. It is kept separate from the similarly scoped Yemen Universities Student System until their relationship is confirmed.',
        descriptionAr: 'اسم المستودع AcademicOS، لكن README يعرّف المنتج باسم Manar Schedule System ويصف نظاماً للجداول وإدارة الطلاب. نعرضه منفصلاً عن نظام طلاب الجامعات اليمنية المتقارب وظيفياً إلى أن تتضح العلاقة بينهما.',
        category: 'Academic Systems',
        categoryAr: 'الأنظمة الأكاديمية',
        status: 'Repository/product identity mismatch; functional overlap with another repository is documented as unresolved.',
        statusAr: 'يوجد اختلاف بين اسم المستودع واسم المنتج، كما أن التداخل الوظيفي مع مستودع آخر لم تُحسم علاقته.',
        note: 'Repository name: AcademicOS. README product identity: Manar Schedule System. Relationship to Yemen Universities Student System: unconfirmed.',
        noteAr: 'اسم المستودع: AcademicOS. اسم المنتج في README: Manar Schedule System. العلاقة مع Yemen Universities Student System: غير مؤكدة.',
        visibility: 'public',
        archived: false,
        defaultBranch: 'main',
      },
    ],
  },
];

export function getOrganization(slug: string) {
  return organizations.find((organization) => organization.slug === slug);
}
