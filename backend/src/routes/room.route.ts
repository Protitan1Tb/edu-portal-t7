import PATHS from '@src/common/constants/PATHS';
import { createRoomSchema, updateRoomSchema } from '@src/common/schema';
import { validateBody } from '@src/middleware/validateBody';
import { Router } from 'express';
import * as RoomController from '../controllers/room.controller';

export const roomRouter = Router();

roomRouter.post(PATHS.Rooms.Create, validateBody(createRoomSchema), RoomController.createRoom);
roomRouter.put(PATHS.Rooms.Update, validateBody(updateRoomSchema), RoomController.updateRoom);
roomRouter.delete(PATHS.Rooms.Delete, RoomController.deleteRoom);
roomRouter.get(PATHS.Rooms.Get, RoomController.getListRoom);
