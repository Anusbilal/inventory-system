import { z } from 'zod';
import { ERROR_MESSAGES } from '~/constants/alertMessages';

export const addUserSchema = z.object({
  name: z.string().trim().min(1, ERROR_MESSAGES.nameRequired),
  phone: z.string().min(11, ERROR_MESSAGES.phoneRequired),
  email: z
    .string()
    .trim()
    .min(1, ERROR_MESSAGES.emailRequired)
    .email(ERROR_MESSAGES.emailInvalid),
  role: z.string().trim().min(4, ERROR_MESSAGES.roleRequired),
  password: z.string().min(6, ERROR_MESSAGES.passwordMinLength),
});

export const updateUserSchema = z.object({
  _id: z.string({ required_error: ERROR_MESSAGES.idRequired }).trim(),
  name: z.string().trim().min(1, ERROR_MESSAGES.nameRequired).optional(),
  phone: z.string().min(11, ERROR_MESSAGES.phoneRequired).optional(),
  email: z
    .string()
    .trim()
    .min(1, ERROR_MESSAGES.emailRequired)
    .email(ERROR_MESSAGES.emailInvalid)
    .optional(),
  role: z.string().trim().min(4, ERROR_MESSAGES.roleRequired).optional(),
  password: z.string().min(6, ERROR_MESSAGES.passwordMinLength).optional(),
  access: z.array(z.string().trim()).min(1, ERROR_MESSAGES?.leastAccess),
});
