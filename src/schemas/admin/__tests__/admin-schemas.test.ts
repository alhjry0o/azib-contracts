import { AdminReviewSchema, CreateAdminReviewInputSchema } from '../review';
import { AdminDecisionSchema } from '../decision';
import { AdminCommitteeSchema } from '../committee';
import { AdminVoteSchema } from '../vote';
import { AdminProgramSchema } from '../program';
import { AdminAllocationSchema } from '../allocation';
import { AdminVendorSchema } from '../vendor';
import { AdminContractSchema } from '../contract';
import { AdminExportRequestSchema } from '../export-request';
import { AdminTicketSchema } from '../ticket';
import { AdminTaskSchema } from '../task';
import { AdminNotificationSchema } from '../admin-notification';
import { AdminAuditEventSchema, AppendAdminAuditEventInputSchema } from '../audit-event';
import { AdminSettingsPolicySchema } from '../settings-policy';

const AT = '2026-06-01T00:00:00.000Z';

describe('admin schemas', () => {
  it('accepts a review and its create input', () => {
    expect(CreateAdminReviewInputSchema.safeParse({ applicationId: 'a1', reviewerId: 'r1' }).success).toBe(true);
    expect(
      AdminReviewSchema.safeParse({
        id: 'rv1', applicationId: 'a1', reviewerId: 'r1', status: 'assigned', assignedAt: AT,
      }).success,
    ).toBe(true);
  });

  it('requires a namespaced reason on every decision', () => {
    const base = { id: 'd1', applicationId: 'a1', reviewerId: 'r1', outcome: 'rejected', decidedAt: AT };
    expect(AdminDecisionSchema.safeParse({ ...base, reasonKeys: ['admin:reasons.x'] }).success).toBe(true);
    expect(AdminDecisionSchema.safeParse({ ...base, reasonKeys: [] }).success).toBe(false);
    expect(AdminDecisionSchema.safeParse({ ...base, reasonKeys: ['free text'] }).success).toBe(false);
  });

  it('needs at least two committee members and leaves quorum unset', () => {
    const members = [{ userId: 'u1', role: 'chair' }, { userId: 'u2', role: 'member' }];
    const ok = AdminCommitteeSchema.safeParse({ id: 'c1', applicationId: 'a1', members, createdAt: AT });
    expect(ok.success).toBe(true);
    if (ok.success) expect(ok.data.quorum).toBeUndefined();
    expect(
      AdminCommitteeSchema.safeParse({ id: 'c1', applicationId: 'a1', members: members.slice(0, 1), createdAt: AT }).success,
    ).toBe(false);
  });

  it('validates vote, program, allocation, vendor, ticket and task', () => {
    expect(AdminVoteSchema.safeParse({ id: 'v1', committeeId: 'c1', memberId: 'u1', choice: 'approve', castAt: AT }).success).toBe(true);
    expect(AdminVoteSchema.safeParse({ id: 'v1', committeeId: 'c1', memberId: 'u1', choice: 'maybe', castAt: AT }).success).toBe(false);
    expect(AdminProgramSchema.safeParse({ id: 'p1', nameKey: 'k', descriptionKey: 'd', status: 'open', currency: 'YER', reviewRequired: true }).success).toBe(true);
    expect(AdminAllocationSchema.safeParse({ id: 'al1', programId: 'p1', applicationId: 'a1', amount: 100, currency: 'YER', status: 'proposed', proposedBy: 'm1', createdAt: AT }).success).toBe(true);
    expect(AdminAllocationSchema.safeParse({ id: 'al1', programId: 'p1', applicationId: 'a1', amount: 1.5, currency: 'YER', status: 'proposed', proposedBy: 'm1', createdAt: AT }).success).toBe(false);
    expect(AdminVendorSchema.safeParse({ id: 'vn1', name: 'Demo Vendor', category: 'hall', status: 'draft', createdAt: AT }).success).toBe(true);
    expect(AdminTicketSchema.safeParse({ id: 't1', subjectKey: 'k', status: 'open', createdAt: AT }).success).toBe(true);
    expect(AdminTaskSchema.safeParse({ id: 'tk1', titleKey: 'k', status: 'open', createdAt: AT }).success).toBe(true);
  });

  it('rejects an inverted contract window', () => {
    const base = { id: 'ct1', vendorId: 'vn1', referenceKey: 'k', status: 'active', startsAt: AT };
    expect(AdminContractSchema.safeParse(base).success).toBe(true);
    expect(AdminContractSchema.safeParse({ ...base, endsAt: '2026-05-01T00:00:00.000Z' }).success).toBe(false);
  });

  it('demands a distinct second approver for an approved sensitive export', () => {
    const base = {
      id: 'e1', scope: 'sensitive', status: 'approved', requestedBy: 'u1',
      reasonKey: 'admin:reasons.export', requestedAt: AT,
    };
    expect(AdminExportRequestSchema.safeParse(base).success).toBe(false);
    expect(AdminExportRequestSchema.safeParse({ ...base, approvedBy: 'u1' }).success).toBe(false);
    expect(AdminExportRequestSchema.safeParse({ ...base, approvedBy: 'u2' }).success).toBe(true);
    expect(AdminExportRequestSchema.safeParse({ ...base, scope: 'aggregate', approvedBy: null }).success).toBe(true);
  });

  it('keeps the audit event append-only and the notification priority bounded', () => {
    expect(AppendAdminAuditEventInputSchema.safeParse({ actorId: 'u1', action: 'x.y', target: 'z:1' }).success).toBe(true);
    expect(AdminAuditEventSchema.safeParse({ id: 'au1', actorId: 'u1', action: 'x.y', target: 'z:1', meta: {}, createdAt: AT, dataOrigin: 'demo' }).success).toBe(true);
    expect(AdminNotificationSchema.safeParse({ id: 'n1', userId: 'u1', titleKey: 't', bodyKey: 'b', priority: 'high', read: false, createdAt: AT }).success).toBe(true);
    expect(AdminNotificationSchema.safeParse({ id: 'n1', userId: 'u1', titleKey: 't', bodyKey: 'b', priority: 'critical', read: false, createdAt: AT }).success).toBe(false);
  });

  it('requires a positive version on a settings policy', () => {
    expect(AdminSettingsPolicySchema.safeParse({ key: 'system_settings', value: {}, version: 1 }).success).toBe(true);
    expect(AdminSettingsPolicySchema.safeParse({ key: 'system_settings', value: {}, version: 0 }).success).toBe(false);
  });
});
