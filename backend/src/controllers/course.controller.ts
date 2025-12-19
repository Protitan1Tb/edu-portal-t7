import { createCourseSchema } from '@src/common/schema';
import { courseRepo } from '@src/repos/data-source';
import { IReq, IRes } from '@src/routes/common/types';
import z from 'zod';

export const createCourse = async (req: IReq, res: IRes) => {
  const { code, title, content, parentCourseId, price } = req.body;
  const newCourse = courseRepo.create({
    code,
    title,
    content,
    parentCourseId,
    price,
  });
  await courseRepo.save(newCourse);
  return res.json({
    message: 'Course created successfully',
  });
};

export const updateCourse = async (req: IReq, res: IRes) => {
  try {
    const { id } = req.params;

    const courseExist = await courseRepo.findOneBy({ id: Number(id) });
    if (!courseExist) {
      return res.status(404).json({ message: 'The subject not found' });
    }

    const savedCourse = await courseRepo.save(req.body);

    return res.json({
      message: 'Update course successfully',
      data: savedCourse,
    });
  } catch (error) {
    return res.status(500).json({ message: 'error during sever update' });
  }
};
export const deleteCourse = async (req: IReq, res: IRes) => {
  //
};
