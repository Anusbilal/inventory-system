import { z } from 'zod';
import { ERROR_MESSAGES } from '~/constants/alertMessages';
import { TProductStatus } from '~/types/product.types';

// Add product validation schema
export const addProductSchema = z.object({
  sku: z
    .string()
    .min(1, ERROR_MESSAGES.skuRequired)
    .transform(val => val.trim()),
  status: z.enum([TProductStatus.ACTIVE, TProductStatus.INACTIVE], {
    message: ERROR_MESSAGES.invalidStatus,
  }),
});

// Update product validation schema
export const updateProductSchema = z.object({
  sku: z
    .string()
    .min(1, ERROR_MESSAGES.skuRequired)
    .transform(val => val.trim())
    .optional(),
  status: z.enum([TProductStatus.ACTIVE, TProductStatus.INACTIVE]).optional(),
});
