import PATHS from '@src/common/constants/PATHS';
import { createCourseSchema, updateCourseSchema } from '@src/common/schema';
import { validateBody } from '@src/middleware/validateBody';
import { Router } from 'express';
import * as CourseController from '../controllers/course.controller';

export const courseRouter = Router();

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
