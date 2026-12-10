import { makeAllowedActions } from '../allowed-actions';
import { DEFAULT_PAGE_LIMIT, emptyPage, makePage, pageFromList } from '../page';
import { isReasonKey, makeReason } from '../reason-required';
import { RECORD_ONLY_NAMES, isAllocationRecordStatus } from '../records';

describe('Page dto', () => {
  it('computes hasMore from offset + items against total', () => {
    const page = makePage([1, 2], 5, 2, 0);
    expect(page.hasMore).toBe(true);
    expect(makePage([5], 5, 2, 4).hasMore).toBe(false);
  });

  it('sanitises invalid limit/offset/total instead of throwing', () => {
    const page = makePage([], -3, 0, -1);
    expect(page.limit).toBe(DEFAULT_PAGE_LIMIT);
    expect(page.offset).toBe(0);
    expect(page.total).toBe(0);
  });

  it('slices a list with the same arithmetic', () => {
    const rows = [1, 2, 3, 4, 5];
    const page = pageFromList(rows, 2, 2);
    expect(page.items).toEqual([3, 4]);
    expect(page.total).toBe(5);
    expect(page.hasMore).toBe(true);
    expect(emptyPage().items).toEqual([]);
  });
});

describe('AllowedActions dto', () => {
  it('marks read-only only when blocked', () => {
    expect(makeAllowedActions(['a']).readOnly).toBe(false);
    expect(makeAllowedActions(['a'], ['X']).readOnly).toBe(true);
  });
});

describe('ReasonRequired dto', () => {
  it('accepts a namespaced i18n key and refuses free text', () => {
    expect(isReasonKey('admin:reasons.rejected')).toBe(true);
    expect(makeReason('  admin:reasons.rejected  ')?.reasonKey).toBe('admin:reasons.rejected');
    expect(makeReason('because I said so')).toBeNull();
    expect(makeReason('')).toBeNull();
  });
});

describe('record-only names', () => {
  it('exposes allocation statuses and the two record-only names', () => {
    expect(RECORD_ONLY_NAMES).toEqual(['allocated', 'disbursed']);
    expect(isAllocationRecordStatus('proposed')).toBe(true);
    expect(isAllocationRecordStatus('allocated')).toBe(false);
  });
});
