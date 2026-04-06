import { create } from "zustand";
import { mockTransactions } from "@/utils/mockData";

export const useStore = create((set) => ({
  role: "admin", // Default role
  transactions: mockTransactions,

  // 1. ADD FILTER STATES HERE
  filters: {
    search: "",
    category: "all",
    type: "all",
  },

  setRole: (newRole) => set({ role: newRole }),

  addTransaction: (transaction) =>
    set((state) => ({
      transactions: [transaction, ...state.transactions],
    })),

  // 2. ADD FILTER ACTION HERE
  setFilters: (newFilters) =>
    set((state) => ({
      filters: { ...state.filters, ...newFilters },
    })),
}));
