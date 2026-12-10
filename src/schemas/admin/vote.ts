import { z } from 'zod';
import { IdSchema, IsoDateSchema } from '../common';

export const AdminVoteChoiceSchema = z.enum(['approve', 'reject', 'abstain']);

export const AdminVoteSchema = z.object({
  id: IdSchema,
  committeeId: IdSchema,
  memberId: IdSchema,
  choice: AdminVoteChoiceSchema,
  reasonKey: z.string().min(1).max(160).nullable().optional(),
  castAt: IsoDateSchema,
});

export const CastAdminVoteInputSchema = z.object({
  committeeId: IdSchema,
  memberId: IdSchema,
  choice: AdminVoteChoiceSchema,
  reasonKey: z.string().min(1).max(160).nullable().optional(),
});
