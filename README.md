# azib-contracts

العقود المشتركة **النقية** لمبادرة «عازب | AZIB» — يستهلكها `azib-admin` و`azib-mobile`.

> **لا React · لا React Native · لا Expo · لا Supabase · لا IO · لا حالة عامة متغيرة.**
> الخارجي المسموح: **`zod`** (مخططات) و**`vitest`** (اختبارات) فقط. كل استيراد داخل `src` **نسبي**.

---

## الحالة

**AD03 مغلقة (2026-12-09)** · الإصدار **`v0.1.0`** (الوسم يضعه المالك).
**43 ملف اختبار / 329 اختباراً** · `lint` (فاحص الحدود) · `typecheck` · `build` · **بوابة تغطية على الحرج في CI**.

| المسار | المحتوى |
|---|---|
| `src/errors.ts` · `src/result.ts` | `AppError` · `Result` (منقولان حرفياً من Mobile) |
| `src/enums/` | المحاور الثلاثة (11/3/5) · جداول الانتقال · الثوابت · هجرة الـ13 · عرض مقدّم الطلب · فئات التبرع · اشتقاق محور الصرف · مفردات التمويل |
| `src/state-machines/` | آلة الطلب الموحدة (31 انتقالاً) · الصرف · التبرع · الحراس المالية + **9 آلات نطاق** |
| `src/eligibility/` | محرك الأهلية الاستشاري + القواعد المنسوخة (**المصنع النقي فقط**) |
| `src/cost-sharing/` | Largest Remainder · تقسيم التكاليف · أثر الانسحاب · الاكتشاف + `sizeBucket` |
| `src/budget/` | محرك الميزانية · الادخار · السيناريوهات · المقارنة · التصنيفات |
| `src/schemas/` | **20 مخططاً مشتركاً** + **14 مخطط إدارة** (`Admin`-مسبوقة) |
| `src/tokens/` | ألوان/مسافات/زوايا/typography/motion/shadows **بيانات فقط** + تباين WCAG |
| `src/privacy/` | إخفاء الأعداد الصغيرة (**الحد 10** مؤقت موسوم) |
| `src/search/` | التطبيع العربي النقي + خريطة فهارس |
| `src/permissions/` | **17 وحدة · 12 دوراً · 10 صلاحيات حساسة مستقلة** |
| `src/sod/` | Maker≠Checker · Auditor حصري · قاعدة الشخصين · COI — **بلا مسار تجاوز** |
| `src/dto/` | `AllowedActions` · `Page` · `ReasonRequired` · سجلا التخصيص والصرف |
| `src/types/` | أنواع نقية بلا تنفيذ |

---

## التغطية الفعلية (بتقرير المالك — بلا تجميل)

| المسار | % Stmts | % Branch | % Funcs | % Lines | العتبة |
|---|---|---|---|---|---|
| **`src/permissions`** | **100** | **100** | **100** | **100** | ✅ ≥90 |
| **`src/sod`** | 96.66 | **90.62** | 100 | 96.15 | ✅ ≥90 |
| **`src/state-machines`** | 97.38 | **94.73** | 98.33 | 98.68 | ✅ ≥90 |
| `All files` | 93.1 | **88.65** | 92.41 | 94.15 | **لا عتبة عامة مضبوطة** |

**العام 88.65% فرعاً تحت 90 وليس فشلاً** — العتبات على الحرج فقط.
**⚠️ هشاشة:** هامش `sod` فرعاً **+0.62 فقط** ⇒ أي فرع جديد بلا اختبار يُسقط البوابة.

---

## الاستهلاك

```bash
npm install github:<org>/azib-contracts#v0.1.0
```

`prepare` يبني `dist` عند التثبيت من Git. الحد الأدنى لـNode معلن في `engines` بـ`package.json`.

```ts
import { APPLICATION_STATUSES, migrateLegacyApplicationState } from 'azib-contracts';
import { allowedActions, permissionsForRoles, evaluateSod } from 'azib-contracts';
import { canDisbursementTransition } from 'azib-contracts/state-machines';
import { DISBURSEMENT_STATUSES } from 'azib-contracts/enums'; // محور الإدارة (5)
```

### خريطة المسارات الفرعية (`exports`)

`.` · `./errors` · `./result` · `./enums` · `./state-machines` · `./privacy` · `./search` · `./types` · `./schemas` · `./tokens` · `./eligibility` · `./cost-sharing` · `./budget` · `./state-machines/{partners,souk,jobs,volunteers,weddings}`

**`permissions` · `sod` · `dto` · مخططات الإدارة تُستهلك من الجذر** — لا مسارات فرعية لها بعد (بند مفتوح).

---

## 🔴 تصادمات الأسماء المعلَنة الثلاثة

**لا قيمة حالة أُعيدت تسميتها في أي مكان.** التصادم يُحلّ بالاستعارة على الجذر، والمسار الفرعي يعطي الأسماء الأصلية.

| # | التصادم | الحل على الجذر |
|---|---|---|
| 1 | محور الصرف الإداري (5) ↔ آلة الصرف العاملة (6): `DISBURSEMENT_STATUSES` · `DISBURSEMENT_TRANSITIONS` · `canDisbursementTransition` · `isDisbursementTerminal` | الآلة بأسمائها الأصلية · المحور بـ**`ADMIN_*` / `AdminDisbursementStatus`** |
| 2 | محور الطلب الموحّد ↔ آلة تقديم الوظائف: `APPLICATION_STATUSES` · `APPLICATION_TRANSITIONS` · `canApplicationTransition` · `nextApplicationStatuses` · `isApplicationTerminal` · `ApplicationTransition` | المحور بأسمائه الأصلية · آلة الوظائف بـ**`JOB_APPLICATION_*` / `JobApplication*`** |
| 3 | مخططات الإدارة ↔ المخططات المشتركة (`ProgramSchema` وأمثاله) | **كل مخططات الإدارة `Admin`-مسبوقة** (`AdminProgramSchema` …) |

**`AllowedActions` نوع من `dto` فقط** — أُزيلت إعادة تصديره من `state-machines` لأنها كانت تصادم تحت `export *`.

---

## الصلاحيات وفصل المهام

- **17 وحدة · 12 دوراً · 10 صلاحيات حساسة مستقلة** — كل معرّف من `catalog.ts`، **بلا تكرار نصي**.
- **`assist.application.reopen` صلاحية صريحة** ليست في الحساسات العشر، لكنها **مستثناة من المنح الأساسي** ⇒ لا يرثها كل مراجع.
- **`super_admin` لا يحمل `assist.decision.cast_vote` ولا `fin.disbursement.approve`** ⇒ الفصل البنيوي لا يُطوى بحساب واحد.
- **`auditor` قراءة فقط** — **لا `audit.entry.append`**؛ التدقيق يُكتب من الخادم.
- **`assistance_reviewer`** يحمل `assist.pii.reveal` صراحةً · **`operations_manager`** يحمل `report.export.sensitive.approve` صراحةً، **وقاعدة الشخصين تبقى مفروضة بـSoD**.
- **SoD لا مسار تجاوز فيه** — ولا لـ`super_admin` ولا لجلسة مرفوعة (JIT).
- **`allowedActions` نقية fail-closed:** أي invariant غير فارغ ⇒ **قراءة فقط**. **لا قرار ولا نقاط ولا حكم أخلاقي.**
- **`allocated`/`disbursed` ليسا حالتَي تبرع** — سجلان منفصلان، ومرفوضان كحالة تبرع ومُختبَران.

**خرائط الأدوار وحالات سجل التخصيص افتراضية بنيوية لا سياسة معتمدة.** النصاب/الأغلبية/العتبات **غائبة عمداً** بانتظار قرار المالك.

---

## ما استُبعد ولماذا

| المستبعد | السبب |
|---|---|
| `rules-source` الحالة العامة (`activeSource/get/set/reset`) + اختبار «swappable» | **لا حالة عامة في الحزمة** — نُقل `createStaticRulesSource` فقط |
| `config/limits` سقوف المجموعة المؤقتة | سياسة لا عقد — نُقل `sizeBucket` فقط |
| `theme/{themes/dark,ThemeProvider,useTheme}` | React |
| `schemas/{auth,security,profile-form}` + اختباراتها | بأمر المالك (خاصة بالهاتف) |
| نوع `ViewStyle` في `shadows` | RN — **البيانات حرفية** |
| `src/__fixtures__/**` من `dist` | بذرة اختبار لا تُشحن |
| تأكيدات i18n (round-trip + مفاتيح العرض) | تعتمد `@/i18n` ⇒ **10 اختبارات تبقى Mobile** |

---

## التطوير

```bash
npm install
npm run lint            # فاحص الحدود
npm run typecheck
npm test
npm run test:coverage   # عتبات الحرج ≥90%
npm run build           # tsc + امتدادات .js في dist فقط
```

**لا ESLint/Prettier هنا:** الملفات المنسوخة **حرفية**، وإعادة تشكيلها تكسر الحرفية. الجودة = **فاحص الحدود + typecheck + الاختبارات + بوابة التغطية**.
**السكربتات `.mjs` بـESM** لأن المشغّل **Vitest** لا Jest — `jest-runtime` يرفض `require()` لـESM، وVitest يستوردها أصلاً.

---

## قيود صادقة

- **فجوة تغطية أساس الحزمة:** `src/errors.ts` **36% عبارات / 12% فرع** و`src/result.ts` **7.69% / 0% فرع** — اختباراهما في Mobile لم يُنقلا. **خارج الحرج ⇒ ليس حاجزاً**، لكنه فجوة حقيقية.
- **وحدات Tokens البيانية غير مُمارَسة** (`motion/radius/shadows/spacing/typography/tokens` عند 0% أسطر) ⇒ `src/tokens` **66.66% عبارات / 65.51% أسطر**.
- `schemas/common.ts` **80% عبارات / 0% دوال** — `PagedResultSchema` بلا مستدعٍ.
- `applicant-view.ts` **66.66% أسطر** · `donation-display.ts` **50% دوال** — نتيجة معلَنة لفصل تأكيدات i18n، و`donationDisplayKey` بلا مستهلك.
- **براميل النطاق المسماة** (`jobs/partners/souk/volunteers/weddings.ts`) عند **0%** — إعادة تصدير محضة؛ نمط الاستثناء يستثني `index.ts` فقط.
- **ملفات الأنواع فقط** عند 0% — **متوقّع**: لا كود تنفيذي.
- **`sizeBucket` غير مُصدَّر من برميل `cost-sharing`** — متاح بمساره.
- **ازدواج مؤقت معلن:** كل المنقول موجود في Mobile أيضاً حتى **M2b**.
- **`isolate:false` لم تُطبَّق** — ملاحظة أداء اختيارية.

---

> مستودع عام: **لا أسرار ولا بيانات شخصية حقيقية**.
