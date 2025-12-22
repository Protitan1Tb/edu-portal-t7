import { Router } from 'express';
import PATHS from '@src/common/constants/PATHS';
import { checkTokenMiddleware } from '@src/middleware/check-token';
import { authRouter } from './auth.route';
import { courseRouter } from './course.route';
import { roomRouter } from './room.route';

const apiRouter = Router();

apiRouter.use(PATHS.Auth.Base, authRouter);

const userRouter = Router();

userRouter.get('/test', checkTokenMiddleware, (req, res) => {
  res.json({});
});

apiRouter.use(PATHS.Users.Base, userRouter);

apiRouter.use(PATHS.Coures.Base, courseRouter);

apiRouter.use(PATHS.Rooms.Base, roomRouter);
export default apiRouter;
