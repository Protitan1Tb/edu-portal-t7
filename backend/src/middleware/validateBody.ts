import { IReq, IRes } from '@src/routes/common/types';
import { NextFunction } from 'express';
import { z } from 'zod';

export enum EFromDataType {
  Body = 'body',
  Query = 'query',
  Params = 'params',
}

export function validateSchema(type: EFromDataType, schema: z.ZodType) {
  return (req: IReq, res: IRes, next: NextFunction) => {
    let result;

    switch (type) {
      case EFromDataType.Body:
        result = schema.safeParse(req.body);
        break;
      case EFromDataType.Query:
        // url: /api/some-endpoint?limit=10&offset=0
        result = schema.safeParse(req.query);
        break;
      case EFromDataType.Params:
        // url: /api/some-endpoint/12345
        result = schema.safeParse(req.params);
        break;
    }

    if (!result.success) {
      return res.status(400).json({
        message: 'Validation failed',
        errors: result.error.issues.map((i) => ({
          field: i.path.join('.'),
          message: i.message,
        })),
      });
    }
    next();
  };
}
