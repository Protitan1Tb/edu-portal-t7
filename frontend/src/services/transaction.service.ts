import api from "./api";

// Request types
export interface CreateTransactionRequest {
  user_id: number;
  semester_id: number;
  value: number;
  status: "paid" | "overdue";
}

// Response types
export interface TransactionInfo {
  id: number;
  userId: number;
  semesterId: number;
  status: "paid" | "overdue";
  value: number;
  paymentDate: string;
}

export interface CreateTransactionResponse {
  message: string;
  data: TransactionInfo;
}

export interface GetTransactionsResponse {
  message: string;
  count: number;
  data: TransactionInfo[];
}

export interface GetTransactionsParams {
  semester_id?: number;
  user_id?: number;
}

export const transactionService = {
  createTransaction: async (
    data: CreateTransactionRequest
  ): Promise<CreateTransactionResponse> => {
    const response = await api.post<CreateTransactionResponse>(
      "/transactions/create",
      data
    );
    return response.data;
  },

  getTransactions: async (
    params?: GetTransactionsParams
  ): Promise<GetTransactionsResponse> => {
    const response = await api.get<GetTransactionsResponse>(
      "/transactions/all",
      { params }
    );
    return response.data;
  },

  getTransactionsByUser: async (
    userId: number
  ): Promise<GetTransactionsResponse> => {
    const response = await api.get<GetTransactionsResponse>(
      `/transactions/user/${userId}`
    );
    return response.data;
  }
};
