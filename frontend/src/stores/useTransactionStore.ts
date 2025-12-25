import { create } from "zustand";
import { transactionService } from "../services/transaction.service";
import type { TransactionInfo } from "../services/transaction.service";
import { useAuthStore } from "./useAuthStore";

interface TransactionState {
  transactions: TransactionInfo[];
  hasPaidCurrentSemester: boolean;
  isLoading: boolean;
  error: string | null;
  fetchTransactionsBySemester: (semesterId: number) => Promise<void>;
  reset: () => void;
}

export const useTransactionStore = create<TransactionState>()((set) => ({
  transactions: [],
  hasPaidCurrentSemester: false,
  isLoading: false,
  error: null,

  fetchTransactionsBySemester: async (semesterId: number) => {
    set({ isLoading: true, error: null });
    // get user from another store
    const user = useAuthStore.getState().user;

    try {
      const response = await transactionService.getTransactions({
        semester_id: semesterId
      });

      const transactions = response.data;
      // Check if there's any paid transaction for this semester
      const hasPaid = transactions.some(
        (transaction) =>
          transaction.status.toLowerCase() === "paid" &&
          transaction.userId === Number(user?.id)
      );

      set({
        transactions,
        hasPaidCurrentSemester: hasPaid,
        isLoading: false
      });
    } catch (error) {
      set({
        error:
          error instanceof Error
            ? error.message
            : "Failed to fetch transactions",
        isLoading: false
      });
    }
  },

  reset: () => {
    set({
      transactions: [],
      hasPaidCurrentSemester: false,
      isLoading: false,
      error: null
    });
  }
}));
