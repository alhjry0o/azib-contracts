// PURE part of Mobile's applicant-view.test.ts. The two assertions that resolve
// labels through '@/i18n' STAY IN MOBILE (integration) — see the count table.
import { toApplicantView } from '../applicant-view';
import {
  DONATION_DISPLAY_CATEGORIES,
  donationDisplayCategory,
} from '../donation-display';

describe('toApplicantView', () => {
  it('never exposes the committee stage', () => {
    expect(toApplicantView('committee_review', 'none', 'none')).toBe(
      toApplicantView('under_review', 'none', 'none'),
    );
  });

  it('reflects the appeal axis on a rejected request', () => {
    expect(toApplicantView('rejected', 'none', 'none')).toBe(
      'assistance:workflow.status.rejected',
    );
    expect(toApplicantView('rejected', 'open', 'none')).toBe(
      'assistance:workflow.status.appealed',
    );
    expect(toApplicantView('rejected', 'resolved', 'none')).toBe(
      'assistance:workflow.status.appeal_resolved',
    );
  });

  it('reflects the disbursement axis on approved and closed', () => {
    expect(toApplicantView('approved', 'none', 'none')).toBe(
      'assistance:workflow.status.approved',
    );
    expect(toApplicantView('approved', 'none', 'proposed')).toBe(
      'assistance:workflow.status.disbursing',
    );
    expect(toApplicantView('closed', 'none', 'paid_recorded')).toBe(
      'assistance:workflow.status.disbursed',
    );
    expect(toApplicantView('closed', 'none', 'confirmed')).toBe(
      'assistance:workflow.status.completed',
    );
    expect(toApplicantView('closed', 'none', 'none')).toBe('assistance:workflow.status.closed');
  });

  it('never reads a confirmed receipt as still disbursing', () => {
    expect(toApplicantView('approved', 'none', 'confirmed')).toBe(
      'assistance:workflow.status.disbursed',
    );
    expect(toApplicantView('approved', 'none', 'paid_recorded')).toBe(
      'assistance:workflow.status.disbursing',
    );
  });

  it('maps withdrawn onto the existing cancelled wording', () => {
    expect(toApplicantView('withdrawn', 'none', 'none')).toBe(
      'assistance:workflow.status.cancelled',
    );
  });
});

describe('donationDisplayCategory', () => {
  it('never presents an intent as confirmed', () => {
    for (const status of ['intent_created', 'provider_pending', 'provider_confirmed']) {
      expect(donationDisplayCategory(status)).toBe('pledged');
    }
    expect(donationDisplayCategory('verified')).toBe('confirmed');
  });

  it('keeps declined and cancelled distinct', () => {
    expect(donationDisplayCategory('declined')).toBe('declined');
    expect(donationDisplayCategory('cancelled')).toBe('cancelled');
    expect(DONATION_DISPLAY_CATEGORIES.length).toBe(4);
  });

  it('treats unknown legacy values as unconfirmed, never as money received', () => {
    expect(donationDisplayCategory('pending')).toBe('pledged');
    expect(donationDisplayCategory('confirmed')).toBe('pledged');
    expect(donationDisplayCategory('')).toBe('pledged');
  });
});
