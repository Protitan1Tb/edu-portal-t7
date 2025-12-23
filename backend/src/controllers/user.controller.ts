import { userRepo } from '@src/repos/data-source';
import { UserRole } from '@src/repos/entities/User';
import { IReq, IRes } from '@src/routes/common/types';

export const getListUsers = async (req: IReq, res: IRes) => {
  try {
    const { role } = req.query;

    const users = await userRepo.find({
      where: { role: role as UserRole },
      select: ['id', 'username', 'email', 'role'], // Không lấy mật khẩu và token
      order: { id: 'DESC' },
    });

    return res.json({
      message: 'Lấy danh sách thành công',
      count: users.length,
      data: users,
    });
  } catch (error) {
    return res.status(500).json({ message: 'Internal Server Error' });
  }
};
