import { create } from "zustand";
import { settingService } from "../services/setting.service";

interface SettingState {
  settings: Record<string, string>;
  isLoading: boolean;
  error: string | null;
  fetchSettings: () => Promise<void>;
  getSetting: (key: string) => string | undefined;
}

export const useSettingStore = create<SettingState>()((set, get) => ({
  settings: {},
  isLoading: false,
  error: null,

  fetchSettings: async () => {
    // Don't refetch if already loaded
    if (Object.keys(get().settings).length > 0) {
      return;
    }

    set({ isLoading: true, error: null });

    try {
      const response = await settingService.getSettings();
      set({
        settings: response.data,
        isLoading: false
      });
    } catch (error) {
      set({
        error:
          error instanceof Error ? error.message : "Failed to fetch settings",
        isLoading: false
      });
    }
  },

  getSetting: (key: string) => {
    return get().settings[key];
  }
}));
