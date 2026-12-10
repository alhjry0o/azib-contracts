// Pure evaluation. Returns violation CODES; the service turns them into errors.
// `elevated` and privileged roles are recorded but NEVER grant a bypass.
import { ADMIN_ROLES, isPrivilegedRole, type AdminRole } from '../permissions/roles';
import { rulesForAction, type SodAction, type SodRule } from './rules';

/** Every default role except Auditor is executive for the exclusivity rule. */
export const EXECUTIVE_ROLES: readonly AdminRole[] = Object.freeze(
  ADMIN_ROLES.filter((role) => role !== 'auditor'),
);

export interface SodInput {
  readonly action: SodAction;
  readonly actorId: string;
  readonly actorRoles: readonly string[];
  /** Who proposed the record being approved. */
  readonly makerId?: string | null;
  /** Second approver for a privileged role grant. */
  readonly secondApproverId?: string | null;
  /** The person the record is about (applicant / beneficiary). */
  readonly subjectId?: string | null;
  /** Ids related to the ACTOR (family, business, personal tie). */
  readonly relatedPartyIds?: readonly string[];
  /** Privileged target role for a grant. */
  readonly targetRole?: string | null;
  /** JIT elevation. Recorded, never a bypass. */
  readonly elevated?: boolean;
}

export interface SodViolation {
  readonly ruleId: string;
  readonly code: string;
}

function applies(rule: SodRule, input: SodInput): boolean {
  switch (rule.kind) {
    case 'distinct-actors':
      if (!input.makerId) return true;
      return input.makerId === input.actorId;
    case 'exclusive-role':
      return (
        input.actorRoles.includes('auditor') &&
        input.actorRoles.some((role) => (EXECUTIVE_ROLES as readonly string[]).includes(role))
      );
    case 'two-person': {
      const privileged =
        input.targetRole === null || input.targetRole === undefined
          ? true
          : isPrivilegedRole(input.targetRole);
      if (!privileged) return false;
      if (!input.secondApproverId) return true;
      return input.secondApproverId === input.actorId;
    }
    case 'conflict-self':
      return Boolean(input.subjectId) && input.subjectId === input.actorId;
    case 'conflict-related':
      return (
        Boolean(input.subjectId) &&
        (input.relatedPartyIds ?? []).includes(input.subjectId ?? '')
      );
    default:
      return false;
  }
}

export function evaluateSod(input: SodInput): readonly SodViolation[] {
  if (!input.actorId) {
    return Object.freeze([{ ruleId: 'actor-required', code: 'ACTOR_REQUIRED' }]);
  }
  const out: SodViolation[] = [];
  for (const rule of rulesForAction(input.action)) {
    if (applies(rule, input)) out.push(Object.freeze({ ruleId: rule.id, code: rule.code }));
  }
  return Object.freeze(out);
}

export function isSodClean(input: SodInput): boolean {
  return evaluateSod(input).length === 0;
}
