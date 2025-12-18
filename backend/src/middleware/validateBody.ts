import { IReq, IRes } from '@src/routes/common/types';
import { NextFunction } from 'express';
import { z } from 'zod';

export function validateBody(schema: z.ZodType) {
  return (req: IReq, res: IRes, next: NextFunction) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({
        message: 'Validation failed',
        errors: result.error.issues.map((i) => ({
          field: i.path.join('.'),
          message: i.message,
        })),
      });
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    req.body = result.data as any; // body đã clean/trim
    next();
  };
}
