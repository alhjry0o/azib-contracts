// Pure bucket helper extracted from azib-mobile features/weddings/config/limits.ts.
// The provisional GROUP-SIZE CEILINGS stay in Mobile — they are policy, not contract.
export type GroupSizeBucket = 'small' | 'medium' | 'large';

export const SIZE_BUCKET_LIMITS = Object.freeze({ smallMax: 4, mediumMax: 8 });

export function sizeBucket(count: number): GroupSizeBucket {
  if (count <= SIZE_BUCKET_LIMITS.smallMax) return 'small';
  if (count <= SIZE_BUCKET_LIMITS.mediumMax) return 'medium';
  return 'large';
}
