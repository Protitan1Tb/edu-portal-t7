import { transactionRepo } from '@src/repos/data-source';
import { IReq, IRes } from '@src/routes/common/types';

export const createTransaction = async (req: IReq, res: IRes) => {
  try {
    const { user_id, semester_id, status, value } = req.body;

    const newTransaction = transactionRepo.create({
      userId: user_id,
      semesterId: semester_id,
      status,
      value,
      paymentDate: new Date(),
    });

    await transactionRepo.save(newTransaction);

    return res.status(201).json({
      message: 'Transaction created successfully',
      data: newTransaction,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Error during server create transaction' });
  }
};
