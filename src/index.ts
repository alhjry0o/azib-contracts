// Public surface of azib-contracts.
//
// DECLARED NAME CLASHES (no status VALUE is renamed anywhere):
//  1) unified ADMIN disbursement axis (5) vs finance disbursement MACHINE (6)
//     -> machine keeps original names; admin axis is ADMIN_* / Admin*.
//  2) unified application axis vs JOB application machine (6 shared names)
//     -> job machine is JOB_APPLICATION_* / JobApplication*.
//  3) admin schemas are ALL Admin-prefixed so they never collide with the
//     shared entity schemas. `AllowedActions` is re-exported as a TYPE only
//     from state-machines; the value constructor lives in dto.
// Subpath imports give the original names on both sides.

export * from './errors';
export * from './result';
export * from './types';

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

export * from './state-machines/partners';
export * from './state-machines/souk';
export * from './state-machines/volunteers';
export * from './state-machines/weddings';

export type { JobWorkflowStatus, JobActor, JobTransition } from './state-machines/jobs';
export {
  JOB_STATUSES,
  JOB_TRANSITIONS,
  isJobWorkflowStatus,
  toJobWorkflowStatus,
  canJobTransition,
  nextJobStatuses,
  assertJobTransition,
  isClientWritableJobStatus,
} from './state-machines/jobs';
export type {
  ApplicationWorkflowStatus as JobApplicationWorkflowStatus,
  ApplicationActor as JobApplicationActor,
  ApplicationTransition as JobApplicationTransition,
  TimelineStep as JobApplicationTimelineStep,
} from './state-machines/jobs';
export {
  APPLICATION_STATUSES as JOB_APPLICATION_STATUSES,
  APPLICATION_TRANSITIONS as JOB_APPLICATION_TRANSITIONS,
  isApplicationWorkflowStatus as isJobApplicationWorkflowStatus,
  toApplicationWorkflowStatus as toJobApplicationWorkflowStatus,
  isApplicationTerminal as isJobApplicationTerminal,
  isActiveApplicationStatus as isActiveJobApplicationStatus,
  canApplicationTransition as canJobApplicationTransition,
  nextApplicationStatuses as nextJobApplicationStatuses,
  assertApplicationTransition as assertJobApplicationTransition,
  buildTimeline as buildJobApplicationTimeline,
} from './state-machines/jobs';

export * from './privacy';
export * from './search';
export * from './schemas';
export * from './schemas/admin';
export * from './tokens';
export * from './eligibility';
export * from './cost-sharing';
export * from './budget';
export * from './permissions';
export * from './sod';
export * from './dto';
