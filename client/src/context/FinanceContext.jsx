// ============================================================
// FinanceContext.jsx — Global state via Context API
// Manages: transactions, filters, role, dark mode
// ============================================================
import { createContext, useContext, useReducer, useEffect } from "react";
import { mockTransactions } from "../data/mockData";

// ── Initial State ─────────────────────────────────────────
const getInitialState = () => {
  try {
    const saved = localStorage.getItem("financeState");
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        ...parsed,
        // Reset transient UI state on reload
        filters: { search: "", category: "All", type: "All", sortBy: "date", sortDir: "desc" },
      };
    }
  } catch (_) {}

  return {
    transactions: mockTransactions,
    filters: { search: "", category: "All", type: "All", sortBy: "date", sortDir: "desc" },
    role: "viewer",     // "viewer" | "admin"
    darkMode: false,
  };
};

// ── Reducer ───────────────────────────────────────────────
function financeReducer(state, action) {
  switch (action.type) {

    case "SET_FILTER":
      return { ...state, filters: { ...state.filters, ...action.payload } };

    case "RESET_FILTERS":
      return { ...state, filters: { search: "", category: "All", type: "All", sortBy: "date", sortDir: "desc" } };

    case "SET_ROLE":
      return { ...state, role: action.payload };

    case "TOGGLE_DARK_MODE":
      return { ...state, darkMode: !state.darkMode };

    case "ADD_TRANSACTION": {
      const newTx = {
        ...action.payload,
        id: Date.now(),
        amount: Number(action.payload.amount),
      };
      return { ...state, transactions: [newTx, ...state.transactions] };
    }

    case "EDIT_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.map((tx) =>
          tx.id === action.payload.id
            ? { ...action.payload, amount: Number(action.payload.amount) }
            : tx
        ),
      };

    case "DELETE_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.filter((tx) => tx.id !== action.payload),
      };

    default:
      return state;
  }
}

// ── Context Setup ─────────────────────────────────────────
const FinanceContext = createContext(null);

export function FinanceProvider({ children }) {
  const [state, dispatch] = useReducer(financeReducer, null, getInitialState);

  // Persist to localStorage on every state change
  useEffect(() => {
    localStorage.setItem("financeState", JSON.stringify(state));
  }, [state]);

  // Sync dark mode class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle("dark", state.darkMode);
  }, [state.darkMode]);

  // ── Derived / filtered transactions ───────────────────
  const filteredTransactions = state.transactions
    .filter((tx) => {
      const { search, category, type } = state.filters;
      const matchSearch =
        !search ||
        tx.description.toLowerCase().includes(search.toLowerCase()) ||
        tx.category.toLowerCase().includes(search.toLowerCase());
      const matchCategory = category === "All" || tx.category === category;
      const matchType = type === "All" || tx.type === type;
      return matchSearch && matchCategory && matchType;
    })
    .sort((a, b) => {
      const { sortBy, sortDir } = state.filters;
      let valA = sortBy === "amount" ? a.amount : new Date(a.date);
      let valB = sortBy === "amount" ? b.amount : new Date(b.date);
      return sortDir === "asc" ? valA - valB : valB - valA;
    });

  // ── Summary stats ──────────────────────────────────────
  const totalIncome = state.transactions
    .filter((tx) => tx.type === "income")
    .reduce((sum, tx) => sum + tx.amount, 0);

  const totalExpenses = state.transactions
    .filter((tx) => tx.type === "expense")
    .reduce((sum, tx) => sum + tx.amount, 0);

  const totalBalance = totalIncome - totalExpenses;

  // ── Spending by category (for pie chart) ──────────────
  const spendingByCategory = state.transactions
    .filter((tx) => tx.type === "expense")
    .reduce((acc, tx) => {
      acc[tx.category] = (acc[tx.category] || 0) + tx.amount;
      return acc;
    }, {});

  const categoryData = Object.entries(spendingByCategory).map(([name, value]) => ({
    name,
    value,
  }));

  // ── Unique categories list ─────────────────────────────
  const categories = ["All", ...new Set(state.transactions.map((tx) => tx.category))];

  return (
    <FinanceContext.Provider
      value={{
        ...state,
        dispatch,
        filteredTransactions,
        totalIncome,
        totalExpenses,
        totalBalance,
        categoryData,
        categories,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
}

// Custom hook for clean imports
export function useFinance() {
  const ctx = useContext(FinanceContext);
  if (!ctx) throw new Error("useFinance must be used within FinanceProvider");
  return ctx;
}