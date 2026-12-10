#!/usr/bin/env bash
# AD03.1 — the ONLY verbatim-copy step. Reads azib-mobile, never writes to it.
# Directory renames preserve every relative import (same depth):
#   contracts/machines -> state-machines   contracts/text -> search
set -euo pipefail

MOBILE="${1:-${MOBILE_ROOT:-../azib-mobile}}"
if [ ! -d "$MOBILE/src/contracts" ]; then
  echo "Mobile repo not found at: $MOBILE" >&2
  echo "Usage: bash scripts/copy-from-mobile.sh /path/to/azib-mobile" >&2
  exit 1
fi

C="$MOBILE/src/contracts"

mkdir -p src/enums/__tests__ src/state-machines/__tests__ src/search/__tests__ src/privacy/__tests__

copy() { cp "$1" "$2"; echo "copied: $2"; }

# ---- 20 sources, byte-for-byte ----
copy "$C/errors.ts" src/errors.ts
copy "$C/result.ts" src/result.ts

for f in applicant-view application-status axes disbursement-axis disbursement donation-display donation index legacy-application; do
  copy "$C/enums/$f.ts" "src/enums/$f.ts"
done

for f in disbursement-machine donation-machine guards index workflow; do
  copy "$C/machines/$f.ts" "src/state-machines/$f.ts"
done

copy "$C/text/normalize-arabic.ts" src/search/normalize-arabic.ts
copy "$C/text/index.ts" src/search/index.ts
copy "$C/privacy/suppression.ts" src/privacy/suppression.ts
copy "$C/privacy/index.ts" src/privacy/index.ts

# ---- 10 pure test files, byte-for-byte (Vitest globals: no body edits) ----
for f in application-status axes disbursement-axis legacy-migration read-normalization; do
  copy "$C/enums/__tests__/$f.test.ts" "src/enums/__tests__/$f.test.ts"
done

copy "$MOBILE/src/features/assistance/state-machine/__tests__/workflow.test.ts" \
     src/state-machines/__tests__/workflow.test.ts
copy "$MOBILE/src/features/finance/state-machines/__tests__/disbursement-machine.test.ts" \
     src/state-machines/__tests__/disbursement-machine.test.ts
copy "$MOBILE/src/features/finance/state-machines/__tests__/donation-machine.test.ts" \
     src/state-machines/__tests__/donation-machine.test.ts
copy "$MOBILE/src/features/finance/state-machines/__tests__/guards.test.ts" \
     src/state-machines/__tests__/guards.test.ts
copy "$MOBILE/src/features/search/state/__tests__/normalize-arabic.test.ts" \
     src/search/__tests__/normalize-arabic.test.ts

echo "---"
echo "30 files copied. NOT copied (declared):"
echo "  contracts/enums/__tests__/legacy-view-roundtrip.test.ts  (i18n integration, stays in Mobile)"
echo "  applicant-view.test.ts / stats-privacy.test.ts           (split: pure parts authored here)"
