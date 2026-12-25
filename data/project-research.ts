export type ProjectResearchProfile = {
  overviewAr: string;
  overviewEn: string;
  problemAr: string;
  problemEn: string;
  capabilitiesAr: string[];
  capabilitiesEn: string[];
  architectureAr: string;
  architectureEn: string;
  statusDetailAr: string;
  statusDetailEn: string;
  limitationsAr: string;
  limitationsEn: string;
};

export const projectResearchBySlug: Record<string, ProjectResearchProfile> = {
  waynah: {
    overviewAr:
      'منصة «وَيْنَه؟ | WAYNAH» هي دليل جغرافي واستكشافي يمني يربط المحافظات والمديريات والعُزل بالأماكن والخدمات الموثوقة عبر تجربة ويب سريعة تراعي ضعف الاتصال.',
    overviewEn:
      'WAYNAH is a Yemen-focused geographic discovery and local-place directory linking governorates, districts, and sub-districts to verifiable places and services over a low-bandwidth web experience.',
    problemAr:
      'تعاني أدلة الأماكن المحلية في اليمن من غياب التسلسل الإداري الدقيق، وتكرار البيانات غير الموثقة، وصعوبة التصفح عند ضعف الشبكة.',
    problemEn:
      'Local directories in Yemen often lack accurate administrative hierarchy, suffer from unverified duplicate listings, and perform poorly on constrained networks.',
    capabilitiesAr: [
      'تسلسل إداري وجغرافي منظم (المحافظات، المديريات، العُزل) مرتبط بنظام PostGIS المكاني.',
      'آلية تحقق وثقة في بيانات الأماكن والخدمات مع لوحة إدارة ومراجعة.',
      'واجهة تطبيق ويب متكاملة مع نقطة صحة API مستقلة (`/health`) وتجربة موجهة للاتصال المحدود.',
    ],
    capabilitiesEn: [
      'Structured administrative and spatial hierarchy (governorates, districts, sub-districts) powered by PostGIS.',
      'Data-trust and place verification workflow paired with an administrative moderation dashboard.',
      'Production-oriented Next.js web application backed by a dedicated Hono API and `/health` probe.',
    ],
    architectureAr:
      'معمارية Monorepo عبر Turborepo تفصل بين واجهة Next.js + TypeScript وخدمة API مبنية بـ Hono وPrisma فوق قاعدة PostgreSQL + PostGIS.',
    architectureEn:
      'Turborepo monorepo separating a Next.js + TypeScript frontend from a Hono + Prisma API service backed by PostgreSQL + PostGIS.',
    statusDetailAr:
      'قيد التطوير النشط — الإصدار الموثق v0.12.0 مع واجهة منشورة (`waynah.vercel.app`) وتوثيق معماري وسياسة أمان (`ARCHITECTURE.md`, `SECURITY.md`).',
    statusDetailEn:
      'Active development — documented version v0.12.0 with live web preview (`waynah.vercel.app`), architecture docs, and security policy (`ARCHITECTURE.md`, `SECURITY.md`).',
    limitationsAr:
      'التغطية الميدانية لجميع المحافظات والتحقق المستقل من كافة الأماكن ما زالا قيد التوسع المرحلي.',
    limitationsEn:
      'Nationwide governorate coverage and independent field verification of every listing remain an ongoing phased effort.',
  },
  'debwan-live': {
    overviewAr:
      'منصة بث مباشر ومشاهدة حسب الطلب (Live TV & VOD) ذاتية الاستضافة مخصصة لمتابعة القنوات والمباريات وتجربة البث الرياضي.',
    overviewEn:
      'A self-hosted Live TV, Video-on-Demand (VOD), and sports streaming platform built for real-time channel playback and match viewing.',
    problemAr:
      'الحاجة إلى واجهة بث موحدة وسريعة للوصول إلى القنوات المباشرة والمحتوى الرياضي مع حالة تشغيل واضحة وموثوقة.',
    problemEn:
      'Need for a unified, responsive streaming interface for live channels and sports broadcasts with clear playback reliability.',
    capabilitiesAr: [
      'بث القنوات التلفزيونية المباشرة ومكتبة الفيديو حسب الطلب (VOD).',
      'قسم وتجربة مخصصة لمتابعة المباريات والبث الرياضي المباشر.',
      'تشغيل ذاتي الاستضافة مع تأكيد استخدام فعلي من المالك والمستخدمين.',
    ],
    capabilitiesEn: [
      'Live TV channel streaming alongside a structured Video-on-Demand (VOD) catalog.',
      'Dedicated sports and match-viewing experience built for low-friction playback.',
      'Self-hosted deployment confirmed in real-world use by the owner and active users.',
    ],
    architectureAr:
      'تطبيق ويب متكامل ذاتي الاستضافة يجمع واجهة العرض المباشر ومشغل الوسائط وإدارة القنوات ومصادر البث.',
    architectureEn:
      'Self-hosted full-stack web application combining live stream playback, channel catalog routing, and media source handling.',
    statusDetailAr:
      'تشغيلي وجاهز — مؤكد من المالك ومستخدمين فعليين مع استمرار التحسينات الدورية للبناء والواجهات.',
    statusDetailEn:
      'Operational and ready — confirmed in live use by owner and users, with ongoing incremental build and UI refinements.',
    limitationsAr:
      'تأكيد التشغيل يستند إلى شهادة المالك والمستخدمين؛ وتخضع تغطية الاختبارات الآلية الشاملة للتحديث المستمر.',
    limitationsEn:
      'Operational confirmation relies on owner/user reports; comprehensive automated end-to-end coverage remains tracked in repo checks.',
  },
  'yemen-ai': {
    overviewAr:
      'منصة ذكاء اصطناعي ثنائية اللغة (عربي/إنجليزي) للبحث المعرفي واسترجاع المعلومات وفهم المستندات في السياق التقني والأكاديمي.',
    overviewEn:
      'A bilingual Arabic/English AI platform for knowledge retrieval, grounded search, and document intelligence.',
    problemAr:
      'نقص أدوات الذكاء الاصطناعي التي تعالج المحتوى العربي والإنجليزي بدقة مع الحفاظ على موثوقية المصادر وربطها بالمستندات.',
    problemEn:
      'Lack of AI tools that handle Arabic and English technical documents accurately while grounding answers in verifiable sources.',
    capabilitiesAr: [
      'معالجة واسترجاع معرفي ثنائي اللغة (عربي/إنجليزي) للمستندات والنصوص.',
      'ذكاء مستندات وتلخيص مرتبط بالمصادر لتقليل الهلوسة المعلوماتية.',
      'خطة تسليم وهيكلة توثيقية واضحة للوحدات البحثية والبرمجية.',
    ],
    capabilitiesEn: [
      'Bilingual Arabic/English knowledge retrieval and document indexing.',
      'Source-grounded document intelligence designed to preserve citation traceability.',
      'Structured delivery roadmap separating implemented slices from planned milestones.',
    ],
    architectureAr:
      'بنية ويب حديثة تفصل بين طبقة واجهة التفاعل ثنائية اللغة وخدمات استرجاع المعرفة ومعالجة المستندات.',
    architectureEn:
      'Modern web architecture separating the bilingual interaction interface from knowledge-retrieval and document-processing services.',
    statusDetailAr:
      'قيد التطوير — التاريخ المستهدف المحدد من المالك هو 2027-10-10 ولا يُعد التزاماً إنتاجياً نهائياً قبل اكتمال الاختبارات.',
    statusDetailEn:
      'In development — owner target delivery date is 2027-10-10; tracked with explicit implementation and test boundaries.',
    limitationsAr:
      'المنصة ما زالت في مرحلة البناء؛ ولا تُعد جاهزة للإنتاج العام حتى إغلاق بوابات الاختبار والأمان.',
    limitationsEn:
      'Platform remains under active construction and is not represented as production-complete until testing and security gates close.',
  },
  'mghal-content-os': {
    overviewAr:
      'مساحة عمل عربية أولاً لإنتاج المحتوى بالذكاء الاصطناعي والتصميم البصري والنشر الاجتماعي ضمن منظومة M.GH.AL.',
    overviewEn:
      'An Arabic-first AI content creation, visual design, and social publishing workspace within the M.GH.AL ecosystem.',
    problemAr:
      'تشتت أدوات كتابة المحتوى العربي وتصميم القوالب البصرية وجدولة النشر بين منصات متفرقة لا تدعم العربية بسلاسة.',
    problemEn:
      'Fragmentation of Arabic copywriting, visual template design, and social publishing workflows across disconnected tools.',
    capabilitiesAr: [
      'استوديو كتابة وتحرير محتوى بالذكاء الاصطناعي موجه للعربية.',
      'أدوات تصميم بصري وتنسيق مخرجات جاهزة للنشر.',
      'إدارة تدفقات النشر الاجتماعي مع تتبع المهام المتبقية (`M007`).',
    ],
    capabilitiesEn: [
      'Arabic-first AI content authoring and editorial generation studio.',
      'Visual design and formatting workspace for publish-ready social assets.',
      'Social publishing workflow orchestration with tracked roadmap tasks (`M007`).',
    ],
    architectureAr:
      'تطبيق Next.js وReact منظم كمساحة عمل موحدة تفصل بين محرك التحرير والمصمم البصري وقنوات النشر.',
    architectureEn:
      'Modular Next.js and React studio architecture separating editorial generation, visual composition, and publishing channels.',
    statusDetailAr:
      'جاهز مع مهام طفيفة متبقية حسب تأكيد المالك، مع إبقاء مسار التحسين `M007` موثقاً بشكل مستقل.',
    statusDetailEn:
      'Ready with minor remaining tasks as confirmed by the owner; remaining `M007` enhancements are tracked separately.',
    limitationsAr:
      'تعتمد بعض التكاملات المتقدمة للنشر على مفاتيح مزودي الخدمة ومراجعة المخرجات النهائية قبل النشر.',
    limitationsEn:
      'External publishing integrations depend on provider credentials and final editorial review before dispatch.',
  },
  'humanity-system': {
    overviewAr:
      'منصة عربية أولاً لإدارة أعمال المؤسسة الإنسانية وتنسيق عملياتها الداخلية وحماية خصوصية السجلات المؤسسية.',
    overviewEn:
      'An Arabic-first humanitarian institution management platform built for coordinated internal operations and strict record privacy.',
    problemAr:
      'حاجة المؤسسات الإنسانية إلى نظام عربي متكامل ينظم العمليات الداخلية والسجلات الحساسة دون تعريض بيانات المستفيدين للعلن.',
    problemEn:
      'Need for an Arabic-first system to coordinate internal humanitarian operations while protecting sensitive institutional and beneficiary records.',
    capabilitiesAr: [
      'إدارة العمليات الداخلية وتنسيق فرق العمل والمهام المؤسسية.',
      'واجهة عربية RTL واضحة مخصصة للعمل اليومي داخل المؤسسة.',
      'عزل صارم لخصوصية البيانات بحيث يوثق المستودع البرمجيات دون كشف أي سجلات خاصة.',
    ],
    capabilitiesEn: [
      'Internal operations coordination, workflow tracking, and institutional record management.',
      'Arabic-first RTL interface tailored for day-to-day institutional staff operations.',
      'Strict privacy boundary ensuring the public repository documents the system without exposing private records.',
    ],
    architectureAr:
      'منظومة ويب تعتمد على واجهة إدارة داخلية وقاعدة بيانات منظمة مع ضوابط صلاحيات وعزل بين الوثائق العامة والبيانات التشغيلية.',
    architectureEn:
      'Web application architecture pairing an internal operations dashboard with structured database persistence and role-scoped access.',
    statusDetailAr:
      'نظام تشغيلي فعلي يُستخدم داخلياً في المؤسسة؛ المستودع العام يوثق البنية البرمجية فقط.',
    statusDetailEn:
      'Active operational system used internally by the institution; the public repository documents software architecture only.',
    limitationsAr:
      'لا يوفر المستودع العام وصولاً للحسابات الحية أو البيانات التشغيلية حفاظاً على الخصوصية.',
    limitationsEn:
      'No public access to live institutional accounts or operational data is exposed for privacy protection.',
  },
  'mghal-digital-os': {
    overviewAr:
      'نظام تشغيل رقمي موحد (M.GH.AL Digital OS) لتنسيق مساحات العمل الرقمية وتطوير الوحدات التشغيلية عبر واجهات API تدريجية.',
    overviewEn:
      'A unified digital operations workspace (M.GH.AL Digital OS) evolving core workspace modules and API slices incrementally.',
    problemAr:
      'الحاجة إلى نواة تشغيل رقمية تجمع إدارة العمليات والبيانات الداخلية ضمن بنية واحدة قابلة للتوسع.',
    problemEn:
      'Need for a cohesive digital operations core unifying internal workflows and structured data modules.',
    capabilitiesAr: [
      'لوحة تشغيل أساسسية (Foundation Dashboard) لإدارة مساحات العمل.',
      'شرائح API منفذة للعمليات الأساسية وربط قاعدة البيانات.',
      'توثيق ثنائي اللغة (عربي/إنجليزي) للبنية والمكدس التقني وتدفق العمل.',
    ],
    capabilitiesEn: [
      'Foundation operations dashboard for managing workspace modules.',
      'Implemented backend API slices wired to structured persistence.',
      'Bilingual Arabic/English documentation of architecture, workflows, and stack.',
    ],
    architectureAr:
      'تطبيق ويب متعدد الطبقات يفصل بين لوحة التحكم وطبقة الخدمات البرمجية وقاعدة البيانات.',
    architectureEn:
      'Multi-layer web architecture separating the dashboard client, API service layer, and database persistence.',
    statusDetailAr:
      'مرحلة الأساس التطبيقي — يحتوي على نواة عاملة وشرائح API منفذة، وغير معتمد كإصدار إنتاجي نهائي بعد.',
    statusDetailEn:
      'Foundation phase — working application base and implemented API slices; not yet certified production-ready.',
    limitationsAr:
      'تعدد المستخدمين، والنشر الخلفي الموثوق، والنشر الإنتاجي الكامل ما زالت غير مكتملة التحقق.',
    limitationsEn:
      'Multi-user authorization, reliable background publishing, and full production deployment remain to be verified.',
  },
  'nasr-market-pro': {
    overviewAr:
      'نظام إدارة مبيعات ومخزون السوبرماركت يعمل دون إنترنت أولاً (Offline-First) على Windows x64 عبر Flutter وSQLite مع خادم متجر محلي.',
    overviewEn:
      'An offline-first supermarket sales and inventory management desktop system for Windows x64 built with Flutter, SQLite, and a local LAN server.',
    problemAr:
      'احتياج السوبرماركت ومتاجر التجزئة إلى نقطة بيع سريعة بالباركود تعمل محلياً حتى عند انقطاع الإنترنت دون فقدان سجل البيانات.',
    problemEn:
      'Supermarkets require fast barcode POS and inventory control that operate reliably offline over a local shop network without data loss.',
    capabilitiesAr: [
      'نقطة بيع (POS) وقراءة باركود وإدارة المخزون والمشتريات والعملاء وصندوق النقد.',
      'خادم محلي على الشبكة الداخلية (LAN) لربط نقاط البيع والنسخ الاحتياطي.',
      'حفظ التوافق مع تاريخ الترحيلات والبيانات أثناء التحويل الكامل لمتطلبات السوبرماركت.',
    ],
    capabilitiesEn: [
      'Point of sale, barcode lookup, inventory, purchasing, customer accounts, and cash-drawer management.',
      'Local LAN shop server architecture with backup and permissions support.',
      'Strict data and migration-history preservation during supermarket ERP specialization.',
    ],
    architectureAr:
      'تطبيق Flutter سطح مكتب (Windows x64) بقاعدة SQLite محلية مع خادم LAN محلي وتوافق ترحيل البيانات.',
    architectureEn:
      'Flutter Windows x64 desktop client with local SQLite persistence and a trusted LAN synchronization server.',
    statusDetailAr:
      'قيد التطوير النشط — يُكيّف الأساس الموروث من POS والمخزون ليصبح منتج سوبرماركت متخصصاً بالكامل.',
    statusDetailEn:
      'Active development — adapting inherited POS, barcode, and inventory foundations into a dedicated supermarket product.',
    limitationsAr:
      'بعض وحدات السوبرماركت التخصصية (مثل الموازين المتقدمة والعروض المعقدة) ما زالت قيد التنفيذ والاعتماد.',
    limitationsEn:
      'Specialized supermarket modules remain under active implementation and acceptance testing.',
  },
  focusflow: {
    overviewAr:
      'تطبيق إنتاجية وإدارة تركيز مستقبلي ضمن منظومة M.GH.AL يجمع المهام وجلسات بومودورو والعادات والتحليلات اليومية.',
    overviewEn:
      'A planned productivity and focus-management application within M.GH.AL combining tasks, Pomodoro sessions, habits, and daily analytics.',
    problemAr:
      'تشتت أدوات تنظيم الوقت بين تطبيق للمهام وآخر للمؤقت وثالث لتتبع العادات دون رؤية يومية موحدة.',
    problemEn:
      'Fragmentation of task lists, focus timers, and habit trackers across separate apps without unified daily insights.',
    capabilitiesAr: [
      'تخطيط المهام وترتيب الأولويات اليومية.',
      'جلسات تركيز Pomodoro مع تتبع العادات ومؤشرات الأداء.',
      'تجربة Flutter سريعة تركز على البساطة والاستخدام المحلي أولاً.',
    ],
    capabilitiesEn: [
      'Daily task planning and priority workflows.',
      'Pomodoro focus sessions paired with habit tracking and personal insights.',
      'Clean mobile-first Flutter experience focused on simplicity and performance.',
    ],
    architectureAr:
      'توجه معماري لتطبيق Flutter محلي أولاً (Local-First) ببنية نظيفة قابلة للتوسع.',
    architectureEn:
      'Planned local-first Flutter architecture with modular state and clean UI separation.',
    statusDetailAr:
      'مخطط له مستقبلاً — الموعد المحدد لبدء التنفيذ البرمجي هو 13 سبتمبر 2027؛ السجل يوثق الرؤية فقط.',
    statusDetailEn:
      'Planned future project — implementation start scheduled for September 13, 2027; repository documents scope and vision only.',
    limitationsAr:
      'لم يبدأ التنفيذ البرمجي بعد؛ ولا يمثل وظائف منجزة حالياً.',
    limitationsEn:
      'Implementation has not started yet; no runtime features are claimed as built.',
  },
  'mghal-digital-automation': {
    overviewAr:
      'مشروع إعادة هيكلة وتخصيص منصة Postiz مفتوحة المصدر لأتمتة جدولة المحتوى والنشر الرقمي ضمن منظومة M.GH.AL.',
    overviewEn:
      'Planned restructuring and customization of the open-source Postiz platform for M.GH.AL social scheduling and digital automation.',
    problemAr:
      'الحاجة إلى أتمتة جدولة المنشورات وإدارة القنوات الرقمية عبر بنية قابلة للاستضافة الذاتية مع احترام التراخيص.',
    problemEn:
      'Need for self-hosted social scheduling and digital publishing automation while preserving upstream open-source licensing.',
    capabilitiesAr: [
      'جدولة المنشورات عبر القنوات الرقمية وإدارة تدفقات المحتوى.',
      'الاعتماد على مكدس Next.js وNestJS وPrisma وPostgreSQL.',
      'الالتزام الصارم بإشعارات المصدر الأصلي ورخصة AGPL-3.0.',
    ],
    capabilitiesEn: [
      'Multi-channel social post scheduling and automated publishing queues.',
      'Built on Next.js, NestJS, Prisma, and PostgreSQL.',
      'Full preservation of upstream Postiz attribution and AGPL-3.0 license notices.',
    ],
    architectureAr:
      'بنية متعددة الخدمات (Next.js للواجهة + NestJS للخلفية + Prisma وPostgreSQL) مهيأة للتخصيص المؤسسي.',
    architectureEn:
      'Full-stack architecture pairing Next.js frontend, NestJS backend, Prisma ORM, and PostgreSQL.',
    statusDetailAr:
      'في مرحلة التخطيط وإعادة الهيكلة على أساس Postiz مفتوح المصدر مع الحفاظ على إشعارات AGPL-3.0.',
    statusDetailEn:
      'Planned restructuring and customization of the Postiz open-source foundation with AGPL-3.0 compliance preserved.',
    limitationsAr:
      'التخصيصات الخاصة بـ M.GH.AL ما زالت في مرحلة التخطيط والتجهيز.',
    limitationsEn:
      'M.GH.AL-specific customizations remain in the planning and preparation stage.',
  },
  fixtrack: {
    overviewAr:
      'نظام متكامل لإدارة محلات صيانة وبيع الموبايلات على Windows وAndroid، يعمل Offline-First عبر خادم LAN محلي.',
    overviewEn:
      'An integrated phone repair shop and POS management system for Windows and Android, built offline-first with a local LAN server.',
    problemAr:
      'اعتماد محلات الصيانة على برامج كاشير عامة لا تدعم دورة حياة تذكرة الصيانة أو تتبع أجهزة IMEI والضمان.',
    problemEn:
      'Generic retail POS tools lack structured repair ticket lifecycles, IMEI tracking, technician stages, and warranty delivery.',
    capabilitiesAr: [
      'دورة صيانة كاملة: استلام الجهاز ← مراحل الفحص ← موافقة العميل ← التسليم والضمان.',
      'نقطة بيع سريعة للإكسسوارات بالباركود والهواتف بتتبع IMEI.',
      'إدارة المخزون والتقارير والفروع مع مزامنة محلية على الشبكة.',
    ],
    capabilitiesEn: [
      'End-to-end repair workflow: intake, diagnostic stages, customer approval, and warranty delivery.',
      'Fast counter POS for barcode accessories and IMEI-tracked devices.',
      'Inventory, multi-branch reporting, and offline-first local LAN sync.',
    ],
    architectureAr:
      'تطبيق Flutter مشترك لـ Windows وAndroid مع SQLite محلي وخادم شبكة محلية (LAN) للمزامنة بين الأجهزة.',
    architectureEn:
      'Cross-platform Flutter application (Windows + Android) with local SQLite and a LAN synchronization server.',
    statusDetailAr:
      'الإصدار الموثق v1.0.4 ضمن فرع M.GH.AL Business Systems مع توثيق الشاشات والمعمارية في المستودع.',
    statusDetailEn:
      'Documented release v1.0.4 under M.GH.AL Business Systems with screenshots and architecture docs in the repo.',
    limitationsAr:
      'يعمل ضمن بيئة الشبكة المحلية الموثوقة للمتجر، ويتطلب مراجعة ميدانية لأي نشر سحابي مستقبلي.',
    limitationsEn:
      'Designed for trusted local shop LAN environments; cloud multi-tenant sync is outside current release scope.',
  },
  'abdulmalik-store-pro': {
    overviewAr:
      'نظام ERP مكتبي لنظام Windows x64 يعمل دون إنترنت أولاً لإدارة متاجر بيع وصيانة الهواتف والملحقات.',
    overviewEn:
      'An offline-first Windows x64 desktop ERP unifying phone retail, repair tickets, inventory, and cash-drawer operations.',
    problemAr:
      'توزع عمليات متجر الهواتف بين دفاتر الصيانة وفواتير البيع والمخزون والديون دون ربط مالي موحد.',
    problemEn:
      'Phone retail and repair shops often track repairs, inventory, customer debts, and cash drawers in disconnected tools.',
    capabilitiesAr: [
      'تذاكر الصيانة، نقطة البيع، المخزون العام، وقسم مستقل للملحقات.',
      'تتبع الهواتف بأرقام IMEI وإدارة المشتريات والعملاء وصندوق النقد.',
      'توثيق كامل بالعربية والإنجليزية مع ملفات `ARCHITECTURE.md` و`ROADMAP.md`.',
    ],
    capabilitiesEn: [
      'Repair tickets, POS checkout, general inventory, and a dedicated accessories module.',
      'IMEI-level phone tracking, purchasing, customer ledgers, and cash drawer control.',
      'Bilingual documentation (`README_AR.md`, `README_EN.md`, `ARCHITECTURE.md`, `ROADMAP.md`).',
    ],
    architectureAr:
      'تطبيق Flutter سطح مكتب (Windows x64) مع قاعدة SQLite محلية وتصميم معياري لوحدات البيع والصيانة.',
    architectureEn:
      'Flutter Windows x64 desktop application backed by SQLite with modular separation of retail and repair domains.',
    statusDetailAr:
      'قيد التطوير في فرع M.GH.AL Business Systems مع حدود إصدار موثقة في ملف README.',
    statusDetailEn:
      'In active development within M.GH.AL Business Systems with explicit release boundaries documented.',
    limitationsAr:
      'يتبع قيود البيئة المحلية على Windows x64 الموضحة في دليل البناء والنشر بالمستودع.',
    limitationsEn:
      'Targeted at local Windows x64 deployments per the repository build and deployment precautions.',
  },
  'abdulmalik-store-management': {
    overviewAr:
      'نموذج تجريبي مكتبي عربي أولاً (Tauri + React + Rust + SQLite) لإدارة متجر اتصالات وإلكترونيات محلياً.',
    overviewEn:
      'An Arabic-first, local-first experimental desktop prototype (Tauri, React, Rust, SQLite) for a telecom and electronics store.',
    problemAr:
      'استكشاف بديل مكتبي خفيف الوزن وعالي الأداء بواجهة React ونواة Rust لعمليات المتجر المحلية.',
    problemEn:
      'Exploring a lightweight, high-performance desktop architecture combining React UI with a Rust/Tauri core and local SQLite.',
    capabilitiesAr: [
      'واجهة عربية RTL مبنية بـ React مع طبقة خلفية محلية عبر Rust/Tauri.',
      'قاعدة بيانات SQLite مدمجة وترحيلات أولية واختبارات توثيقية.',
      'توثيق صريح للحدود التجريبية وما تم تتبعه فعلياً في الكود.',
    ],
    capabilitiesEn: [
      'Arabic-first RTL React interface coupled with a native Rust/Tauri desktop shell.',
      'Embedded SQLite database migrations and traced source-level checks.',
      'Explicit status policy separating implemented prototype slices from commercial readiness.',
    ],
    architectureAr:
      'هندسة Tauri (نواة Rust + واجهة React) فوق SQLite محلي بنهج Local-First.',
    architectureEn:
      'Tauri desktop architecture (Rust core + React frontend) over local SQLite storage.',
    statusDetailAr:
      'نسخة تجريبية أولية (Prototype) — موثقة بوضوح بأنها ليست منتجاً تجارياً مكتملاً.',
    statusDetailEn:
      'Initial experimental prototype — explicitly documented as not production-ready.',
    limitationsAr:
      'يقتصر النطاق المثبت على ما هو متتبع في الكود والترحيلات والاختبارات الحالية.',
    limitationsEn:
      'Implemented scope is strictly limited to what is traced in current source, migrations, and tests.',
  },
  'alnasr-supermarket-erp': {
    overviewAr:
      'نظام النصر (AL-NASR) المتكامل لإدارة السوبرماركت وتجارة التجزئة والجملة على أساس ERPNext وFrappe v16 وX POS.',
    overviewEn:
      'AL-NASR is an integrated supermarket, retail, and wholesale ERP foundation built on ERPNext, Frappe v16, and X POS.',
    problemAr:
      'الحاجة إلى منظومة ERP مرنة تدعم تعدد الباركود ووحدات القياس والعروض ومحاسبة المخزون في السوبرماركت.',
    problemEn:
      'Supermarkets need flexible ERP support for multi-barcode items, hierarchical item groups, UOM conversions, promotions, and cashier shifts.',
    capabilitiesAr: [
      'نقطة بيع (POS) ومناوبات الكاشير والإيصالات والمرتجعات والعروض الترويجية.',
      'كتالوج أصناف هرمي مع متغيرات ووحدات قياس متعددة وباركود متعدد للصنف.',
      'تكامل المخزون والمشتريات والحسابات على منصة Frappe/ERPNext.',
    ],
    capabilitiesEn: [
      'Point of Sale (POS), cashier shifts, receipts, returns, and promotional pricing.',
      'Hierarchical item catalog with variants, multiple units of measure, and multi-barcode support.',
      'ERPNext and Frappe v16 integration for inventory, procurement, and accounting.',
    ],
    architectureAr:
      'تطبيق مخصص فوق بنية Frappe v16 وERPNext مع واجهة نقطة بيع X POS وفصل واضح للمكونات المنبعية.',
    architectureEn:
      'Custom AL-NASR application layer atop Frappe v16, ERPNext, and X POS with clear upstream attribution.',
    statusDetailAr:
      'مرحلة التقييم والتهيئة المعمارية ضمن فرع M.GH.AL Business Systems.',
    statusDetailEn:
      'Evaluation and architectural foundation stage under M.GH.AL Business Systems.',
    limitationsAr:
      'لا يزال في مرحلة التقييم والتخصيص قبل أي اعتماد تشغيلي إنتاجي.',
    limitationsEn:
      'Remains in evaluation stage pending full customization and operational acceptance.',
  },
  'procurax-enterprise': {
    overviewAr:
      'منصة Procurax Enterprise لإدارة المشتريات المؤسسية من المصدر إلى الدفع (Source-to-Pay) المبنية على أساس OpenS2P v0.7.0.',
    overviewEn:
      'Procurax Enterprise is an enterprise Source-to-Pay (S2P) platform built on the OpenS2P v0.7.0 Apache 2.0 foundation.',
    problemAr:
      'تعقيد دورات المشتريات المؤسسية من تأهيل الموردين والعقود حتى الاستلام ومطابقة الفواتير وسجل التدقيق.',
    problemEn:
      'Complexity of enterprise procurement workflows spanning supplier onboarding, contracts, POs, receiving, invoice matching, and audit trails.',
    capabilitiesAr: [
      'تأهيل الموردين وإدارة العقود وطلبات الشراء وسير الموافقات.',
      'استلام البضائع ومطابقة الفواتير الثلاثية وسجلات التدقيق.',
      'بنية متكاملة للتشغيل السريع مع توثيق API وبيانات تجريبية.',
    ],
    capabilitiesEn: [
      'Supplier onboarding, contract lifecycle, procurement workflows, and approvals.',
      'Goods receiving, invoice matching, and auditable enterprise trails.',
      'Full-stack quick-start setup with API docs and seeded demo data.',
    ],
    architectureAr:
      'خلفية FastAPI (Python) مع واجهة React وقاعدة بيانات PostgreSQL على أساس OpenS2P v0.7.0 (رخصة Apache 2.0).',
    architectureEn:
      'FastAPI backend, React frontend, and PostgreSQL database built on OpenS2P v0.7.0 (Apache 2.0).',
    statusDetailAr:
      'أساس تقني موثق على OpenS2P v0.7.0 ضمن M.GH.AL Business Systems مع فصل صريح لحدود التحقق.',
    statusDetailEn:
      'Documented technical foundation on OpenS2P v0.7.0 within M.GH.AL Business Systems with explicit verification boundaries.',
    limitationsAr:
      'خصائص v0.7 المدرجة تعكس توثيق الأساس المنبعي وتحتاج تحققاً مستقلاً عند التخصيص المؤسسي.',
    limitationsEn:
      'Listed v0.7 capabilities reflect upstream documentation and require independent validation per enterprise deployment.',
  },
  'almanar-college-portal': {
    overviewAr:
      'بوابة أكاديمية مستقلة لإدارة الجداول الدراسية لكلية المنار، تجمع عرض الجداول للطلاب ولوحة الإدارة والصلاحيات والإشعارات.',
    overviewEn:
      'An independent academic schedule portal for Al-Manar College, unifying student schedules, administrative management, RBAC, and notifications.',
    problemAr:
      'صعوبة وصول الطلاب للجداول الدراسية المحدثة وتوزيع صلاحيات الإدارة الأكاديمية والتنبيهات في بوابة موحدة.',
    problemEn:
      'Need for a unified portal delivering up-to-date student class schedules, role-based academic administration, and institutional notifications.',
    capabilitiesAr: [
      'لوحة جدول أكاديمي للطلاب بتصفية وبحث سريع.',
      'لوحة تحكم إدارية لإدارة الجداول والصلاحيات (RBAC) والإشعارات.',
      'توثيق معماري وواجهات مرئية حقيقية من المستودع (`schedule_dashboard.png`, `portal_overview.png`).',
    ],
    capabilitiesEn: [
      'Student academic schedule dashboard with responsive filtering.',
      'Administrative control center for schedule overrides, RBAC, and notifications.',
      'Documented data flow and real dashboard screenshots in `docs/images/`.',
    ],
    architectureAr:
      'واجهة React مع خادم Node.js + Express وPrisma ORM فوق قاعدة بيانات PostgreSQL.',
    architectureEn:
      'React frontend paired with Node.js, Express, Prisma ORM, and PostgreSQL.',
    statusDetailAr:
      'مشروع برمجي مستقل ضمن فرع M.GH.AL Education & Technology (ولا يعني شراكة رسمية مع الكلية).',
    statusDetailEn:
      'Independent software project under M.GH.AL Education & Technology (does not imply an official college partnership).',
    limitationsAr:
      'يمثل مشروعاً برمجياً مستقلاً ومفصولاً عن منصة الجامعات اليمنية الأوسع.',
    limitationsEn:
      'Maintained as an independent codebase separate from the broader Yemen Universities Student System.',
  },
  'yemen-universities-student-system': {
    overviewAr:
      'منصة أكاديمية قابلة للتوسع لإدارة شؤون الطلاب والجداول الدراسية والصلاحيات والإشعارات في الجامعات اليمنية.',
    overviewEn:
      'A scalable academic and student-management platform for student records, scheduling, role-based access, and notifications.',
    problemAr:
      'الحاجة إلى منصة مرنة لإدارة سجلات الطلاب والجداول الدراسية تخدم البيئة الجامعية وتقبل التوسع المستقبلي.',
    problemEn:
      'Need for a scalable university platform unifying student records, class schedules, role-based administration, and alerts.',
    capabilitiesAr: [
      'إدارة سجلات الطلاب والتحقق من البيانات الأكاديمية.',
      'جدولة المحاضرات وإدارة الصلاحيات متعددة المستويات.',
      'نظام إشعارات مدمج وإعدادات نشر موثقة.',
    ],
    capabilitiesEn: [
      'Student profile records and academic verification workflows.',
      'Class scheduling engine and role-based administrative permissions.',
      'Institutional notification delivery and documented Render deployment steps.',
    ],
    architectureAr:
      'تطبيق React مع خلفية Node.js وExpress وقاعدة بيانات PostgreSQL.',
    architectureEn:
      'React frontend connected to a Node.js/Express backend and PostgreSQL database.',
    statusDetailAr:
      'قيد التطوير — يعكس الكود الحالي نواة الجدولة وشؤون الطلاب مع إبقاء التوسع متعدد المؤسسات منفصلاً.',
    statusDetailEn:
      'In development — current codebase implements core scheduling and student management; multi-institution expansion is scoped separately.',
    limitationsAr:
      'التوسع الكامل لعدة جامعات متزامنة يتطلب استكمال مراحل العزل متعدد المستأجرين.',
    limitationsEn:
      'Full multi-university tenant isolation remains future roadmap scope.',
  },
  campusos: {
    overviewAr:
      'تطبيق جوال أكاديمي مشترك (مع عرفات الكمالي) مبني بـ Flutter لتنظيم الحياة الجامعية: المهام، المقررات، الجداول، والخطة الدراسية.',
    overviewEn:
      'A shared Flutter academic companion (with Arafat Al-Kamali) unifying university courses, tasks, timetables, study plans, and local security.',
    problemAr:
      'حاجة الطالب الجامعي إلى تطبيق واحد يجمع المحاضرات والواجبات والجدول والخطة الدراسية مع تخزين محلي آمن.',
    problemEn:
      'University students need a single offline-capable app unifying courses, assignments, timetables, study focus, and academic tracking.',
    capabilitiesAr: [
      'إدارة المهام والمقررات الدراسية والجداول الأسبوعية.',
      'نظام تسجيل دخول وحماية للتطبيق مع تخزين محلي آمن عبر SQLite.',
      'تخطيط الخطة الدراسية وأدوات التركيز الأكاديمي.',
    ],
    capabilitiesEn: [
      'Course management, assignment tracking, and weekly academic timetables.',
      'Local app authentication/protection backed by Clean Architecture and SQLite.',
      'Study-plan builder and student focus utilities.',
    ],
    architectureAr:
      'تطبيق Flutter بمعمارية Clean Architecture وقاعدة بيانات SQLite محلية.',
    architectureEn:
      'Flutter mobile application structured with Clean Architecture and local SQLite persistence.',
    statusDetailAr:
      'مشروع مشترك بين محمد غالب العصيمي وعرفات الكمالي ضمن منظومة M.GH.AL Education & Technology.',
    statusDetailEn:
      'Shared project developed by Mohammed Ghaleb Alaosimi and Arafat Al-Kamali under M.GH.AL Education & Technology.',
    limitationsAr:
      'يُعرض دائماً كعمل مشترك وليس عملاً فردياً، ويركز على التخزين المحلي للطالب.',
    limitationsEn:
      'Explicitly credited as shared co-developed work; focused on local-first student workflows.',
  },
  ciphersphere: {
    overviewAr:
      'مختبر تعليمي تفاعلي سطح مكتب (Python + PyQt6) لاستكشاف خوارزميات التشفير والعمليات الرياضية المرتبطة بالأمن السيبراني خطوة بخطوة.',
    overviewEn:
      'An educational desktop cryptography lab (Python + PyQt6) providing interactive visual demonstrations and step-by-step state inspection.',
    problemAr:
      'صعوبة استيعاب التحولات الرياضية وخوارزميات التشفير نظرياً دون أداة بصرية تعرض كل خطوة وحالة وسطية.',
    problemEn:
      'Difficulty grasping cryptographic transformations theoretically without a visual tool inspecting intermediate states and math.',
    capabilitiesAr: [
      'عروض تفاعلية مرئية لخوارزميات التشفير والعمليات الرياضية.',
      'تتبع الحالة خطوة بخطوة (Step-by-step State Inspection) مع شروحات تعليمية.',
      'واجهة PyQt6 عالية التباين مخصصة للتجارب التعليمية والمخبرية.',
    ],
    capabilitiesEn: [
      'Interactive visual demonstrations of cryptographic algorithms and math foundations.',
      'Step-by-step intermediate state inspection with educational explanations.',
      'High-contrast PyQt6 desktop GUI tailored for classroom and lab exploration.',
    ],
    architectureAr:
      'تطبيق سطح مكتب بـ Python 3 وPyQt6 يفصل محرك الخوارزميات الرياضية عن واجهة المختبر الرسومية.',
    architectureEn:
      'Python 3 and PyQt6 desktop application separating the mathematical cryptographic engine from the interactive GUI.',
    statusDetailAr:
      'أداة تعليمية تطبيقية منجزة ضمن M.GH.AL Education & Technology (متخصصة في التوضيح المخبري وليس التشفير الإنتاجي).',
    statusDetailEn:
      'Applied educational lab tool within M.GH.AL Education & Technology (designed for learning, not production cryptography).',
    limitationsAr:
      'مخصص لأغراض التعليم والمختبرات الأكاديمية فقط ولا يُستخدم كبديل لمكتبات التشفير المعيارية في الإنتاج.',
    limitationsEn:
      'Intended strictly for educational and academic lab demonstrations, not production cryptographic workloads.',
  },
  academicos: {
    overviewAr:
      'مستودع مستقل (Manar Schedule System) لإدارة الجداول الجامعية، وشؤون الطلاب، وصلاحيات المشرفين، والتنبيهات اليومية.',
    overviewEn:
      'A standalone repository (Manar Schedule System) for university schedule management, student verification, RBAC, and daily notifications.',
    problemAr:
      'تنظيم الجداول الدراسية وتجاوزاتها وتوزيع صلاحيات الإدارة والإشعارات اليومية للطلاب في نظام ويب مستقل.',
    problemEn:
      'Managing class schedules, overrides, student profile verification, and automated daily schedule alerts in a dedicated system.',
    capabilitiesAr: [
      'تسجيل الطلاب والتحقق من ملفاتهم الأكاديمية.',
      'إنشاء الجداول الدراسية وعرضها وتعديل الاستثناءات.',
      'صلاحيات Admin وSuper Admin وإشعارات يومية مؤتمتة.',
    ],
    capabilitiesEn: [
      'Student registration and academic profile verification.',
      'Schedule creation, viewing, and administrative override controls.',
      'Admin / Super Admin RBAC and automated daily schedule notifications.',
    ],
    architectureAr:
      'واجهة React مع خادم Node.js وExpress وقاعدة بيانات PostgreSQL.',
    architectureEn:
      'React frontend paired with Node.js, Express, and PostgreSQL.',
    statusDetailAr:
      'مستودع مستقل ومميز عن CampusOS ضمن فرع M.GH.AL Education & Technology.',
    statusDetailEn:
      'Maintained as a distinct repository separate from CampusOS under M.GH.AL Education & Technology.',
    limitationsAr:
      'يحتفظ بهويته المستقلة كنظام جداول ويب دون دمجه مع تطبيق الجوال CampusOS.',
    limitationsEn:
      'Preserved as a separate web schedule codebase distinct from the CampusOS mobile app.',
  },
};
