import { classRepo, courseRepo, studentClassRepo } from '@src/repos/data-source';
import { Course } from '@src/repos/entities/Course';
import { Room } from '@src/repos/entities/Room';
import { Semester } from '@src/repos/entities/Semester';
import { User } from '@src/repos/entities/User';
import { IReq, IRes } from '@src/routes/common/types';
import { In } from 'typeorm';
import logger from 'jet-logger';
import { StudentClass } from '@src/repos/entities/StudentClass';

export const createClass = async (req: IReq, res: IRes) => {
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

export interface ClassItem {
  id: number;
  courseId: number;
  lecturerId: number;
  roomId: number;
  semesterId: number;
  count: number;
  fromSession: number;
  toSession: number;
  course?: Course;
  lecturer?: User;
  room?: Room;
  semester?: Semester;
  classStudents?: StudentClass[];
  currentRegisteredStudents: number;
}

export interface GetListClassesResponse {
  message: string;
  count: number;
  data: ClassItem[];
}

export const getListClasses = async (req: IReq, res: IRes) => {
  try {
    const { semester_id } = req.query;

    const classes = await classRepo.find({
      where: { semesterId: semester_id as number },
      select: ['id', 'courseId', 'lecturerId', 'roomId', 'count', 'fromSession', 'toSession'],
      order: { id: 'DESC' },
      relations: {
        course: {
          parentCourse: true,
        },
        lecturer: true,
        room: true,
        semester: true,
        classStudents: true,
      },
    });

    // load student_class and count number of current registered students
    const currentRegisteredStudents = await studentClassRepo.find({
      where: { classId: In(classes.map((c) => c.id)) },
    });

    const classItems: ClassItem[] = classes.map((c) => ({
      id: c.id,
      courseId: c.courseId,
      lecturerId: c.lecturerId,
      roomId: c.roomId,
      semesterId: c.semesterId,
      count: c.count,
      fromSession: c.fromSession,
      toSession: c.toSession,
      course: c.course,
      lecturer: c.lecturer,
      room: c.room,
      semester: c.semester,
      classStudents: c.classStudents,
      currentRegisteredStudents:
        currentRegisteredStudents.filter((sc) => sc.classId === c.id)?.length || 0,
    }));

    return res.json({
      message: 'Lấy danh sách thành công',
      count: classes.length,
      data: classItems,
    });
  } catch (error) {
    return res.status(500).json({ message: 'Internal Server Error' });
  }
};

export const registerClass = async (req: IReq, res: IRes) => {
  try {
    const { student_id, class_id } = req.body;
    const newRegistration = studentClassRepo.create({
      studentId: student_id,
      classId: class_id,
    });

    await studentClassRepo.save(newRegistration);

    return res.status(201).json({
      message: 'Đăng ký môn học thành công',
    });
  } catch (error) {
    logger.err(error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
};

export const cancelClassRegistration = async (req: IReq, res: IRes) => {
  try {
    const { id: classId } = req.params;
    const cancelClassRegister = await studentClassRepo.findOneBy({
      classId: classId as number,
      // eslint-disable-next-line @typescript-eslint/non-nullable-type-assertion-style
      studentId: (req.user?.id as number) || 0,
    });

    if (!cancelClassRegister) {
      return res.status(404).json({ message: "Student didn't register this class" });
    }
    await studentClassRepo.remove(cancelClassRegister);
    return res.json({ message: 'Cancel successfully' });
  } catch (error) {
    return res.status(500).json({ message: 'error during sever delete' });
  }
};
