// Separation-of-duties rules as DATA. There is no bypass row: not for a
// privileged role, not for an elevated (JIT) session, not for super_admin.
export const SOD_ACTIONS = [
  'disbursement.approve',
  'review.cast_vote',
  'export.approve',
  'role.grant',
] as const;
export type SodAction = (typeof SOD_ACTIONS)[number];

export type SodRuleKind =
  | 'distinct-actors'
  | 'exclusive-role'
  | 'two-person'
  | 'conflict-self'
  | 'conflict-related';

export interface SodRule {
  readonly id: string;
  readonly kind: SodRuleKind;
  readonly actions: readonly SodAction[] | 'any';
  readonly code: string;
  /** Always false — kept as data so a future ADR must change it explicitly. */
  readonly allowOverride: false;
}

export const SOD_RULES: readonly SodRule[] = Object.freeze([
  Object.freeze({
    id: 'maker-not-checker',
    kind: 'distinct-actors',
    actions: Object.freeze(['disbursement.approve', 'export.approve'] as const),
    code: 'MAKER_EQUALS_CHECKER',
    allowOverride: false,
  }),
  Object.freeze({
    id: 'auditor-exclusive',
    kind: 'exclusive-role',
    actions: 'any',
    code: 'AUDITOR_ROLE_CONFLICT',
    allowOverride: false,
  }),
  Object.freeze({
    id: 'two-person-privileged-grant',
    kind: 'two-person',
    actions: Object.freeze(['role.grant'] as const),
    code: 'TWO_PERSON_REQUIRED',
    allowOverride: false,
  }),
  Object.freeze({
    id: 'coi-self',
    kind: 'conflict-self',
    actions: 'any',
    code: 'COI_SELF',
    allowOverride: false,
  }),
  Object.freeze({
    id: 'coi-related',
    kind: 'conflict-related',
    actions: 'any',
    code: 'COI_RELATED',
    allowOverride: false,
  }),
] as const);

export function isSodAction(value: string): value is SodAction {
  return (SOD_ACTIONS as readonly string[]).includes(value);
}

export function rulesForAction(action: SodAction): readonly SodRule[] {
  return Object.freeze(
    SOD_RULES.filter((rule) => rule.actions === 'any' || rule.actions.includes(action)),
  );
}
