// ============================================================
// utils.js — Shared helper functions
// ============================================================

/**
 * Format a number as Indian Rupees (₹)
 * e.g. 85000 → "₹85,000"
 */
export function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Format a date string to readable form
 * e.g. "2024-01-15" → "Jan 15, 2024"
 */
export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

/**
 * Calculate percentage change between two values
 */
export function percentChange(current, previous) {
  if (!previous) return 0;
  return (((current - previous) / previous) * 100).toFixed(1);
}

/**
 * Group transactions by month label (e.g. "Jan 2024")
 */
export function groupByMonth(transactions) {
  return transactions.reduce((acc, tx) => {
    const label = new Date(tx.date).toLocaleDateString("en-IN", {
      month: "short",
      year: "numeric",
    });
    if (!acc[label]) acc[label] = { income: 0, expense: 0 };
    acc[label][tx.type] += tx.amount;
    return acc;
  }, {});
}

/**
 * Truncate a string to maxLen chars, adding ellipsis
 */
export function truncate(str, maxLen = 30) {
  return str.length > maxLen ? str.slice(0, maxLen) + "…" : str;
}