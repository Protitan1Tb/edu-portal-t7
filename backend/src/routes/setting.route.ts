import PATHS from '@src/common/constants/PATHS';
import {
  createSettingSchema,
  updateSettingSchema,
  updateSettingsBulkSchema,
} from '@src/common/schema';
import { EFromDataType, validateSchema } from '@src/middleware/validateBody';
import { Router } from 'express';
import * as SettingController from '../controllers/setting.controller';

export const settingRouter = Router();

// Get all settings as key-value object
settingRouter.get(PATHS.Settings.Get, SettingController.getSettings);

// Create new setting
settingRouter.post(
  PATHS.Settings.Create,
  validateSchema(EFromDataType.Body, createSettingSchema),
  SettingController.createSetting,
);

// Bulk update settings (must be before /:name routes)
settingRouter.put(
  PATHS.Settings.UpdateBulk,
  validateSchema(EFromDataType.Body, updateSettingsBulkSchema),
  SettingController.updateSettings,
);

// Get single setting by name
settingRouter.get(PATHS.Settings.GetByName, SettingController.getSettingByName);

// Update single setting by name
settingRouter.put(
  PATHS.Settings.Update,
  validateSchema(EFromDataType.Body, updateSettingSchema),
  SettingController.updateSetting,
);

// Delete setting by name
settingRouter.delete(PATHS.Settings.Delete, SettingController.deleteSetting);
