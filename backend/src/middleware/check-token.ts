import { userRepo } from '@src/repos/data-source';
import { IReq, IRes } from '@src/routes/common/types';
import { NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export const checkTokenMiddleware = async (req: IReq, res: IRes, next: NextFunction) => {
  try {
    const decoded = jwt.verify(req.headers.token as string, process.env.JWT_SECRET!) as {
      id: number;
    };
    const user = await userRepo.findOneBy({ id: decoded.id });
    if (!user) {
      res.status(401).json({ message: 'Invalid token' });
      return;
    }

    req.user = user;
  } catch (err) {
    res.status(401).json({ message: 'Invalid token' });
    return;
  }
  next();
};
