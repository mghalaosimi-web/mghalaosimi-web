# M.GH.AL Public Experience — Master Engineering Roadmap

**الحالة:** مرجع تخطيطي للمرحلة الأولى — 2026-12-21  
**الفرع:** `feat/public-experience-two-day-plan-2026-12-20`  
**PR:** [#206](https://github.com/mghalaosimi-web/mghalaosimi-web/pull/206)  
**الأساس الحالي:** `3c952ed33f12d0c468509688980e9d6fdf8e799d`  
**المالك:** صاحب المشروع؛ اعتماد الانتقال بين المراحل بقرار صريح منه.

## 1. الهدف

تطوير الواجهة العامة لـ M.GH.AL لتصبح تجربة رقمية موحدة، دقيقة المحتوى، سهلة الاستكشاف، متجاوبة، ثنائية اللغة، داعمة للوضعين الفاتح والداكن، وقابلة للصيانة. هذه خارطة هندسية تربط نتائج التدقيق بمهام قابلة للتنفيذ والاختبار؛ وليست تصريحاً بأن التصميم أو التنفيذ أو الاختبارات قد اكتملت.

## 2. النطاق والحدود

**داخل النطاق:** الصفحة الرئيسية، About، Skills، Projects وتفاصيلها، Labs، Research، Credentials، Photos، Contact، Diaries وتفاصيلها، Posts وتفاصيلها، Organizations وتفاصيلها، Institutions، Edunivora، التنقل العام، المكونات المشتركة، CSS، الأصول، البيانات العامة، الأداء، SEO، وإمكانية الوصول.

**خارج النطاق:** تطبيق الإدارة المستقل `mghal-admin` على Cloudflare Worker، نقل الاستضافة، إنشاء قواعد بيانات أو خدمات مدفوعة، إعادة إنشاء D1، تغيير الصلاحيات أو المصادقة، migrations أو تعديل مخطط البيانات، `prisma db push`، حذف الأصول الأصلية، أو نشر إنتاجي قبل بوابة الإصدار النهائية.

**حدود بيانات:** تبقى Neon PostgreSQL وواجهات API الحالية ومصادر البيانات الحالية كما هي. أي تغيير عقد API أو بيانات أو صلاحيات يحتاج قراراً منفصلاً وموافقة صريحة.

## 3. الأدلة الحالية وحدودها

- Next.js App Router موجود تحت `app/` ولا توجد شجرة `src/app/`.
- الجذر يستورد `globals.css`, `mghal-portfolio.css`, `certificates/certificate-ui.css`, `site-experience-v1.css`, `ecosystem-redesign.css`; الصفحة الرئيسية تضيف `home.css`.
- الغلاف العام يركّب `SiteHeader`, `SiteExperience`, `MobileBottomNav`.
- توجد ملفات واجهة تاريخية تحت `public/`، مع CSS/JS وHTML وأصول مستقلة؛ لا يجوز افتراض أنها غير مستخدمة.
- `/certificates` مسار توافق يحوّل إلى `/credentials` وفق التدقيق السابق.
- `/diaries` و`/posts` معلنان `force-dynamic` ويستدعيان بيانات عامة عبر طبقة API runtime.
- سكربت `build` سلسلة طويلة من audits/tests ثم `next build`؛ `typecheck` هو `tsc --noEmit` و`lint` يفوض إلى `mghal-backend`.
- PR #206 يحتوي تغييرات واجهة سابقة في `SiteHeader.tsx` و`ecosystem-redesign.css` وتعديلات سكربتات فحص؛ هذه المرحلة لا تعيد تنفيذها.
- لا يوجد في هذا التدقيق تشغيل متصفح أو قياس أداء فعلي أو استعلام مباشر إلى Neon أو تحقق من بيئة الإنتاج.

راجع [التدقيق المعماري](PUBLIC_EXPERIENCE_ARCHITECTURE_AUDIT.md)، [تدقيق الصفحات](PUBLIC_EXPERIENCE_PAGE_AUDIT.md)، و[ملكية التصميم](PUBLIC_DESIGN_SYSTEM_OWNERSHIP.md).

## 4. مبادئ ملزمة

1. الدليل من الكود قبل الافتراض؛ صنّف كل ملاحظة إلى مثبتة، أو تحتاج تشغيل، أو تحتاج قرار مالك.
2. Server Components افتراضياً؛ لا تنقل التفاعل إلى العميل إلا عند الحاجة الفعلية.
3. لا توحّد الصفحات على حساب اختلاف وظائفها أو وضوح محتواها.
4. حافظ على المسارات والروابط والبيانات والملفات الأصلية، ولا تغير canonical behavior بلا تدقيق.
5. لا تضف حقائق أو انتماءات أو شهادات أو إحصاءات غير مثبتة.
6. لا تخلط واجهة الموقع العامة بتطبيق الإدارة.
7. لا تحذف CSS أو JS أو ملفات عامة قبل إثبات عدم استخدامها.
8. لا تغيّر cache أو revalidation حتى تثبت حداثة البيانات وسلوك النشر.
9. لا تدّع نجاح فحص أو اختبار أو قياس لم ينفذ.
10. كل دفعة صغيرة، قابلة للمراجعة، ولها معايير قبول وتراجع.

## 5. دورة العمل الرسمية

| المرحلة | المخرجات | شرط الانتقال |
|---|---|---|
| 1. التخطيط والتحليل | تدقيق الكود والصفحات والبيانات والتصميم والأداء، مهام ومخاطر وقرارات وبوابات | اعتماد اكتمال الوثائق وحسم القرارات الجوهرية |
| 2. التصميم | Tokens ومكونات وقوالب وتدفقات RTL/LTR وLight/Dark ومواصفات responsive | مواصفات قابلة للتطبيق ومراجعة المالك |
| 3. التنفيذ | دفعات برمجية صغيرة وفق التبعيات، commits وتقارير | اكتمال النطاق المعتمد وعدم وجود P0/P1 تنفيذية مفتوحة |
| 4. الاختبارات | اختبارات آلية، تكامل، متصفح، بصري، وصول، أداء، أمن وSEO | جميع معايير القبول الحرجة ناجحة مع أدلة |
| 5. المراجعة والإصدار | مراجعة diff ومحتوى وأمن وروابط وبيئة نشر وتقرير جاهزية | موافقة المالك ثم إصدار إنتاجي واحد |

التفاصيل في [بوابات المراحل](PUBLIC_EXPERIENCE_PHASE_GATES.md) و[استراتيجية الاختبارات](PUBLIC_EXPERIENCE_TEST_STRATEGY.md).

## 6. ترتيب التنفيذ المعتمد مبدئياً

1. تدقيق التنقل والغلاف المشترك وحسم خريطة المسارات.
2. اعتماد ملكية Tokens والطبقات؛ المصدر الأساسي للعلامة `public/assets/design-tokens.css`، ودلالات Next في `app/mghal-portfolio.css`، و`ecosystem-redesign.css` توافق لا مصدر لوحة ألوان موازٍ.
3. توحيد primitives المشتركة مع حماية سلوك المكونات الحالية.
4. قوالب صفحات القوائم والتفاصيل والتحرير والمعرض والوثائق والنماذج.
5. Home ثم About وSkills.
6. Projects وLabs ثم Research.
7. Credentials/PDF ثم Organizations/Institutions وتصنيف Endlover.
8. Photos وDiaries وPosts.
9. Contact ثم الأصول.
10. Cache/API/DB query optimization بعد التحقق من freshness.
11. SEO وWCAG 2.2 AA ثم المراجعة الشاملة.
12. الاختبارات النهائية، المراجعة والإصدار.

هذا ترتيب مبدئي؛ لا يبدأ التنفيذ قبل اعتماد مواصفات التصميم. أي تبديل يسجل في decision log.

## 7. خطة هدف اليومين

اليومان نافذة إنجاز مكثف وليسا وعداً بإكمال كل البرمجة:
- **اليوم الأول:** تثبيت خريطة الصفحات والمكونات والملفات والـ CSS، إكمال سجل المهام والمخاطر والقرارات، حسم ملكية tokens والهيكل والتنقل.
- **اليوم الثاني:** اعتماد مواصفات التصميم وقوالب الصفحات وتفاصيل الدفعات، مراجعة التبعيات ومعايير القبول وخطة الاختبارات، وإغلاق قرارات التخطيط القابلة للحسم.
- **إذا بقي وقت:** استكمال فحص مصادر البيانات والأصول وروابط legacy بصورة أعمق.
- **وقت إضافي/تحقق خارجي:** قياس Lighthouse/Web Vitals، Browser visual review، Neon/Vercel metrics، التأكد من Endlover والوثائق/الانتماءات من مصادر موثوقة. لا تسجلها كمنجزة دون أدلة.

## 8. متابعة العمل

- كل مهمة لها ID ثابت من سجل المهام.
- الحالات: Planned, Ready, In Progress, Done, Blocked.
- لا تستخدم Done إلا مع commit ودليل تحقق يطابق معيار القبول.
- كل تغيير برمجي يجب أن يذكر IDs المتأثرة وسبب التغيير.
- لا تدمج PR ولا تنشر خلال التخطيط/التصميم/التنفيذ الجزئي.
- لا تحول PR #206 إلى Ready for Review أو تدمجه ضمن هذه المهمة.

## 9. الوثائق المرجعية

- [Architecture Audit](PUBLIC_EXPERIENCE_ARCHITECTURE_AUDIT.md)
- [Page Audit](PUBLIC_EXPERIENCE_PAGE_AUDIT.md)
- [Design Spec](PUBLIC_EXPERIENCE_DESIGN_SPEC.md)
- [Performance Plan](PUBLIC_EXPERIENCE_PERFORMANCE_PLAN.md)
- [Task Register](PUBLIC_EXPERIENCE_TASK_REGISTER.md)
- [Risk Register](PUBLIC_EXPERIENCE_RISK_REGISTER.md)
- [Test Strategy](PUBLIC_EXPERIENCE_TEST_STRATEGY.md)
- [Phase Gates](PUBLIC_EXPERIENCE_PHASE_GATES.md)
- [Decision Log](PUBLIC_EXPERIENCE_DECISION_LOG.md)
- [Existing baseline audit](PUBLIC_EXPERIENCE_BASELINE_AUDIT.md)
- [Existing two-day execution plan](PUBLIC_EXPERIENCE_TWO_DAY_EXECUTION_PLAN.md)
- [Design-system ownership map](PUBLIC_DESIGN_SYSTEM_OWNERSHIP.md)

## 10. حالة التخطيط

هذه الوثيقة تحول نتائج القراءة الساكنة إلى عقد عمل. لا تعتبر بوابة التصميم معتمدة لمجرد إنشاء الوثائق. تبقى قرارات freshness/cache، Endlover، مدى اعتماد legacy public assets، والتحقق البصري الحي نقاطاً تحتاج أدلة أو قرار مالك. لا يبدأ التصميم إلا بعد اعتماد هذه النقاط أو تسجيل قبول واعٍ لمخاطرها.


## Additional production and browser evidence

A read-only production/browser acceptance audit has also been recorded under [docs/audits/PUBLIC_EXPERIENCE_COMPREHENSIVE_AUDIT.md](audits/PUBLIC_EXPERIENCE_COMPREHENSIVE_AUDIT.md), with its [defect register](audits/PUBLIC_EXPERIENCE_DEFECT_REGISTER.md), [UX/visual findings](audits/PUBLIC_EXPERIENCE_UX_VISUAL_FINDINGS.md), [performance measurement status](audits/PUBLIC_EXPERIENCE_PERFORMANCE_RESULTS.md), and [scorecard](audits/PUBLIC_EXPERIENCE_SCORECARD.md). These reports provide additional evidence but explicitly do not issue a release sign-off or fabricated numeric score. The confirmed navigation failure and localization findings are tracked in PE-041–PE-045 below.

## Final planning consolidation

The single planning entry point is now [PUBLIC_EXPERIENCE_FINAL_MASTER_PLAN.md](PUBLIC_EXPERIENCE_FINAL_MASTER_PLAN.md), with the formal status recorded in [PUBLIC_EXPERIENCE_PLANNING_CLOSURE.md](PUBLIC_EXPERIENCE_PLANNING_CLOSURE.md). The authoritative task register contains PE-001–PE-046 (P0 9 / P1 27 / P2 10). The current reviewed HEAD is `33634570ee75131b74a1e639a2de3edb356d9f36`; latest quality CI failed at About acceptance step 37, while Projects Center verification passed. Gate 1 is not closed until the evidence and owner conditions in the closure record are satisfied.


## Endlover classification guardrail

Until a primary source supports a more specific category or relationship, present Endlover neutrally as “Organization” and omit institutional/legal/ownership claims. PE-018 remains Blocked only for a more specific classification; this safe fallback does not block unrelated planning or page work.
