import { z } from 'zod';
import { ERROR_MESSAGES } from '~/constants/alertMessages';
import { TProductStatus } from '~/types/product.types';

export const addProductSchema = z.object({
  sku: z
    .string()
    .min(1, ERROR_MESSAGES.skuRequired)
    .transform(val => val.trim()),
  status: z.enum([TProductStatus.ACTIVE, TProductStatus.INACTIVE], {
    message: ERROR_MESSAGES.invalidStatus,
  }),
  created_by: z.string({ required_error: ERROR_MESSAGES.userNotFound }).trim(),
});

export const updateProductSchema = z.object({
  _id: z.string({ required_error: ERROR_MESSAGES.idRequired }).trim(),
  sku: z
    .string()
    .min(1, ERROR_MESSAGES.skuRequired)
    .transform(val => val.trim())
    .optional(),
  status: z.enum([TProductStatus.ACTIVE, TProductStatus.INACTIVE]).optional(),
});
