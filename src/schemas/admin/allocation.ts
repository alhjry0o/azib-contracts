import { z } from 'zod';
import { CurrencySchema, IdSchema, IsoDateSchema } from '../common';

export const AdminAllocationStatusSchema = z.enum(['proposed', 'approved', 'cancelled']);

/** An allocation is a RECORD. `allocated` is never a donation status. */
export const AdminAllocationSchema = z.object({
  id: IdSchema,
  programId: IdSchema,
  applicationId: IdSchema,
  amount: z.number().int().positive(),
  currency: CurrencySchema,
  status: AdminAllocationStatusSchema,
  proposedBy: IdSchema,
  approvedBy: IdSchema.nullable().optional(),
  createdAt: IsoDateSchema,
});

export const CreateAdminAllocationInputSchema = z.object({
  programId: IdSchema,
  applicationId: IdSchema,
  amount: z.number().int().positive(),
  proposedBy: IdSchema,
});
