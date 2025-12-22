import PATHS from '@src/common/constants/PATHS';
import {
  forgetPasswordSchema,
  loginSchema,
  registerSchema,
  resetPasswordSchema,
} from '@src/common/schema';
import { validateBody } from '@src/middleware/validateBody';
import { Router } from 'express';

import * as AuthController from '@src/controllers/auth.controller';

export const authRouter = Router();
authRouter.post(PATHS.Auth.register, validateBody(registerSchema), AuthController.register);
authRouter.post(PATHS.Auth.login, validateBody(loginSchema), AuthController.login);
authRouter.post(
  PATHS.Auth.forgetPassword,
  validateBody(forgetPasswordSchema),
  AuthController.forgetPassword,
);
authRouter.post(
  PATHS.Auth.resetPassword,
  validateBody(resetPasswordSchema),
  AuthController.resetPassword,
);
