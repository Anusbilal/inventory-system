import Zod, { Schema, ZodError, ZodSchema } from 'zod';
import { TFieldErrors } from '~/types/error.types';

export const validateWithZod = async (schema: Schema, data: unknown) => {
  try {
    if (!schema) return;
    const validatedData = await schema.parse(data);
    return validatedData;
  } catch (error) {
    if (error instanceof Zod.ZodError) {
      const formattedErrors: TFieldErrors = {};
      error.issues.forEach(issue => {
        const path = issue.path[0] as string;
        const message = issue.message;
        formattedErrors[path] = message;
      });
      throw formattedErrors;
    }
    throw error;
  }
};

export const validateFormDataWithZod = async (
  schema: ZodSchema,
  formData: any,
) => {
  try {
    if (!schema) return;

    // Convert FormData to a plain object
    const dataObject: Record<string, unknown> = {};

    formData.forEach((value: unknown, key: string | number) => {
      if (value instanceof File) {
        // Handle multiple files
        if (!dataObject[key]) {
          dataObject[key] = [];
        }
        (dataObject[key] as File[]).push(value);
      } else {
        // Attempt to parse JSON for structured fields
        try {
          dataObject[key] = JSON.parse(value as string);
        } catch {
          // Assign as-is for other values
          dataObject[key] = value;
        }
      }
    });

    // Validate using Zod
    const validatedData = await schema.parseAsync(dataObject);
    return validatedData;
  } catch (error) {
    if (error instanceof Zod.ZodError) {
      const formattedErrors: Record<string, string> = {};
      error.issues.forEach(issue => {
        const path = issue.path.join('.');
        const message = issue.message;
        formattedErrors[path] = message;
      });
      throw formattedErrors;
    }

    throw error;
  }
};

export const validateManageInventoryWithZod = async (
  schema: Schema,
  data: unknown,
) => {
  try {
    if (!schema) return;
    const validatedData = await schema.parse(data);
    return validatedData;
  } catch (error) {
    if (error instanceof ZodError) {
      const formattedErrors: any = {};
      error.errors.forEach(err => {
        const path = err.path;

        if (path[0] === 'products' && typeof path[1] === 'number') {
          const productIndex = path[1];
          const field = path[2];

          if (!formattedErrors.products) {
            formattedErrors.products = [];
          }

          if (!formattedErrors.products[productIndex]) {
            formattedErrors.products[productIndex] = {};
          }

          formattedErrors.products[productIndex][field] = err.message;
        } else {
          formattedErrors[path[0]] = err.message;
        }
      });

      throw formattedErrors;
    }
    throw error;
  }
};
