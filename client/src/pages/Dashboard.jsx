// ============================================================
// Dashboard.jsx — Overview: summary cards + charts
// ============================================================
import SummaryCard from "../components/SummaryCard";
import BalanceLineChart from "../components/BalanceLineChart";
import SpendingPieChart from "../components/SpendingPieChart";
import { useFinance } from "../context/FinanceContext";
import { formatCurrency, formatDate } from "../utils/utils";
import CategoryBadge from "../components/CategoryBadge";

export default function Dashboard() {
  const { totalBalance, totalIncome, totalExpenses, transactions } = useFinance();

  // 5 most recent transactions for quick preview
  const recentTx = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Overview</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
          Your financial snapshot at a glance
        </p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <SummaryCard
          title="Total Balance"
          value={formatCurrency(totalBalance)}
          type="balance"
          change={12.4}
        />
        <SummaryCard
          title="Total Income"
          value={formatCurrency(totalIncome)}
          type="income"
          change={8.1}
        />
        <SummaryCard
          title="Total Expenses"
          value={formatCurrency(totalExpenses)}
          type="expense"
          change={-3.2}
        />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Line chart takes more space */}
        <div className="lg:col-span-3">
          <BalanceLineChart />
        </div>
        {/* Pie chart */}
        <div className="lg:col-span-2">
          <SpendingPieChart />
        </div>
      </div>

      {/* Recent transactions mini-table */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 p-6">
        <h3 className="text-base font-semibold text-slate-700 dark:text-slate-200 mb-4">
          Recent Transactions
        </h3>

        {recentTx.length === 0 ? (
          <p className="text-slate-400 text-sm text-center py-8">No transactions yet</p>
        ) : (
          <div className="space-y-3">
            {recentTx.map((tx) => (
              <div
                key={tx.id}
                className="flex items-center justify-between py-2 border-b border-slate-50 dark:border-slate-700/60 last:border-0"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold ${
                    tx.type === "income"
                      ? "bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600"
                      : "bg-rose-50 dark:bg-rose-900/30 text-rose-500"
                  }`}>
                    {tx.type === "income" ? "+" : "−"}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                      {tx.description}
                    </p>
                    <p className="text-xs text-slate-400">{formatDate(tx.date)}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <CategoryBadge category={tx.category} />
                  <span className={`text-sm font-semibold ${
                    tx.type === "income"
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-rose-500 dark:text-rose-400"
                  }`}>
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