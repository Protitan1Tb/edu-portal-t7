import PATHS from '@src/common/constants/PATHS';
import { createTransactionSchema } from '@src/common/schema';
import { EFromDataType, validateSchema } from '@src/middleware/validateBody';
import { Router } from 'express';
import * as TransactionController from '../controllers/transaction.controller';

export const transactionRouter = Router();

transactionRouter.post(
  PATHS.Transaction.Create,
  validateSchema(EFromDataType.Body, createTransactionSchema),
  TransactionController.createTransaction,
);

// transactionRouter.get(PATHS.Transaction.Get, TransactionController.getListTransactions);
