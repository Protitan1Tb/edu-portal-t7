import api from "./api";

// Response types
export interface GetSettingsResponse {
  data: Record<string, string>;
}

export interface GetSettingByNameResponse {
  data: {
    id: number;
    name: string;
    value: string;
  };
}

export interface CreateSettingRequest {
  name: string;
  value?: string | null;
}

export interface CreateSettingResponse {
  message: string;
  data: {
    id: number;
    name: string;
    value: string;
  };
}

export interface UpdateSettingRequest {
  value?: string | null;
}

export interface UpdateSettingResponse {
  message: string;
  data: {
    id: number;
    name: string;
    value: string;
  };
}

export interface UpdateSettingsBulkRequest {
  [key: string]: string | null;
}

export interface UpdateSettingsBulkResponse {
  message: string;
  data: Record<string, string>;
}

export interface DeleteSettingResponse {
  message: string;
}

export const settingService = {
  /**
   * Get all settings as key-value object
   */
  getSettings: async (): Promise<GetSettingsResponse> => {
    const response = await api.get<GetSettingsResponse>("/settings/all");
    return response.data;
  },

  /**
   * Get a single setting by name
   */
  getSettingByName: async (name: string): Promise<GetSettingByNameResponse> => {
    const response = await api.get<GetSettingByNameResponse>(
      `/settings/${name}`
    );
    return response.data;
  },

  /**
   * Create a new setting
   */
  createSetting: async (
    data: CreateSettingRequest
  ): Promise<CreateSettingResponse> => {
    const response = await api.post<CreateSettingResponse>(
      "/settings/create",
      data
    );
    return response.data;
  },

  /**
   * Update a single setting by name
   */
  updateSetting: async (
    name: string,
    data: UpdateSettingRequest
  ): Promise<UpdateSettingResponse> => {
    const response = await api.put<UpdateSettingResponse>(
      `/settings/${name}`,
      data
    );
    return response.data;
  },

  /**
   * Bulk update multiple settings at once
   */
  updateSettingsBulk: async (
    data: UpdateSettingsBulkRequest
  ): Promise<UpdateSettingsBulkResponse> => {
    const response = await api.put<UpdateSettingsBulkResponse>(
      "/settings/bulk",
      data
    );
    return response.data;
  },

  /**
   * Delete a setting by name
   */
  deleteSetting: async (name: string): Promise<DeleteSettingResponse> => {
    const response = await api.delete<DeleteSettingResponse>(
      `/settings/${name}`
    );
    return response.data;
  }
};
