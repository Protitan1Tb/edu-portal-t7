import { Router } from 'express';

import PATHS from '@src/common/constants/PATHS';
import * as UserRoutes from './UserRoutes';

/******************************************************************************
                                Setup
******************************************************************************/

const apiRouter = Router();

// ** Add UserRouter ** //

// Init router
const userRouter = Router();

// Get all users
userRouter.post(PATHS.Users.Add, UserRoutes.register);

// Add UserRouter
apiRouter.use(PATHS.Users.Base, userRouter);

/******************************************************************************
                                Export default
******************************************************************************/

export default apiRouter;
