import { courseRepo } from '@src/repos/data-source';
import { IReq, IRes } from '@src/routes/common/types';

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
  // Implementation for updating a course
};
export const deleteCourse = async (req: IReq, res: IRes) => {
  // Implementation for deleting a course
};
