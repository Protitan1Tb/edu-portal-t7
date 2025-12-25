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
  name?: string;
  discount_percent?: number;
}

// Response types
export interface CreatePolicyResponse {
  message: string;
}

export interface GetListPoliciesResponse {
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

  getListPolicies: async (): Promise<GetListPoliciesResponse> => {
    const response = await api.get<GetListPoliciesResponse>("/policies/all");
    return response.data;
  },

  getPoliciesByUser: async (userId: number): Promise<GetListPoliciesResponse> => {
    const response = await api.get<GetListPoliciesResponse>(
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
