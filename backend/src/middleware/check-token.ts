import { IReq, IRes } from '@src/routes/common/types';
import { NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export const checkTokenMiddleware = (req: IReq, res: IRes, next: NextFunction) => {
  try {
    const decoded = jwt.verify(req.headers.token as string, process.env.JWT_SECRET!);
  } catch (err) {
    res.status(401).json({ message: 'Invalid token' });
    return;
  }
  next();
};
