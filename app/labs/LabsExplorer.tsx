"use client";

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Activity, ArrowUpLeft, Binary, Bug, CheckCircle2, ChevronDown, ChevronRight, Cloud,
  Code2, Cpu, Database, FileSearch, FlaskConical, Fingerprint, Globe,
  HardDrive, Layers, LockKeyhole, Network, Search, Server, Shield, ShieldCheck,
  Siren, Terminal, Wifi, Workflow, Factory, BrainCircuit, ScanSearch, X, Wrench
} from 'lucide-react';

type Lab = {
  id: string; name: string; en: string; category: string; status: string;
  summary: string; goal: string; environment: string; tools: string[];
  objectives: string[]; workflow: string[]; safety: string; outputs: string[];
  Icon: typeof Shield;
};

const labs: Lab[] = [
  {
    id: 'network-defense', name: 'أمن الشبكات والدفاع السيبراني', en: 'NETWORK SECURITY & DEFENSE', category: 'الدفاع والشبكات',
    status: 'مسار تعلم وتطبيق', summary: 'تصميم الشبكات وتقسيمها ومراقبتها وتقوية حدودها، من إعداد الجدار الناري إلى تحليل الحزم.',
    goal: 'بناء شبكة اختبار آمنة، وتطبيق ضوابط الحماية، ومراقبة الاتصالات واكتشاف السلوك الشبكي غير المعتاد.',
    environment: 'شبكات افتراضية متعددة المناطق · Linux وWindows · موجهات ومحولات افتراضية · أجهزة جدار ناري تجريبية.',
    tools: ['pfSense / OPNsense', 'iptables / nftables', 'Wireshark', 'Suricata', 'Zeek', 'Cisco Packet Tracer'],
    objectives: ['تصميم VLANs وتقسيم الشبكة ومناطق الثقة', 'إنشاء قواعد Firewall والتحقق من أقل صلاحية', 'فهم IDS/IPS وضبط قواعد الكشف', 'تحليل PCAP وDNS وTCP والتدفقات', 'إعداد خرائط الأصول ومراقبة الخدمات'],
    workflow: ['رسم الطوبولوجيا وتحديد الأصول', 'تطبيق التقسيم والسياسات', 'توليد حركة مرور اختبارية', 'تحليل التنبيهات والتحقق من الضوابط'],
    safety: 'تُجرى الاختبارات داخل شبكة افتراضية مملوكة أو مصرح بها. لا يُفحص أي عنوان عام أو شبكة خارج نطاق المختبر.',
    outputs: ['مخطط الشبكة ومناطق الثقة', 'قواعد الجدار الناري ومبرراتها', 'ملخص PCAP ومؤشرات الاتصال', 'نتائج تحقق IDS/IPS'],
    Icon: Network
  },
  {
    id: 'pentest', name: 'اختبار الاختراق والفريق الأحمر', en: 'PENETRATION TESTING & RED TEAMING', category: 'التقييم الهجومي',
    status: 'مسار تعلم وتطبيق', summary: 'تقييم أمني منظم للأنظمة والخدمات والتطبيقات ضمن نطاق اختبار محدد ومصرح به.',
    goal: 'تطبيق منهجية تقييم تبدأ بالاستطلاع المنضبط وتنتهي بإثبات الأثر وكتابة توصيات معالجة قابلة للتنفيذ.',
    environment: 'مختبر افتراضي معزول · أهداف تدريبية مثل Metasploitable وOWASP Broken Web Apps · لقطات استرجاع.',
    tools: ['Kali Linux', 'Nmap', 'Metasploit Framework', 'Burp Suite', 'Nuclei', 'testssl.sh'],
    objectives: ['تحديد النطاق وقواعد الاشتباك ROE', 'حصر الخدمات والإصدارات داخل المختبر', 'التحقق من الثغرات دون إحداث ضرر', 'تقدير الخطورة والأثر ومسارات الوصول', 'صياغة تقرير تنفيذي وتقني مع إعادة اختبار'],
    workflow: ['اعتماد النطاق وقواعد الاختبار', 'جمع المعلومات وحصر السطح', 'التحقق الآمن من نقاط الضعف', 'تقرير الأدلة وخطة المعالجة'],
    safety: 'محاكاة الهجمات تقتصر على أهداف تدريبية أو أنظمة يملكها المستخدم أو لديه تصريح مكتوب لاختبارها. لا يتضمن المسار استهداف أطراف حقيقية.',
    outputs: ['وثيقة النطاق وقواعد الاشتباك', 'سجل النتائج المصنفة حسب الخطورة', 'أدلة تحقق منزوعة البيانات الحساسة', 'تقرير المعالجة وإعادة الاختبار'],
    Icon: ScanSearch
  },
  {
    id: 'forensics', name: 'التحقيق الجنائي الرقمي والاستجابة للأدلة', en: 'DIGITAL FORENSICS & EVIDENCE', category: 'التحقيق والاستجابة',
    status: 'مسار تعلم', summary: 'اقتناء الأدلة الرقمية وحفظ سلامتها وتحليل أنظمة الملفات والذاكرة والسجلات.',
    goal: 'اتباع إجراءات جنائية قابلة للتكرار تحافظ على سلامة الدليل وتربط الأحداث بخط زمني واضح.',
    environment: 'صور أقراص تدريبية · ملفات ذاكرة RAM · أجهزة افتراضية · نسخ أدلة للقراءة فقط.',
    tools: ['Autopsy / Sleuth Kit', 'FTK Imager', 'Volatility 3', 'KAPE', 'Plaso / log2timeline', 'ExifTool'],
    objectives: ['توثيق سلسلة الحيازة Chain of Custody', 'حساب Hash والتحقق من سلامة النسخ', 'تحليل الملفات المحذوفة والبيانات الوصفية', 'فحص الذاكرة والعمليات والاتصالات', 'بناء Timeline من سجلات متعددة'],
    workflow: ['تأمين المصدر وتوثيق الاستلام', 'إنشاء نسخة جنائية والتحقق منها', 'تحليل الآثار والبيانات', 'ربط النتائج وكتابة تقرير محايد'],
    safety: 'تُستخدم صور أقراص وذاكرة تدريبية أو أدلة يملكها صاحبها مع تفويض واضح. لا تُستخرج بيانات شخصية من أجهزة الغير.',
    outputs: ['سجل سلسلة الحيازة', 'قيم Hash للأدلة', 'خط زمني للأحداث', 'تقرير النتائج والقيود الفنية'],
    Icon: FileSearch
  },
  {
    id: 'malware', name: 'تحليل البرمجيات الخبيثة والهندسة العكسية', en: 'MALWARE ANALYSIS & REVERSE ENGINEERING', category: 'التحقيق والاستجابة',
    status: 'بيئة معزولة مخططة', summary: 'تحليل الملفات المشبوهة ساكنًا وديناميكيًا وفهم سلوكها ومؤشرات الاختراق.',
    goal: 'فهم بنية العينة وسلوكها ومؤشرات الاستمرارية والاتصال دون تعريض النظام المضيف أو الشبكة للخطر.',
    environment: 'Sandbox معزول · لقطات نظيفة · شبكة محاكاة بلا خروج افتراضي · عينات تعليمية غير ضارة عند التدريب.',
    tools: ['Ghidra', 'Cutter / radare2', 'Detect It Easy', 'YARA', 'PE-bear', 'REMnux'],
    objectives: ['فحص البصمات والبيانات الوصفية والسلاسل', 'قراءة بنية PE وELF ومكتباتها', 'فهم تدفق التنفيذ والاستدعاءات', 'مراقبة الملفات والعمليات والاتصالات', 'كتابة قواعد YARA ومؤشرات IOC'],
    workflow: ['التحقق من العزل واللقطة النظيفة', 'تحليل ساكن دون تشغيل', 'تحليل ديناميكي في Sandbox مضبوط', 'استخراج المؤشرات وكتابة التقرير'],
    safety: 'لا تُشغّل عينات مجهولة على النظام الأساسي أو شبكة متصلة. تُعطّل مشاركة الحافظة والمجلدات، ويُمنع الاتصال الخارجي افتراضيًا.',
    outputs: ['بطاقة تعريف العينة وHash', 'مخطط السلوك ومؤشرات IOC', 'قواعد كشف YARA تجريبية', 'تقرير تحليل وحدود الاستنتاج'],
    Icon: Bug
  },
  {
    id: 'web-appsec', name: 'أمن تطبيقات الويب وواجهات API', en: 'WEB & API APPLICATION SECURITY', category: 'أمن التطبيقات',
    status: 'مسار تعلم وتطبيق', summary: 'اختبار ضوابط الويب وواجهات API وفق OWASP Top 10 وAPI Security Top 10.',
    goal: 'تقييم المصادقة والجلسات والتحكم بالوصول والتحقق من المدخلات وحماية البيانات في تطبيقات تدريبية.',
    environment: 'OWASP Juice Shop وDVWA · تطبيقات API محلية · متصفح وأدوات Proxy داخل شبكة اختبار.',
    tools: ['Burp Suite', 'OWASP ZAP', 'Postman', 'OWASP ZAP API Scan', 'Semgrep', 'JWT tooling'],
    objectives: ['اختبار Broken Access Control وIDOR', 'مراجعة المصادقة وإدارة الجلسات', 'التحقق من مخاطر Injection وXSS', 'فحص إعدادات CORS وCSRF وSecurity Headers', 'اختبار صلاحيات API وحدود المعدل'],
    workflow: ['تحديد التطبيق والأدوار والبيانات', 'رسم نقاط الدخول ومسارات API', 'اختبار الضوابط بحسابات تجريبية', 'تقرير الثغرات وخطوات الإصلاح'],
    safety: 'تُختبر تطبيقات محلية أو تدريبية أو مصرح بها فقط، مع حسابات وبيانات اصطناعية. لا تُرسل حمولات اختبار إلى مواقع عامة.',
    outputs: ['خريطة سطح الهجوم', 'نتائج OWASP مصنفة', 'طلبات واستجابات منقحة', 'توصيات إصلاح واختبارات تحقق'],
    Icon: Globe
  },
  {
    id: 'soc', name: 'مركز العمليات الأمنية والاستجابة للحوادث', en: 'SOC & INCIDENT RESPONSE', category: 'الدفاع والشبكات',
    status: 'مسار تعلم وتطبيق', summary: 'مراقبة التنبيهات وربط الأحداث وإدارة الحوادث عبر SIEM وعمليات الاستجابة.',
    goal: 'محاكاة دورة عمل SOC من استقبال التنبيه وفرزه إلى التحقيق والاحتواء والتعلم بعد الحادث.',
    environment: 'شبكة مختبرية مع Windows/Linux endpoints · خادم سجلات مركزي · سيناريوهات محاكاة آمنة.',
    tools: ['Wazuh', 'Elastic Security', 'Splunk (أساسيات)', 'Sysmon', 'TheHive', 'Shuffle SOAR'],
    objectives: ['جمع السجلات وتوحيدها وربط الأحداث', 'بناء قواعد كشف وتنبيهات قابلة للقياس', 'فرز التنبيهات وتقليل الإيجابيات الكاذبة', 'إنشاء Playbooks للاستجابة', 'قياس MTTD وMTTR وتوثيق الدروس'],
    workflow: ['توليد أحداث اختبارية', 'استقبال وربط السجلات', 'فرز التنبيه والتحقيق', 'احتواء تجريبي وتقرير ما بعد الحادث'],
    safety: 'تُستخدم أحداث اصطناعية أو محاكاة داخل المختبر. لا تُنفّذ إجراءات احتواء على أجهزة إنتاجية أو حسابات حقيقية.',
    outputs: ['لوحة تنبيهات SIEM', 'قواعد كشف موثقة', 'سجل Incident Case', 'Playbook واستعراض ما بعد الحادث'],
    Icon: Siren
  },
  {
    id: 'crypto', name: 'التشفير وأمن البيانات', en: 'CRYPTOGRAPHY & DATA SECURITY', category: 'أمن البيانات والهوية',
    status: 'مسار تعلم', summary: 'تطبيق التشفير وإدارة المفاتيح والتوقيعات الرقمية والتحقق من سلامة البيانات.',
    goal: 'فهم الاستخدام الصحيح للخوارزميات والبروتوكولات ومخاطر إدارة المفاتيح بدل ابتكار تشفير غير موثوق.',
    environment: 'بيئة برمجية محلية · ملفات اختبار · شهادات ومفاتيح تجريبية غير مرتبطة ببيانات حقيقية.',
    tools: ['OpenSSL', 'Python cryptography', 'GnuPG', 'Hashcat (عينات تعليمية)', 'Key management concepts'],
    objectives: ['التمييز بين التشفير المتماثل وغير المتماثل', 'استخدام Hash وHMAC للتحقق من السلامة', 'إنشاء وتحقق التوقيعات الرقمية', 'فهم PKI والشهادات وTLS', 'دراسة التخزين والتدوير والإبطال الآمن للمفاتيح'],
    workflow: ['تحديد نموذج التهديد', 'اختيار بدائيات قياسية معتمدة', 'تنفيذ حالات اختبار', 'تحليل النتائج ومخاطر دورة حياة المفتاح'],
    safety: 'تُستخدم مفاتيح وبيانات اصطناعية. لا تُرفع مفاتيح خاصة أو أسرار إنتاجية إلى المستودعات أو التقارير.',
    outputs: ['تجارب تشفير موثقة', 'نتائج تحقق التوقيع والسلامة', 'مخطط دورة حياة المفتاح', 'ملاحظات مراجعة تصميم تشفيري'],
    Icon: Fingerprint
  },
  {
    id: 'iot', name: 'أمن إنترنت الأشياء والأنظمة المضمنة', en: 'IOT & EMBEDDED DEVICE SECURITY', category: 'الأجهزة والأنظمة المتخصصة',
    status: 'مسار بحث وتطبيق', summary: 'تقييم أمن الأجهزة الذكية وبروتوكولات الاتصال والبرمجيات الثابتة وواجهات التصحيح.',
    goal: 'فهم سطح الهجوم المادي والمنطقي للأجهزة، وتحديد ضوابط التحديث والإقلاع والاتصال الآمن.',
    environment: 'لوحات تطوير مملوكة · أجهزة IoT تدريبية · Firmware تجريبي · شبكة لاسلكية منفصلة.',
    tools: ['ESP32', 'Raspberry Pi', 'Binwalk', 'EMBA', 'MQTT Explorer', 'Logic Analyzer'],
    objectives: ['مراجعة بروتوكولات MQTT وBLE وWi-Fi', 'فحص Firmware واستخراج مكوناته', 'مراجعة الأسرار ومفاتيح الاتصال المخزنة', 'فهم Secure Boot والتحديث الموقّع', 'تقييم واجهات UART/JTAG المصرح بها'],
    workflow: ['تحديد الجهاز ومصدر Firmware', 'استخراج البنية وتحليل الإعدادات', 'مراجعة الاتصالات والواجهات', 'اقتراح تقوية وتحديث آمن'],
    safety: 'يقتصر الفحص المادي على أجهزة مملوكة أو مصرح بها. لا تُعطّل أجهزة أو مستشعرات مستخدمة في خدمات حقيقية.',
    outputs: ['قائمة مكونات Firmware', 'خريطة واجهات وبروتوكولات', 'نتائج مراجعة الأسرار والإعدادات', 'توصيات Secure Boot والتحديث'],
    Icon: Cpu
  },
  {
    id: 'ics', name: 'أمن الأنظمة الصناعية والبنية التحتية', en: 'ICS / SCADA & OT SECURITY', category: 'الأجهزة والأنظمة المتخصصة',
    status: 'مسار تعلم مخطط', summary: 'فهم مخاطر OT وSCADA وتقسيم الشبكات الصناعية ومراقبة البروتوكولات التشغيلية.',
    goal: 'دراسة حماية أنظمة التحكم الصناعي مع إعطاء الأولوية للسلامة والتوافر واستمرارية التشغيل.',
    environment: 'محاكيات PLC وHMI · شبكة OT افتراضية منفصلة · بيانات تشغيلية اصطناعية.',
    tools: ['OpenPLC', 'Factory I/O', 'Wireshark', 'Conpot', 'MITRE ATT&CK for ICS', 'OPC UA'],
    objectives: ['التمييز بين IT وOT ومتطلبات السلامة', 'رسم مناطق وقنوات Purdue Model', 'فهم Modbus وOPC UA على مستوى البروتوكول', 'مراجعة الوصول البعيد وإدارة التغيير', 'ربط التهديدات بضوابط دفاعية'],
    workflow: ['إنشاء نموذج عملية افتراضية', 'رسم الأصول ومناطق الشبكة', 'مراقبة حركة OT الاصطناعية', 'تحليل المخاطر وخطة التقوية'],
    safety: 'المحاكاة افتراضية فقط. يمنع اختبار أو إرسال أوامر إلى PLC أو SCADA أو منشأة صناعية حقيقية.',
    outputs: ['رسم معماري لمناطق OT', 'قائمة أصول ومخاطر', 'ملخص تحليل بروتوكول', 'خطة تقوية واستجابة'],
    Icon: Factory
  },
  {
    id: 'range', name: 'الميادين السيبرانية والمحاكاة', en: 'CYBER RANGE & PURPLE TEAM', category: 'المحاكاة والتدريب',
    status: 'تصميم مسار متقدم', summary: 'بيئة تدريب متعددة الفرق لتمارين Red Team وBlue Team وPurple Team وسيناريوهات متدرجة.',
    goal: 'تطوير مهارات العمل الجماعي والقياس والتحقق من فعالية الضوابط ضمن سيناريوهات قابلة لإعادة التشغيل.',
    environment: 'شبكات افتراضية قابلة لإعادة البناء · أهداف تدريبية · مراقبة مركزية · سيناريوهات محددة.',
    tools: ['MITRE CALDERA', 'Atomic Red Team', 'DetectionLab', 'Proxmox / VMware', 'Wazuh', 'Terraform'],
    objectives: ['تصميم سيناريوهات وفق ATT&CK', 'توزيع أدوار الفرق وقواعد اللعب', 'قياس تغطية الكشف والاستجابة', 'تنفيذ جلسات Purple Team للتحسين', 'توثيق الدروس ومؤشرات الأداء'],
    workflow: ['اختيار سيناريو وأهداف تعلم', 'تهيئة الشبكة والأدوار', 'تنفيذ محاكاة مضبوطة', 'مراجعة الكشف والاستجابة والتحسين'],
    safety: 'تُستخدم محاكاة وأهداف تدريبية فقط، مع حدود موارد وشبكات واضحة. لا توجد اتصالات هجومية خارج بيئة التدريب.',
    outputs: ['وثيقة سيناريو وتمرين', 'مصفوفة ATT&CK', 'قياسات الكشف والاستجابة', 'تقرير مراجعة Purple Team'],
    Icon: Workflow
  },
  {
    id: 'cloud', name: 'أمن الحوسبة السحابية', en: 'CLOUD SECURITY & CONTAINER DEFENSE', category: 'الدفاع والشبكات',
    status: 'مسار تعلم', summary: 'تقييم إعدادات السحابة والهوية والتخزين والشبكات والحاويات وفق مبدأ أقل صلاحية.',
    goal: 'تحديد أخطاء التهيئة الشائعة وبناء ضوابط للرصد وإدارة الأسرار وحماية أحمال العمل السحابية.',
    environment: 'حسابات Sandbox أو محاكيات محلية · Docker · Kubernetes محلي · بيانات وموارد تجريبية.',
    tools: ['Prowler', 'ScoutSuite', 'Trivy', 'Checkov', 'Docker', 'Kubernetes'],
    objectives: ['مراجعة IAM والأدوار والصلاحيات', 'فحص التخزين المكشوف وسياسات الشبكة', 'تحليل صور الحاويات والاعتماديات', 'مراجعة Secrets وIaC', 'فهم التسجيل والمراقبة والاستجابة'],
    workflow: ['إنشاء بيئة تجريبية محدودة', 'فحص الإعدادات والبنية', 'تصنيف المخاطر حسب الأثر', 'تطبيق الإصلاح وإعادة الفحص'],
    safety: 'تُستخدم حسابات تجريبية بحدود إنفاق وصلاحيات دنيا. لا تُختبر حسابات سحابية أو موارد لا يملك المستخدم تصريحًا بها.',
    outputs: ['تقرير Cloud Posture', 'نتائج فحص IaC والحاويات', 'مصفوفة IAM', 'قائمة معالجة مرتبة'],
    Icon: Cloud
  },
  {
    id: 'devsecops', name: 'أمن البرمجيات وسلاسل التوريد', en: 'SECURE SDLC & DEVSECOPS', category: 'أمن التطبيقات',
    status: 'مسار تعلم وتطبيق', summary: 'دمج الفحوص الأمنية في دورة التطوير ومراجعة الشفرة والاعتماديات وخطوط CI/CD.',
    goal: 'تحويل الأمن إلى ضوابط مستمرة من التصميم والكتابة إلى البناء والنشر ومراقبة المكونات.',
    environment: 'مستودعات تدريبية · CI pipelines · تطبيقات تجريبية · بيئة بناء منفصلة.',
    tools: ['Semgrep', 'CodeQL', 'Gitleaks', 'Dependabot', 'Trivy', 'OWASP ASVS'],
    objectives: ['تطبيق Threat Modeling مبسط', 'تشغيل SAST وDAST وSCA', 'كشف الأسرار والاعتماديات الضعيفة', 'مراجعة صلاحيات CI/CD وحماية artifacts', 'صياغة معايير Secure Coding'],
    workflow: ['مراجعة التصميم والمتطلبات', 'فحص الشفرة والاعتماديات', 'دمج بوابات أمنية في CI', 'معالجة النتائج وتوثيق الاستثناءات'],
    safety: 'يُفحص كود مملوك أو مفتوح المصدر وفق شروط ترخيصه. لا تُنشر نتائج غير متحقق منها أو أسرار مكشوفة.',
    outputs: ['Threat Model', 'تقرير SAST/SCA/DAST', 'قائمة اعتماديات ومخاطر', 'قواعد CI Security'],
    Icon: Code2
  },
  {
    id: 'database', name: 'أمن قواعد البيانات والخصوصية', en: 'DATABASE SECURITY & PRIVACY', category: 'أمن البيانات والهوية',
    status: 'مسار تعلم', summary: 'تقوية قواعد البيانات والتحكم في الوصول ومراجعة التدقيق والتشفير وحماية البيانات.',
    goal: 'تطبيق مبدأ أقل صلاحية وحماية البيانات أثناء التخزين والنقل مع مراقبة أنشطة قواعد البيانات.',
    environment: 'Oracle Database وPostgreSQL وSQLite محلية · بيانات اصطناعية · نسخ احتياطية تجريبية.',
    tools: ['Oracle Audit', 'PostgreSQL roles', 'SQLCipher', 'pgAudit', 'OWASP Database Security'],
    objectives: ['مراجعة الأدوار والمنح والصلاحيات', 'منع حقن SQL عبر الاستعلامات المعلّمة', 'تفعيل التدقيق ومراجعة السجلات', 'حماية النسخ الاحتياطية والبيانات الحساسة', 'تطبيق إخفاء البيانات وتقليلها'],
    workflow: ['إنشاء قاعدة وبيانات اصطناعية', 'مراجعة الصلاحيات والإعدادات', 'اختبار التدقيق والنسخ الاحتياطي', 'توثيق المخاطر والمعالجة'],
    safety: 'تُستخدم بيانات اصطناعية فقط. لا تُجرى اختبارات على قواعد إنتاجية أو بيانات شخصية دون تفويض.',
    outputs: ['مصفوفة صلاحيات DB', 'نتائج مراجعة التدقيق', 'قائمة تحقق للنسخ الاحتياطي', 'توصيات خصوصية وتقليل البيانات'],
    Icon: Database
  },
  {
    id: 'identity', name: 'أمن الهوية وإدارة الوصول', en: 'IDENTITY, IAM & ZERO TRUST', category: 'أمن البيانات والهوية',
    status: 'مسار تعلم متقدم', summary: 'إدارة دورة حياة الحسابات والمصادقة متعددة العوامل والامتيازات والوصول المشروط.',
    goal: 'تصميم نموذج هوية يقلل الامتيازات الدائمة ويجعل الوصول قائمًا على السياق والحاجة.',
    environment: 'Active Directory تجريبي · Keycloak · حسابات اختبار · تطبيقات محلية.',
    tools: ['Keycloak', 'LDAP', 'OAuth 2.0', 'OpenID Connect', 'FIDO2 concepts', 'BloodHound CE (تحليل مختبر)'],
    objectives: ['فهم SSO وFederation وMFA', 'مراجعة دورة إنشاء الحساب وإلغائه', 'تحليل الحسابات ذات الامتيازات', 'تطبيق RBAC ومبادئ Zero Trust', 'مراجعة سجلات المصادقة والجلسات'],
    workflow: ['رسم تدفق الهوية والتطبيقات', 'تعريف الأدوار والسياسات', 'اختبار سيناريوهات دخول تجريبية', 'مراجعة الامتيازات والسجلات'],
    safety: 'تُستخدم هويات اختبارية فقط. لا تُجمع كلمات مرور أو رموز جلسات لمستخدمين حقيقيين.',
    outputs: ['مخطط تدفق المصادقة', 'مصفوفة أدوار وصلاحيات', 'قائمة مراجعة MFA', 'توصيات تقليل الامتيازات'],
    Icon: Fingerprint
  },
  {
    id: 'ai-security', name: 'أمن الذكاء الاصطناعي ونماذج اللغة', en: 'AI SECURITY & LLM RED TEAMING', category: 'المحاكاة والتدريب',
    status: 'مسار بحث وتعلم', summary: 'دراسة تهديدات أنظمة الذكاء الاصطناعي والبيانات والنماذج وسلاسل الأدوات.',
    goal: 'تقييم مخاطر تطبيقات AI بصورة آمنة، تشمل سلامة المدخلات والمخرجات والبيانات والتكاملات.',
    environment: 'نماذج محلية أو تطبيقات تجريبية · بيانات اصطناعية · أدوات تقييم غير متصلة بأنظمة إنتاج.',
    tools: ['OWASP Top 10 for LLMs', 'MITRE ATLAS', 'Promptfoo', 'Garak', 'MLflow', 'Model cards'],
    objectives: ['فهم Prompt Injection وتسريب البيانات', 'اختبار حدود الثقة في RAG ومصادر المعرفة', 'مراجعة صلاحيات الأدوات والوكلاء', 'تقييم سلامة المخرجات والتحيز والخصوصية', 'توثيق التهديدات وضوابط التخفيف'],
    workflow: ['رسم تدفق البيانات والأدوات', 'بناء حالات اختبار آمنة', 'قياس السلوك والنتائج', 'تطبيق الضوابط وإعادة التقييم'],
    safety: 'تُستخدم نماذج وبيانات تجريبية فقط. لا تُرسل بيانات سرية إلى خدمات عامة ولا تُختبر أنظمة AI خارج نطاق التفويض.',
    outputs: ['AI Threat Model', 'مصفوفة حالات اختبار', 'نتائج تقييم RAG والأدوات', 'توصيات حوكمة وتخفيف'],
    Icon: BrainCircuit
  },
  {
    id: 'wireless', name: 'أمن الشبكات اللاسلكية', en: 'WIRELESS & RADIO SECURITY', category: 'الأجهزة والأنظمة المتخصصة',
    status: 'مسار تعلم', summary: 'تقييم إعدادات Wi-Fi والمصادقة والتشفير ومخاطر الأجهزة اللاسلكية.',
    goal: 'تقوية الشبكات اللاسلكية وفهم حدود الثقة بين نقاط الوصول والأجهزة المتصلة.',
    environment: 'نقطة وصول مملوكة · عميل اختبار · محول متوافق · شبكة RF منفصلة.',
    tools: ['WPA2 / WPA3', 'Kismet', 'Wireshark', 'hostapd', 'Router security settings'],
    objectives: ['مراجعة أنماط المصادقة والتشفير', 'تقييم إعدادات نقطة الوصول وWPS', 'فهم مخاطر الشبكات المفتوحة والضيف', 'مراجعة عزل العملاء وتحديث Firmware', 'إعداد خط أساس أمني لاسلكي'],
    workflow: ['إنشاء شبكة اختبار خاصة', 'توثيق إعدادات نقطة الوصول', 'مراجعة الاتصالات والسياسات', 'تطبيق التقوية والتحقق منها'],
    safety: 'لا يجري التقاط أو اختبار شبكات الجيران أو الشبكات العامة. يقتصر العمل على نقطة وصول مملوكة أو بإذن صريح.',
    outputs: ['قائمة تحقق Wi-Fi', 'مخطط فصل الشبكات', 'مراجعة إعدادات AP', 'توصيات WPA3 وإدارة الوصول'],
    Icon: Wifi
  },
  {
    id: 'memory', name: 'تحليل الذاكرة والأنظمة', en: 'MEMORY & ENDPOINT FORENSICS', category: 'التحقيق والاستجابة',
    status: 'مسار تعلم', summary: 'تحليل آثار الأنظمة والعمليات والذاكرة وسجلات نقاط النهاية أثناء التحقيق.',
    goal: 'ربط آثار العمليات والملفات والاتصالات والأحداث لفهم ما جرى على نقطة النهاية.',
    environment: 'Windows وLinux VMs · صور ذاكرة تدريبية · Sysmon وjournald وسجلات اصطناعية.',
    tools: ['Volatility 3', 'Sysmon', 'Windows Event Viewer', 'Velociraptor', 'osquery'],
    objectives: ['تحليل العمليات والوحدات المحملة', 'مراجعة الاتصالات ومقابض الملفات', 'فهم آثار Persistence على مستوى دفاعي', 'ربط سجلات النظام بخط زمني', 'تمييز حدود الذاكرة الحية والقرص'],
    workflow: ['تحديد مصدر الدليل وتوقيته', 'جمع الصورة والسجلات', 'تحليل الآثار وربطها', 'كتابة استنتاجات مدعومة بالأدلة'],
    safety: 'تُستخدم صور ذاكرة وأجهزة افتراضية تدريبية. يُحافظ على سلامة الأدلة ولا تُجمع بيانات أجهزة الغير.',
    outputs: ['ملخص تحليل RAM', 'قائمة العمليات والاتصالات', 'خط زمني لنقطة النهاية', 'تقرير فني قابل للمراجعة'],
    Icon: HardDrive
  }
];

const filters = ['الكل', 'الدفاع والشبكات', 'التقييم الهجومي', 'التحقيق والاستجابة', 'أمن التطبيقات', 'أمن البيانات والهوية', 'الأجهزة والأنظمة المتخصصة', 'المحاكاة والتدريب'];

export default function LabsExplorer({children}:{children?:import('react').ReactNode}) {
  const [selected, setSelected] = useState('network-defense');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('الكل');
  const [activeBranch, setActiveBranch] = useState<string | null>(null);
  const [panel, setPanel] = useState<'overview'|'method'|'outputs'>('overview');
  const modalRef = useRef<HTMLElement | null>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const categories = ['الكل', ...Array.from(new Set(labs.map(l => l.category)))];
  const visible = useMemo(() => labs.filter(l =>
    (category === 'الكل' || l.category === category) &&
    ([l.name,l.en,l.category,l.summary,l.goal,l.environment,l.safety,...l.tools,...l.objectives,...l.workflow,...l.outputs].join(' ')).toLowerCase().includes(query.trim().toLowerCase())
  ), [category, query]);
  const current = visible.find(l => l.id === selected) ?? visible[0];
  const CurrentIcon = current?.Icon ?? FlaskConical;
  const index = current ? labs.findIndex(l => l.id === current.id) + 1 : 0;

  const branches = current ? [
    { id: 'scope', title: 'النطاق والأهداف', en: 'SCOPE & OBJECTIVES', Icon: ScanSearch, description: current.goal, items: current.objectives, tab: 'overview' as const },
    { id: 'environment', title: 'البيئة والأدوات', en: 'ENVIRONMENT & TOOLING', Icon: Server, description: current.environment, items: current.tools, tab: 'overview' as const },
    { id: 'operations', title: 'منهجية العمل والمخرجات', en: 'WORKFLOW & DELIVERABLES', Icon: Workflow, description: 'خطوات تنفيذ منظمة ومخرجات قابلة للتوثيق والمراجعة.', items: [...current.workflow, ...current.outputs], tab: 'method' as const }
  ] : [];

  const openBranch = (id: string) => {
    returnFocusRef.current = document.activeElement as HTMLElement | null;
    setActiveBranch(id);
    setPanel('overview');
  };
  const closeBranch = () => { setActiveBranch(null); setSelected(''); };
  const selectedBranch = branches.find(b => b.id === activeBranch);

  useEffect(() => {
    if (!activeBranch) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const modal = modalRef.current;
    const focusable = () => Array.from(modal?.querySelectorAll<HTMLElement>(
      'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
    ) ?? []);
    modal?.querySelector<HTMLElement>('[data-modal-close]')?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveBranch(null);
        setSelected('');
        return;
      }
      if (event.key === 'Tab') {
        const items = focusable();
        if (!items.length) return;
        const first = items[0], last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault(); last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault(); first.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (returnFocusRef.current?.isConnected) returnFocusRef.current.focus();
    };
  }, [activeBranch]);

  return <main className="content-page labx-page">

    <div className="lx-mast"><span>M.GH.AL <b>/</b> ENGINEERING DIVISION</span><span className="lx-live"><i/> LAB SYSTEM <b>·</b> CONTROLLED ENVIRONMENTS</span></div>
    <section className="lx-hero">
      <div>
        <span className="lx-eyebrow"><FlaskConical/> SOFTWARE ENGINEERING · ENTERPRISE SYSTEMS · SECURITY LEARNING</span>
        <h1>منظومة المعامل <em>الهندسية</em></h1>
        <p>مساحات تعلم وتطبيق منظمة لفهم الأنظمة واختبار الضوابط وتحليل السلوك وتوثيق النتائج. تتضمن المسارات موضوعات أمنية ضمن اهتمام معرفي وتعلم مستمر، وتُنفذ التجارب داخل بيئات معزولة ومصرح بها. اختر المجال أولاً، ثم افتح أحد المسارات لاستعراض ملفه الفني.</p>
        <div className="lx-tags"><span>LAB OPERATIONS</span><span>RESEARCH & DEVELOPMENT</span><span>AUTHORIZED TESTING</span></div>
      </div>
      <div className="lx-architecture" aria-label="تصور معماري لمنظومة المعامل">
        <small>LAB ECOSYSTEM / REFERENCE ARCHITECTURE</small><div className="lx-arch-line"/>
        <div className="lx-arch-core"><ShieldCheck/><b>M.GH.AL</b><span>LAB CORE</span></div>
        <div className="lx-node n1"><b>01 / BUILD</b><span>Design & Configure</span></div><div className="lx-node n2"><b>02 / TEST</b><span>Assess & Validate</span></div><div className="lx-node n3"><b>03 / OBSERVE</b><span>Monitor & Analyze</span></div><div className="lx-node n4"><b>04 / REPORT</b><span>Evidence & Improve</span></div>
      </div>
    </section>

    <section className="lx-metrics" aria-label="مؤشرات دليل المعامل">
      <div className="lx-metric"><FlaskConical/><div><b>{String(labs.length).padStart(2,'0')}</b><span>مجالًا مختبريًا</span></div></div>
      <div className="lx-metric"><Layers/><div><b>{String(categories.length-1).padStart(2,'0')}</b><span>تصنيفات تخصصية</span></div></div>
      <div className="lx-metric"><Workflow/><div><b>03</b><span>مسارات داخل كل معمل</span></div></div>
      <div className="lx-metric"><ShieldCheck/><div><b>01</b><span>مبدأ حاكم: الاختبار المصرح</span></div></div>
    </section>

    <section className="lx-directory">
      <header className="lx-directory-head"><div><small>01 / ENGINEERING LAB DIRECTORY</small><h2>دليل المعامل والتخصصات</h2><p>اختر معملًا لعرض مساراته الهندسية المتخصصة.</p></div></header>
      <div className="lx-toolsbar">
        <label className="lx-search"><Search/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="ابحث عن معمل أو أداة..." aria-label="البحث في المعامل"/></label>
        <div className="lx-category" role="group" aria-label="تصفية حسب التصنيف">{categories.map(c=><button key={c} type="button" className={category===c?'active':''} aria-pressed={category===c} onClick={()=>{setCategory(c);setSelected('');setActiveBranch(null)}}>{c}</button>)}</div>
      </div>
      <p className="lx-result-count" aria-live="polite">عرض {visible.length} من أصل {labs.length} معملًا</p>
      <div className="lx-lab-grid">
        {visible.map(lab=>{const Icon=lab.Icon;return <button key={lab.id} type="button" className={'lx-lab-card'+(selected===lab.id?' active':'')} aria-pressed={selected===lab.id} onClick={()=>{setSelected(lab.id);openBranch('scope')}} aria-haspopup="dialog">
          <div className="lx-card-top"><i className="lx-card-icon"><Icon/></i><span className="lx-card-number">LAB / {String(labs.findIndex(x=>x.id===lab.id)+1).padStart(2,'0')}</span></div>
          <h3>{lab.name}</h3><span className="en">{lab.en}</span><p>{lab.summary}</p>
          <div className="lx-card-bottom"><span>{lab.category} · {lab.status}</span><b>فتح الملف الهندسي <ArrowUpLeft/></b></div>
        </button>})}
        {visible.length===0&&<div className="lx-empty">لا توجد نتائج مطابقة. جرّب كلمة بحث أخرى.</div>}
      </div>
    </section>

    {current&&selectedBranch&&<div className="lx-modal-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)closeBranch()}}>
      <section ref={modalRef} className="lx-modal" role="dialog" tabIndex={-1} aria-modal="true" aria-labelledby="lx-modal-heading">
        <header className="lx-modal-head">
          <div className="lx-modal-title"><i><CurrentIcon/></i><div><small>ENGINEERING LAB / {String(index).padStart(2,'0')}</small><h2 id="lx-modal-heading">{current.name}</h2></div></div>
          <button type="button" className="lx-modal-close" data-modal-close onClick={closeBranch} aria-label="إغلاق النافذة"><X/></button>
        </header>
        <div className="lx-modal-body">
          <p className="lx-modal-intro">{current.summary}</p>
          <div className="lx-modal-tabs" role="tablist" aria-label="تفاصيل الفرع">
            <button type="button" role="tab" id="lx-tab-overview" aria-controls="lx-panel-overview" aria-selected={panel==='overview'} tabIndex={panel==='overview'?0:-1} className={panel==='overview'?'active':''} onClick={()=>setPanel('overview')}>النظرة الفنية</button>
            <button type="button" role="tab" id="lx-tab-method" aria-controls="lx-panel-method" aria-selected={panel==='method'} tabIndex={panel==='method'?0:-1} className={panel==='method'?'active':''} onClick={()=>setPanel('method')}>منهجية العمل</button>
            <button type="button" role="tab" id="lx-tab-outputs" aria-controls="lx-panel-outputs" aria-selected={panel==='outputs'} tabIndex={panel==='outputs'?0:-1} className={panel==='outputs'?'active':''} onClick={()=>setPanel('outputs')}>المخرجات والتوثيق</button>
          </div>
          {panel==='overview'&&<div id="lx-panel-overview" role="tabpanel" aria-labelledby="lx-tab-overview" tabIndex={0} className="lx-modal-grid">
            <article className="lx-modal-panel"><h3><TargetIcon/> الغرض والنطاق الهندسي</h3><p>{selectedBranch.description}</p></article>
            <article className="lx-modal-panel"><h3><Server/> عناصر هذا المسار</h3><ul className="lx-modal-list">{selectedBranch.items.map(item=><li key={item}><CheckCircle2/>{item}</li>)}</ul></article>
            <article className="lx-modal-panel"><h3><ShieldCheck/> ضوابط السلامة</h3><p>{current.safety}</p></article>
            <article className="lx-modal-panel"><h3><Wrench/> الأدوات والبيئة</h3><div className="lx-modal-chips">{current.tools.map(tool=><span key={tool}>{tool}</span>)}</div></article>
          </div>}
          {panel==='method'&&<div id="lx-panel-method" role="tabpanel" aria-labelledby="lx-tab-method" tabIndex={0} className="lx-modal-grid">
            <article className="lx-modal-panel"><h3><Workflow/> تسلسل التنفيذ</h3><ul className="lx-modal-list">{current.workflow.map(step=><li key={step}><ChevronRight/>{step}</li>)}</ul></article>
            <article className="lx-modal-panel"><h3><Activity/> مبادئ التشغيل</h3><ul className="lx-modal-list"><li><ShieldCheck/>نطاق واضح وتصريح قبل بدء أي اختبار.</li><li><Activity/>خطوات قابلة للتكرار وقياسات قابلة للمراجعة.</li><li><FileSearch/>الاستنتاجات تستند إلى أدلة موثقة.</li></ul></article>
          </div>}
          {panel==='outputs'&&<div id="lx-panel-outputs" role="tabpanel" aria-labelledby="lx-tab-outputs" tabIndex={0} className="lx-modal-grid">
            <article className="lx-modal-panel"><h3><FileSearch/> المخرجات الفنية المتوقعة</h3><ul className="lx-modal-list">{current.outputs.map(item=><li key={item}><CheckCircle2/>{item}</li>)}</ul></article>
            <article className="lx-modal-panel"><h3><ShieldCheck/> حالة المسار</h3><p>{current.status}. المخرجات المعروضة تصف ما ينبغي إنتاجه عند التنفيذ، ولا تمثل نتائج منجزة دون أدلة فعلية.</p></article>
          </div>}
          <footer className="lx-modal-foot"><span>LAB REF <b>{String(index).padStart(2,'0')}-{current.id.toUpperCase()}</b></span><span>AUTHORIZED · DOCUMENTED · REPEATABLE</span></footer>
        </div>
      </section>
    </div>}
{children}
</main>;
}

function TargetIcon() {
  return <ScanSearch aria-hidden="true"/>;
}
