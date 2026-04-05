// ============================================================
// Dashboard.jsx — Premium overview page (UI-enhanced version)
// Logic unchanged. Only visual improvements applied.
// ============================================================
import SummaryCard from "../components/SummaryCard";
import BalanceLineChart from "../components/BalanceLineChart";
import SpendingPieChart from "../components/SpendingPieChart";
import CategoryBadge from "../components/CategoryBadge";
import { useFinance } from "../context/FinanceContext";
import { formatCurrency, formatDate } from "../utils/utils";

// ── Small helper: the +/− icon circle next to each transaction
function TxTypeIcon({ type }) {
  return (
    <div className={`
      w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0
      text-sm font-bold select-none
      transition-transform duration-200 group-hover:scale-110
      ${type === "income"
        ? "bg-gradient-to-br from-emerald-400 to-teal-500 text-white shadow-sm shadow-emerald-200 dark:shadow-emerald-900/30"
        : "bg-gradient-to-br from-rose-400 to-pink-500 text-white shadow-sm shadow-rose-200 dark:shadow-rose-900/30"
      }
    `}>
      {type === "income" ? "↑" : "↓"}
    </div>
  );
}

export default function Dashboard() {
  const { totalBalance, totalIncome, totalExpenses, transactions } = useFinance();

  // 5 most recent transactions for the preview strip
  const recentTx = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  return (
    <div className="space-y-7">

      {/* ── Page header ────────────────────────────────────── */}
      <div className="animate-in stagger-1">
        <h1 className="text-2xl font-bold text-slate-800 dark:text-white tracking-tight">
          Overview
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
          Your financial snapshot at a glance
        </p>
      </div>

      {/* ── Summary cards (3-col) ──────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="animate-in stagger-1">
          <SummaryCard title="Total Balance"  value={formatCurrency(totalBalance)}  type="balance" change={12.4} />
        </div>
        <div className="animate-in stagger-2">
          <SummaryCard title="Total Income"   value={formatCurrency(totalIncome)}   type="income"  change={8.1}  />
        </div>
        <div className="animate-in stagger-3">
          <SummaryCard title="Total Expenses" value={formatCurrency(totalExpenses)} type="expense" change={-3.2} />
        </div>
      </div>

      {/* ── Charts row ─────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 animate-in stagger-4">
        {/* Line chart — wider */}
        <div className="lg:col-span-3
          bg-white dark:bg-slate-800
          rounded-2xl
          border border-slate-100 dark:border-slate-700/60
          p-1
          hover:shadow-xl
          transition-all duration-300
          overflow-hidden
        "
          style={{ boxShadow: "0 1px 3px rgba(0,0,0,.06), 0 4px 16px rgba(0,0,0,.06)" }}
        >
          <BalanceLineChart />
        </div>

        {/* Pie chart */}
        <div className="lg:col-span-2
          bg-white dark:bg-slate-800
          rounded-2xl
          border border-slate-100 dark:border-slate-700/60
          p-1
          hover:shadow-xl
          transition-all duration-300
          overflow-hidden
        "
          style={{ boxShadow: "0 1px 3px rgba(0,0,0,.06), 0 4px 16px rgba(0,0,0,.06)" }}
        >
          <SpendingPieChart />
        </div>
      </div>

      {/* ── Recent transactions ─────────────────────────────── */}
      <div className="
        animate-in stagger-5
        bg-white dark:bg-slate-800
        rounded-2xl
        border border-slate-100 dark:border-slate-700/60
        overflow-hidden
        hover:shadow-lg
        transition-all duration-300
      "
        style={{ boxShadow: "0 1px 3px rgba(0,0,0,.06), 0 4px 16px rgba(0,0,0,.06)" }}
      >
        {/* Card header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-slate-50 dark:border-slate-700/60">
          <div>
            <h3 className="text-base font-bold text-slate-800 dark:text-white">
              Recent Transactions
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">Last 5 entries</p>
          </div>
          {/* Decorative dot cluster */}
          <div className="flex gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400 opacity-80" />
            <span className="w-2 h-2 rounded-full bg-violet-400 opacity-60" />
            <span className="w-2 h-2 rounded-full bg-rose-400 opacity-40" />
          </div>
        </div>

        {/* List */}
        {recentTx.length === 0 ? (
          /* ── Empty state ─────────────────────────────── */
          <div className="flex flex-col items-center justify-center py-14 px-6 text-center">
            <div className="
              w-16 h-16 rounded-2xl
              bg-gradient-to-br from-slate-100 to-slate-200
              dark:from-slate-700 dark:to-slate-600
              flex items-center justify-center mb-4
              shadow-inner
            ">
              <span className="text-2xl select-none">💳</span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 font-semibold text-sm">
              No transactions yet
            </p>
            <p className="text-slate-400 dark:text-slate-500 text-xs mt-1">
              Add your first transaction to get started
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-50 dark:divide-slate-700/40">
            {recentTx.map((tx, i) => (
              <div
                key={tx.id}
                className="
                  group flex items-center justify-between
                  px-6 py-4
                  hover:bg-slate-50/70 dark:hover:bg-slate-700/30
                  transition-colors duration-150
                "
                style={{ animationDelay: `${i * 0.04}s` }}
              >
                {/* Left: icon + info */}
                <div className="flex items-center gap-3.5 min-w-0">
                  <TxTypeIcon type={tx.type} />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 truncate">
                      {tx.description}
                    </p>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
                      {formatDate(tx.date)}
                    </p>
                  </div>
                </div>

                {/* Right: badge + amount */}
                <div className="flex items-center gap-3 ml-4 flex-shrink-0">
                  <div className="hidden sm:block">
                    <CategoryBadge category={tx.category} />
                  </div>
                  <span className={`
                    text-sm font-bold stat-value
                    ${tx.type === "income"
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-rose-500 dark:text-rose-400"
                    }
                  `}>
                    {tx.type === "income" ? "+" : "−"}{formatCurrency(tx.amount)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}