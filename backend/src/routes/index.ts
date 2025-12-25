import { Router } from 'express';
import PATHS from '@src/common/constants/PATHS';
import { checkTokenMiddleware } from '@src/middleware/check-token';
import { authRouter } from './auth.route';
import { courseRouter } from './course.route';
import { roomRouter } from './room.route';
import { userRouter } from './user.route';
import { classRouter } from './class.route';
import { policyRouter } from './policy.route';
import { semesterRouter } from './semester.route';
import { transactionRouter } from './transaction.route';
import { settingRouter } from './setting.route';
import { transactionRouter } from './transaction.route';

const apiRouter = Router();

apiRouter.use(PATHS.Auth.Base, authRouter);

apiRouter.use(PATHS.Coures.Base, checkTokenMiddleware, courseRouter);

apiRouter.use(PATHS.Rooms.Base, checkTokenMiddleware, roomRouter);

apiRouter.use(PATHS.Users.Base, checkTokenMiddleware, userRouter);

apiRouter.use(PATHS.Classes.Base, checkTokenMiddleware, classRouter);

apiRouter.use(PATHS.Policies.Base, checkTokenMiddleware, policyRouter);

apiRouter.use(PATHS.Semesters.Base, checkTokenMiddleware, semesterRouter);

apiRouter.use(PATHS.Transaction.Base, checkTokenMiddleware, transactionRouter);

apiRouter.use(PATHS.Settings.Base, checkTokenMiddleware, settingRouter);

apiRouter.use(PATHS.Transactions.Base, checkTokenMiddleware, transactionRouter);

export default apiRouter;
