import PATHS from '@src/common/constants/PATHS';
import { Router } from 'express';
import * as SemesterController from '../controllers/semester.controller';

export const semesterRouter = Router();

semesterRouter.get(PATHS.Semesters.Get, SemesterController.getListSemester);
