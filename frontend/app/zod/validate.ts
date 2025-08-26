// app/zod/validate.ts
import { ZodSchema, ZodError } from 'zod';

export class ValidationError extends Error {
  constructor(public issues: ZodError['issues']) {
    super('Validation failed');
  }
}

export function validate<T>(schema: ZodSchema<T>, data: unknown): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    console.warn('Zod validation error:', result.error.flatten());
    throw new ValidationError(result.error.issues);
  }
  return result.data;
}

export async function validateAsync<T>(schema: ZodSchema<T>, data: unknown): Promise<T> {
  const result = await schema.safeParseAsync(data);
  if (!result.success) {
    console.warn('Async Zod validation error:', result.error.flatten());
    throw new ValidationError(result.error.issues);
  }
  return result.data;
}