# Changelog

كل تغيير مؤثر في العقد يُسجَّل هنا. **Semver:** تغيير أسماء/قيم الحالات أو حذف تصدير ⇒ **major**.

## [0.1.0] — AD03 (2026-12-09)

**43 ملف اختبار / 329 اختباراً** · فاحص الحدود · typecheck · build · **بوابة تغطية على الحرج في CI**.

### AD03.1 — النواة (13 ملفاً / 96 اختباراً)
- تهيئة الحزمة: **ESM + `exports` map** · TypeScript strict (`noUncheckedIndexedAccess`) · **Vitest globals** · CI بصلاحيات دنيا · `release.yml` يرفق `dist` بالوسم.
- **نسخ حرفي لـ`src/contracts` من `azib-mobile`: 20 مصدراً + 10 ملفات اختبار.**
  - `errors` · `result`
  - `enums`: المحاور الثلاثة (11/3/5) · 31 انتقالاً · الثوابت عبر المحاور · هجرة الـ13 · `toApplicantView` · فئات التبرع · اشتقاق محور الصرف
  - `state-machines`: آلة الطلب الموحدة · الصرف · التبرع · الحراس المالية
  - `privacy`: إخفاء الأعداد الصغيرة (**الحد 10**)
  - `search`: التطبيع العربي النقي
- `scripts/check-boundary.mjs` مربوط بـ`lint` ومُختبَر · `scripts/build.mjs` يضيف امتدادات `.js` **في `dist` فقط**.
- **تحويل Jest→Vitest إعدادي فقط** — لا استعمال `jest.*` في أي اختبار منقول ⇒ **صفر تعديل على أي تأكيد**.

### AD03.2 — المفردات والآلات والمحركات (34 ملفاً / 272 اختباراً · +21/+176)
- **المفردات والأنواع أولاً:** `src/types/{domain,application,index}.ts` مستخرجة من عقود المستودعات ⇒ الآلات تستوردها نسبياً.
- **9 آلات نطاق منقولة:** partners (partner/offer) · souk (item/request) · jobs (job/application) · volunteers (task) · weddings (group/approvals).
- **3 محركات (17 ملفاً):** الأهلية الاستشارية · تقسيم التكاليف/الانسحاب/الاكتشاف · الميزانية/الادخار/السيناريوهات/المقارنة.
- **20 مخططاً مشتركاً** (`auth`/`security`/`profile-form` مستبعدة بأمر المالك) · برميل صريح بمقارنة قبل/بعد.
- **Tokens بيانات فقط** + `contrast` واختبار الـ17 زوجاً · `shadows` فقد نوع `ViewStyle` والبيانات حرفية.
- **`rules-source` مصنع نقي فقط** · `sizeBucket` محلي · البذرة fixture خارج `dist`.
- **`zod` مثبّت بأمر فعلي** · سكربت نسخ/تحديث واحد بإعادة كتابة استيراد **مُدرَجة للمراجعة** (73 ملفاً منسوخاً · 20 اختباراً منقولاً).

### AD03.3 — الإضافات الإدارية والتغطية (43 ملفاً / 329 اختباراً · +9/+57)
- **`permissions`:** كتالوج `module.resource.action` لـ**17 وحدة** · **12 دوراً** · **10 صلاحيات حساسة مستقلة** · دوال نقية بلا تكرار نصي.
- **`sod`:** القواعد كبيانات + `evaluate` نقي — Maker≠Checker · Auditor حصري · قاعدة الشخصين · COI self/related · **لا مسار تجاوز**.
- **`dto`:** `AllowedActions` · `Page` · `ReasonRequired` · سجلا التخصيص والصرف.
- **`allowedActions`** نقية fail-closed · إعادة الفتح بصلاحية صريحة · **لا قرار ولا نقاط**.
- **14 مخطط إدارة** كلها `Admin`-مسبوقة · **`allocated`/`disbursed` مرفوضان كحالة تبرع ومُختبَران**.
- **`test:coverage`** + عتبات على الحرج + **خطوة `Coverage gate` في `ci.yml`** بعد Unit tests.

### Fixed (سبعة إصلاحات في AD03.3)
1. **`vitest.config.ts`:** أُزيل `plugins: [react()]` واستيراد `@vitejs/plugin-react` — **لم يكن موروثاً من AD03.1** كما ادّعى النموذج؛ الحزمة نقية بلا React. الإعداد الآن Vitest + coverage فقط.
2. **`state-machines/index.ts`:** حُذفت إعادة تصدير `AllowedActions` (TS2308) — النوع من `dto` فقط.
3. **`permissions/catalog.ts`:** `assist.application.reopen` **مستثنى من المنح الأساسي** صراحةً (ليس في الحساسات العشر) — الحساسات لم تتغيّر.
4. **`permissions/roles.ts`:** `assist.pii.reveal` أُضيف للمراجع · `report.export.sensitive.approve` أُضيف لمدير التشغيل · **`audit.entry.append` حُذف من `auditor`** (قراءة فقط).
5. **`permissions/__tests__/roles.test.ts`:** تأكيد Auditor صار read/list فقط + نفي `append`.
6. **`dto/records.ts`:** الاستيراد من `../enums/disbursement` باسمه الأصلي `DisbursementStatus` (TS2724) — `FinanceDisbursementStatus` مستعار في البرميل فقط.
7. **🔴 بوابة التغطية:** `parsePermission` كان يحوي **فروعاً ميتة** (`?? ''` لا تُنفَّذ أبداً بعد `isPermission`) ⇒ استُبدل بجدول مشتقّ من `SPEC`. **السلوك مطابق لكل مدخل ممكن · لا عتبة خُفضت ولا تأكيد حُذف.**

### Coverage (فعلي — بلا تجميل)
| المسار | Stmts | Branch | Funcs | Lines |
|---|---|---|---|---|
| `src/permissions` | 100 | **100** | 100 | 100 |
| `src/sod` | 96.66 | **90.62** | 100 | 96.15 |
| `src/state-machines` | 97.38 | **94.73** | 98.33 | 98.68 |
| `All files` | 93.1 | **88.65** | 92.41 | 94.15 |

**لا عتبة عامة.** العام 88.65% فرعاً **ليس فشلاً**. **هامش `sod` +0.62 فقط** ⇒ هشاشة معلَنة.

### Notes / Open
- **`azib-mobile` لم يُمسّ**؛ الحذف في **M2b** ⇒ ازدواج مؤقت معلن.
- **10 اختبارات تبقى Mobile** (9 من AD03.1 + 1 من rules).
- **فجوة أساس الحزمة:** `errors.ts` 36%/12% · `result.ts` 7.69%/0% — اختباراهما لم يُنقلا.
- **Tokens البيانية 0% أسطر** ⇒ `src/tokens` 66.66%/65.51% · `schemas/common.ts` 80%/0% دوال · `applicant-view` 66.66% أسطر · `donation-display` 50% دوال · براميل النطاق 0% · ملفات الأنواع 0% (متوقّع).
- **`permissions`/`sod`/`dto`/مخططات الإدارة بلا مسارات فرعية في `exports`** — تُستهلك من الجذر.
- **تصادمات الأسماء الثلاثة** محلولة بالاستعارة على الجذر؛ **لا قيمة حالة أُعيدت تسميتها**.
- **خرائط الأدوار افتراضية بنيوية**؛ النصاب/الأغلبية/العتبات غائبة عمداً بانتظار المالك.
