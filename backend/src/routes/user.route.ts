import PATHS from '@src/common/constants/PATHS';
import { Router } from 'express';
import * as UserController from '../controllers/user.controller';
import { EFromDataType, validateSchema } from '@src/middleware/validateBody';
import { getListUserSchema } from '@src/common/schema';

export const userRouter = Router();
userRouter.get(
  PATHS.Users.Get,
  validateSchema(EFromDataType.Query, getListUserSchema),
  UserController.getListUsers,
);
