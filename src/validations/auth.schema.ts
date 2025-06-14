import { z } from 'zod';
import { ERROR_MESSAGES } from '~/constants/alertMessages';

export const signInSchema = z.object({
  email: z.string().trim().email(ERROR_MESSAGES.email),
  password: z.string().min(8, ERROR_MESSAGES.password),
});

export const userByIdSchema = z.object({
  userId: z.string().trim(),
});
