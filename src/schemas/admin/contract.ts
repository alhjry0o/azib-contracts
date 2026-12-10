import { z } from 'zod';
import { IdSchema, IsoDateSchema } from '../common';

export const AdminContractStatusSchema = z.enum(['draft', 'active', 'ended', 'cancelled']);

export const AdminContractSchema = z
  .object({
    id: IdSchema,
    vendorId: IdSchema,
    referenceKey: z.string().min(1).max(200),
    status: AdminContractStatusSchema,
    startsAt: IsoDateSchema,
    endsAt: IsoDateSchema.nullable().optional(),
    documentId: IdSchema.nullable().optional(),
  })
  .refine(
    (value) =>
      !value.endsAt || Date.parse(value.endsAt) > Date.parse(value.startsAt),
    { message: 'admin:validation.contractWindow', path: ['endsAt'] },
  );

export const CreateAdminContractInputSchema = z.object({
  vendorId: IdSchema,
  referenceKey: z.string().min(1).max(200),
  startsAt: IsoDateSchema,
  endsAt: IsoDateSchema.nullable().optional(),
});
