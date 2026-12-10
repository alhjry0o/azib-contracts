import { z } from 'zod';
import { CurrencySchema, IdSchema } from '../common';
import { ProgramKindSchema, ProgramStatusSchema } from '../program';

/** Admin-side program record. Amount ceilings stay POLICY and are optional. */
export const AdminProgramSchema = z.object({
  id: IdSchema,
  nameKey: z.string().min(1).max(200),
  descriptionKey: z.string().min(1).max(200),
  status: ProgramStatusSchema,
  kind: ProgramKindSchema.optional(),
  currency: CurrencySchema,
  reviewRequired: z.boolean(),
  allocationCeiling: z.number().int().nonnegative().optional(),
});

export const CreateAdminProgramInputSchema = z.object({
  nameKey: z.string().min(1).max(200),
  descriptionKey: z.string().min(1).max(200),
  kind: ProgramKindSchema.optional(),
  reviewRequired: z.boolean(),
});
