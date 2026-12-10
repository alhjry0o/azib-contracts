// PURE part of Mobile's stats-privacy.test.ts. The entity-aware assertions
// (computeCommunityStats / totalRecordCount) STAY IN MOBILE — they import
// repository types, which this package must never depend on.
import {
  SMALL_NUMBER_THRESHOLD,
  buildStatCell,
  suppressSmallNumber,
} from '../suppression';

describe('suppressSmallNumber', () => {
  it('uses the provisional policy threshold of ten', () => {
    expect(SMALL_NUMBER_THRESHOLD).toBe(10);
  });

  it('suppresses counts below the threshold', () => {
    expect(suppressSmallNumber(0).kind).toBe('suppressed');
    expect(suppressSmallNumber(9).kind).toBe('suppressed');
  });

  it('shows counts at or above the threshold', () => {
    const result = suppressSmallNumber(10);
    expect(result.kind).toBe('value');
    if (result.kind === 'value') expect(result.value).toBe(10);
  });

  it('suppresses non-finite input', () => {
    expect(suppressSmallNumber(Number.NaN).kind).toBe('suppressed');
  });
});

describe('buildStatCell', () => {
  it('suppresses the amount together with a small count', () => {
    const cell = buildStatCell(3, 900000);
    expect(cell.count.kind).toBe('suppressed');
    expect(cell.total.kind).toBe('suppressed');
  });

  it('shows the amount when the count is publishable', () => {
    const cell = buildStatCell(12, 120000);
    expect(cell.count.kind).toBe('value');
    expect(cell.total.kind).toBe('value');
    if (cell.total.kind === 'value') expect(cell.total.value).toBe(120000);
  });
});
