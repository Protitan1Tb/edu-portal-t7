import { transactionRepo } from '@src/repos/data-source';
import { TransactionStatus } from '@src/repos/entities/Transaction';
import { IReq, IRes } from '@src/routes/common/types';

export const createTransaction = async (req: IReq, res: IRes) => {
  try {
    const { user_id, semester_id, value } = req.body;

    const newTransaction = transactionRepo.create({
      userId: user_id,
      semesterId: semester_id,
      value,
      status: TransactionStatus.PAID,
      paymentDate: new Date(),
    });

    await transactionRepo.save(newTransaction);

    return res.status(201).json({
      message: 'Payment successful',
      data: newTransaction,
    });
  } catch (error) {
    return res.status(500).json({ message: 'Internal Server Error' });
  }
};

export const getTransactions = async (req: IReq, res: IRes) => {
  try {
    const transactions = await transactionRepo.find({
      relations: ['user', 'semester'],
      order: { paymentDate: 'DESC' },
    });

    return res.json({
      message: 'Transactions retrieved successfully',
      count: transactions.length,
      data: transactions,
    });
  } catch (error) {
    return res.status(500).json({ message: 'Internal Server Error' });
  }
};

export const getTransactionsByUser = async (req: IReq, res: IRes) => {
  try {
    const { userId } = req.params;

    const transactions = await transactionRepo.find({
      where: { userId: Number(userId) },
      relations: ['semester'],
      order: { paymentDate: 'DESC' },
    });

    return res.json({
      message: 'User transactions retrieved successfully',
      count: transactions.length,
      data: transactions,
    });
  } catch (error) {
    return res.status(500).json({ message: 'Internal Server Error' });
  }
};

export const getTransactionBySemester = async (req: IReq, res: IRes) => {
  try {
    const { semester_id, user_id } = req.query;

    const isStudent = req.user?.role === 'student';

    const transactions = await transactionRepo.find({
      where: {
        semesterId: semester_id as number,
        userId: (user_id as number) || isStudent ? req.user?.id : undefined,
      },
      relations: {
        user: true,
        semester: true,
      },
      order: {
        paymentDate: 'DESC',
      },
    });
    console.log('------1');

    return res.json({
      message: 'Get transactions successfully',
      count: transactions.length,
      data: transactions,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
};
