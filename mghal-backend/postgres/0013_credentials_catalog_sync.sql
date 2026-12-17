-- M.GH.AL PostgreSQL migration 0013: reconcile credentials catalog to 33 verified records.
-- Additive and idempotent. Preserve all existing certificates and skills.
BEGIN;

-- Prevent duplicate issuer credential identifiers while allowing NULL for records
-- whose issuer does not publish a separate identifier.
CREATE UNIQUE INDEX IF NOT EXISTS idx_certificates_credential_id_unique
  ON public.certificates (credential_id)
  WHERE credential_id IS NOT NULL;

INSERT INTO public.certificates
  (id, slug, title, issuer, category, credential_id, issued_at, expires_at,
   verification_url, image_media_id, pdf_media_id, qr_url, description,
   is_published, sort_order)
VALUES
  ('cert-27', 'cisco-15', 'Ethical Hacker', 'Cisco Networking Academy', 'Cisco Networking Academy',
   '3d00128b-2e0e-4c9a-9ac5-a0372aa75433', '2026-12-04', NULL,
   'https://www.credly.com/badges/3d00128b-2e0e-4c9a-9ac5-a0372aa75433/public_url',
   NULL, NULL, NULL,
   'إكمال مقرر Ethical Hacker من Cisco. Issuer badge description covers legal and compliance requirements, vulnerability assessment scoping and execution, reporting findings, and mitigation recommendations.',
   1, 27),
  ('cert-28', 'cisco-16', 'Introduction to Cybersecurity', 'Cisco Networking Academy', 'Cisco Networking Academy',
   '978ff13b-cf54-4e5a-8a33-19c7343c3adc', '2026-12-04', NULL,
   'https://www.credly.com/badges/978ff13b-cf54-4e5a-8a33-19c7343c3adc/public_url',
   NULL, NULL, NULL,
   'إكمال مقرر Introduction to Cybersecurity من Cisco. Covers introductory cybersecurity knowledge, the impact of digital threats, vulnerabilities, threat detection and defense.',
   1, 28),
  ('cert-29', 'emc-06', 'من الفكرة إلى النموذج الأولي باستخدام Vibe Coding', 'Master EMC · Shiraa 2026', 'EMC Shiraa Workshop',
   'SHR-2026-WS06-0183', '2026-11-12', NULL,
   'https://forms.edumc.nl/verify/SHR-2026-WS06-0183',
   NULL, NULL, NULL,
   'شهادة إتمام ورشة من الفكرة إلى النموذج الأولي باستخدام Vibe Coding. المدرب: م. أحمد طاهر طاهر. الدرجة: 20/20. تاريخ العرض في المنصة: 14 نوفمبر 2026. A Shiraa 2026 workshop on using Vibe Coding to turn ideas and requirements into testable prototypes.',
   1, 29),
  ('cert-30', 'emc-07', 'الذكاء الاصطناعي في الأمن السيبراني', 'Master EMC · Shiraa 2026', 'EMC Shiraa Workshop',
   'SHR-2026-WS07-0150', '2026-11-13', NULL,
   'https://forms.edumc.nl/verify/SHR-2026-WS07-0150',
   NULL, NULL, NULL,
   'شهادة إتمام ورشة الذكاء الاصطناعي في الأمن السيبراني. المدرب: د. سليمان عوّض علي المعيلي. الدرجة: 20/20. تاريخ العرض في المنصة: 14 نوفمبر 2026. A Shiraa 2026 workshop on AI applications that support cybersecurity, threat analysis and detection of unusual activity.',
   1, 30),
  ('cert-31', 'emc-08', 'مدخل إلى مبيعات 360', 'Master EMC · Shiraa 2026', 'EMC Shiraa Workshop',
   'SHR-2026-WS08-0401', '2026-11-14', NULL,
   'https://forms.edumc.nl/verify/SHR-2026-WS08-0401',
   NULL, NULL, NULL,
   'شهادة إتمام ورشة مدخل إلى مبيعات 360. المدرب: أ. عبد الرحمن بن غانم. الدرجة: 20/20. تاريخ العرض في المنصة: 16 نوفمبر 2026. A Shiraa 2026 workshop on the full sales process, customer needs and value proposition.',
   1, 31),
  ('cert-32', 'emc-09', 'الربح عبر الإنترنت باستخدام الذكاء الاصطناعي', 'Master EMC · Shiraa 2026', 'EMC Shiraa Workshop',
   'SHR-2026-WS09-0079', '2026-11-16', NULL,
   'https://forms.edumc.nl/verify/SHR-2026-WS09-0079',
   NULL, NULL, NULL,
   'شهادة إتمام ورشة الربح عبر الإنترنت باستخدام الذكاء الاصطناعي. المدرب: أ. أحمد بن بصري. الدرجة: 20/20. تاريخ العرض في المنصة: 20 نوفمبر 2026. A Shiraa 2026 workshop exploring AI tools in digital services, productivity and online business opportunities.',
   1, 32),
  ('cert-33', 'emc-10', 'شهادة إتمام هاكاثون شِراع 2026', 'Master EMC · Shiraa 2026', 'EMC Shiraa Hackathon Completion',
   'SHR-2026-HK-0144', NULL, NULL,
   'https://forms.edumc.nl/verify/SHR-2026-HK-0144',
   NULL, NULL, NULL,
   'شهادة إتمام هاكاثون شِراع 2026؛ تاريخ العرض في المنصة 16 ديسمبر 2026، ولم يظهر تاريخ إصدار مستقل في ملف PDF. شارك Mohammed Ghaleb Alaosimi ضمن فريق بوصلة الذكاء (AI Compass) في مشروع شِفاء AI (Shifa AI)، بطاقة المعرض 062. نقاط الفريق 893، ترتيب الفريق داخل المساحة 24، وترتيب المشروع العام 84/267، والتسليمات 13/13. هذه مؤشرات منفصلة وليست جائزة أو ادعاءً بالتحقق السريري.',
   1, 33)
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  issuer = EXCLUDED.issuer,
  category = EXCLUDED.category,
  credential_id = EXCLUDED.credential_id,
  issued_at = EXCLUDED.issued_at,
  expires_at = EXCLUDED.expires_at,
  verification_url = EXCLUDED.verification_url,
  description = EXCLUDED.description,
  is_published = EXCLUDED.is_published,
  sort_order = EXCLUDED.sort_order,
  updated_at = to_char((CURRENT_TIMESTAMP AT TIME ZONE 'UTC'), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"');

INSERT INTO public._mghal_migrations (id, checksum)
VALUES ('0013_credentials_catalog_sync', 'postgres-credentials-catalog-sync-v1-2026-12-17')
ON CONFLICT (id) DO NOTHING;

COMMIT;
