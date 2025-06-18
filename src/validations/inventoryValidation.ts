import { z } from 'zod';

import { ERROR_MESSAGES } from '~/constants/alertMessages';

export const addInventorySchema = z.object({
  store: z.string().min(1, ERROR_MESSAGES.storeNotFound),
  created_by: z.string().min(1, ERROR_MESSAGES.userNotFound),
  product_id: z.string().min(1, ERROR_MESSAGES.productsRequired),
  quantity: z
    .number()
    .min(1, 'Quantity is required')
    .gt(1, 'Quantity must be positive'),

  reason: z.string().optional(),
});
