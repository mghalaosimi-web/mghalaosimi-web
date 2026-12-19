-- M.GH.AL PostgreSQL migration 0021: unify skill directory and CV skill records.
BEGIN;
ALTER TABLE public.skills ADD COLUMN IF NOT EXISTS name_ar TEXT;
ALTER TABLE public.skills ADD COLUMN IF NOT EXISTS display_group TEXT;
ALTER TABLE public.skills ADD COLUMN IF NOT EXISTS display_group_ar TEXT;
ALTER TABLE public.skills ADD COLUMN IF NOT EXISTS display_group_en TEXT;
ALTER TABLE public.skills ADD COLUMN IF NOT EXISTS evidence_type TEXT;
ALTER TABLE public.skills ADD COLUMN IF NOT EXISTS source_note TEXT;
INSERT INTO public.skills(id,name,locale,category,proficiency,sort_order,is_published,name_ar,display_group,display_group_ar,display_group_en,evidence_type)
VALUES ('skill-javascript','JavaScript','en','Programming',NULL,1,1,'JavaScript','engineering','البرمجة وتطوير التطبيقات','Programming & Application Development','project'),
('skill-typescript','TypeScript','en','Programming',NULL,2,1,'TypeScript','engineering','البرمجة وتطوير التطبيقات','Programming & Application Development','project'),
('skill-python','Python','en','Programming',NULL,3,1,'Python','engineering','البرمجة وتطوير التطبيقات','Programming & Application Development','project'),
('skill-c','C#','en','Programming',NULL,4,1,'C#','engineering','البرمجة وتطوير التطبيقات','Programming & Application Development','learning'),
('skill-dart','Dart','en','Programming',NULL,5,1,'Dart','engineering','البرمجة وتطوير التطبيقات','Programming & Application Development','project'),
('skill-react','React','en','Frontend',NULL,6,1,'React','engineering','البرمجة وتطوير التطبيقات','Programming & Application Development','project'),
('skill-next-js','Next.js','en','Frontend',NULL,7,1,'Next.js','engineering','البرمجة وتطوير التطبيقات','Programming & Application Development','project'),
('skill-html','HTML','en','Frontend',NULL,8,1,'HTML','engineering','البرمجة وتطوير التطبيقات','Programming & Application Development','practice'),
('skill-css','CSS','en','Frontend',NULL,9,1,'CSS','engineering','البرمجة وتطوير التطبيقات','Programming & Application Development','practice'),
('skill-tailwind-css','Tailwind CSS','en','Frontend',NULL,10,1,'Tailwind CSS','engineering','البرمجة وتطوير التطبيقات','Programming & Application Development','practice'),
('skill-rtl-ui','RTL UI','en','Frontend',NULL,11,1,'واجهات RTL','engineering','البرمجة وتطوير التطبيقات','Programming & Application Development','practice'),
('skill-node-js','Node.js','en','Backend',NULL,12,1,'Node.js','engineering','البرمجة وتطوير التطبيقات','Programming & Application Development','project'),
('skill-rest-apis','REST APIs','en','Backend',NULL,13,1,'واجهات REST API','systems','هندسة الأنظمة وتجربة المستخدم','Systems Engineering & User Experience','practice'),
('skill-firebase','Firebase','en','Backend',NULL,14,1,'Firebase','data','قواعد البيانات وإدارة البيانات','Databases & Data Management','practice'),
('skill-supabase','Supabase','en','Backend',NULL,15,1,'Supabase','data','قواعد البيانات وإدارة البيانات','Databases & Data Management','practice'),
('skill-postgresql','PostgreSQL','en','Database',NULL,16,1,'PostgreSQL','data','قواعد البيانات وإدارة البيانات','Databases & Data Management','project'),
('skill-sqlite','SQLite','en','Database',NULL,17,1,'SQLite','data','قواعد البيانات وإدارة البيانات','Databases & Data Management','project'),
('skill-prisma','Prisma','en','Database',NULL,18,1,'Prisma','data','قواعد البيانات وإدارة البيانات','Databases & Data Management','project'),
('skill-postgis','PostGIS','en','Database',NULL,19,1,'PostGIS','data','قواعد البيانات وإدارة البيانات','Databases & Data Management','practice'),
('skill-sql','SQL','en','Database',NULL,20,1,'SQL','data','قواعد البيانات وإدارة البيانات','Databases & Data Management','practice'),
('skill-rbac','RBAC','en','Systems',NULL,21,1,'التحكم بالوصول حسب الأدوار','systems','هندسة الأنظمة وتجربة المستخدم','Systems Engineering & User Experience','practice'),
('skill-erp-systems','ERP Systems','en','Systems',NULL,22,1,'أنظمة تخطيط موارد المؤسسات','systems','هندسة الأنظمة وتجربة المستخدم','Systems Engineering & User Experience','practice'),
('skill-offline-first','Offline-First','en','Systems',NULL,23,1,'العمل دون اتصال أولاً','systems','هندسة الأنظمة وتجربة المستخدم','Systems Engineering & User Experience','practice'),
('skill-arabic-rtl','Arabic RTL','en','Systems',NULL,24,1,'واجهات عربية من اليمين إلى اليسار','systems','هندسة الأنظمة وتجربة المستخدم','Systems Engineering & User Experience','practice'),
('skill-system-design','System Design','en','Systems',NULL,25,1,'تصميم الأنظمة','systems','هندسة الأنظمة وتجربة المستخدم','Systems Engineering & User Experience','practice'),
('skill-ui-ux','UI/UX','en','Systems',NULL,26,1,'تجربة وواجهة المستخدم','systems','هندسة الأنظمة وتجربة المستخدم','Systems Engineering & User Experience','practice'),
('skill-git','Git','en','Tooling',NULL,27,1,'Git','tooling','الأدوات والبنية التحتية','Tooling & Infrastructure','practice'),
('skill-github','GitHub','en','Tooling',NULL,28,1,'GitHub','tooling','الأدوات والبنية التحتية','Tooling & Infrastructure','practice'),
('skill-docker-compose','Docker Compose','en','Tooling',NULL,29,1,'Docker Compose','tooling','الأدوات والبنية التحتية','Tooling & Infrastructure','project'),
('skill-pnpm','pnpm','en','Tooling',NULL,30,1,'pnpm','tooling','الأدوات والبنية التحتية','Tooling & Infrastructure','practice'),
('skill-turborepo','Turborepo','en','Tooling',NULL,31,1,'Turborepo','tooling','الأدوات والبنية التحتية','Tooling & Infrastructure','project'),
('skill-vercel','Vercel','en','Tooling',NULL,32,1,'Vercel','tooling','الأدوات والبنية التحتية','Tooling & Infrastructure','practice'),
('skill-render','Render','en','Tooling',NULL,33,1,'Render','tooling','الأدوات والبنية التحتية','Tooling & Infrastructure','practice'),
('skill-flutter','Flutter','en','Tooling',NULL,34,1,'Flutter','tooling','الأدوات والبنية التحتية','Tooling & Infrastructure','project'),
('skill-applied-ai','Applied AI','en','Interests',NULL,35,1,'الذكاء الاصطناعي التطبيقي','interests','مجالات الاهتمام والتوسع','Areas of Interest & Continuous Learning','learning'),
('skill-rag','RAG','en','Interests',NULL,36,1,'الاسترجاع المعزز بالتوليد','interests','مجالات الاهتمام والتوسع','Areas of Interest & Continuous Learning','learning'),
('skill-cybersecurity-fundamentals','Cybersecurity Fundamentals','en','Interests',NULL,37,1,'أساسيات الأمن السيبراني','interests','مجالات الاهتمام والتوسع','Areas of Interest & Continuous Learning','learning'),
('skill-software-testing','Software Testing','en','Interests',NULL,38,1,'اختبار البرمجيات','interests','مجالات الاهتمام والتوسع','Areas of Interest & Continuous Learning','practice'),
('skill-secure-development','Secure Development','en','Interests',NULL,39,1,'التطوير الآمن','interests','مجالات الاهتمام والتوسع','Areas of Interest & Continuous Learning','learning')
ON CONFLICT(name,locale) DO UPDATE SET category=EXCLUDED.category,name_ar=EXCLUDED.name_ar,display_group=EXCLUDED.display_group,display_group_ar=EXCLUDED.display_group_ar,display_group_en=EXCLUDED.display_group_en,evidence_type=EXCLUDED.evidence_type,sort_order=EXCLUDED.sort_order,is_published=1;
INSERT INTO public._mghal_migrations(id,checksum) VALUES ('0021_unified_skill_catalog','postgres-unified-skill-catalog-v1-2026-12-18') ON CONFLICT(id) DO NOTHING;
COMMIT;