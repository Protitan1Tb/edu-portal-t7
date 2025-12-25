import { createCourseSchema } from '@src/common/schema';
import { courseRepo } from '@src/repos/data-source';
import { Course } from '@src/repos/entities/Course';
import { IReq, IRes } from '@src/routes/common/types';
import { DeepPartial } from 'typeorm';
import z from 'zod';

export const createCourse = async (req: IReq, res: IRes) => {
  const { code, title, content, parentCourseId, price, credit } = req.body;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const payload: Record<string, any> = {
    code,
    title,
    content,
    parentCourseId,
    price,
    credit,
  };

  if (parentCourseId) {
    payload.parentCourse = { id: parentCourseId };
  }

  const newCourse = courseRepo.create(payload);
  await courseRepo.save(newCourse);
  return res.json({
    message: 'Course created successfully',
  });
};

export const updateCourse = async (req: IReq, res: IRes) => {
  try {
    const { id } = req.params;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const body = req.body as Record<string, any>;

    const courseExist = await courseRepo.findOneBy({ id: Number(id) });
    if (!courseExist) {
      return res.status(404).json({ message: 'The subject not found' });
    }

    Object.assign(courseExist, body);

    const savedCourse = await courseRepo.save(courseExist);

    return res.json({
      message: 'Update course successfully',
      data: savedCourse,
    });
  } catch (error) {
    return res.status(500).json({ message: 'error during sever update' });
  }
};
export const deleteCourse = async (req: IReq, res: IRes) => {
  try {
    const { id } = req.params;
    const courseExist = await courseRepo.findOneBy({ id: Number(id) });
    if (!courseExist) {
      return res.status(404).json({ message: 'The subject not found' });
    }
    await courseRepo.remove(courseExist);
    return res.json({ message: 'Delete course successfully' });
  } catch (error) {
    return res.status(500).json({ message: 'error during sever delete' });
  }
};

export const getListCourse = async (req: IReq, res: IRes) => {
  try {
    const courses = await courseRepo.find();
    return res.json({ data: courses });
  } catch (error) {
    return res.status(500).json({ message: 'error during sever get list course' });
  }
};
