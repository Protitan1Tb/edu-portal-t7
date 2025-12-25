import { semesterRepo } from '@src/repos/data-source';
import { IReq, IRes } from '@src/routes/common/types';

export const getListSemester = async (req: IReq, res: IRes) => {
  try {
    const semesters = await semesterRepo.find();
    return res.json({ data: semesters });
  } catch (error) {
    return res.status(500).json({ message: 'Error during get list semester' });
  }
};

