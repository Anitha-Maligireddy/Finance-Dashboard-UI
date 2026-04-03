// ============================================================
// SummaryCard.jsx — Stat card for Balance / Income / Expense
// ============================================================
import { TrendingUp, TrendingDown, Wallet } from "lucide-react";

const iconMap = {
  balance: { Icon: Wallet,      bg: "bg-violet-100 dark:bg-violet-900/40", color: "text-violet-600 dark:text-violet-400" },
  income:  { Icon: TrendingUp,  bg: "bg-emerald-100 dark:bg-emerald-900/40", color: "text-emerald-600 dark:text-emerald-400" },
  expense: { Icon: TrendingDown,bg: "bg-rose-100 dark:bg-rose-900/40",    color: "text-rose-600 dark:text-rose-400"    },
};

export default function SummaryCard({ title, value, type, change }) {
  const { Icon, bg, color } = iconMap[type] || iconMap.balance;
  const isPositive = change >= 0;

  return (
    <div className="
      bg-white dark:bg-slate-800
      rounded-2xl p-6
      shadow-sm border border-slate-100 dark:border-slate-700
      hover:shadow-md hover:-translate-y-0.5
      transition-all duration-200
    ">
      {/* Top row: icon + change badge */}
      <div className="flex items-center justify-between mb-4">
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${bg}`}>
          <Icon className={`w-5 h-5 ${color}`} />
        </div>

        {change !== undefined && (
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
            isPositive
              ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400"
              : "bg-rose-50 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400"
          }`}>
            {isPositive ? "+" : ""}{change}%
          </span>
        )}
      </div>

      {/* Value */}
      <p className="text-2xl font-bold text-slate-800 dark:text-white tracking-tight">
        {value}
      </p>

      {/* Title */}
      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
        {title}
      </p>
    </div>
  );
}