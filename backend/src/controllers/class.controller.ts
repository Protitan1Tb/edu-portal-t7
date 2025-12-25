import { classRepo, courseRepo, studentClassRepo } from '@src/repos/data-source';
import { Semester } from '@src/repos/entities/Semester';
import { IReq, IRes } from '@src/routes/common/types';

export const createClass = async (req: IReq, res: IRes) => {
  console.log(req.user);
  const data = req.body;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const payload: Record<string, any> = {
    courseId: data.course_id,
    lecturerId: data.lecturer_id,
    roomId: data.room_id,
    semesterId: data.semester_id,
    count: data.count,
    fromSession: data.from_session,
    toSession: data.to_session,
  };
  const newClass = classRepo.create(payload);
  await classRepo.save(newClass);
  return res.status(201).json({
    message: 'Tạo lớp học phần thành công',
    data: newClass,
  });
};

export const getListClasses = async (req: IReq, res: IRes) => {
  try {
    const { semester_id } = req.query;

    const classes = await classRepo.find({
      where: { semester: semester_id as Semester },
      select: ['id', 'courseId', 'lecturerId', 'roomId', 'count', 'fromSession', 'toSession'],
      order: { id: 'DESC' },
    });

    return res.json({
      message: 'Lấy danh sách thành công',
      count: classes.length,
      data: classes,
    });
  } catch (error) {
    return res.status(500).json({ message: 'Internal Server Error' });
  }
};

export const registerClass = async (req: IReq, res: IRes) => {
  const { student_id, class_id } = req.body;
  const newRegistration = studentClassRepo.create({
    studentId: student_id,
    classId: class_id,
  });

  await studentClassRepo.save(newRegistration);

  return res.status(201).json({
    message: 'Đăng ký môn học thành công',
  });
};

export const cancelClassRegistration = async (req: IReq, res: IRes) => {
  try {
    const { id } = req.params;
    const cancelClassRegister = await studentClassRepo.findOneBy({ id: Number(id) });
    if (!cancelClassRegister) {
      return res.status(404).json({ message: 'The class not found' });
    }
    await studentClassRepo.remove(cancelClassRegister);
    return res.json({ message: 'Delete class successfully' });
  } catch (error) {
    return res.status(500).json({ message: 'error during sever delete' });
  }
};
