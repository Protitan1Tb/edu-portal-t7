import { Router } from 'express';

import PATHS from '@src/common/constants/PATHS';
import * as UserController from '../controllers/user.controller';
import { validateBody } from '@src/middleware/validateBody';
import { loginSchema, registerSchema } from '@src/common/schema';
import { checkTokenMiddleware } from '@src/middleware/check-token';

/******************************************************************************
                                Setup
******************************************************************************/

const apiRouter = Router();

// ** Add UserRouter ** //

// Init router
const userRouter = Router();

userRouter.post(PATHS.Users.Register, validateBody(registerSchema), UserController.register);

userRouter.post(PATHS.Users.Login, validateBody(loginSchema), UserController.login);

userRouter.get('/test', checkTokenMiddleware, (req, res) => {
  res.json({});
});
// Add UserRouter
apiRouter.use(PATHS.Users.Base, userRouter);

/******************************************************************************
                                Export default
******************************************************************************/

export default apiRouter;
