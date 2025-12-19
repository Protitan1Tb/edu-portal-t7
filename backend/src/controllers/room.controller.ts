import { roomRepo } from '@src/repos/data-source';
import { IReq, IRes } from '@src/routes/common/types';

export const createRoom = async (req: IReq, res: IRes) => {
  const { code, block, numberOfSeats } = req.body;

  const newRoom = roomRepo.create({
    code,
    block,
    numberOfSeats,
    carryoutRoom: false,
  });
  await roomRepo.save(newRoom);
  return res.json({
    message: 'Course created successfully',
  });
};
