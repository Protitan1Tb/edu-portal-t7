import api from "./api";

// Enums
export type UserRole = "student" | "lecturer";

// Request types
export interface GetListUsersParams {
  role?: UserRole;
}

// Response types
export interface UserItem {
  id: number;
  username: string;
  email: string;
  role: UserRole;
}

export interface GetListUsersResponse {
  message: string;
  count: number;
  data: UserItem[];
}

export const userService = {
  getListUsers: async (
    params?: GetListUsersParams
  ): Promise<GetListUsersResponse> => {
    const response = await api.get<GetListUsersResponse>("/users/all", {
      params
    });
    return response.data;
  }
};
