import { DonationStatusSchema } from '../../schemas/donation';
import { donationDisplayCategory } from '../../enums/donation-display';
import { RECORD_ONLY_NAMES } from '../records';

describe('allocated / disbursed are records, never donation statuses', () => {
  it('rejects both names as a donation status', () => {
    for (const name of RECORD_ONLY_NAMES) {
      expect(DonationStatusSchema.safeParse(name).success).toBe(false);
    }
  });

  it('never presents them as confirmed money', () => {
    for (const name of RECORD_ONLY_NAMES) {
      expect(donationDisplayCategory(name)).not.toBe('confirmed');
      expect(donationDisplayCategory(name)).toBe('pledged');
    }
  });

  it('keeps the four verified stages mapped as declared', () => {
    expect(donationDisplayCategory('intent_created')).toBe('pledged');
    expect(donationDisplayCategory('provider_pending')).toBe('pledged');
    expect(donationDisplayCategory('provider_confirmed')).toBe('pledged');
    expect(donationDisplayCategory('verified')).toBe('confirmed');
  });
});
