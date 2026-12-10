import { SOD_ACTIONS, SOD_RULES, isSodAction, rulesForAction } from '../rules';

describe('SoD rule data', () => {
  it('declares five rules and four actions', () => {
    expect(SOD_RULES.length).toBe(5);
    expect(SOD_ACTIONS.length).toBe(4);
    expect(new Set(SOD_RULES.map((r) => r.id)).size).toBe(5);
  });

  it('has no override row anywhere', () => {
    for (const rule of SOD_RULES) expect(rule.allowOverride).toBe(false);
  });

  it('applies exclusivity and conflict rules to every action', () => {
    for (const action of SOD_ACTIONS) {
      const codes = rulesForAction(action).map((r) => r.code);
      expect(codes).toContain('AUDITOR_ROLE_CONFLICT');
      expect(codes).toContain('COI_SELF');
      expect(codes).toContain('COI_RELATED');
    }
  });

  it('scopes maker/checker and two-person to their actions', () => {
    expect(rulesForAction('disbursement.approve').map((r) => r.code)).toContain(
      'MAKER_EQUALS_CHECKER',
    );
    expect(rulesForAction('role.grant').map((r) => r.code)).toContain('TWO_PERSON_REQUIRED');
    expect(rulesForAction('review.cast_vote').map((r) => r.code)).not.toContain(
      'TWO_PERSON_REQUIRED',
    );
  });

  it('guards unknown actions', () => {
    expect(isSodAction('role.grant')).toBe(true);
    expect(isSodAction('anything.else')).toBe(false);
  });
});
