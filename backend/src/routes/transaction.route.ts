import PATHS from '@src/common/constants/PATHS';
import { Router } from 'express';
import * as TransactionController from '../controllers/transaction.controller';
import { EFromDataType, validateSchema } from '@src/middleware/validateBody';
import { createTransactionSchema } from '@src/common/schema';

export const transactionRouter = Router();

transactionRouter.get(PATHS.Transactions.Get, TransactionController.getTransactions);
transactionRouter.get(PATHS.Transactions.GetByUser, TransactionController.getTransactionsByUser);
transactionRouter.post(
  PATHS.Transactions.Create,
  validateSchema(EFromDataType.Body, createTransactionSchema),
  TransactionController.createTransaction,
);
transactionRouter.get(PATHS.Transactions.Get, TransactionController.getTransactionBySemester);
