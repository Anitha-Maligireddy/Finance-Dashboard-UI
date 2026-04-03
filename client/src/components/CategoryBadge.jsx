// ============================================================
// CategoryBadge.jsx — Colored pill for transaction category
// ============================================================
import { categoryColors } from "../data/mockData";

export default function CategoryBadge({ category }) {
  const color = categoryColors[category] || "#6366f1";

  return (
    <span
      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold"
      style={{
        backgroundColor: color + "20",   // 12% opacity background
        color: color,
      }}
    >
      {category}
    </span>
  );
}