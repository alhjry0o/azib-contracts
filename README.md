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
