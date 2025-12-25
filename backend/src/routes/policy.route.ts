import PATHS from '@src/common/constants/PATHS';
import { createPolicySchema, updatePolicySchema } from '@src/common/schema';
import * as PolicyController from '../controllers/policy.controller';
import { EFromDataType, validateSchema } from '@src/middleware/validateBody';
import { Router } from 'express';
import path from 'node:path';

export const policyRouter = Router();

policyRouter.post(
  PATHS.Policies.Create,
  validateSchema(EFromDataType.Body, createPolicySchema),
  PolicyController.createPolicy,
);

policyRouter.put(
  PATHS.Policies.Update,
  validateSchema(EFromDataType.Query, updatePolicySchema),
  PolicyController.updatePolicy,
);

policyRouter.delete(PATHS.Policies.Delete, PolicyController.deletePolicy);
policyRouter.get(PATHS.Policies.Get, PolicyController.getListPolicy);
policyRouter.get(PATHS.Policies.GetByUser, PolicyController.getPoliciesByUser);
