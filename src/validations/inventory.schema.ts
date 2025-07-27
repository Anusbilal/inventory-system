import { z } from 'zod';
import { ERROR_MESSAGES } from '~/constants/alertMessages';

export const addInventorySchema = z.object({
  store: z.string().min(1, ERROR_MESSAGES.storeNotFound),
  created_by: z.string().min(1, ERROR_MESSAGES.userNotFound),
  products: z
    .array(
      z
        .object({
          product_id: z.string().min(1, ERROR_MESSAGES.productNotFound),
          quantity: z.number().refine(val => val !== 0, {
            message: ERROR_MESSAGES.quantityReq,
          }),
          cost: z.number().optional(),
        })
        .superRefine((data, ctx) => {
          if (
            data.quantity > 0 &&
            (data.cost === undefined || isNaN(data.cost))
          ) {
            ctx.addIssue({
              path: ['cost'],
              code: z.ZodIssueCode.custom,
              message: 'Cost is required',
            });
          }
        }),
    )
    .min(1, 'At least one product is required'),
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
