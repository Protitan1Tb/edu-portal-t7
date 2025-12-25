import api from "./api";

export interface PolicyInfo {
  id: number;
  name: string;
  discountPercent: number;
}

// Request types
export interface CreatePolicyRequest {
  name: string;
  discount_percent: number;
}

export interface UpdatePolicyRequest {
  discount_percent: number;
}

export interface GetListPoliciesParams {
  student_id?: number;
}

// Response types
export interface CreatePolicyResponse {
  message: string;
}

export interface GetListPoliciesResponse {
  message: string;
  count: number;
  data: PolicyInfo[];
}

export interface GetPoliciesByUserResponse {
  data: PolicyInfo[];
}

export interface UpdatePolicyResponse {
  message: string;
  data: PolicyInfo;
}

export interface DeletePolicyResponse {
  message: string;
}

export const policyService = {
  createPolicy: async (
    data: CreatePolicyRequest
  ): Promise<CreatePolicyResponse> => {
    const response = await api.post<CreatePolicyResponse>(
      "/policies/create",
      data
    );
    return response.data;
  },

  getListPolicies: async (
    params?: GetListPoliciesParams
  ): Promise<GetListPoliciesResponse> => {
    const response = await api.get<GetListPoliciesResponse>("/policies/all", {
      params
    });
    return response.data;
  },

  getPoliciesByUser: async (
    userId: number
  ): Promise<GetPoliciesByUserResponse> => {
    const response = await api.get<GetPoliciesByUserResponse>(
      `/policies/user/${userId}`
    );
    return response.data;
  },

  updatePolicy: async (
    id: number,
    data: UpdatePolicyRequest
  ): Promise<UpdatePolicyResponse> => {
    const response = await api.put<UpdatePolicyResponse>(
      `/policies/update/${id}`,
      data
    );
    return response.data;
  },

  deletePolicy: async (id: number): Promise<DeletePolicyResponse> => {
    const response = await api.delete<DeletePolicyResponse>(
      `/policies/delete/${id}`
    );
    return response.data;
  }
};
