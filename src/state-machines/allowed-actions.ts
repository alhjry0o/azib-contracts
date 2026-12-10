// Pure: which application-axis actions may this actor perform right now?
// It returns ACTION IDS only — never a decision, a score or a judgement.
// Fail-closed: any cross-axis invariant violation reduces the set to reading.
import type { ApplicationStatus } from '../enums/application-status';
import { nextApplicationStatuses, requiresPrivilege } from '../enums/application-status';
import type { UnifiedApplicationState } from '../enums/axes';
import { hasPermission } from '../permissions/roles';
import { makeAllowedActions, type AllowedActions } from '../dto/allowed-actions';

/** Target status -> permission required to reach it. */
export const TRANSITION_PERMISSION: Readonly<Record<ApplicationStatus, string>> = Object.freeze({
  draft: 'assist.application.update',
  submitted: 'assist.application.submit',
  under_review: 'assist.application.review',
  info_required: 'assist.application.request_info',
  committee_review: 'assist.application.assign',
  approved: 'assist.decision.cast_vote',
  rejected: 'assist.decision.cast_vote',
  waitlisted: 'assist.application.review',
  suspended: 'assist.application.suspend',
  withdrawn: 'assist.application.withdraw',
  closed: 'assist.application.close',
});

export const READ_ACTION = 'application.read';
export const REOPEN_PERMISSION = 'assist.application.reopen';

export function transitionActionId(to: ApplicationStatus): string {
  return `application.transition.${to}`;
}

export function allowedActions(
  state: UnifiedApplicationState,
  actorPermissions: readonly string[],
  invariants: readonly string[] = [],
): readonly string[] {
  const out: string[] = [];
  if (hasPermission(actorPermissions, 'assist.application.read')) out.push(READ_ACTION);
  if (invariants.length > 0) return Object.freeze(out);
  for (const to of nextApplicationStatuses(state.status)) {
    if (!hasPermission(actorPermissions, TRANSITION_PERMISSION[to])) continue;
    if (requiresPrivilege(state.status, to) && !hasPermission(actorPermissions, REOPEN_PERMISSION)) {
      continue;
    }
    out.push(transitionActionId(to));
  }
  return Object.freeze([...new Set(out)].sort());
}

export function allowedActionsDto(
  state: UnifiedApplicationState,
  actorPermissions: readonly string[],
  invariants: readonly string[] = [],
): AllowedActions {
  return makeAllowedActions(allowedActions(state, actorPermissions, invariants), invariants);
}
