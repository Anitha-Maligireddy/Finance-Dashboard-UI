// ============================================================
// Transactions.jsx — Premium table page (UI-enhanced version)
// Logic unchanged. Only visual improvements applied.
// ============================================================
import { useState } from "react";
import {
  Search, Plus, Pencil, Trash2,
  ArrowUpDown, ChevronUp, ChevronDown,
  SlidersHorizontal, ReceiptText,
} from "lucide-react";
import { useFinance } from "../context/FinanceContext";
import TransactionModal from "../components/TransactionModal";
import CategoryBadge from "../components/CategoryBadge";
import { formatCurrency, formatDate } from "../utils/utils";

// ── Sort icon helper ──────────────────────────────────────
function SortIcon({ field, activeField, direction }) {
  if (activeField !== field)
    return <ArrowUpDown className="w-3.5 h-3.5 text-slate-300 dark:text-slate-600" />;
  return direction === "asc"
    ? <ChevronUp  className="w-3.5 h-3.5 text-violet-500" />
    : <ChevronDown className="w-3.5 h-3.5 text-violet-500" />;
}

// ── Type chip inside table ────────────────────────────────
function TypeChip({ type }) {
  return (
    <span className={`
      inline-flex items-center gap-1.5
      text-xs font-semibold px-2.5 py-1 rounded-full
      ${type === "income"
        ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
        : "bg-rose-50   text-rose-700   dark:bg-rose-900/30   dark:text-rose-400"
      }
    `}>
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {type.charAt(0).toUpperCase() + type.slice(1)}
    </span>
  );
}

export default function Transactions() {
  const {
    filteredTransactions,
    filters,
    categories,
    role,
    dispatch,
  } = useFinance();

  const [modal, setModal] = useState(null); // null | "add" | <tx object>

  // Thin wrapper so sort toggle works cleanly
  function handleSort(field) {
    if (filters.sortBy === field) {
      dispatch({ type: "SET_FILTER", payload: { sortDir: filters.sortDir === "asc" ? "desc" : "asc" } });
    } else {
      dispatch({ type: "SET_FILTER", payload: { sortBy: field, sortDir: "desc" } });
    }
  }

  // Are any filters active? (to show reset badge)
  const hasActiveFilters =
    filters.search !== "" ||
    filters.category !== "All" ||
    filters.type !== "All";

  return (
    <div className="space-y-6">

      {/* ── Page header ───────────────────────────────────── */}
      <div className="flex items-start justify-between gap-4 animate-in stagger-1">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white tracking-tight">
            Transactions
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            {filteredTransactions.length} record{filteredTransactions.length !== 1 ? "s" : ""} found
          </p>
        </div>

        {/* Admin add button */}
        {role === "admin" && (
          <button
            onClick={() => setModal("add")}
            className="
              btn-primary flex-shrink-0
              shadow-md shadow-violet-200/60 dark:shadow-violet-900/40
              hover:scale-[1.03] active:scale-[0.98]
              transition-all duration-200
            "
          >
            <Plus className="w-4 h-4" />
            Add Transaction
          </button>
        )}
      </div>

      {/* ── Filter / search bar ───────────────────────────── */}
      <div className="
        animate-in stagger-2
        bg-white dark:bg-slate-800
        rounded-2xl
        border border-slate-100 dark:border-slate-700/60
        p-4
      "
        style={{ boxShadow: "0 1px 3px rgba(0,0,0,.05), 0 4px 12px rgba(0,0,0,.04)" }}
      >
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">

          {/* Filter icon label */}
          <div className="hidden sm:flex items-center gap-1.5 text-slate-400 flex-shrink-0">
            <SlidersHorizontal className="w-4 h-4" />
            <span className="text-xs font-semibold uppercase tracking-wider">Filter</span>
          </div>

          {/* Search input */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={filters.search}
              onChange={(e) =>
                dispatch({ type: "SET_FILTER", payload: { search: e.target.value } })
              }
              placeholder="Search by description or category…"
              className="input pl-10"
            />
          </div>

          {/* Category select */}
          <select
            value={filters.category}
            onChange={(e) =>
              dispatch({ type: "SET_FILTER", payload: { category: e.target.value } })
            }
            className="select"
          >
            {categories.map((c) => <option key={c}>{c}</option>)}
          </select>

          {/* Type select */}
          <select
            value={filters.type}
            onChange={(e) =>
              dispatch({ type: "SET_FILTER", payload: { type: e.target.value } })
            }
            className="select"
          >
            <option value="All">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          {/* Reset — shows a dot when filters are active */}
          <button
            onClick={() => dispatch({ type: "RESET_FILTERS" })}
            className="btn-ghost relative flex-shrink-0"
          >
            Reset
            {hasActiveFilters && (
              <span className="
                absolute -top-1 -right-1
                w-2 h-2 rounded-full
                bg-violet-500
                ring-2 ring-white dark:ring-slate-800
              " />
            )}
          </button>
        </div>
      </div>

      {/* ── Table card ────────────────────────────────────── */}
      <div className="
        animate-in stagger-3
        bg-white dark:bg-slate-800
        rounded-2xl
        border border-slate-100 dark:border-slate-700/60
        overflow-hidden
      "
        style={{ boxShadow: "0 1px 3px rgba(0,0,0,.06), 0 4px 16px rgba(0,0,0,.06)" }}
      >

        {filteredTransactions.length === 0 ? (
          /* ── Empty state ───────────────────────────────── */
          <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
            <div className="
              w-20 h-20 rounded-2xl mb-5
              bg-gradient-to-br from-slate-100 to-slate-200
              dark:from-slate-700/80 dark:to-slate-600/80
              flex items-center justify-center
              shadow-inner
            ">
              <ReceiptText className="w-9 h-9 text-slate-400 dark:text-slate-500" />
            </div>
            <p className="text-slate-700 dark:text-slate-200 font-bold text-base">
              No transactions found
            </p>
            <p className="text-slate-400 dark:text-slate-500 text-sm mt-1.5 max-w-xs">
              {hasActiveFilters
                ? "Try adjusting your search or filters to see results."
                : "Add your first transaction to get started."}
            </p>
            {hasActiveFilters && (
              <button
                onClick={() => dispatch({ type: "RESET_FILTERS" })}
                className="btn-ghost mt-5 text-sm"
              >
                Clear Filters
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">

              {/* ── Table head ──────────────────────────── */}
              <thead>
                <tr className="
                  border-b border-slate-100 dark:border-slate-700/60
                  bg-slate-50/80 dark:bg-slate-700/30
                ">
                  {/* Date — sortable */}
                  <th className="text-left px-6 py-4">
                    <button
                      onClick={() => handleSort("date")}
                      className="
                        flex items-center gap-1.5
                        text-xs font-bold uppercase tracking-wider
                        text-slate-500 dark:text-slate-400
                        hover:text-violet-600 dark:hover:text-violet-400
                        transition-colors duration-150
                      "
                    >
                      Date
                      <SortIcon field="date" activeField={filters.sortBy} direction={filters.sortDir} />
                    </button>
                  </th>

                  <th className="text-left px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Description
                  </th>
                  <th className="text-left px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Category
                  </th>
                  <th className="text-left px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Type
                  </th>

                  {/* Amount — sortable */}
                  <th className="text-right px-6 py-4">
                    <button
                      onClick={() => handleSort("amount")}
                      className="
                        flex items-center gap-1.5 ml-auto
                        text-xs font-bold uppercase tracking-wider
                        text-slate-500 dark:text-slate-400
                        hover:text-violet-600 dark:hover:text-violet-400
                        transition-colors duration-150
                      "
                    >
                      Amount
                      <SortIcon field="amount" activeField={filters.sortBy} direction={filters.sortDir} />
                    </button>
                  </th>

                  {role === "admin" && (
                    <th className="text-center px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Actions
                    </th>
                  )}
                </tr>
              </thead>

              {/* ── Table body ──────────────────────────── */}
              <tbody className="divide-y divide-slate-50 dark:divide-slate-700/40">
                {filteredTransactions.map((tx) => (
                  <tr
                    key={tx.id}
                    className="
                      group
                      hover:bg-violet-50/40 dark:hover:bg-violet-900/10
                      transition-colors duration-150
                    "
                  >
                    {/* Date */}
                    <td className="px-6 py-4 text-slate-500 dark:text-slate-400 whitespace-nowrap text-sm">
                      {formatDate(tx.date)}
                    </td>

                    {/* Description */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="font-semibold text-slate-700 dark:text-slate-200 text-sm">
                        {tx.description}
                      </span>
                    </td>

                    {/* Category badge */}
                    <td className="px-6 py-4">
                      <CategoryBadge category={tx.category} />
                    </td>

                    {/* Type chip */}
                    <td className="px-6 py-4">
                      <TypeChip type={tx.type} />
                    </td>

                    {/* Amount */}
                    <td className={`
                      px-6 py-4 text-right font-bold stat-value whitespace-nowrap
                      ${tx.type === "income"
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-rose-500 dark:text-rose-400"
                      }
                    `}>
                      {tx.type === "income" ? "+" : "−"}{formatCurrency(tx.amount)}
                    </td>

                    {/* Admin actions */}
                    {role === "admin" && (
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center gap-1.5">
                          {/* Edit */}
                          <button
                            onClick={() => setModal(tx)}
                            title="Edit transaction"
                            className="
                              w-8 h-8 rounded-lg flex items-center justify-center
                              text-slate-400
                              hover:text-violet-600 hover:bg-violet-50
                              dark:hover:text-violet-400 dark:hover:bg-violet-900/30
                              opacity-0 group-hover:opacity-100
                              transition-all duration-150
                            "
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>

                          {/* Delete */}
                          <button
                            onClick={() =>
                              dispatch({ type: "DELETE_TRANSACTION", payload: tx.id })
                            }
                            title="Delete transaction"
                            className="
                              w-8 h-8 rounded-lg flex items-center justify-center
                              text-slate-400
                              hover:text-rose-600 hover:bg-rose-50
                              dark:hover:text-rose-400 dark:hover:bg-rose-900/30
                              opacity-0 group-hover:opacity-100
                              transition-all duration-150
                            "
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Table footer: row count */}
            <div className="
              px-6 py-3
              border-t border-slate-50 dark:border-slate-700/40
              bg-slate-50/50 dark:bg-slate-700/20
              flex items-center justify-between
            ">
              <p className="text-xs text-slate-400 dark:text-slate-500">
                Showing <span className="font-semibold text-slate-600 dark:text-slate-300">{filteredTransactions.length}</span> transaction{filteredTransactions.length !== 1 ? "s" : ""}
              </p>
              {hasActiveFilters && (
                <button
                  onClick={() => dispatch({ type: "RESET_FILTERS" })}
                  className="text-xs text-violet-500 hover:text-violet-700 dark:hover:text-violet-300 font-semibold transition-colors"
                >
                  Clear all filters
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Modal */}
      {modal && (
        <TransactionModal
          existing={modal === "add" ? null : modal}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}