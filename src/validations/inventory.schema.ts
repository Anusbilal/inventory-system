import { z } from 'zod';
import { ERROR_MESSAGES } from '~/constants/alertMessages';

export const addInventorySchema = z.object({
  store: z.string().min(1, ERROR_MESSAGES.storeNotFound),
  product_id: z.string().min(1, ERROR_MESSAGES.productNotFound),
  created_by: z.string().min(1, ERROR_MESSAGES.userNotFound),
  quantity: z.number().refine(val => val !== 0, {
    message: ERROR_MESSAGES.quantityReq,
  }),
  reason: z.string().optional(),
});

export const updateInventorySchema = z.object({
  _id: z.string({ required_error: ERROR_MESSAGES.idRequired }).trim(),
  store: z.string().min(1, ERROR_MESSAGES.storeNotFound),
  product_id: z.string().min(1, ERROR_MESSAGES.productNotFound),
  quantity: z.number().refine(val => val !== 0, {
    message: ERROR_MESSAGES.quantityReq,
  }),
  reason: z.string().optional(),
});
