import { isNumber } from 'jet-validators';
import { transform } from 'jet-validators/utils';

import HTTP_STATUS_CODES from '@src/common/constants/HTTP_STATUS_CODES';

import { IReq, IRes } from '../routes/common/types';
import { parseReq } from '../routes/common/util';
import { z } from 'zod';
import { userRepo } from '@src/repos/data-source';

import bcrypt from 'bcrypt';

export function hashPassword(plain: string): Promise<string> {
  const saltRounds = 12; // 10-12 là ổn
  // eslint-disable-next-line @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-member-access
  return bcrypt.hash(plain, saltRounds);
}

/**
 * Body:
 *      username
 *      password
 *      email
 *      role
 *
 * Rules validation:
 *    username: string, required, length[10].
 *    password: string, required, length[6-20], characters [upper, lower, number].
 *    email: string, required, email.
 *    role: lecturer | student | admin | accountant , required.
 *
 *
 */

export const register = async (req: IReq, res: IRes) => {
  const { username, password, email, role } = req.body;
  const newUser = userRepo.create({
    username,
    hashedPassword: await hashPassword(password as string),
    email,
    role,
  });

  await userRepo.save(newUser);
  return res.json({
    message: 'Hello World from Register API',
  });
};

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
