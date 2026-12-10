import { z } from 'zod';
import { IdSchema, IsoDateSchema } from '../common';

export const AdminTicketStatusSchema = z.enum(['open', 'pending', 'resolved', 'closed']);

export const AdminTicketSchema = z.object({
  id: IdSchema,
  subjectKey: z.string().min(1).max(200),
  status: AdminTicketStatusSchema,
  assigneeId: IdSchema.nullable().optional(),
  createdAt: IsoDateSchema,
  resolvedAt: IsoDateSchema.nullable().optional(),
});

export const CreateAdminTicketInputSchema = z.object({
  subjectKey: z.string().min(1).max(200),
  assigneeId: IdSchema.nullable().optional(),
});
