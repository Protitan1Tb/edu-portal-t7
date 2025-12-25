import { policyRepo, userPoliciesRepo } from '@src/repos/data-source';
import { IReq, IRes } from '@src/routes/common/types';

export const createPolicy = async (req: IReq, res: IRes) => {
  try {
    const { name, discount_percent } = req.body;

    const newPolicy = policyRepo.create({
      name,
      discountPercent: discount_percent,
    });

    await policyRepo.save(newPolicy);

    return res.status(201).json({
      message: 'Policy created successfully',
    });
  } catch (error) {
    return res.status(500).json({ message: 'Internal Server Error' });
  }
};
export const updatePolicy = async (req: IReq, res: IRes) => {
  try {
    const { id } = req.params;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const body = req.body as Record<string, any>;

    const policyExist = await policyRepo.findOneBy({ id: Number(id) });
    if (!policyExist) {
      return res.status(404).json({ message: 'Policy not found' });
    }

    policyExist.discountPercent = body.discount_percent;

    const savedPolicy = await policyRepo.save(policyExist);
    return res.json({
      message: 'Update policy successfully',
      data: savedPolicy,
    });
  } catch (error) {
    return res.status(500).json({ message: 'error during server update' });
  }
};

export const deletePolicy = async (req: IReq, res: IRes) => {
  try {
    const { id } = req.params;
    const policyExist = await policyRepo.findOneBy({ id: Number(id) });
    if (!policyExist) {
      return res.status(404).json({ message: 'The policy not found' });
    }
    await policyRepo.remove(policyExist);
    return res.json({ message: 'Delete policy successfully' });
  } catch (error) {
    return res.status(500).json({ message: 'error during server delete' });
  }
};

export const getListPolicy = async (req: IReq, res: IRes) => {
  try {
    const { student_id } = req.query;

    const policies = await policyRepo.find({
      where: {
        userPolicies: {
          userId: (student_id as number) || req.user?.id,
        },
      },
      select: ['id', 'name', 'discountPercent'],
      order: { id: 'DESC' },
      relations: {
        userPolicies: true,
      },
    });
    return res.json({
      message: 'Lấy danh sách policy thành công',
      count: policies.length,
      data: policies,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
};

export const getPoliciesByUser = async (req: IReq, res: IRes) => {
  try {
    const { userId } = req.params;

    const userPolicies = await userPoliciesRepo.find({
      where: { userId: Number(userId) },
      relations: ['policy'],
    });

    const policies = userPolicies.filter((up) => up.policy).map((up) => up.policy);

    return res.json({ data: policies });
  } catch (error) {
    return res.status(500).json({ message: 'Error fetching user policies' });
  }
};
