import { z } from 'zod';

const roleSchema = z.enum(['lecturer', 'student', 'admin', 'accountant'], {
  error: (iss) =>
    iss.input === undefined
      ? 'role is required'
      : 'role must be one of: lecturer | student | admin | accountant',
});

const usernameSchema = z
  .string({
    error: (iss) =>
      iss.input === undefined ? 'username is required' : 'username must be a string',
  })
  .trim()
  .regex(/^\d+$/, { error: 'username must contain digits only' })
  .length(10, { error: 'username must be exactly 10 characters' });

const passwordSchema = z
  .string({
    error: (iss) =>
      iss.input === undefined ? 'password is required' : 'password must be a string',
  })
  .min(6, { error: 'password must be at least 6 characters' })
  .max(20, { error: 'password must be at most 20 characters' })
  .refine((s) => /^[A-Za-z0-9]+$/.test(s), {
    error: 'password can contain only letters and numbers',
  })
  .refine((s) => /[a-z]/.test(s), { error: 'password must include a lowercase letter' })
  .refine((s) => /[A-Z]/.test(s), { error: 'password must include an uppercase letter' })
  .refine((s) => /\d/.test(s), { error: 'password must include a number' });

const emailSchema = z
  .string({
    error: (iss) => (iss.input === undefined ? 'email is required' : 'email must be a string'),
  })
  .trim()
  // z.email() là API v4 (top-level). pipe để validate sau khi trim
  .pipe(z.email({ error: 'email is invalid' }));

export const registerSchema = z
  .object({
    username: usernameSchema,
    password: passwordSchema,
    email: emailSchema,
    role: roleSchema,
  })
  .strict(); // optional: chặn field thừa

export const loginSchema = z
  .object({
    username: z
      .string({
        error: (iss) =>
          iss.input === undefined ? 'username is required' : 'username must be a string',
      })
      .trim()
      .regex(/^\d+$/, { error: 'username must contain digits only' })
      .length(10, { error: 'username must be exactly 10 digits' }),

    password: z
      .string({
        error: (iss) =>
          iss.input === undefined ? 'password is required' : 'password must be a string',
      })
      .min(1, { error: 'password is required' }),
  })
  .strict();
