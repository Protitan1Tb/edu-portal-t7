import { isNumber } from 'jet-validators';
import { transform } from 'jet-validators/utils';

import HTTP_STATUS_CODES from '@src/common/constants/HTTP_STATUS_CODES';

import { IReq, IRes } from '../routes/common/types';
import { parseReq } from '../routes/common/util';
import { uuidv4, z } from 'zod';
import { AppDataSource, userRepo } from '@src/repos/data-source';

import bcrypt from 'bcrypt';
import { User } from '@src/repos/entities/User';
import jwt, { JwtPayload } from 'jsonwebtoken';
import { id } from 'zod/v4/locales';
import { config } from 'node:process';
import { forgetPasswordSchema, resetPasswordSchema } from '@src/common/schema';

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
    forget_password_token: null,
  });

  await userRepo.save(newUser);
  return res.json({
    message: 'Successfully registered',
  });
};

// Login API:
export const login = async (req: IReq, res: IRes) => {
  const { username, password } = req.body;

  const userRepo = AppDataSource.getRepository(User);

  const user = await userRepo.findOneBy({ username: username as string });

  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  const ok = await verifyPassword(password as string, user.hashedPassword);
  if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
  const JWT_SECRET = process.env.JWT_SECRET!;
  const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: '24h' });

  return res.json({
    message: 'Login success',
    token,
    user: { id: user.id, username: user.username, email: user.email, role: user.role },
  });
};

//verify password:
// eslint-disable-next-line @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-member-access
export const verifyPassword = (plain: string, hash: string) => bcrypt.compare(plain, hash);

// Forgot password API:
export const forgetPassword = async (req: IReq, res: IRes) => {
  const { email } = req.body;
  const userRepo = AppDataSource.getRepository(User);

  const user = await userRepo.findOneBy({ email: email as string });
  if (!user) {
    return res.status(404).json({ message: 'Email does not exist' });
  }

  const token = Math.random().toString(36).substring(2, 15);
  user.forgetPasswordToken = token;

  await userRepo.save(user);

  // TODO: Send email to user with the url

  return res.json({
    message: 'The recovery code has been generated, please check your email',
    link: `http://localhost:3000/reset-password?token=${token}`,
  });
};

export const resetPassword = async (req: IReq, res: IRes) => {
  try {
    const { token, newPassword } = req.body;
    const userRepo = AppDataSource.getRepository(User);

    const user = await userRepo.findOneBy({ forgetPasswordToken: token as string });

    if (!user) {
      return res.status(400).json({ message: 'Invalid token' });
    }

    user.hashedPassword = await hashPassword(newPassword as string);
    user.forgetPasswordToken = null;

    await userRepo.save(user);

    return res.json({ message: 'Successfully' });
  } catch (error) {
    return res.status(500).json({ message: 'Lỗi hệ thống' });
  }
};
