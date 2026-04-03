// ============================================================
// Insights.jsx — Analytics: top category, monthly comparison
// ============================================================
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { TrendingUp, AlertCircle, Award, BarChart2 } from "lucide-react";
import { useFinance } from "../context/FinanceContext";
import { formatCurrency, groupByMonth } from "../utils/utils";
import { categoryColors } from "../data/mockData";
import CategoryBadge from "../components/CategoryBadge";

// Custom tooltip for bar chart
function BarTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 shadow-lg text-sm space-y-1">
      <p className="font-semibold text-slate-700 dark:text-slate-200 mb-2">{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.fill }}>
          {p.name.charAt(0).toUpperCase() + p.name.slice(1)}: {formatCurrency(p.value)}
        </p>
      ))}
    </div>
  );
}

// Insight card wrapper
function InsightCard({ icon: Icon, iconColor, iconBg, title, children }) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700">
      <div className="flex items-center gap-3 mb-4">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${iconBg}`}>
          <Icon className={`w-5 h-5 ${iconColor}`} />
        </div>
        <h3 className="text-base font-semibold text-slate-700 dark:text-slate-200">{title}</h3>
      </div>
      {children}
    </div>
  );
}

export default function Insights() {
  const { transactions, totalIncome, totalExpenses, categoryData } = useFinance();

  // ── Monthly comparison data ──────────────────────────
  const monthly = groupByMonth(transactions);
  const monthlyChartData = Object.entries(monthly).map(([month, vals]) => ({
    month,
    income: vals.income || 0,
    expense: vals.expense || 0,
  }));

  // ── Top spending category ────────────────────────────
  const expenseCategories = categoryData.filter((d) => d.name !== "Income");
  const topCategory = expenseCategories.sort((a, b) => b.value - a.value)[0];

  // ── Savings rate ─────────────────────────────────────
  const savingsRate = totalIncome > 0
    ? (((totalIncome - totalExpenses) / totalIncome) * 100).toFixed(1)
    : 0;

  // ── Expense ratio by category for mini bars ──────────
  const totalExpCat = expenseCategories.reduce((s, c) => s + c.value, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Insights</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
          Understand your financial patterns
        </p>
      </div>

      {/* Top insight cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

        {/* Top category */}
        <InsightCard
          icon={Award}
          iconColor="text-amber-600 dark:text-amber-400"
          iconBg="bg-amber-50 dark:bg-amber-900/30"
          title="Highest Spending"
        >
          {topCategory ? (
            <>
              <CategoryBadge category={topCategory.name} />
              <p className="text-2xl font-bold text-slate-800 dark:text-white mt-2">
                {formatCurrency(topCategory.value)}
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                {totalExpCat > 0
                  ? `${((topCategory.value / totalExpCat) * 100).toFixed(1)}% of total expenses`
                  : "No expense data"}
              </p>
            </>
          ) : (
            <p className="text-slate-400 text-sm">No data yet</p>
          )}
        </InsightCard>

        {/* Savings rate */}
        <InsightCard
          icon={TrendingUp}
          iconColor="text-emerald-600 dark:text-emerald-400"
          iconBg="bg-emerald-50 dark:bg-emerald-900/30"
          title="Savings Rate"
        >
          <p className="text-2xl font-bold text-slate-800 dark:text-white">{savingsRate}%</p>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {savingsRate >= 20
              ? "✅ Healthy savings — great work!"
              : savingsRate >= 10
              ? "⚠️ Moderate — try to save more"
              : "🔴 Low — review your expenses"}
          </p>
          {/* Visual bar */}
          <div className="mt-3 h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-emerald-600 transition-all duration-500"
              style={{ width: `${Math.min(savingsRate, 100)}%` }}
            />
          </div>
        </InsightCard>

        {/* Budget health */}
        <InsightCard
          icon={AlertCircle}
          iconColor="text-indigo-600 dark:text-indigo-400"
          iconBg="bg-indigo-50 dark:bg-indigo-900/30"
          title="Budget Health"
        >
          <p className="text-2xl font-bold text-slate-800 dark:text-white">
            {totalIncome > totalExpenses ? "Positive" : "Deficit"}
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Net:{" "}
            <span className={totalIncome >= totalExpenses ? "text-emerald-600" : "text-rose-500"}>
              {formatCurrency(totalIncome - totalExpenses)}
            </span>
          </p>
          <p className="text-xs text-slate-400 mt-2">
            {totalIncome > totalExpenses
              ? "You're spending less than you earn."
              : "Expenses exceed income this period."}
          </p>
        </InsightCard>
      </div>

      {/* Monthly comparison bar chart */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-violet-50 dark:bg-violet-900/30 flex items-center justify-center">
            <BarChart2 className="w-5 h-5 text-violet-600 dark:text-violet-400" />
          </div>
          <h3 className="text-base font-semibold text-slate-700 dark:text-slate-200">
            Monthly Income vs Expenses
          </h3>
        </div>

        {monthlyChartData.length === 0 ? (
          <p className="text-slate-400 text-sm text-center py-10">No data to display</p>
        ) : (
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={monthlyChartData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" className="dark:stroke-slate-700" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis
                tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
                tick={{ fontSize: 11, fill: "#94a3b8" }}
                axisLine={false}
                tickLine={false}
                width={50}
              />
              <Tooltip content={<BarTooltip />} />
              <Legend formatter={(v) => <span className="text-xs text-slate-500 dark:text-slate-400">{v.charAt(0).toUpperCase() + v.slice(1)}</span>} />
              <Bar dataKey="income"  fill="#10b981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="expense" fill="#f43f5e" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Expense breakdown */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700">
        <h3 className="text-base font-semibold text-slate-700 dark:text-slate-200 mb-5">
          Expense Breakdown
        </h3>

        {expenseCategories.length === 0 ? (
          <p className="text-slate-400 text-sm">No expense data yet.</p>
        ) : (
          <div className="space-y-3">
            {expenseCategories
              .sort((a, b) => b.value - a.value)
              .map(({ name, value }) => {
                const pct = totalExpCat > 0 ? ((value / totalExpCat) * 100).toFixed(1) : 0;
                const color = categoryColors[name] || "#6366f1";
                return (
                  <div key={name}>
                    <div className="flex items-center justify-between mb-1">
                      <CategoryBadge category={name} />
                      <div className="flex items-center gap-3 text-sm">
                        <span className="text-slate-500 dark:text-slate-400">{pct}%</span>
                        <span className="font-semibold text-slate-700 dark:text-slate-200">
                          {formatCurrency(value)}
                        </span>
                      </div>
                    </div>
                    <div className="h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${pct}%`, backgroundColor: color }}
                      />
                    </div>
                  </div>
                );
              })}
          </div>
        )}
      </div>
    </div>
  );
}