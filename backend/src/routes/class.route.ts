import PATHS from '@src/common/constants/PATHS';
import { CreateClassSchema, GetListClassSchema } from '@src/common/schema';
import { EFromDataType, validateSchema } from '@src/middleware/validateBody';
import { Router } from 'express';
import * as ClassController from '../controllers/class.controller';
import { checkTokenMiddleware } from '@src/middleware/check-token';

export const classRouter = Router();

classRouter.post(
  PATHS.Classes.Create,
  checkTokenMiddleware,
  validateSchema(EFromDataType.Body, CreateClassSchema),
  ClassController.createClass,
);

classRouter.get(
  PATHS.Classes.Get,
  validateSchema(EFromDataType.Query, GetListClassSchema),
  ClassController.getListClasses,
);
