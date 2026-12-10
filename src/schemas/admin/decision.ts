import { z } from 'zod';
import { IdSchema, IsoDateSchema } from '../common';

export const AdminDecisionOutcomeSchema = z.enum(['approved', 'rejected']);

/** A human decision always carries at least one translated reason key. */
export const AdminDecisionSchema = z
  .object({
    id: IdSchema,
    applicationId: IdSchema,
    reviewerId: IdSchema,
    outcome: AdminDecisionOutcomeSchema,
    reasonKeys: z.array(z.string().min(1).max(160)).min(1).max(8),
    decidedAt: IsoDateSchema,
    noteKey: z.string().min(1).max(160).nullable().optional(),
  })
  .refine((value) => value.reasonKeys.every((key) => key.includes(':')), {
    message: 'admin:validation.reasonKeyNamespace',
    path: ['reasonKeys'],
  });

export const CreateAdminDecisionInputSchema = z.object({
  applicationId: IdSchema,
  reviewerId: IdSchema,
  outcome: AdminDecisionOutcomeSchema,
  reasonKeys: z.array(z.string().min(1).max(160)).min(1).max(8),
});
