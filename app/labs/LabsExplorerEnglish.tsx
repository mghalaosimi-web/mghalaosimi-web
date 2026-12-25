"use client";

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Activity, ArrowUpLeft, ArrowUpRight, Binary, Bug, CheckCircle2, ChevronDown, ChevronRight, Cloud,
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

const filters = ['All', 'Defense & Networking', 'Offensive Assessment', 'Investigation & Response', 'Application Security', 'Data & Identity Security', 'Specialized Systems & Devices', 'Simulation & Training'];

const englishLabels: Record<string, {title:string;category:string;summary:string}> = {"network-defense":{"title":"Network Security & Defense","category":"Defense & Networking","summary":"Design, segment, monitor, and harden networks through firewall policy and packet analysis."},"pentest":{"title":"Penetration Testing & Red Team","category":"Offensive Assessment","summary":"Assess systems and applications within a clearly defined, authorized testing scope."},"forensics":{"title":"Digital Forensics & Evidence","category":"Investigation & Response","summary":"Acquire, preserve, and analyze digital evidence across file systems, memory, and logs."},"malware":{"title":"Malware Analysis & Reverse Engineering","category":"Investigation & Response","summary":"Examine suspicious files safely to understand behavior and identify indicators of compromise."},"web-appsec":{"title":"Web & API Application Security","category":"Application Security","summary":"Assess web and API controls using established OWASP guidance and controlled test applications."},"soc":{"title":"SOC & Incident Response","category":"Defense & Networking","summary":"Monitor alerts, correlate events, and manage incidents through SIEM and response workflows."},"crypto":{"title":"Cryptography & Data Security","category":"Data & Identity Security","summary":"Apply established encryption, key management, digital signatures, and integrity verification."},"iot":{"title":"IoT & Embedded Device Security","category":"Specialized Systems & Devices","summary":"Assess smart-device security, communication protocols, firmware, and debugging interfaces."},"ics":{"title":"ICS / SCADA & OT Security","category":"Specialized Systems & Devices","summary":"Study industrial control security with priority given to safety and service continuity."},"range":{"title":"Cyber Range & Purple Team","category":"Simulation & Training","summary":"Build repeatable training scenarios for Red, Blue, and Purple Team exercises."},"cloud":{"title":"Cloud Security & Container Defense","category":"Defense & Networking","summary":"Review cloud identity, storage, network, and container configurations using least privilege."},"devsecops":{"title":"Secure SDLC & DevSecOps","category":"Application Security","summary":"Integrate security checks into development, dependencies, and CI/CD workflows."},"database":{"title":"Database Security & Privacy","category":"Data & Identity Security","summary":"Harden database permissions, auditing, encryption, backups, and privacy controls."},"identity":{"title":"Identity, IAM & Zero Trust","category":"Data & Identity Security","summary":"Manage identity lifecycles, multifactor authentication, privileged access, and conditional access."},"ai-security":{"title":"AI Security & LLM Red Teaming","category":"Simulation & Training","summary":"Study threats to AI applications, models, data, and tool-use pipelines."},"wireless":{"title":"Wireless & Radio Security","category":"Specialized Systems & Devices","summary":"Review wireless configuration and radio exposure in isolated, authorized environments."},"memory":{"title":"Memory & Endpoint Forensics","category":"Investigation & Response","summary":"Analyze volatile memory and endpoint artifacts to reconstruct activity during investigations."}};

type EnglishLabDetails=Pick<Lab,'goal'|'environment'|'objectives'|'workflow'|'safety'|'outputs'>;

const englishDetails:Record<string,EnglishLabDetails>={
  'network-defense':{
    goal:'Build a safe test network, apply defensive controls, monitor traffic, and identify unusual network behavior.',
    environment:'Multi-zone virtual networks; Linux and Windows hosts; virtual routers and switches; test firewall appliances.',
    objectives:['Design VLANs, network segments, and trust zones','Create firewall rules and verify least privilege','Understand IDS/IPS and tune detection rules','Analyze PCAP, DNS, TCP, and traffic flows','Map assets and monitor exposed services'],
    workflow:['Draw the topology and identify assets','Apply segmentation and security policies','Generate controlled test traffic','Review alerts and validate the controls'],
    safety:'Testing is restricted to owned or explicitly authorized virtual networks. Do not scan public IP addresses or networks outside the lab scope.',
    outputs:['Network and trust-zone diagram','Firewall rules with rationale','PCAP summary and connection indicators','IDS/IPS validation results']
  },
  pentest:{
    goal:'Follow a controlled assessment method from scoped discovery through evidence-based impact validation and actionable remediation.',
    environment:'An isolated virtual lab; training targets such as Metasploitable and OWASP Broken Web Apps; restorable snapshots.',
    objectives:['Define scope and rules of engagement (ROE)','Inventory services and versions inside the lab','Validate weaknesses without causing damage','Assess severity, impact, and attack paths','Write an executive and technical report with retest results'],
    workflow:['Approve the scope and testing rules','Gather information and map the attack surface','Validate potential weaknesses safely','Document evidence and remediation steps'],
    safety:'Simulations are limited to training targets or systems owned by the user or covered by written authorization. No third-party targeting is part of this track.',
    outputs:['Scope and rules-of-engagement document','Findings register ranked by severity','Sanitized validation evidence','Remediation and retest report']
  },
  forensics:{
    goal:'Follow repeatable forensic procedures that preserve evidence integrity and connect events into a defensible timeline.',
    environment:'Training disk images; RAM captures; virtual machines; read-only evidence copies.',
    objectives:['Document the chain of custody','Calculate hashes and verify forensic copies','Analyze deleted files and metadata','Examine memory, processes, and connections','Build a timeline from multiple log sources'],
    workflow:['Secure the source and document receipt','Create a forensic copy and verify it','Analyze artifacts and relevant data','Correlate findings and write a neutral report'],
    safety:'Use training disk and memory images, or evidence owned by the user with clear authorization. Do not extract personal data from other people’s devices.',
    outputs:['Chain-of-custody record','Evidence hash values','Event timeline','Findings report with technical limitations']
  },
  malware:{
    goal:'Understand sample structure, behavior, persistence indicators, and communications without exposing the host system or network.',
    environment:'An isolated sandbox; clean snapshots; simulated network with outbound access disabled by default; harmless training samples.',
    objectives:['Inspect hashes, metadata, and strings','Read PE and ELF structures and linked libraries','Understand execution flow and function calls','Monitor file, process, and network activity','Write experimental YARA rules and IOC records'],
    workflow:['Verify isolation and restore a clean snapshot','Perform static analysis without execution','Run controlled dynamic analysis in the sandbox','Extract indicators and document findings'],
    safety:'Never run unknown samples on a host system or connected network. Disable clipboard and folder sharing, and block external connectivity by default.',
    outputs:['Sample identity card and hashes','Behavior diagram and indicators of compromise','Experimental YARA detection rules','Analysis report with limits on conclusions']
  },
  'web-appsec':{
    goal:'Assess authentication, sessions, access control, input validation, and data protection in deliberately vulnerable training applications.',
    environment:'OWASP Juice Shop and DVWA; local API applications; browser and proxy tools on an isolated test network.',
    objectives:['Test broken access control and IDOR','Review authentication and session management','Validate injection and XSS risks','Inspect CORS, CSRF, and security headers','Test API authorization and rate limits'],
    workflow:['Define the application, roles, and test data','Map entry points and API routes','Test controls with dedicated test accounts','Report findings and remediation steps'],
    safety:'Test local, training, or explicitly authorized applications only, using test accounts and synthetic data. Do not send test payloads to public websites.',
    outputs:['Attack-surface map','OWASP findings grouped by risk','Sanitized requests and responses','Remediation recommendations and verification tests']
  },
  soc:{
    goal:'Simulate the SOC lifecycle from alert intake and triage through investigation, containment exercises, and post-incident learning.',
    environment:'A lab network with Windows and Linux endpoints; a central log server; safe, simulated event scenarios.',
    objectives:['Collect, normalize, and correlate logs','Build measurable detection rules and alerts','Triage alerts and reduce false positives','Create incident-response playbooks','Measure MTTD and MTTR and document lessons'],
    workflow:['Generate controlled test events','Ingest and correlate the logs','Triage alerts and investigate','Perform simulated containment and a post-incident review'],
    safety:'Use synthetic events or simulations inside the lab. Do not perform containment actions on production devices or real user accounts.',
    outputs:['SIEM alert dashboard','Documented detection rules','Incident case record','Response playbook and post-incident review']
  },
  crypto:{
    goal:'Understand sound cryptographic primitives and protocol use, including key-management risks, rather than inventing untrusted encryption.',
    environment:'A local development environment; test files; experimental certificates and keys unrelated to real data.',
    objectives:['Distinguish symmetric and asymmetric encryption','Use hashes and HMAC for integrity checks','Create and verify digital signatures','Understand PKI, certificates, and TLS','Study secure key storage, rotation, and revocation'],
    workflow:['Define the threat model','Select established, standard primitives','Implement controlled test cases','Review results and key-lifecycle risks'],
    safety:'Use synthetic keys and data. Never commit private keys or production secrets to repositories or reports.',
    outputs:['Documented cryptography exercises','Signature and integrity verification results','Key-lifecycle diagram','Cryptographic design review notes']
  },
  iot:{
    goal:'Understand the physical and logical attack surface of connected devices and identify secure update, boot, and communication controls.',
    environment:'Owned development boards; training IoT devices; experimental firmware; a separate wireless test network.',
    objectives:['Review MQTT, BLE, and Wi-Fi protocols','Inspect firmware and extract components','Review stored secrets and communication keys','Understand secure boot and signed updates','Assess authorized UART/JTAG interfaces'],
    workflow:['Identify the device and firmware source','Extract the firmware structure and inspect settings','Review communications and exposed interfaces','Recommend hardening and secure updates'],
    safety:'Physical inspection is limited to owned or authorized devices. Do not disrupt devices or sensors used by real services.',
    outputs:['Firmware component inventory','Interface and protocol map','Secrets and configuration review','Secure-boot and update recommendations']
  },
  ics:{
    goal:'Study industrial control protection while prioritizing safety, availability, and continuity of operations.',
    environment:'PLC and HMI simulators; a separate virtual OT network; synthetic operational data.',
    objectives:['Distinguish IT and OT requirements and safety constraints','Map Purdue Model zones and conduits','Understand Modbus and OPC UA at protocol level','Review remote access and change management','Map threats to defensive controls'],
    workflow:['Create a virtual process model','Map assets and network zones','Monitor synthetic OT traffic','Assess risks and prepare a hardening plan'],
    safety:'Virtual simulation only. Never test or send commands to a real PLC, SCADA system, or industrial facility.',
    outputs:['OT zone architecture diagram','Asset and risk register','Protocol-analysis summary','Hardening and response plan']
  },
  range:{
    goal:'Develop teamwork, measurement, and control validation through repeatable scenarios and structured exercises.',
    environment:'Rebuildable virtual networks; training targets; centralized monitoring; predefined scenarios.',
    objectives:['Design scenarios aligned with ATT&CK','Assign team roles and exercise rules','Measure detection and response coverage','Run Purple Team improvement sessions','Document lessons and performance indicators'],
    workflow:['Choose a scenario and learning objectives','Prepare the network and team roles','Run a controlled simulation','Review detection, response, and improvements'],
    safety:'Use simulations and training targets only, with explicit resource and network boundaries. No offensive traffic leaves the training environment.',
    outputs:['Exercise scenario and plan','ATT&CK mapping matrix','Detection and response measurements','Purple Team review report']
  },
  cloud:{
    goal:'Identify common misconfigurations and build controls for visibility, secrets management, and cloud workload protection.',
    environment:'Sandbox accounts or local emulators; Docker; local Kubernetes; synthetic data and test resources.',
    objectives:['Review IAM roles and permissions','Inspect exposed storage and network policies','Analyze container images and dependencies','Review secrets and infrastructure as code','Understand logging, monitoring, and response'],
    workflow:['Create a limited test environment','Scan configuration and architecture','Rank risks by impact','Apply fixes and repeat the assessment'],
    safety:'Use test accounts with spending limits and minimum permissions. Do not test cloud accounts or resources without explicit authorization.',
    outputs:['Cloud posture report','IaC and container scan results','IAM permissions matrix','Prioritized remediation list']
  },
  devsecops:{
    goal:'Make security a continuous set of controls from design and coding through builds, releases, and component monitoring.',
    environment:'Training repositories; CI pipelines; test applications; a separate build environment.',
    objectives:['Apply lightweight threat modeling','Run SAST, DAST, and SCA checks','Detect secrets and vulnerable dependencies','Review CI/CD permissions and artifact protection','Define secure-coding standards'],
    workflow:['Review design and requirements','Scan code and dependencies','Integrate security gates into CI','Remediate findings and document exceptions'],
    safety:'Assess code owned by the user or open-source code under its license. Do not publish unverified findings or exposed secrets.',
    outputs:['Threat model','SAST/SCA/DAST report','Dependency and risk inventory','CI security rules']
  },
  database:{
    goal:'Apply least privilege and protect data at rest and in transit while monitoring database activity.',
    environment:'Local Oracle Database, PostgreSQL, and SQLite instances; synthetic data; experimental backups.',
    objectives:['Review roles, grants, and permissions','Prevent SQL injection with parameterized queries','Enable auditing and inspect logs','Protect backups and sensitive data','Apply data masking and minimization'],
    workflow:['Create a database with synthetic records','Review permissions and configuration','Test auditing and backup procedures','Document risks and remediation'],
    safety:'Use synthetic data only. Do not test production databases or personal data without explicit authorization.',
    outputs:['Database permissions matrix','Audit-review results','Backup checklist','Privacy and data-minimization recommendations']
  },
  identity:{
    goal:'Design an identity model that reduces standing privileges and grants access according to context and need.',
    environment:'A test Active Directory domain; Keycloak; test accounts; local applications.',
    objectives:['Understand SSO, federation, and MFA','Review account provisioning and deprovisioning','Analyze privileged accounts','Apply RBAC and Zero Trust principles','Review authentication and session logs'],
    workflow:['Map identity and application flows','Define roles and access policies','Test sign-in scenarios with lab accounts','Review privileges and authentication logs'],
    safety:'Use test identities only. Never collect passwords or session tokens belonging to real users.',
    outputs:['Authentication-flow diagram','Roles and permissions matrix','MFA review checklist','Least-privilege recommendations']
  },
  'ai-security':{
    goal:'Assess AI application risks safely, including input and output integrity, data handling, and connected tools.',
    environment:'Local models or test applications; synthetic datasets; evaluation tools disconnected from production systems.',
    objectives:['Understand prompt injection and data leakage','Test trust boundaries in RAG and knowledge sources','Review tool and agent permissions','Assess output safety, bias, and privacy','Document threats and mitigations'],
    workflow:['Map data and tool flows','Build safe test cases','Measure behavior and results','Apply controls and reassess'],
    safety:'Use experimental models and data only. Do not send confidential information to public services or test AI systems outside the authorized scope.',
    outputs:['AI threat model','Test-case matrix','RAG and tool-evaluation results','Governance and mitigation recommendations']
  },
  wireless:{
    goal:'Harden wireless networks and understand trust boundaries between access points and connected devices.',
    environment:'An owned access point; a test client; a compatible adapter; a separate RF test network.',
    objectives:['Review authentication and encryption modes','Assess access-point and WPS settings','Understand open and guest-network risks','Review client isolation and firmware updates','Create a wireless security baseline'],
    workflow:['Create a private test network','Document access-point configuration','Review connections and policies','Apply hardening and verify it'],
    safety:'Do not capture or test neighboring or public networks. Work only with an owned access point or explicit permission.',
    outputs:['Wi-Fi security checklist','Network-separation diagram','Access-point configuration review','WPA3 and access-management recommendations']
  },
  memory:{
    goal:'Correlate process, file, connection, and event artifacts to reconstruct activity on an endpoint.',
    environment:'Windows and Linux VMs; training memory images; Sysmon, journald, and synthetic logs.',
    objectives:['Analyze processes and loaded modules','Review connections and file handles','Understand persistence artifacts from a defensive perspective','Correlate system logs into a timeline','Distinguish live-memory and disk-evidence limitations'],
    workflow:['Identify the evidence source and time','Acquire the image and relevant logs','Analyze and correlate artifacts','Write evidence-supported conclusions'],
    safety:'Use training memory images and virtual machines. Preserve evidence integrity and do not collect data from other people’s devices.',
    outputs:['RAM analysis summary','Process and connection inventory','Endpoint event timeline','Reviewable technical report']
  }
};

const statusLabels:Record<string,string>={
  'مسار تعلم وتطبيق':'Learning & practice track',
  'مسار تعلم':'Learning track',
  'بيئة معزولة مخططة':'Planned isolated environment',
  'مسار بحث وتطبيق':'Research & practice track',
  'مسار تعلم مخطط':'Planned learning track',
  'تصميم مسار متقدم':'Advanced track design',
  'مسار تعلم متقدم':'Advanced learning track',
  'مسار بحث وتعلم':'Research & learning track'
};

const englishLabs:Lab[]=labs.map(l=>({
  ...l,
  name:englishLabels[l.id]?.title??l.name,
  category:englishLabels[l.id]?.category??l.category,
  summary:englishLabels[l.id]?.summary??l.summary,
  ...englishDetails[l.id],
  tools:l.tools.map(tool=>tool.replace(' (تحليل مختبر)',' (lab analysis)').replace(' (أساسيات)',' (fundamentals)').replace(' (عينات تعليمية)',' (training samples)')),
  status:statusLabels[l.status]??'Learning track'
}));

export default function LabsExplorerEnglish({children}:{children?:import('react').ReactNode}) {
  const [selected, setSelected] = useState('network-defense');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [activeBranch, setActiveBranch] = useState<string | null>(null);
  const [panel, setPanel] = useState<'overview'|'method'|'outputs'>('overview');
  const modalRef = useRef<HTMLElement | null>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const categories = ['All', ...Array.from(new Set(englishLabs.map(l => l.category)))];
  const visible = useMemo(() => englishLabs.filter(l =>
    (category === 'All' || l.category === category) &&
    ([l.name,l.en,l.category,l.summary,l.goal,l.environment,l.safety,...l.tools,...l.objectives,...l.workflow,...l.outputs].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
  ), [category, query]);
  const current = visible.find(l => l.id === selected) ?? visible[0];
  const CurrentIcon = current?.Icon ?? FlaskConical;
  const index = current ? labs.findIndex(l => l.id === current.id) + 1 : 0;

  const branches = current ? [
    { id: 'scope', title: 'Scope & objectives', en: 'SCOPE & OBJECTIVES', Icon: ScanSearch, description: current.goal, items: current.objectives, tab: 'overview' as const },
    { id: 'environment', title: 'Environment & tools', en: 'ENVIRONMENT & TOOLING', Icon: Server, description: current.environment, items: current.tools, tab: 'overview' as const },
    { id: 'operations', title: 'Workflow & deliverables', en: 'WORKFLOW & DELIVERABLES', Icon: Workflow, description: 'A structured process with documented, reviewable deliverables.', items: [...current.workflow, ...current.outputs], tab: 'method' as const }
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

  return <main className="content-page labx-page" dir="ltr">

    <div className="lx-mast"><span>M.GH.AL <b>/</b> ENGINEERING DIVISION</span><span className="lx-live"><i/> LAB SYSTEM <b>·</b> CONTROLLED ENVIRONMENTS</span></div>
    <section className="lx-hero">
      <div>
        <span className="lx-eyebrow"><FlaskConical/> SOFTWARE ENGINEERING · ENTERPRISE SYSTEMS · SECURITY LEARNING</span>
        <h1>Engineering <em>Labs</em></h1>
        <p>Structured learning and applied environments for understanding systems, validating controls, analyzing behavior, and documenting results. Security topics are presented as areas of interest and ongoing study, with exercises limited to isolated, authorized environments. Select a domain, then open a track to explore its technical profile.</p>
        <div className="lx-tags"><span>LAB OPERATIONS</span><span>RESEARCH & DEVELOPMENT</span><span>AUTHORIZED TESTING</span></div>
      </div>
      <div className="lx-architecture" aria-label="Laboratory ecosystem reference architecture">
        <small>LAB ECOSYSTEM / REFERENCE ARCHITECTURE</small><div className="lx-arch-line"/>
        <div className="lx-arch-core"><ShieldCheck/><b>M.GH.AL</b><span>LAB CORE</span></div>
        <div className="lx-node n1"><b>01 / BUILD</b><span>Design & Configure</span></div><div className="lx-node n2"><b>02 / TEST</b><span>Assess & Validate</span></div><div className="lx-node n3"><b>03 / OBSERVE</b><span>Monitor & Analyze</span></div><div className="lx-node n4"><b>04 / REPORT</b><span>Evidence & Improve</span></div>
      </div>
    </section>

    <section className="lx-metrics" aria-label="Laboratory directory metrics">
      <div className="lx-metric"><FlaskConical/><div><b>{String(labs.length).padStart(2,'0')}</b><span>lab domains</span></div></div>
      <div className="lx-metric"><Layers/><div><b>{String(categories.length-1).padStart(2,'0')}</b><span>specialist categories</span></div></div>
      <div className="lx-metric"><Workflow/><div><b>03</b><span>tracks per lab</span></div></div>
      <div className="lx-metric"><ShieldCheck/><div><b>01</b><span>principle: authorized testing</span></div></div>
    </section>

    <section className="lx-directory">
      <header className="lx-directory-head"><div><small>01 / ENGINEERING LAB DIRECTORY</small><h2>Laboratory & Specialty Directory</h2><p>Select a lab to explore its engineering tracks.</p></div></header>
      <div className="lx-toolsbar">
        <label className="lx-search"><Search/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search labs or tools..." aria-label="Search laboratories"/></label>
        <div className="lx-category" role="group" aria-label="Filter by category">{categories.map(c=><button key={c} type="button" className={category===c?'active':''} aria-pressed={category===c} onClick={()=>{setCategory(c);setSelected('');setActiveBranch(null)}}>{c}</button>)}</div>
      </div>
      <p className="lx-result-count" aria-live="polite">{visible.length} of {labs.length} labs shown</p>
      <div className="lx-lab-grid">
        {visible.map(lab=>{const Icon=lab.Icon;return <button key={lab.id} type="button" className={'lx-lab-card'+(selected===lab.id?' active':'')} aria-pressed={selected===lab.id} onClick={()=>{setSelected(lab.id);openBranch('scope')}} aria-haspopup="dialog">
          <div className="lx-card-top"><i className="lx-card-icon"><Icon/></i><span className="lx-card-number">LAB / {String(labs.findIndex(x=>x.id===lab.id)+1).padStart(2,'0')}</span></div>
          <h3>{lab.name}</h3><span className="en">{lab.en}</span><p>{lab.summary}</p>
          <div className="lx-card-bottom"><span>{lab.category} · {lab.status}</span><b>Open lab profile <ArrowUpRight/></b></div>
        </button>})}
        {visible.length===0&&<div className="lx-empty">No matching results. Try another search term.</div>}
      </div>
    </section>

    {current&&selectedBranch&&<div className="lx-modal-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)closeBranch()}}>
      <section ref={modalRef} className="lx-modal" role="dialog" tabIndex={-1} aria-modal="true" aria-labelledby="lx-modal-heading">
        <header className="lx-modal-head">
          <div className="lx-modal-title"><i><CurrentIcon/></i><div><small>ENGINEERING LAB / {String(index).padStart(2,'0')}</small><h2 id="lx-modal-heading">{current.name}</h2></div></div>
          <button type="button" className="lx-modal-close" data-modal-close onClick={closeBranch} aria-label="Close dialog"><X/></button>
        </header>
        <div className="lx-modal-body">
          <p className="lx-modal-intro">{current.summary}</p>
          <div className="lx-modal-tabs" role="tablist" aria-label="Track details">
            <button type="button" role="tab" id="lx-tab-overview" aria-controls="lx-panel-overview" aria-selected={panel==='overview'} tabIndex={panel==='overview'?0:-1} className={panel==='overview'?'active':''} onClick={()=>setPanel('overview')}>Technical overview</button>
            <button type="button" role="tab" id="lx-tab-method" aria-controls="lx-panel-method" aria-selected={panel==='method'} tabIndex={panel==='method'?0:-1} className={panel==='method'?'active':''} onClick={()=>setPanel('method')}>Workflow</button>
            <button type="button" role="tab" id="lx-tab-outputs" aria-controls="lx-panel-outputs" aria-selected={panel==='outputs'} tabIndex={panel==='outputs'?0:-1} className={panel==='outputs'?'active':''} onClick={()=>setPanel('outputs')}>Deliverables & evidence</button>
          </div>
          {panel==='overview'&&<div id="lx-panel-overview" role="tabpanel" aria-labelledby="lx-tab-overview" tabIndex={0} className="lx-modal-grid">
            <article className="lx-modal-panel"><h3><TargetIcon/> Purpose & scope</h3><p>{selectedBranch.description}</p></article>
            <article className="lx-modal-panel"><h3><Server/> Track components</h3><ul className="lx-modal-list">{selectedBranch.items.map(item=><li key={item}><CheckCircle2/>{item}</li>)}</ul></article>
            <article className="lx-modal-panel"><h3><ShieldCheck/> Safety controls</h3><p>{current.safety}</p></article>
            <article className="lx-modal-panel"><h3><Wrench/> Tools & environment</h3><div className="lx-modal-chips">{current.tools.map(tool=><span key={tool}>{tool}</span>)}</div></article>
          </div>}
          {panel==='method'&&<div id="lx-panel-method" role="tabpanel" aria-labelledby="lx-tab-method" tabIndex={0} className="lx-modal-grid">
            <article className="lx-modal-panel"><h3><Workflow/> Execution sequence</h3><ul className="lx-modal-list">{current.workflow.map(step=><li key={step}><ChevronRight/>{step}</li>)}</ul></article>
            <article className="lx-modal-panel"><h3><Activity/> Operating principles</h3><ul className="lx-modal-list"><li><ShieldCheck/>Clear scope and authorization before any test.</li><li><Activity/>Repeatable steps and reviewable measurements.</li><li><FileSearch/>Conclusions are based on documented evidence.</li></ul></article>
          </div>}
          {panel==='outputs'&&<div id="lx-panel-outputs" role="tabpanel" aria-labelledby="lx-tab-outputs" tabIndex={0} className="lx-modal-grid">
            <article className="lx-modal-panel"><h3><FileSearch/> Expected technical deliverables</h3><ul className="lx-modal-list">{current.outputs.map(item=><li key={item}><CheckCircle2/>{item}</li>)}</ul></article>
            <article className="lx-modal-panel"><h3><ShieldCheck/> Track status</h3><p>{current.status}. These items describe expected outputs; they are not completed results without supporting evidence.</p></article>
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
