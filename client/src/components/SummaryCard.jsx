// ============================================================
// SummaryCard.jsx — Premium stat card (UI-enhanced version)
// Logic unchanged. Only visual improvements applied.
// ============================================================
import { TrendingUp, TrendingDown, Wallet } from "lucide-react";

// Each card type has its own gradient + color palette
const VARIANTS = {
  balance: {
    Icon:       Wallet,
    gradient:   "from-violet-500 to-indigo-600",
    iconBg:     "bg-gradient-to-br from-violet-500 to-indigo-600",
    glowColor:  "group-hover:shadow-violet-100 dark:group-hover:shadow-violet-900/30",
    badgePlus:  "bg-violet-50 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300",
    badgeMinus: "bg-rose-50 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400",
    accent:     "bg-violet-50 dark:bg-violet-900/20",
  },
  income: {
    Icon:       TrendingUp,
    gradient:   "from-emerald-400 to-teal-500",
    iconBg:     "bg-gradient-to-br from-emerald-400 to-teal-500",
    glowColor:  "group-hover:shadow-emerald-100 dark:group-hover:shadow-emerald-900/30",
    badgePlus:  "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
    badgeMinus: "bg-rose-50 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400",
    accent:     "bg-emerald-50 dark:bg-emerald-900/20",
  },
  expense: {
    Icon:       TrendingDown,
    gradient:   "from-rose-400 to-pink-600",
    iconBg:     "bg-gradient-to-br from-rose-400 to-pink-600",
    glowColor:  "group-hover:shadow-rose-100 dark:group-hover:shadow-rose-900/30",
    badgePlus:  "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
    badgeMinus: "bg-rose-50 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400",
    accent:     "bg-rose-50 dark:bg-rose-900/20",
  },
};

export default function SummaryCard({ title, value, type, change }) {
  const v = VARIANTS[type] || VARIANTS.balance;
  const { Icon } = v;
  const isPositive = change >= 0;

  return (
    <div
      className="
        group relative overflow-hidden
        bg-white dark:bg-slate-800
        rounded-2xl p-6
        border border-slate-100 dark:border-slate-700/60
        cursor-default
        hover:-translate-y-1 hover:shadow-xl
        transition-all duration-300 ease-out
      "
      style={{ boxShadow: "0 1px 3px rgba(0,0,0,.06), 0 4px 16px rgba(0,0,0,.06)" }}
    >
      {/* Subtle background accent blob — purely decorative */}
      <div
        className={`
          absolute -top-6 -right-6 w-24 h-24 rounded-full opacity-[0.07]
          bg-gradient-to-br ${v.gradient}
          group-hover:opacity-[0.12]
          transition-opacity duration-300
        `}
      />

      {/* Top row: icon + change badge */}
      <div className="relative flex items-start justify-between mb-5">
        {/* Icon with gradient background */}
        <div
          className={`
            w-12 h-12 rounded-xl flex items-center justify-center
            ${v.iconBg}
            shadow-sm
            group-hover:scale-110
            transition-transform duration-300
          `}
        >
          <Icon className="w-5 h-5 text-white" strokeWidth={2.2} />
        </div>

        {/* Change badge */}
        {change !== undefined && (
          <span
            className={`
              text-xs font-bold px-2.5 py-1 rounded-full
              flex items-center gap-1
              ${isPositive ? v.badgePlus : v.badgeMinus}
            `}
          >
            {/* Micro arrow */}
            <span className="text-[10px]">{isPositive ? "▲" : "▼"}</span>
            {Math.abs(change)}%
          </span>
        )}
      </div>

      {/* Value — large, tabular numbers */}
      <p className="
        relative stat-value
        text-[1.65rem] font-bold leading-none
        text-slate-800 dark:text-white
        mb-1.5
        tracking-tight
      ">
        {value}
      </p>

      {/* Label */}
      <p className="relative text-sm font-medium text-slate-500 dark:text-slate-400">
        {title}
      </p>

      {/* Bottom accent bar */}
      <div
        className={`
          absolute bottom-0 left-0 right-0 h-0.5
          bg-gradient-to-r ${v.gradient}
          opacity-0 group-hover:opacity-100
          transition-opacity duration-300
        `}
      />
    </div>
  );
}