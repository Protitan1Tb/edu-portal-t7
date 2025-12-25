import api from "./api";

// Course types matching backend entity
export type CourseType = "required" | "general" | "elective";

export interface Course {
  id: number;
  code: string;
  title: string;
  content: string;
  parentCourseId: number | null;
  price: number;
  credit: number;
  type: CourseType;
}

export interface CreateCourseRequest {
  code: string;
  title: string;
  content: string;
  parentCourseId?: number;
  price?: number;
  credit: number;
  type?: CourseType;
}

export interface UpdateCourseRequest {
  code?: string;
  title?: string;
  content?: string;
  parentCourseId?: number | null;
  price?: number;
  credit?: number;
  type?: CourseType;
}

export interface CourseResponse {
  message: string;
  data?: Course;
}

export interface CourseListResponse {
  data: Course[];
}

export const courseService = {
  getAll: async (): Promise<CourseListResponse> => {
    const response = await api.get<CourseListResponse>("/courses/all");
    return response.data;
  },

  create: async (data: CreateCourseRequest): Promise<CourseResponse> => {
    const response = await api.post<CourseResponse>("/courses/create", data);
    return response.data;
  },

  update: async (
    id: number,
    data: UpdateCourseRequest
  ): Promise<CourseResponse> => {
    const response = await api.put<CourseResponse>(
      `/courses/update/${id}`,
      data
    );
    return response.data;
  },

  delete: async (id: number): Promise<CourseResponse> => {
    const response = await api.delete<CourseResponse>(`/courses/delete/${id}`);
    return response.data;
  }
};

