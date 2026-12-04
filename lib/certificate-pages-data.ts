export type CertificatePageEntry = {
  slug: string;
  provider: string;
  name: string;
  nameEn: string;
  date: string;
  dateEn: string;
  description: string;
  descriptionEn: string;
  file: string | null;
  verification: string | null;
};

// Derived from the verified credential catalogue in app/credentials/page.tsx.
export const certificatePageEntries: CertificatePageEntry[] = [
  {
    "slug": "cisco-01",
    "provider": "Cisco",
    "name": "Hardware and Upgrade Support",
    "nameEn": "Hardware and Upgrade Support",
    "date": "2 أغسطس 2026",
    "dateEn": "2 Aug 2026",
    "description": "أساسيات دعم مكونات الحاسوب وترقيتها والتعامل مع احتياجات الصيانة والدعم الفني للأجهزة.",
    "descriptionEn": "Fundamentals of computer hardware support, upgrades, maintenance needs, and device troubleshooting.",
    "file": "Hardware_and_Upgrade_Support_certificate_m-gh-alaosimi-gmail-com_bc68bb11-3b72-420d-877a-a92139aff2f6.pdf",
    "verification": "https://www.credly.com/badges/926baf56-48f3-4f9d-b86d-77b2c538663c/public_url"
  },
  {
    "slug": "cisco-02",
    "provider": "Cisco",
    "name": "Cybersecurity Defense Analyst Career Path",
    "nameEn": "Cybersecurity Defense Analyst Career Path",
    "date": "29 يوليو 2026",
    "dateEn": "29 Jul 2026",
    "description": "مسار تدريبي في التحليل الدفاعي للأمن السيبراني ومفاهيم المراقبة والتحقيق والاستجابة للتهديدات.",
    "descriptionEn": "A learning path covering defensive cybersecurity analysis, monitoring, investigation, and threat response.",
    "file": "https://raw.githubusercontent.com/mghalaosimi-web/mghalaosimi-web/99144d9ad3c56fc205df69df79af323dbc93519a/docs/certificates-inbox/CybersecurityDefenseAnalystCareerPathv120261112-20-as0po8.pdf",
    "verification": "https://www.credly.com/badges/eaec19be-fa80-429e-8055-5bbd260b0776/public_url"
  },
  {
    "slug": "cisco-03",
    "provider": "Cisco",
    "name": "Operating Systems Support",
    "nameEn": "Operating Systems Support",
    "date": "29 يوليو 2026",
    "dateEn": "29 Jul 2026",
    "description": "مفاهيم دعم أنظمة التشغيل واستكشاف المشكلات المرتبطة ببيئات الاستخدام والحواسيب.",
    "descriptionEn": "Operating-system support concepts and troubleshooting across common computing environments.",
    "file": null,
    "verification": "https://www.credly.com/badges/96acb061-5011-4c45-89e3-07f8bf43980c/public_url"
  },
  {
    "slug": "cisco-04",
    "provider": "Cisco",
    "name": "English for IT 1",
    "nameEn": "English for IT 1",
    "date": "27 يوليو 2026",
    "dateEn": "27 Jul 2026",
    "description": "مصطلحات ومفاهيم اللغة الإنجليزية المستخدمة في سياقات تقنية المعلومات والدعم الفني.",
    "descriptionEn": "English terminology and communication concepts used in information technology and technical support.",
    "file": null,
    "verification": "https://www.credly.com/badges/31c303bf-725d-4061-b6b1-2dfb76d6ad3f/public_url"
  },
  {
    "slug": "cisco-05",
    "provider": "Cisco",
    "name": "Junior Cybersecurity Analyst Career Path",
    "nameEn": "Junior Cybersecurity Analyst Career Path",
    "date": "27 يوليو 2026",
    "dateEn": "27 Jul 2026",
    "description": "مسار تعليمي تأسيسي في مهام محلل الأمن السيبراني ومفاهيم الدفاع ومراقبة التهديدات.",
    "descriptionEn": "A foundational learning path covering cybersecurity analyst tasks, defensive concepts, and threat monitoring.",
    "file": "JuniorCybersecurityAnalystUpdate20260727-21-iou924.pdf",
    "verification": "https://www.credly.com/badges/dd87ef5f-4c10-4d9d-928b-cf0a995c5ccb/public_url"
  },
  {
    "slug": "cisco-06",
    "provider": "Cisco",
    "name": "Networking Basics",
    "nameEn": "Networking Basics",
    "date": "27 يوليو 2026",
    "dateEn": "27 Jul 2026",
    "description": "أساسيات أنواع الشبكات ووسائط الاتصال وعناوين IP والبروتوكولات وخدمات الشبكات.",
    "descriptionEn": "Fundamentals of network types, communication media, IP addressing, protocols, and network services.",
    "file": "NetworkingBasicsUpdate20260727-21-xz9ceq.pdf",
    "verification": "https://www.credly.com/badges/6e1ad458-e752-4064-a997-27092902f884/public_url"
  },
  {
    "slug": "cisco-07",
    "provider": "Cisco",
    "name": "Security and Connectivity Support",
    "nameEn": "Security and Connectivity Support",
    "date": "27 يوليو 2026",
    "dateEn": "27 Jul 2026",
    "description": "مفاهيم دعم الاتصال وأساسيات الحماية المرتبطة بالشبكات والأجهزة وإعدادات الوصول.",
    "descriptionEn": "Connectivity support and foundational security concepts for networks, devices, and access settings.",
    "file": "SecurityandConnectivitySupportv120260727-21-51cp9q.pdf",
    "verification": "https://www.credly.com/badges/327cec43-3807-4a02-b144-c72407bdc4f3/public_url"
  },
  {
    "slug": "cisco-08",
    "provider": "Cisco",
    "name": "Python Essentials 1",
    "nameEn": "Python Essentials 1",
    "date": "26 يوليو 2026",
    "dateEn": "26 Jul 2026",
    "description": "مدخل إلى البرمجة باستخدام Python والتفكير الخوارزمي وكتابة البرامج النصية وتصحيحها.",
    "descriptionEn": "An introduction to Python programming, algorithmic thinking, scripting, and debugging.",
    "file": "PythonEssentials1Update20260727-20-xydgji.pdf",
    "verification": "https://www.credly.com/badges/8d8f1cba-4a98-4cd5-b3b9-fe4233f085b1/public_url"
  },
  {
    "slug": "cisco-09",
    "provider": "Cisco",
    "name": "Operating Systems Basics",
    "nameEn": "Operating Systems Basics",
    "date": "25 يوليو 2026",
    "dateEn": "25 Jul 2026",
    "description": "التعرف على المفاهيم الأساسية لأنظمة التشغيل ووظائفها وإدارة موارد الحاسوب.",
    "descriptionEn": "An introduction to operating-system concepts, core functions, and computer resource management.",
    "file": "OperatingSystemsBasicsUpdate20260727-20-mcda4y.pdf",
    "verification": "https://www.credly.com/badges/73d091cc-193d-4b57-b8e0-e64340df62c7/public_url"
  },
  {
    "slug": "cisco-10",
    "provider": "Cisco",
    "name": "IT Customer Support Basics",
    "nameEn": "IT Customer Support Basics",
    "date": "24 يوليو 2026",
    "dateEn": "24 Jul 2026",
    "description": "مبادئ خدمة المستخدمين واستكشاف الأعطال وتقديم الدعم الفني بطريقة منظمة.",
    "descriptionEn": "User support fundamentals, troubleshooting, and structured technical assistance.",
    "file": "IT_Customer_Support_Basics_certificate_m-gh-alaosimi-gmail-com_c21859f1-476d-49bb-a798-ac1479307855.pdf",
    "verification": "https://www.credly.com/badges/2319c9be-ea2f-44ff-a256-d431cd48404e/public_url"
  },
  {
    "slug": "cisco-11",
    "provider": "Cisco",
    "name": "Introduction to Modern AI",
    "nameEn": "Introduction to Modern AI",
    "date": "23 يوليو 2026",
    "dateEn": "23 Jul 2026",
    "description": "مقدمة إلى مفاهيم الذكاء الاصطناعي الحديث وتطبيقاته العامة والتعلم الآلي وروبوتات المحادثة.",
    "descriptionEn": "An introduction to modern AI concepts and applications, including machine learning and conversational systems.",
    "file": "IntrotoModernAIUpdate20260723-21-kproqx.pdf",
    "verification": "https://www.credly.com/badges/35fadd6d-f9d6-4d4f-b151-464d30637bbb/public_url"
  },
  {
    "slug": "cisco-12",
    "provider": "Cisco",
    "name": "Data Science Essentials With Python",
    "nameEn": "Data Science Essentials With Python",
    "date": "12 نوفمبر 2026",
    "dateEn": "12 Nov 2026",
    "description": "إتمام مسار أساسيات علم البيانات باستخدام Python ضمن أكاديمية Cisco للشبكات.",
    "descriptionEn": "Completed Data Science Essentials with Python through Cisco Networking Academy.",
    "file": "https://raw.githubusercontent.com/mghalaosimi-web/mghalaosimi-web/99144d9ad3c56fc205df69df79af323dbc93519a/docs/certificates-inbox/Data_Science_Essentials_with_Python_certificate_m-gh-alaosimi-gmail-com_8efc04e1-0fb8-45d6-ab73-42cf16880aec.pdf",
    "verification": null
  },
  {
    "slug": "cisco-13",
    "provider": "Cisco",
    "name": "Endpoint Security",
    "nameEn": "Endpoint Security",
    "date": "12 نوفمبر 2026",
    "dateEn": "12 Nov 2026",
    "description": "إتمام مقرر أمن نقاط النهاية ضمن أكاديمية Cisco للشبكات.",
    "descriptionEn": "Completed Endpoint Security through Cisco Networking Academy.",
    "file": "https://raw.githubusercontent.com/mghalaosimi-web/mghalaosimi-web/99144d9ad3c56fc205df69df79af323dbc93519a/docs/certificates-inbox/Endpoint_Security_certificate_m-gh-alaosimi-gmail-com_b9485360-a555-4d35-a62c-d14266f2be50.pdf",
    "verification": null
  },
  {
    "slug": "cisco-14",
    "provider": "Cisco",
    "name": "IT Support Specialist Career Path",
    "nameEn": "IT Support Specialist Career Path",
    "date": "12 نوفمبر 2026",
    "dateEn": "12 Nov 2026",
    "description": "إتمام مسار IT Support Specialist Career Path ضمن أكاديمية Cisco للشبكات.",
    "descriptionEn": "Completed the IT Support Specialist Career Path through Cisco Networking Academy.",
    "file": "https://raw.githubusercontent.com/mghalaosimi-web/mghalaosimi-web/99144d9ad3c56fc205df69df79af323dbc93519a/docs/certificates-inbox/ITSupportSpecialistCareerPathv120261112-20-o8qyjp.pdf",
    "verification": null
  },
  {
    "slug": "edraak-01",
    "provider": "Edraak",
    "name": "UI/UX Design",
    "nameEn": "UI/UX Design",
    "date": "2 أغسطس 2026",
    "dateEn": "2 Aug 2026",
    "description": "مدخل إلى تصميم واجهات المستخدم وتجربة الاستخدام ومبادئ بناء تجارب رقمية متمحورة حول المستخدم.",
    "descriptionEn": "An introduction to user-interface and user-experience design and user-centred digital experiences.",
    "file": "uiux-v1_certificate.PDF",
    "verification": null
  },
  {
    "slug": "edraak-02",
    "provider": "Edraak",
    "name": "Communications Skills",
    "nameEn": "Communications Skills",
    "date": "29 يوليو 2026",
    "dateEn": "29 Jul 2026",
    "description": "مهارات التواصل الفعال وتنظيم الأفكار والتفاعل في السياقات التعليمية والمهنية.",
    "descriptionEn": "Effective communication, structuring ideas, and interaction in academic and professional contexts.",
    "file": null,
    "verification": null
  },
  {
    "slug": "edraak-03",
    "provider": "Edraak",
    "name": "Interaction Design Fundamentals",
    "nameEn": "Interaction Design Fundamentals",
    "date": "2 أغسطس 2026",
    "dateEn": "2 Aug 2026",
    "description": "مبادئ تصميم التفاعل وتنظيم استجابات الواجهة وسلوكها بما يدعم وضوح الاستخدام.",
    "descriptionEn": "Interaction-design principles for structuring interface responses and predictable user behaviour.",
    "file": "interactiondesign-v1_certificate.PDF",
    "verification": null
  },
  {
    "slug": "edraak-04",
    "provider": "Edraak",
    "name": "UX Research",
    "nameEn": "UX Research",
    "date": "29 يوليو 2026",
    "dateEn": "29 Jul 2026",
    "description": "مقدمة في فهم المستخدمين وجمع الملاحظات وتحليل الاحتياجات لدعم قرارات التصميم.",
    "descriptionEn": "An introduction to understanding users, collecting feedback, and analysing needs to inform design decisions.",
    "file": null,
    "verification": null
  },
  {
    "slug": "edraak-05",
    "provider": "Edraak",
    "name": "UX Design",
    "nameEn": "UX Design",
    "date": "27 يوليو 2026",
    "dateEn": "27 Jul 2026",
    "description": "مفاهيم تصميم تجربة المستخدم وتنظيم الرحلات والتدفقات وتحسين قابلية الاستخدام.",
    "descriptionEn": "User-experience design concepts, user journeys, interaction flows, and usability.",
    "file": "uxdesign-v1_certificate.PDF",
    "verification": null
  },
  {
    "slug": "edraak-06",
    "provider": "Edraak",
    "name": "User Interface Design Principles",
    "nameEn": "User Interface Design Principles",
    "date": "2 أغسطس 2026",
    "dateEn": "2 Aug 2026",
    "description": "مبادئ تصميم واجهات واضحة ومتناسقة، مع الاهتمام بالتسلسل البصري وسهولة الاستخدام.",
    "descriptionEn": "Principles for clear and consistent interfaces, visual hierarchy, and ease of use.",
    "file": "uidesign-v1_certificate.PDF",
    "verification": null
  },
  {
    "slug": "jsnad-01",
    "provider": "OpenJS",
    "name": "OpenJS Node.js Application Developer (JSNAD)",
    "nameEn": "OpenJS Node.js Application Developer (JSNAD)",
    "date": "12 نوفمبر 2024",
    "dateEn": "12 Nov 2024",
    "description": "اعتماد مهني في تطوير تطبيقات Node.js صادر ضمن منظومة OpenJS Foundation وThe Linux Foundation.",
    "descriptionEn": "A professional Node.js application-development credential issued through the OpenJS Foundation and The Linux Foundation.",
    "file": null,
    "verification": null
  },
  {
    "slug": "emc-01",
    "provider": "EMC",
    "name": "الذكاء الاصطناعي في حل المشكلات الواقعية",
    "nameEn": "Artificial Intelligence for Real-World Problem Solving",
    "date": "7 نوفمبر 2026",
    "dateEn": "7 Nov 2026",
    "description": "ورشة تدريبية ضمن برنامج شِراع 2026 حول توظيف الذكاء الاصطناعي في معالجة المشكلات الواقعية.",
    "descriptionEn": "A Shiraa 2026 workshop on applying artificial intelligence to real-world problem solving.",
    "file": "https://raw.githubusercontent.com/mghalaosimi-web/mghalaosimi-web/99144d9ad3c56fc205df69df79af323dbc93519a/docs/certificates-inbox/SHIRAA_Certificate_SHR-2026-WS01-0330.pdf",
    "verification": "https://forms.edumc.nl/verify/SHR-2026-WS01-0330"
  },
  {
    "slug": "emc-02",
    "provider": "EMC",
    "name": "عصر وكلاء الذكاء الاصطناعي",
    "nameEn": "The Age of AI Agents",
    "date": "8 نوفمبر 2026",
    "dateEn": "8 Nov 2026",
    "description": "ورشة تدريبية ضمن برنامج شِراع 2026 حول وكلاء الذكاء الاصطناعي وتطبيقاتهم.",
    "descriptionEn": "A Shiraa 2026 workshop exploring AI agents and their applications.",
    "file": "https://raw.githubusercontent.com/mghalaosimi-web/mghalaosimi-web/99144d9ad3c56fc205df69df79af323dbc93519a/docs/certificates-inbox/SHIRAA_Certificate_SHR-2026-WS02-0291.pdf",
    "verification": "https://forms.edumc.nl/verify/SHR-2026-WS02-0291"
  },
  {
    "slug": "emc-03",
    "provider": "EMC",
    "name": "الأتمتة الذكية ووكلاء الذكاء الاصطناعي",
    "nameEn": "Intelligent Automation and AI Agents",
    "date": "9 نوفمبر 2026",
    "dateEn": "9 Nov 2026",
    "description": "ورشة تدريبية ضمن برنامج شِراع 2026 حول الأتمتة الذكية وتكامل وكلاء الذكاء الاصطناعي.",
    "descriptionEn": "A Shiraa 2026 workshop on intelligent automation and AI-agent integration.",
    "file": "https://raw.githubusercontent.com/mghalaosimi-web/mghalaosimi-web/99144d9ad3c56fc205df69df79af323dbc93519a/docs/certificates-inbox/SHIRAA_Certificate_SHR-2026-WS03-0326.pdf",
    "verification": "https://forms.edumc.nl/verify/SHR-2026-WS03-0326"
  },
  {
    "slug": "emc-04",
    "provider": "EMC",
    "name": "إدارة المخاطر في المشاريع الريادية",
    "nameEn": "Risk Management in Entrepreneurial Projects",
    "date": "10 نوفمبر 2026",
    "dateEn": "10 Nov 2026",
    "description": "ورشة تدريبية ضمن برنامج شِراع 2026 حول تحديد المخاطر وتقييمها وإدارتها في المشاريع الريادية.",
    "descriptionEn": "A Shiraa 2026 workshop on identifying, assessing, and managing risks in entrepreneurial projects.",
    "file": "https://raw.githubusercontent.com/mghalaosimi-web/mghalaosimi-web/99144d9ad3c56fc205df69df79af323dbc93519a/docs/certificates-inbox/SHIRAA_Certificate_SHR-2026-WS04-0421.pdf",
    "verification": "https://forms.edumc.nl/verify/SHR-2026-WS04-0421"
  },
  {
    "slug": "emc-05",
    "provider": "EMC",
    "name": "البرمجة ولغات البرمجة",
    "nameEn": "Programming and Programming Languages",
    "date": "11 نوفمبر 2026",
    "dateEn": "11 Nov 2026",
    "description": "ورشة تدريبية ضمن برنامج شِراع 2026 حول البرمجة ومفاهيم لغات البرمجة.",
    "descriptionEn": "A Shiraa 2026 workshop covering programming and programming-language concepts.",
    "file": "https://raw.githubusercontent.com/mghalaosimi-web/mghalaosimi-web/99144d9ad3c56fc205df69df79af323dbc93519a/docs/certificates-inbox/SHIRAA_Certificate_SHR-2026-WS05-0514.pdf",
    "verification": "https://forms.edumc.nl/verify/SHR-2026-WS05-0514"
  }
];

export function getCertificatePageEntry(slug: string) {
  return certificatePageEntries.find((entry) => entry.slug === slug) ?? null;
}
