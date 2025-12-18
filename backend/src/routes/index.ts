import { Router } from 'express';

import PATHS from '@src/common/constants/PATHS';
import * as UserController from '../controllers/user.controller';

/******************************************************************************
                                Setup
******************************************************************************/

const apiRouter = Router();

// ** Add UserRouter ** //

// Init router
const userRouter = Router();

userRouter.post(PATHS.Users.Register, UserController.register);

// Add UserRouter
apiRouter.use(PATHS.Users.Base, userRouter);

/******************************************************************************
                                Export default
******************************************************************************/

export default apiRouter;
