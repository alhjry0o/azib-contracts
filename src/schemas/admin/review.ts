import { z } from 'zod';
import { IdSchema, IsoDateSchema } from '../common';

export const AdminReviewStatusSchema = z.enum([
  'assigned',
  'in_progress',
  'submitted',
  'cancelled',
]);

export const AdminReviewSchema = z.object({
  id: IdSchema,
  applicationId: IdSchema,
  reviewerId: IdSchema,
  status: AdminReviewStatusSchema,
  assignedAt: IsoDateSchema,
  submittedAt: IsoDateSchema.nullable().optional(),
  noteKey: z.string().min(1).max(160).nullable().optional(),
});

export const CreateAdminReviewInputSchema = z.object({
  applicationId: IdSchema,
  reviewerId: IdSchema,
});
