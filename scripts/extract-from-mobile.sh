#!/usr/bin/env bash
# AD03.2 — copy + MECHANICAL import-path rewrite only. Never writes to Mobile.
# Every substitution is listed here for audit. No logic, no assertion is touched.
set -euo pipefail

M="${1:-${MOBILE_ROOT:-../azib-mobile}}"
[ -d "$M/src/contracts" ] || { echo "Mobile not found at $M" >&2; exit 1; }

# ---- rewrite rules -------------------------------------------------------
# depth 1 (src/<dir>/file.ts)  -> prefix ../
rewrite1() {
  sed -E -i \
    -e "s#@/core/errors#../errors#g" \
    -e "s#@/core/result#../result#g" \
    -e "s#@/repositories/contracts/application#../types/application#g" \
    -e "s#@/repositories/contracts/souk-request#../types/domain#g" \
    -e "s#@/repositories/contracts/job-application#../types/domain#g" \
    -e "s#@/repositories/contracts/wedding-budget#../types/domain#g" \
    -e "s#@/repositories/contracts/(partner|offer|souk|job|volunteer-task|wedding|budget-plan)#../types/domain#g" \
    "$1"
}
# depth 2 (src/<dir>/__tests__/file.ts) -> prefix ../../
rewrite2() {
  sed -E -i \
    -e "s#@/core/errors#../../errors#g" \
    -e "s#@/core/result#../../result#g" \
    -e "s#@/repositories/contracts/application#../../types/application#g" \
    -e "s#@/repositories/contracts/souk-request#../../types/domain#g" \
    -e "s#@/repositories/contracts/job-application#../../types/domain#g" \
    -e "s#@/repositories/contracts/wedding-budget#../../types/domain#g" \
    -e "s#@/repositories/contracts/(partner|offer|souk|job|volunteer-task|wedding|budget-plan)#../../types/domain#g" \
    -e "s#\.\./\.\./\.\./\.\./\.\./mocks/seed/assistance#../../__fixtures__/assistance-payloads#g" \
    -e "s#\.\./\.\./\.\./mocks/seed/assistance#../../__fixtures__/assistance-payloads#g" \
    "$1"
}
take() { mkdir -p "$(dirname "$2")"; cp "$1" "$2"; echo "copy: $2"; }
take1() { take "$1" "$2"; rewrite1 "$2"; echo "  rewriteimports(depth1): $2"; }
take2() { take "$1" "$2"; rewrite2 "$2"; echo "  rewriteimports(depth2): $2"; }

mkdir -p src/types src/__fixtures__ src/state-machines/__tests__ \
         src/eligibility/__tests__ src/cost-sharing/__tests__ src/budget/__tests__ \
         src/schemas/__tests__ src/tokens/__tests__

# ---- 1) schemas (20 verbatim; auth/security/profile-form EXCLUDED) --------
for f in common profile application-payload application program wedding notification \
         partner offer souk job volunteer donation disbursement audit settings \
         budget-plan checklist initiative learn-engagement; do
  take "$M/src/schemas/$f.ts" "src/schemas/$f.ts"
done
take "$M/src/schemas/__tests__/finance.test.ts" src/schemas/__tests__/finance.test.ts
take2 "$M/src/schemas/__tests__/application-payload.test.ts" src/schemas/__tests__/application-payload.test.ts

# ---- 2) tokens (7 verbatim; shadows.ts authored here, RN type stripped) ---
for f in colors spacing radius typography motion tokens contrast; do
  take "$M/src/theme/$f.ts" "src/tokens/$f.ts"
done
take "$M/src/theme/__tests__/contrast.test.ts" src/tokens/__tests__/contrast.test.ts

# ---- 3) nine deferred machines (flat) ------------------------------------
take1 "$M/src/features/partners/state/partner-machine.ts"   src/state-machines/partner-machine.ts
take1 "$M/src/features/partners/state/offer-machine.ts"     src/state-machines/offer-machine.ts
take1 "$M/src/features/souk/state/item-machine.ts"          src/state-machines/item-machine.ts
take1 "$M/src/features/souk/state/request-machine.ts"       src/state-machines/request-machine.ts
take1 "$M/src/features/jobs/state/job-machine.ts"           src/state-machines/job-machine.ts
take1 "$M/src/features/jobs/state/application-machine.ts"   src/state-machines/application-machine.ts
take1 "$M/src/features/volunteers/state/task-machine.ts"    src/state-machines/task-machine.ts
take1 "$M/src/features/weddings/state/group-machine.ts"     src/state-machines/group-machine.ts
take  "$M/src/features/weddings/state/approvals.ts"         src/state-machines/approvals.ts

# their tests: '../index' -> the domain barrel; other specifiers unchanged
mt() { take "$1" "$2"; rewrite2 "$2"; sed -E -i -e "s#from '\.\./index'#from '../$3'#g" "$2"; echo "  barrel+rewrite: ../$3"; }
mt "$M/src/features/partners/state/__tests__/machines.test.ts"   src/state-machines/__tests__/partners.test.ts   partners
mt "$M/src/features/souk/state/__tests__/machines.test.ts"       src/state-machines/__tests__/souk.test.ts       souk
mt "$M/src/features/jobs/state/__tests__/machines.test.ts"       src/state-machines/__tests__/jobs.test.ts       jobs
mt "$M/src/features/volunteers/state/__tests__/task-machine.test.ts" src/state-machines/__tests__/volunteers.test.ts volunteers
take2 "$M/src/features/weddings/state/__tests__/group-machine.test.ts" src/state-machines/__tests__/weddings-group.test.ts
take2 "$M/src/features/weddings/state/__tests__/approvals.test.ts"     src/state-machines/__tests__/weddings-approvals.test.ts
# ---- 4) eligibility engine (rules-source.ts + index.ts authored here) -----
for f in bands flags gates rules.types rules.v1 score-application; do
  take1 "$M/src/features/assistance/engine/$f.ts" "src/eligibility/$f.ts"
done
take  "$M/src/features/assistance/engine/__tests__/bands.test.ts" src/eligibility/__tests__/bands.test.ts
for f in flags gates score-application; do
  take2 "$M/src/features/assistance/engine/__tests__/$f.test.ts" "src/eligibility/__tests__/$f.test.ts"
done

# ---- 5) cost-sharing engine (discovery rewired to local size-bucket) ------
for f in largest-remainder cost-sharing withdrawal-impact; do
  take1 "$M/src/features/weddings/engine/$f.ts" "src/cost-sharing/$f.ts"
done
take1 "$M/src/features/weddings/engine/discovery.ts" src/cost-sharing/discovery.ts
sed -E -i \
  -e "s#\.\./state/group-machine#../state-machines/group-machine#g" \
  -e "s#\.\./config/limits#./size-bucket#g" \
  src/cost-sharing/discovery.ts
echo "  rewired: discovery -> group-machine + ./size-bucket"
take "$M/src/features/weddings/engine/index.ts" src/cost-sharing/index.ts
for f in cost-sharing largest-remainder withdrawal-impact; do
  take "$M/src/features/weddings/engine/__tests__/$f.test.ts" "src/cost-sharing/__tests__/$f.test.ts"
done
take2 "$M/src/features/weddings/engine/__tests__/discovery.test.ts" src/cost-sharing/__tests__/discovery.test.ts

# ---- 6) budget engine ----------------------------------------------------
for f in categories engine savings scenarios compare index; do
  take1 "$M/src/features/tools/budget/state/$f.ts" "src/budget/$f.ts"
done
take "$M/src/features/tools/budget/state/__tests__/savings.test.ts" src/budget/__tests__/savings.test.ts
take2 "$M/src/features/tools/budget/state/__tests__/engine.test.ts" src/budget/__tests__/engine.test.ts
take2 "$M/src/features/tools/budget/state/__tests__/scenarios-compare.test.ts" src/budget/__tests__/scenarios-compare.test.ts

echo "---"
echo "NOT copied (declared): rules-source global state · config/limits ceilings ·"
echo "  theme/{themes/dark,ThemeProvider,useTheme} · schemas/{auth,security,profile-form}"
echo "  and their tests · rules.test.ts 'swappable' case (stays in Mobile)."
