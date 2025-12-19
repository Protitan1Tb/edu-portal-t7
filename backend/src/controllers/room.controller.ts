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

export const updateRoom = async (req: IReq, res: IRes) => {
  try {
    const { id } = req.params;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const body = req.body as Record<string, any>;

    const roomExist = await roomRepo.findOneBy({ id: Number(id) });
    if (!roomExist) {
      return res.status(404).json({ message: 'Room not found' });
    }

    Object.assign(roomExist, body);

    const savedRoom = await roomRepo.save(roomExist);
    return res.json({
      message: 'Update room successfully',
      data: savedRoom,
    });
  } catch (error) {
    return res.status(500).json({ message: 'error during sever update' });
  }
};

export const deleteRoom = async (req: IReq, res: IRes) => {
  try {
    const { id } = req.params;
    const roomExist = await roomRepo.findOneBy({ id: Number(id) });
    if (!roomExist) {
      return res.status(404).json({ message: 'The room not found' });
    }
    await roomRepo.remove(roomExist);
    return res.json({ message: 'Delete course successfully' });
  } catch (error) {
    return res.status(500).json({ message: 'error during sever delete' });
  }
};

export const getListRoom = async (req: IReq, res: IRes) => {
  try {
    const courses = await roomRepo.find();
    return res.json({ data: courses });
  } catch (error) {
    return res.status(500).json({ message: 'error during sever get list course' });
  }
};
