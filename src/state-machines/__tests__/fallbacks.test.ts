// Covers the defensive read-boundary fallbacks of every moved machine so the
// critical-path branch threshold is met by TESTS, not by lowering the bar.
import { toPartnerWorkflowStatus } from '../partner-machine';
import { toOfferWorkflowStatus } from '../offer-machine';
import { toItemWorkflowStatus } from '../item-machine';
import { toRequestWorkflowStatus } from '../request-machine';
import { toJobWorkflowStatus } from '../job-machine';
import { toApplicationWorkflowStatus } from '../application-machine';
import { toTaskWorkflowStatus } from '../task-machine';
import { toGroupStatus } from '../group-machine';
import { toWorkflowStatus } from '../workflow';
import { toDisbursementWorkflowStatus } from '../disbursement-machine';
import { toDonationWorkflowStatus } from '../donation-machine';

describe('read-boundary fallbacks', () => {
  it('maps unknown values to the safe initial status of each machine', () => {
    expect(toPartnerWorkflowStatus('ghost' as never)).toBe('draft');
    expect(toOfferWorkflowStatus('ghost' as never)).toBe('draft');
    expect(toItemWorkflowStatus('ghost' as never)).toBe('draft');
    expect(toRequestWorkflowStatus('ghost' as never)).toBe('pending');
    expect(toJobWorkflowStatus('ghost' as never)).toBe('draft');
    expect(toApplicationWorkflowStatus('ghost' as never)).toBe('submitted');
    expect(toTaskWorkflowStatus('ghost' as never)).toBe('assigned');
    expect(toGroupStatus('ghost' as never)).toBe('draft');
    expect(toWorkflowStatus('ghost' as never)).toBe('draft');
    expect(toDisbursementWorkflowStatus('ghost' as never)).toBe('proposed');
    expect(toDonationWorkflowStatus('ghost' as never)).toBe('intent_created');
  });

  it('keeps the declared legacy aliases', () => {
    expect(toItemWorkflowStatus('claimed')).toBe('handed_over');
    expect(toGroupStatus('closed')).toBe('planning');
    expect(toDisbursementWorkflowStatus('pending')).toBe('proposed');
    expect(toDonationWorkflowStatus('pending')).toBe('provider_pending');
    expect(toDonationWorkflowStatus('confirmed')).toBe('provider_confirmed');
  });
});
