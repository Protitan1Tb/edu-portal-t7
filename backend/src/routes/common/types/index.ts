import { User } from '@src/repos/entities/User';
import { Response, Request } from 'express';

/******************************************************************************
                                Types
******************************************************************************/

type TRecord = Record<string, unknown>;
export type IReq = Request<TRecord, void, TRecord, TRecord> & {
  user?: User;
};
export type IRes = Response<unknown, TRecord>;
