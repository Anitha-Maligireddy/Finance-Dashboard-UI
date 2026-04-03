// ============================================================
// BalanceLineChart.jsx — Monthly balance trend (Recharts)
// ============================================================
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { balanceTrend } from "../data/mockData";
import { formatCurrency } from "../utils/utils";

// Custom tooltip bubble
function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 shadow-lg text-sm">
      <p className="text-slate-500 dark:text-slate-400 mb-1">{label}</p>
      <p className="font-bold text-violet-600 dark:text-violet-400">
        {formatCurrency(payload[0].value)}
      </p>
    </div>
  );
}

export default function BalanceLineChart() {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700">
      <h3 className="text-base font-semibold text-slate-700 dark:text-slate-200 mb-5">
        Balance Trend
      </h3>

      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={balanceTrend} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#7c3aed" />
              <stop offset="100%" stopColor="#4f46e5" />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" className="dark:stroke-slate-700" />

          <XAxis
            dataKey="month"
            tick={{ fontSize: 12, fill: "#94a3b8" }}
            axisLine={false}
            tickLine={false}
          />

          <YAxis
            tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
            tick={{ fontSize: 11, fill: "#94a3b8" }}
            axisLine={false}
            tickLine={false}
            width={50}
          />

          <Tooltip content={<CustomTooltip />} />

          <Line
            type="monotone"
            dataKey="balance"
            stroke="url(#lineGrad)"
            strokeWidth={2.5}
            dot={{ r: 4, fill: "#7c3aed", strokeWidth: 2, stroke: "#fff" }}
            activeDot={{ r: 6, fill: "#7c3aed", stroke: "#fff", strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}