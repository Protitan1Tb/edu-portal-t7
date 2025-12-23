import { Router } from 'express';
import PATHS from '@src/common/constants/PATHS';
import { checkTokenMiddleware } from '@src/middleware/check-token';
import { authRouter } from './auth.route';
import { courseRouter } from './course.route';
import { roomRouter } from './room.route';
import { userRouter } from './user.route';
import { classRouter } from './class.route';

const apiRouter = Router();

apiRouter.use(PATHS.Auth.Base, authRouter);

apiRouter.use(PATHS.Coures.Base, checkTokenMiddleware, courseRouter);

apiRouter.use(PATHS.Rooms.Base, roomRouter);

apiRouter.use(PATHS.Users.Base, userRouter);

apiRouter.use(PATHS.Classes.Base, classRouter);
export default apiRouter;
