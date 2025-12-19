import { Router } from 'express';

import PATHS from '@src/common/constants/PATHS';
import * as UserController from '../controllers/user.controller';
import { validateBody } from '@src/middleware/validateBody';
import {
  createCourseSchema,
  createRoomSchema,
  loginSchema,
  registerSchema,
  updateCourseSchema,
  updateRoomSchema,
} from '@src/common/schema';
import { checkTokenMiddleware } from '@src/middleware/check-token';
import { Course } from '@src/repos/entities/Course';
import * as CourseController from '../controllers/course.controller';
import * as RoomController from '../controllers/room.controller';
import { Room } from '@src/repos/entities/Room';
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

const courseRouter = Router();

courseRouter.post(
  PATHS.Coures.Create,
  validateBody(createCourseSchema),
  CourseController.createCourse,
);
courseRouter.put(
  PATHS.Coures.Update,
  validateBody(updateCourseSchema),
  CourseController.updateCourse,
);
courseRouter.delete(PATHS.Coures.Delete, CourseController.deleteCourse);
courseRouter.get(PATHS.Coures.Get, CourseController.getListCourse);

// Add CourseRouter
apiRouter.use(PATHS.Coures.Base, courseRouter);

const roomRouter = Router();

roomRouter.post(PATHS.Rooms.Create, validateBody(createRoomSchema), RoomController.createRoom);
roomRouter.put(PATHS.Rooms.Update, validateBody(updateRoomSchema), RoomController.updateRoom);
roomRouter.delete(PATHS.Rooms.Delete, CourseController.deleteCourse);
roomRouter.get(PATHS.Rooms.Get, CourseController.getListCourse);

// Add RoomRouter
apiRouter.use(PATHS.Rooms.Base, roomRouter);
export default apiRouter;
