import { isNumber } from 'jet-validators';
import { transform } from 'jet-validators/utils';

import HTTP_STATUS_CODES from '@src/common/constants/HTTP_STATUS_CODES';

import { IReq, IRes } from '../routes/common/types';
import { parseReq } from '../routes/common/util';
import { z } from 'zod';
import { AppDataSource, userRepo } from '@src/repos/data-source';

import bcrypt from 'bcrypt';
import { User } from '@src/repos/entities/User';
import jwt, { JwtPayload } from 'jsonwebtoken';
import { id } from 'zod/v4/locales';
import { config } from 'node:process';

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
