import { SENSITIVE_PERMISSIONS, isSensitivePermission } from '../catalog';
import {
  ADMIN_ROLES,
  PRIVILEGED_ROLES,
  ROLE_GRANTS,
  hasPermission,
  isAdminRole,
  isPrivilegedRole,
  permissionsForRoles,
  sensitiveGrantsOf,
} from '../roles';

describe('default role catalog', () => {
  it('declares twelve roles and every grant is a known permission', () => {
    expect(ADMIN_ROLES.length).toBe(12);
    for (const role of ADMIN_ROLES) {
      expect(isAdminRole(role)).toBe(true);
      for (const id of ROLE_GRANTS[role]) {
        expect(id.split('.').length).toBeGreaterThanOrEqual(3);
      }
    }
    expect(isAdminRole('member')).toBe(false);
  });

  it('keeps operational decision and approval out of super_admin', () => {
    expect(hasPermission(ROLE_GRANTS.super_admin, 'assist.decision.cast_vote')).toBe(false);
    expect(hasPermission(ROLE_GRANTS.super_admin, 'fin.disbursement.approve')).toBe(false);
    expect(hasPermission(ROLE_GRANTS.super_admin, 'rbac.role.assign')).toBe(true);
    expect(hasPermission(ROLE_GRANTS.super_admin, 'settings.policy.publish')).toBe(true);
  });

  it('splits maker and checker between finance roles', () => {
    expect(hasPermission(ROLE_GRANTS.finance_officer, 'fin.disbursement.create')).toBe(true);
    expect(hasPermission(ROLE_GRANTS.finance_officer, 'fin.disbursement.approve')).toBe(false);
    expect(hasPermission(ROLE_GRANTS.financial_reviewer, 'fin.disbursement.approve')).toBe(true);
    expect(hasPermission(ROLE_GRANTS.financial_reviewer, 'fin.disbursement.create')).toBe(false);
  });

  it('never gives customer support a PII reveal', () => {
    expect(hasPermission(ROLE_GRANTS.customer_support, 'assist.pii.reveal')).toBe(false);
    expect(sensitiveGrantsOf('customer_support')).toEqual([]);
  });

  it('auditor is read-only plus integrity verification', () => {
    const grants = ROLE_GRANTS.auditor;
    for (const id of grants) {
      if (isSensitivePermission(id)) continue;
      const action = id.split('.').at(-1) ?? '';
      expect(['read', 'list']).toContain(action);
    }
    expect(hasPermission(grants, 'audit.integrity.verify')).toBe(true);
    expect(hasPermission(grants, 'audit.entry.append')).toBe(false);
  });

  it('derives privileged roles from sensitive grants', () => {
    expect(PRIVILEGED_ROLES.length).toBeGreaterThan(0);
    expect(isPrivilegedRole('assistance_reviewer')).toBe(true);
    expect(isPrivilegedRole('customer_support')).toBe(false);
    for (const role of PRIVILEGED_ROLES) {
      expect(sensitiveGrantsOf(role).length).toBeGreaterThan(0);
    }
  });

  it('ignores unknown roles and dedupes the union', () => {
    const union = permissionsForRoles(['auditor', 'auditor', 'ghost']);
    expect(union.length).toBe(new Set(union).size);
    expect(union).toEqual([...union].sort());
    expect(permissionsForRoles(['ghost'])).toEqual([]);
    expect(permissionsForRoles([])).toEqual([]);
  });

  it('every sensitive permission is granted to at least one role', () => {
    const all = permissionsForRoles([...ADMIN_ROLES]);
    for (const id of SENSITIVE_PERMISSIONS) expect(all).toContain(id);
  });
});
