import { z } from 'zod';
import { ERROR_MESSAGES } from '~/constants/alertMessages';
import { UserRole } from '~/types/user.types';

// Add user validation schema
export const addUserSchema = z.object({
  name: z.string().min(1, ERROR_MESSAGES.nameRequired),
  phone: z.string().min(1, ERROR_MESSAGES.phoneRequired),
  email: z
    .string({ required_error: ERROR_MESSAGES.emailRequired })
    .min(1, ERROR_MESSAGES.emailRequired)
    .email(ERROR_MESSAGES.emailInvalid),
  role: z.nativeEnum(UserRole, {
    errorMap: () => ({ message: 'Role must be admin, user, or guest' }),
  }),
  password: z.string().min(6, ERROR_MESSAGES.passwordMinLength),
});

// Update user validation schema
export const updateUserSchema = z.object({
  name: z.string().min(1, ERROR_MESSAGES.nameRequired).optional(),
  phone: z.string().min(1, ERROR_MESSAGES.phoneRequired).optional(),
  email: z
    .string({ required_error: ERROR_MESSAGES.emailRequired })
    .min(1, ERROR_MESSAGES.emailRequired)
    .email(ERROR_MESSAGES.emailInvalid)
    .optional(),
  role: z
    .nativeEnum(UserRole, {
      errorMap: () => ({ message: 'Role must be admin, user, or guest' }),
    })
    .optional(),
  password: z.string().min(6, ERROR_MESSAGES.passwordMinLength).optional(),
});
