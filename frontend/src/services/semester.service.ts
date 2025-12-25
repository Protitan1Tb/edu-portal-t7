import api from "./api";

export interface SemesterInfo {
  id: number;
  name: string;
  fromYear: number;
  toYear: number;
}

// Request types
export interface CreateSemesterRequest {
  name: string;
  from_year: number;
  to_year: number;
}

export interface UpdateSemesterRequest {
  name?: string;
  from_year?: number;
  to_year?: number;
}

// Response types
export interface CreateSemesterResponse {
  message: string;
  data: SemesterInfo;
}

export interface GetSemesterResponse {
  message: string;
  data: SemesterInfo;
}

export interface GetListSemestersResponse {
  message: string;
  count: number;
  data: SemesterInfo[];
}

export interface UpdateSemesterResponse {
  message: string;
  data: SemesterInfo;
}

export interface DeleteSemesterResponse {
  message: string;
}

export const semesterService = {
  createSemester: async (
    data: CreateSemesterRequest
  ): Promise<CreateSemesterResponse> => {
    const response = await api.post<CreateSemesterResponse>(
      "/semesters/create",
      data
    );
    return response.data;
  },

  getSemester: async (id: number): Promise<GetSemesterResponse> => {
    const response = await api.get<GetSemesterResponse>(`/semesters/${id}`);
    return response.data;
  },

  getListSemesters: async (): Promise<GetListSemestersResponse> => {
    const response = await api.get<GetListSemestersResponse>("/semesters/all");
    return response.data;
  },

  updateSemester: async (
    id: number,
    data: UpdateSemesterRequest
  ): Promise<UpdateSemesterResponse> => {
    const response = await api.put<UpdateSemesterResponse>(
      `/semesters/${id}`,
      data
    );
    return response.data;
  },

  deleteSemester: async (id: number): Promise<DeleteSemesterResponse> => {
    const response = await api.delete<DeleteSemesterResponse>(
      `/semesters/${id}`
    );
    return response.data;
  }
};

