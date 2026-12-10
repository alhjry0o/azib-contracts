import { EXECUTIVE_ROLES, evaluateSod, isSodClean, type SodInput } from '../evaluate';

function input(patch: Partial<SodInput> = {}): SodInput {
  return {
    action: 'disbursement.approve',
    actorId: 'checker-1',
    actorRoles: ['financial_reviewer'],
    makerId: 'maker-1',
    ...patch,
  };
}
const codes = (value: SodInput): string[] => evaluateSod(value).map((v) => v.code);

describe('Maker ≠ Checker', () => {
  it('accepts two different people and refuses the same one', () => {
    expect(isSodClean(input())).toBe(true);
    expect(codes(input({ makerId: 'checker-1' }))).toContain('MAKER_EQUALS_CHECKER');
  });

  it('refuses when the maker cannot be proven', () => {
    expect(codes(input({ makerId: null }))).toContain('MAKER_EQUALS_CHECKER');
  });
});

describe('Auditor exclusivity', () => {
  it('refuses auditor combined with any executive role', () => {
    for (const role of EXECUTIVE_ROLES) {
      expect(codes(input({ actorRoles: ['auditor', role] }))).toContain('AUDITOR_ROLE_CONFLICT');
    }
  });

  it('allows a pure auditor', () => {
    expect(codes(input({ actorRoles: ['auditor'] }))).not.toContain('AUDITOR_ROLE_CONFLICT');
  });
});

describe('two-person privileged grant', () => {
  it('requires a distinct second approver for a privileged role', () => {
    const base = input({ action: 'role.grant', targetRole: 'finance_officer' });
    expect(codes(base)).toContain('TWO_PERSON_REQUIRED');
    expect(codes({ ...base, secondApproverId: 'checker-1' })).toContain('TWO_PERSON_REQUIRED');
    expect(codes({ ...base, secondApproverId: 'other-1' })).not.toContain('TWO_PERSON_REQUIRED');
  });

  it('does not demand a second person for a non-privileged role', () => {
    expect(
      codes(input({ action: 'role.grant', targetRole: 'customer_support' })),
    ).not.toContain('TWO_PERSON_REQUIRED');
  });
});

describe('conflict of interest', () => {
  it('refuses reviewing your own record', () => {
    expect(codes(input({ subjectId: 'checker-1' }))).toContain('COI_SELF');
  });

  it('refuses reviewing a related party', () => {
    expect(
      codes(input({ subjectId: 'applicant-9', relatedPartyIds: ['applicant-9'] })),
    ).toContain('COI_RELATED');
    expect(
      codes(input({ subjectId: 'applicant-9', relatedPartyIds: ['someone-else'] })),
    ).not.toContain('COI_RELATED');
  });
});

describe('no bypass path', () => {
  it('elevation and super_admin do not clear a violation', () => {
    const bad = input({
      makerId: 'checker-1',
      actorRoles: ['super_admin'],
      elevated: true,
    });
    expect(codes(bad)).toContain('MAKER_EQUALS_CHECKER');
    expect(isSodClean(bad)).toBe(false);
  });

  it('reports every applicable violation, not just the first', () => {
    const found = codes(
      input({ makerId: 'checker-1', subjectId: 'checker-1', actorRoles: ['auditor', 'finance_officer'] }),
    );
    expect(found).toContain('MAKER_EQUALS_CHECKER');
    expect(found).toContain('COI_SELF');
    expect(found).toContain('AUDITOR_ROLE_CONFLICT');
  });

  it('requires an actor id', () => {
    expect(codes(input({ actorId: '' }))).toEqual(['ACTOR_REQUIRED']);
  });
});
