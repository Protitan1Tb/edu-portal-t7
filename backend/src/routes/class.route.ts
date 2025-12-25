import PATHS from '@src/common/constants/PATHS';
import { CreateClassSchema, GetListClassSchema, RegisterClassSchema } from '@src/common/schema';
import { EFromDataType, validateSchema } from '@src/middleware/validateBody';
import { Router } from 'express';
import * as ClassController from '../controllers/class.controller';

export const classRouter = Router();

classRouter.post(
  PATHS.Classes.Create,
  validateSchema(EFromDataType.Body, CreateClassSchema),
  ClassController.createClass,
);

classRouter.get(
  PATHS.Classes.Get,
  validateSchema(EFromDataType.Query, GetListClassSchema),
  ClassController.getListClasses,
);

classRouter.post(
  PATHS.Classes.Register,
  validateSchema(EFromDataType.Body, RegisterClassSchema),
  ClassController.registerClass,
);

classRouter.delete(PATHS.Classes.Delete, ClassController.cancelClassRegistration);
