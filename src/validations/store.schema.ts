import { z } from 'zod';
import { ERROR_MESSAGES } from '~/constants/alertMessages';

// Add store validation schema
export const addStoreSchema = z.object({
  name: z
    .string()
    .min(1, ERROR_MESSAGES.nameRequired)
    .transform(val => val.trim()),
});

// Update store validation schema
export const updateStoreSchema = z.object({
  _id: z.string().trim(),
  name: z
    .string()
    .min(1, ERROR_MESSAGES.nameRequired)
    .transform(val => val.trim()),
});
