// Allocation and disbursement are RECORDS, never donation statuses.
// `allocated` / `disbursed` must not appear in any donation status union.
import type { FinanceDisbursementStatus } from '../enums/disbursement';

/** Structural lifecycle of an allocation record. No quota, no threshold. */
export const ALLOCATION_RECORD_STATUSES = ['proposed', 'approved', 'cancelled'] as const;
export type AllocationRecordStatus = (typeof ALLOCATION_RECORD_STATUSES)[number];

export interface AllocationRecordDto {
  readonly id: string;
  readonly programId: string;
  readonly applicationId: string;
  readonly amount: number;
  readonly currency: 'YER';
  readonly status: AllocationRecordStatus;
  readonly proposedBy: string;
  readonly approvedBy: string | null;
  readonly createdAt: string;
}

export interface DisbursementRecordDto {
  readonly id: string;
  readonly applicationId: string;
  readonly amount: number;
  readonly currency: 'YER';
  readonly status: FinanceDisbursementStatus;
  readonly proofReference: string | null;
  readonly makerId: string | null;
  readonly checkerId: string | null;
  readonly createdAt: string;
}

export function isAllocationRecordStatus(value: string): value is AllocationRecordStatus {
  return (ALLOCATION_RECORD_STATUSES as readonly string[]).includes(value);
}

/** Names that are record kinds, deliberately NOT donation statuses. */
export const RECORD_ONLY_NAMES = Object.freeze(['allocated', 'disbursed'] as const);
