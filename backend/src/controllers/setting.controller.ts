import { settingRepo } from '@src/repos/data-source';
import { IReq, IRes } from '@src/routes/common/types';

/**
 * Get all settings as a key-value object
 */
export const getSettings = async (_req: IReq, res: IRes) => {
  try {
    const settings = await settingRepo.find();

    // Transform array to object with name as key
    const settingsObject = settings.reduce(
      (acc, setting) => {
        acc[setting.name] = setting.value;
        return acc;
      },
      {} as Record<string, string>,
    );

    return res.json({ data: settingsObject });
  } catch (error) {
    return res.status(500).json({ message: 'Error during fetching settings' });
  }
};

/**
 * Get a single setting by name
 */
export const getSettingByName = async (req: IReq, res: IRes) => {
  try {
    const { name } = req.params;
    const setting = await settingRepo.findOneBy({ name: name as string });

    if (!setting) {
      return res.status(404).json({ message: 'Setting not found' });
    }

    return res.json({ data: setting });
  } catch (error) {
    return res.status(500).json({ message: 'Error during fetching setting' });
  }
};

/**
 * Create a new setting
 */
export const createSetting = async (req: IReq, res: IRes) => {
  try {
    const { name, value } = req.body;

    // Check if setting with this name already exists
    const existingSetting = await settingRepo.findOneBy({ name: name as string });
    if (existingSetting) {
      return res.status(400).json({ message: 'Setting with this name already exists' });
    }

    const newSetting = settingRepo.create({ name: name as string, value: value as string });
    await settingRepo.save(newSetting);

    return res.json({
      message: 'Setting created successfully',
      data: newSetting,
    });
  } catch (error) {
    return res.status(500).json({ message: 'Error during creating setting' });
  }
};

/**
 * Update a setting by name
 */
export const updateSetting = async (req: IReq, res: IRes) => {
  try {
    const { name } = req.params;
    const { value } = req.body;

    const setting = await settingRepo.findOneBy({ name: name as string });
    if (!setting) {
      return res.status(404).json({ message: 'Setting not found' });
    }

    setting.value = value as string;
    const savedSetting = await settingRepo.save(setting);

    return res.json({
      message: 'Setting updated successfully',
      data: savedSetting,
    });
  } catch (error) {
    return res.status(500).json({ message: 'Error during updating setting' });
  }
};

/**
 * Update multiple settings at once (bulk update)
 */
export const updateSettings = async (req: IReq, res: IRes) => {
  try {
    const settingsToUpdate = req.body as Record<string, string>;

    const updatedSettings: Record<string, string> = {};

    for (const [name, value] of Object.entries(settingsToUpdate)) {
      let setting = await settingRepo.findOneBy({ name });

      if (setting) {
        setting.value = value;
      } else {
        setting = settingRepo.create({ name, value });
      }

      await settingRepo.save(setting);
      updatedSettings[name] = value;
    }

    return res.json({
      message: 'Settings updated successfully',
      data: updatedSettings,
    });
  } catch (error) {
    return res.status(500).json({ message: 'Error during updating settings' });
  }
};

/**
 * Delete a setting by name
 */
export const deleteSetting = async (req: IReq, res: IRes) => {
  try {
    const { name } = req.params;
    const setting = await settingRepo.findOneBy({ name: name as string });

    if (!setting) {
      return res.status(404).json({ message: 'Setting not found' });
    }

    await settingRepo.remove(setting);
    return res.json({ message: 'Setting deleted successfully' });
  } catch (error) {
    return res.status(500).json({ message: 'Error during deleting setting' });
  }
};
