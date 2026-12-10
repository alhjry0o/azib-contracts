# azib-contracts

العقود المشتركة النقية لمبادرة **عازب | AZIB** — يستهلكها `azib-admin` و`azib-mobile`.

> **لا React · لا React Native · لا Expo · لا Supabase · لا IO · لا حالة عامة.**
>External مسموح: **`zod`** (مخططات) و**`vitest`** (اختبارات) فقط.

---

## الحالة

**AD03.1** — نواة `src/contracts` من `azib-mobile` منسوخة **حرفياً**.
**13 ملف اختبار / 96 اختباراً** · `lint` (فاحص الحدود) · `typecheck` · `build` · dist ESM قابل للاستيراد من Node.

| المجلد | المحتوى |
|---|---|
| `src/errors.ts` · `src/result.ts` | `AppError` · `Result` |
| `src/enums/` | المحاور الثلاثة · الهجرة · عرض مقدّم الطلب · فئات التبرع · اشتقاق محور الصرف |
| `src/state-machines/` | آلة الطلب الموحدة · الصرف · التبرع · الحراس المالية |
| `src/privacy/` | إخفاء الأعداد الصغيرة (**الحد 10** — مؤقت موسوم) |
| `src/search/` | التطبيع العربي النقي + خريطة فهارس |

**قادم في AD03.2/3:** `schemas` · `eligibility` · `cost-sharing` · `budget` · `tokens` · `permissions` · `sod` · `dto`.

---

## الاستهلاك

```bash
npm install github:<org>/azib-contracts#v0.1.0
```

`prepare` يبني `dist` عند التثبيت من Git. الاستيراد:

```ts
import { APPLICATION_STATUSES, migrateLegacyApplicationState } from 'azib-contracts';
import { canDisbursementTransition } from 'azib-contracts/state-machines';
import { DISBURSEMENT_STATUSES } from 'azib-contracts/enums'; // محور الإدارة (5)
```

### 🔴 تصادم أسماء معلن

أربعة أسماء مشتركة بين **محور الصرف الإداري (5 قيم)** و**آلة الصرف العاملة (6 قيم)**:
`DISBURSEMENT_STATUSES` · `DISBURSEMENT_TRANSITIONS` · `canDisbursementTransition` · `isDisbursementTerminal`.

- من **الجذر**: أسماء الآلة أصلية، ومحور الإدارة بـ`ADMIN_*` / `AdminDisbursementStatus`.
- من **المسار الفرعي**: الأسماء الأصلية على الطرفين.

**لا قيمة حالة أُعيدت تسميتها.** أي تغيير في أسماء الحالات يستلزم **إصداراً رئيسياً + ADR**.

---

## الإصدار والترقية

- **Semver.** تغيير أسماء/قيم الحالات أو حذف تصدير ⇒ **major**.
- إضافة تصدير أو حقل اختياري ⇒ **minor**. إصلاح بلا تغيير عقد ⇒ **patch**.
- الوسم `vX.Y.Z` يُطلق `release.yml`: فحوص كاملة ثم بناء `dist` وإرفاقه بالوسم.
- `CHANGELOG.md` يُحدَّث مع كل وسم.

---

## التطوير

```bash
bash scripts/copy-from-mobile.sh ../azib-mobile   # نسخ حرفي (لا يكتب في Mobile)
npm install
npm run lint       # فاحص الحدود
npm run typecheck
npm test
npm run build      # tsc + إضافة امتدادات .js في dist فقط
```

**لا ESLint/Prettier هنا:** الملفات المنسوخة **حرفية**، وإعادة تشكيلها كانت ستكسر الحرفية. بوابة الجودة هي **فاحص الحدود + typecheck + الاختبارات**.

---

## قيود صادقة

- **`azib-mobile` لم يُمسّ في AD03.** الملفات المنقولة **ما زالت موجودة هناك**؛ حذفها في **M2b**. ⇒ ازدواج مؤقت معلن.
- **4 اختبارات تبقى في Mobile** لأنها تعتمد `@/i18n` أو أنواع المستودعات (جدول الأعداد في تقرير AD03.1).
- **`zod` غير مثبّت بعد** — لا وحدة حالية تستورده؛ يُثبَّت في AD03.2.
- **`rules-source.ts` لم يُنقل** (حالة عامة متغيرة) — يُستخرج مصنعه النقي في AD03.2.
- **`dist` يُبنى ولا يُلتزم في Git**؛ `prepare` يبنيه عند التثبيت.

---

> مستودع عام: **لا أسرار ولا بيانات شخصية حقيقية**.
