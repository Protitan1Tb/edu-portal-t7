import PATHS from '@src/common/constants/PATHS';
import { Router } from 'express';
import * as TransactionController from '../controllers/transaction.controller';

export const transactionRouter = Router();

transactionRouter.post(PATHS.Transactions.Create, TransactionController.createTransaction);
transactionRouter.get(PATHS.Transactions.Get, TransactionController.getTransactions);
transactionRouter.get(PATHS.Transactions.GetByUser, TransactionController.getTransactionsByUser);
