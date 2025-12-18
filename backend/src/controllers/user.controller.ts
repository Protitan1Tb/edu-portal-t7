import { isNumber } from 'jet-validators';
import { transform } from 'jet-validators/utils';

import HTTP_STATUS_CODES from '@src/common/constants/HTTP_STATUS_CODES';

import { IReq, IRes } from '../routes/common/types';
import { parseReq } from '../routes/common/util';

/**
 * Body:
 *
 *
 */

export const register = (req: IReq, res: IRes) => {
  return res.json({
    message: 'Hello World from Register API',
  });
};
