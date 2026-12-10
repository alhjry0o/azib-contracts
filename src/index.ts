// Public surface of azib-contracts.
//
// NAME CLASH (declared): the unified ADMIN disbursement axis (5 values) and the
// finance disbursement MACHINE (6 workflow values) share four export names.
// At the root the machine keeps its original names; the admin axis is aliased
// with an Admin/ADMIN prefix. Importing the subpaths ('./enums',
// './state-machines') gives the original names on both sides.
// No status VALUE is renamed anywhere.

export * from './errors';
export * from './result';

export type {
  ApplicationStatus,
  ApplicationTransition,
  AppealStatus,
  AxisTransition,
  UnifiedApplicationState,
  LegacyApplicationStatus,
  LegacyMigrationInput,
  DonationDisplayCategory,
  DisbursementActor,
  DisbursementEvent,
  DonationActor,
  DonationEvent,
  FinanceDisbursementStatus,
  FinanceDonationStatus,
} from './enums';

export {
  APPLICATION_STATUSES,
  APPLICATION_TRANSITIONS,
  PRIVILEGED_APPLICATION_TRANSITIONS,
  TERMINAL_APPLICATION_STATUSES,
  canApplicationTransition,
  isApplicationStatus,
  isApplicationTerminal,
  nextApplicationStatuses,
  requiresPrivilege,
  APPEAL_STATUSES,
  APPEAL_TRANSITIONS,
  DISBURSEMENT_ALLOWED_STATUSES,
  canAppealTransition,
  canOpenAppeal,
  canStartDisbursement,
  crossAxisViolations,
  isAppealStatus,
  isDisbursementStatus,
  isUnifiedStateValid,
  LEGACY_APPLICATION_STATUSES,
  isLegacyApplicationStatus,
  legacyMigrationCoverage,
  migrateLegacyApplicationState,
  normalizeApplicationState,
  toApplicantView,
  DONATION_DISPLAY_CATEGORIES,
  donationDisplayCategory,
  donationDisplayKey,
  deriveDisbursementAxis,
  projectDisbursementRow,
} from './enums';

export type { DisbursementStatus as AdminDisbursementStatus } from './enums';
export {
  DISBURSEMENT_STATUSES as ADMIN_DISBURSEMENT_STATUSES,
  DISBURSEMENT_TRANSITIONS as ADMIN_DISBURSEMENT_TRANSITIONS,
  canDisbursementTransition as canAdminDisbursementTransition,
  isDisbursementTerminal as isAdminDisbursementTerminal,
} from './enums';

export * from './state-machines';
export * from './privacy';
export * from './search';
