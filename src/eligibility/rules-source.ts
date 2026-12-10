// PURE factory only. The mutable module-level `activeSource` and its
// get/set/reset helpers STAY IN MOBILE — a contracts package must hold no
// global mutable state (HRD §9). Consumers own the source instance.
import type { Result } from '../result';
import { RULES_V1 } from './rules.v1';
import type { EligibilityRules, RulesSource } from './rules.types';

export function createStaticRulesSource(rules: EligibilityRules = RULES_V1): RulesSource {
  return Object.freeze({
    id: `static:${rules.version}`,
    async load(): Promise<Result<EligibilityRules>> {
      return { ok: true, value: rules };
    },
  });
}
