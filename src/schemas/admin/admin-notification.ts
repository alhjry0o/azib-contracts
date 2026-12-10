import { z } from 'zod';
import { IdSchema, IsoDateSchema } from '../common';
import { InAppNotificationPrioritySchema } from '../notification';

export const AdminNotificationSchema = z.object({
  id: IdSchema,
  userId: IdSchema,
  titleKey: z.string().min(1).max(200),
  bodyKey: z.string().min(1).max(200),
  priority: InAppNotificationPrioritySchema,
  read: z.boolean(),
  createdAt: IsoDateSchema,
});

export const CreateAdminNotificationInputSchema = z.object({
  userId: IdSchema,
  titleKey: z.string().min(1).max(200),
  bodyKey: z.string().min(1).max(200),
  priority: InAppNotificationPrioritySchema.optional(),
});
