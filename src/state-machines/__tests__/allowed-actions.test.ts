import { permissionsForRoles } from '../../permissions/roles';
import {
  READ_ACTION,
  REOPEN_PERMISSION,
  TRANSITION_PERMISSION,
  allowedActions,
  allowedActionsDto,
  transitionActionId,
} from '../allowed-actions';

const state = { status: 'under_review', appeal: 'none', disbursement: 'none' } as const;
const reviewer = permissionsForRoles(['assistance_reviewer']);

describe('allowedActions', () => {
  it('returns action ids for the declared transitions only', () => {
    const actions = allowedActions(state, reviewer);
    expect(actions).toContain(READ_ACTION);
    expect(actions).toContain(transitionActionId('committee_review'));
    expect(actions).toContain(transitionActionId('rejected'));
    expect(actions).not.toContain(transitionActionId('approved'));
  });

  it('never emits a decision, a score or a judgement key', () => {
    for (const action of allowedActions(state, reviewer)) {
      expect(action.startsWith('application.')).toBe(true);
      expect(action).not.toContain('score');
      expect(action).not.toContain('decision');
      expect(action).not.toContain('eligible');
    }
  });

  it('is fail-closed when a cross-axis invariant is violated', () => {
    const actions = allowedActions(state, reviewer, ['APPEAL_REQUIRES_REJECTED']);
    expect(actions).toEqual([READ_ACTION]);
    const dto = allowedActionsDto(state, reviewer, ['APPEAL_REQUIRES_REJECTED']);
    expect(dto.readOnly).toBe(true);
    expect(dto.blockedBy).toEqual(['APPEAL_REQUIRES_REJECTED']);
  });

  it('grants nothing to an actor without permissions', () => {
    expect(allowedActions(state, [])).toEqual([]);
    expect(allowedActionsDto(state, []).readOnly).toBe(false);
  });

  it('requires the reopen permission for a privileged reopening', () => {
    const rejected = { status: 'rejected', appeal: 'none', disbursement: 'none' } as const;
    expect(allowedActions(rejected, reviewer)).not.toContain(transitionActionId('under_review'));
    expect(allowedActions(rejected, [...reviewer, REOPEN_PERMISSION])).toContain(
      transitionActionId('under_review'),
    );
  });

  it('gives a closed request no mutation at all', () => {
    const closed = { status: 'closed', appeal: 'none', disbursement: 'confirmed' } as const;
    expect(allowedActions(closed, permissionsForRoles(['super_admin']))).toEqual([READ_ACTION]);
  });

  it('maps every unified status to a permission and dedupes output', () => {
    expect(Object.keys(TRANSITION_PERMISSION).length).toBe(11);
    const actions = allowedActions(state, [...reviewer, ...reviewer]);
    expect(actions.length).toBe(new Set(actions).size);
    expect(actions).toEqual([...actions].sort());
  });
});
