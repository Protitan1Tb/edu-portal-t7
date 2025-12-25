import api from "./api";

// Reusable entity types
export interface CourseInfo {
  id: number;
  code: string;
  title: string;
  content: string;
  parentCourseId: number | null;
  price: number;
  credit: number;
  type: "required" | "general" | "elective";
}

export interface UserInfo {
  id: number;
  username: string;
  email: string;
  role: "student" | "lecturer";
}

export interface RoomInfo {
  id: number;
  code: string;
  block: string;
  numberOfSeats: number;
  carryoutRoom: boolean;
}

export interface SemesterInfo {
  id: number;
  name: string;
  fromYear: number;
  toYear: number;
}

export interface StudentClassInfo {
  id: number;
  studentId: number;
  classId: number;
  student?: UserInfo;
}

// Request types
export interface CreateClassRequest {
  course_id: number;
  lecturer_id: number;
  room_id: number;
  semester_id: number;
  count: number;
  from_session: number;
  to_session: number;
}

export interface GetListClassParams {
  semester_id?: number;
}

export interface RegisterClassRequest {
  student_id: number;
  class_id: number;
}

export interface RegisterClassResponse {
  message: string;
}

export interface CancelRegistrationResponse {
  message: string;
}

// Response types
export interface ClassItem {
  id: number;
  courseId: number;
  lecturerId: number;
  roomId: number;
  semesterId: number;
  count: number;
  fromSession: number;
  toSession: number;
  course?: CourseInfo;
  lecturer?: UserInfo;
  room?: RoomInfo;
  semester?: SemesterInfo;
  classStudents?: StudentClassInfo[];
  currentRegisteredStudents: number;
}

export interface CreateClassResponse {
  message: string;
  data: ClassItem;
}

export interface GetListClassResponse {
  message: string;
  count: number;
  data: ClassItem[];
}

export const classService = {
  createClass: async (
    data: CreateClassRequest
  ): Promise<CreateClassResponse> => {
    const response = await api.post<CreateClassResponse>(
      "/classes/create",
      data
    );
    return response.data;
  },

  getListClasses: async (
    params?: GetListClassParams
  ): Promise<GetListClassResponse> => {
    const response = await api.get<GetListClassResponse>("/classes/all", {
      params
    });
    return response.data;
  },

  registerClass: async (
    data: RegisterClassRequest
  ): Promise<RegisterClassResponse> => {
    const response = await api.post<RegisterClassResponse>(
      "/classes/register",
      data
    );
    return response.data;
  },

  cancelRegistration: async (
    id: number
  ): Promise<CancelRegistrationResponse> => {
    const response = await api.delete<CancelRegistrationResponse>(
      `/classes/delete/${id}`
    );
    return response.data;
  }
};
