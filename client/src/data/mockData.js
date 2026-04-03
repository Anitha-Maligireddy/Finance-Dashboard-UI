// ============================================================
// Mock Financial Data — Realistic fintech-style dataset
// ============================================================

export const mockTransactions = [
  { id: 1,  date: "2024-01-03", description: "Salary Deposit",       category: "Income",        type: "income",  amount: 85000 },
  { id: 2,  date: "2024-01-05", description: "AWS Cloud Services",   category: "Software",      type: "expense", amount: 4200  },
  { id: 3,  date: "2024-01-07", description: "Team Lunch",           category: "Food",          type: "expense", amount: 1800  },
  { id: 4,  date: "2024-01-10", description: "Freelance Project",    category: "Income",        type: "income",  amount: 22000 },
  { id: 5,  date: "2024-01-12", description: "Office Rent",          category: "Rent",          type: "expense", amount: 28000 },
  { id: 6,  date: "2024-01-14", description: "Figma Subscription",   category: "Software",      type: "expense", amount: 1200  },
  { id: 7,  date: "2024-01-17", description: "Client Payment",       category: "Income",        type: "income",  amount: 45000 },
  { id: 8,  date: "2024-01-20", description: "Travel – Mumbai",      category: "Travel",        type: "expense", amount: 8500  },
  { id: 9,  date: "2024-01-22", description: "Marketing Ads",        category: "Marketing",     type: "expense", amount: 12000 },
  { id: 10, date: "2024-01-25", description: "Internet Bill",        category: "Utilities",     type: "expense", amount: 2200  },
  { id: 11, date: "2024-02-01", description: "Salary Deposit",       category: "Income",        type: "income",  amount: 85000 },
  { id: 12, date: "2024-02-04", description: "Grocery Shopping",     category: "Food",          type: "expense", amount: 3200  },
  { id: 13, date: "2024-02-06", description: "Consulting Fee",       category: "Income",        type: "income",  amount: 30000 },
  { id: 14, date: "2024-02-09", description: "Office Rent",          category: "Rent",          type: "expense", amount: 28000 },
  { id: 15, date: "2024-02-11", description: "GitHub Copilot",       category: "Software",      type: "expense", amount: 900   },
  { id: 16, date: "2024-02-14", description: "Team Outing",          category: "Food",          type: "expense", amount: 5600  },
  { id: 17, date: "2024-02-18", description: "Freelance Project",    category: "Income",        type: "income",  amount: 18000 },
  { id: 18, date: "2024-02-20", description: "Flight Tickets",       category: "Travel",        type: "expense", amount: 14000 },
  { id: 19, date: "2024-02-23", description: "Google Ads",           category: "Marketing",     type: "expense", amount: 9000  },
  { id: 20, date: "2024-02-27", description: "Electricity Bill",     category: "Utilities",     type: "expense", amount: 3100  },
  { id: 21, date: "2024-03-01", description: "Salary Deposit",       category: "Income",        type: "income",  amount: 85000 },
  { id: 22, date: "2024-03-03", description: "Notion Pro",           category: "Software",      type: "expense", amount: 800   },
  { id: 23, date: "2024-03-06", description: "Client Payment",       category: "Income",        type: "income",  amount: 55000 },
  { id: 24, date: "2024-03-10", description: "Office Rent",          category: "Rent",          type: "expense", amount: 28000 },
  { id: 25, date: "2024-03-13", description: "Restaurant Dinner",    category: "Food",          type: "expense", amount: 2700  },
  { id: 26, date: "2024-03-15", description: "UI/UX Course",         category: "Education",     type: "expense", amount: 6000  },
  { id: 27, date: "2024-03-18", description: "Freelance Design",     category: "Income",        type: "income",  amount: 25000 },
  { id: 28, date: "2024-03-20", description: "Hotel Stay",           category: "Travel",        type: "expense", amount: 11000 },
  { id: 29, date: "2024-03-24", description: "LinkedIn Ads",         category: "Marketing",     type: "expense", amount: 7500  },
  { id: 30, date: "2024-03-28", description: "Water & Gas Bill",     category: "Utilities",     type: "expense", amount: 1800  },
];

// Balance trend — monthly snapshots for line chart
export const balanceTrend = [
  { month: "Aug",  balance: 120000 },
  { month: "Sep",  balance: 145000 },
  { month: "Oct",  balance: 132000 },
  { month: "Nov",  balance: 168000 },
  { month: "Dec",  balance: 155000 },
  { month: "Jan",  balance: 189000 },
  { month: "Feb",  balance: 201000 },
  { month: "Mar",  balance: 247000 },
];

// Category colors for pie chart & badges
export const categoryColors = {
  Income:    "#10b981",
  Software:  "#6366f1",
  Food:      "#f59e0b",
  Rent:      "#ef4444",
  Travel:    "#3b82f6",
  Marketing: "#8b5cf6",
  Utilities: "#14b8a6",
  Education: "#f97316",
};