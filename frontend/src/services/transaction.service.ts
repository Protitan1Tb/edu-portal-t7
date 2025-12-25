import api from "./api";

// Request types
export interface CreateTransactionRequest {
  user_id: number;
  semester_id: number;
  value: number;
}

// Response types
export interface TransactionInfo {
  id: number;
  userId: number;
  semesterId: number;
  status: "PAID" | "OVERDUE";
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

  getTransactions: async (): Promise<GetTransactionsResponse> => {
    const response = await api.get<GetTransactionsResponse>("/transactions/all");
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

