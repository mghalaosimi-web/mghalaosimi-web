-- M.GH.AL PostgreSQL migration 0019: localized portfolio labels and status copy.
BEGIN;
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS label_ar TEXT;
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS label_en TEXT;
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS status_label_ar TEXT;
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS status_label_en TEXT;
UPDATE public.projects AS p SET label_ar=v.label_ar,label_en=COALESCE(v.label_en,p.category),status_label_ar=v.status_ar,status_label_en=v.status_en
FROM (VALUES ('waynah','منصة الاستكشاف الجغرافي المحلي في اليمن',NULL,'قيد التطوير · الإصدار الموثق v0.12.0','In development · documented version v0.12.0'),
('debwan-live','منصة البث التلفزيوني والفيديو حسب الطلب',NULL,'جاهز تشغيلياً وفق تأكيد المالك والمستخدمين · الإصدار الموثق 2.4.0','Operationally ready per owner and user confirmation · documented version 2.4.0'),
('yemen-ai','منصة الذكاء الاصطناعي والبحث المعرفي',NULL,'قيد التطوير · موعد التسليم المستهدف 10 أكتوبر 2027','In development · target delivery October 10, 2027'),
('mghal-content-os','استوديو صناعة المحتوى العربي بالذكاء الاصطناعي',NULL,'جاهز · مهام بسيطة متبقية وفق تأكيد المالك','Ready · minor tasks remaining per owner confirmation'),
('humanity-system','منصة داخلية لإدارة العمليات المؤسسية',NULL,'نظام مستخدم داخلياً وفق README · المستودع للتوثيق التقني','Used internally per README · repository provided for technical documentation'),
('mghal-digital-os','مساحة تشغيل رقمية للمشاريع والمهام والمعرفة',NULL,'مرحلة تأسيس وقيد التطوير · غير معتمد كجاهز للإنتاج','Foundation and in development · not declared production-ready'),
('nasr-market-pro','نظام ERP لإدارة السوبرماركت',NULL,'قيد التطوير · تحويل النطاق إلى ERP سوبرماركت','In development · converting the scope into a supermarket ERP'),
('focusflow','فكرة مستقبلية لتطبيق الإنتاجية والتركيز',NULL,'فكرة مستقبلية · بدء التنفيذ المخطط 13 سبتمبر 2027','Future concept · implementation planned to begin September 13, 2027'),
('mghal-digital-automation','أتمتة المحتوى وسير النشر الرقمي',NULL,'قاعدة Postiz مفتوحة المصدر · إعادة الهيكلة والتخصيص ضمن خطة التطوير','Postiz open-source foundation · restructuring and customization planned'),
('abdulmalik-erp','إدارة صيانة الهواتف ونقاط البيع',NULL,'الإصدار الموثق 1.0.4 · التشغيل الفعلي غير مؤكد من README وحده','Documented version 1.0.4 · live operation is not established by the README alone'),
('abdulmalik-store-pro','نظام ERP لمتاجر الهواتف والصيانة',NULL,'قيد التطوير · Windows x64 هو هدف الإصدار','In development · Windows x64 release target'),
('abdulmalik-store-management','نظام مكتبي تجريبي لإدارة المتاجر',NULL,'نسخة أولية تجريبية · غير جاهز للإنتاج','Initial experimental version · not production-ready'),
('alnasr-supermarket-erp','منصة إدارة السوبرماركت والتجزئة',NULL,'مرحلة تقييم وتأسيس · غير جاهز للإنتاج وفق README','Foundation evaluation · not production-ready per README'),
('procurax-enterprise','منصة المشتريات المؤسسية ودورة Source-to-Pay',NULL,'الأساس التقني الموثق OpenS2P v0.7.0 · جاهزية الإنتاج تحتاج تحققاً','Documented OpenS2P v0.7.0 technical foundation · production readiness requires validation'),
('almanar-college-portal','بوابة كلية المنار الأكاديمية',NULL,'تنفيذ موثق في المستودع · جاهزية النشر تتطلب اختبار البيئة والقبول','Implementation documented · deployment readiness requires environment and acceptance testing'),
('yemen-universities-student-system','منصة إدارة الطلاب والعمليات الجامعية',NULL,'قيد التطوير · أساس النظام الأكاديمي موثق','In development · academic system foundation documented'),
('campusos','تطبيق المرافق الأكاديمي للطالب',NULL,'مشروع مشترك · نطاق التطبيق موثق في README','Collaborative project · application scope documented in README'),
('ciphersphere','مختبر تعليمي للتشفير التطبيقي',NULL,'مشروع تعليمي · تفاصيل الواجهة والبنية موثقة في README','Educational project · interface and architecture documented in README'),
('academicos','نظام إدارة الجداول الأكاديمية',NULL,'مستودع مستقل · README يصف Manar Schedule System','Separate repository · README describes Manar Schedule System')) AS v(slug,label_ar,label_en,status_ar,status_en)
WHERE p.slug=v.slug;
INSERT INTO public._mghal_migrations(id,checksum)
VALUES ('0019_project_localized_display_copy','postgres-project-localized-display-copy-v1-2026-12-18')
ON CONFLICT(id) DO NOTHING;
COMMIT;