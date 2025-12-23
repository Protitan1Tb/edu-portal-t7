import PATHS from '@src/common/constants/PATHS';
import {
  forgetPasswordSchema,
  loginSchema,
  registerSchema,
  resetPasswordSchema,
} from '@src/common/schema';
import { EFromDataType, validateSchema } from '@src/middleware/validateBody';
import { Router } from 'express';

import * as AuthController from '@src/controllers/auth.controller';

export const authRouter = Router();
authRouter.post(
  PATHS.Auth.register,
  validateSchema(EFromDataType.Body, registerSchema),
  AuthController.register,
);
authRouter.post(
  PATHS.Auth.login,
  validateSchema(EFromDataType.Body, loginSchema),
  AuthController.login,
);
authRouter.post(
  PATHS.Auth.forgetPassword,
  validateSchema(EFromDataType.Body, forgetPasswordSchema),
  AuthController.forgetPassword,
);
authRouter.post(
  PATHS.Auth.resetPassword,
  validateSchema(EFromDataType.Body, resetPasswordSchema),
  AuthController.resetPassword,
);
