export const mockTransactions = [
  {
    id: "1",
    type: "expense",
    category: "Drinks",
    description: "Cafe and Restaurant",
    amount: -150.00,
    date: new Date("2025-10-27"),
    icon: "coffee"
  },
  {
    id: "2",
    type: "expense",
    category: "Market",
    description: "Groceries",
    amount: -250.00,
    date: new Date("2025-10-27"),
    icon: "shopping-bag"
  },
  {
    id: "3",
    type: "income",
    category: "Quick Transfer",
    description: "John Smith",
    amount: 350.00,
    date: new Date("2025-10-26"),
    icon: "arrow-left-right"
  },
  {
    id: "4",
    type: "expense",
    category: "Drinks",
    description: "Cafe and Restaurant",
    amount: -150.00,
    date: new Date("2025-10-26"),
    icon: "coffee"
  },
  {
    id: "5",
    type: "expense",
    category: "Market",
    description: "Groceries",
    amount: -150.00,
    date: new Date("2025-10-25"),
    icon: "shopping-bag"
  },
  {
    id: "6",
    type: "income",
    category: "Salary",
    description: "Monthly Salary",
    amount: 50000.00,
    date: new Date("2025-10-01"),
    icon: "building"
  },
  {
    id: "7",
    type: "expense",
    category: "Utilities",
    description: "Electricity Bill",
    amount: -2500.00,
    date: new Date("2025-10-05"),
    icon: "zap"
  },
  {
    id: "8",
    type: "expense",
    category: "Transport",
    description: "Petrol",
    amount: -1200.00,
    date: new Date("2025-10-10"),
    icon: "fuel"
  }
];

export const mockStatistics = [
  { day: "Day 1", expense: 35, income: 0 },
  { day: "Day 2", expense: 30, income: 0 },
  { day: "Day 3", expense: 55, income: 0 },
  { day: "Day 4", expense: 35, income: 0 },
  { day: "Day 5", expense: 40, income: 0 },
  { day: "Day 6", expense: 25, income: 0 },
  { day: "Day 7", expense: 15, income: 0 }
];

export const mockSpendingOverview = [
  { category: "Groceries", percentage: 68, color: "hsl(var(--chart-income))" },
  { category: "Withdrawal", percentage: 20, color: "hsl(var(--primary))" },
  { category: "Retail", percentage: 10, color: "hsl(var(--chart-brown))" },
  { category: "Petrol", percentage: 2, color: "hsl(var(--muted-foreground))" }
];

export const mockQuickTransferUsers = [
  { id: "1", name: "Shiva", avatar: "S" },
  { id: "2", name: "Deepak", avatar: "D" },
  { id: "3", name: "Pravin", avatar: "P" }
];

export const mockInvestments = [
  {
    id: "1",
    name: "Mutual Fund A",
    invested: 50000,
    currentValue: 55000,
    returns: 10,
    type: "Mutual Fund"
  },
  {
    id: "2",
    name: "Fixed Deposit",
    invested: 100000,
    currentValue: 107000,
    returns: 7,
    type: "FD"
  },
  {
    id: "3",
    name: "Stocks Portfolio",
    invested: 75000,
    currentValue: 82500,
    returns: 10,
    type: "Stocks"
  }
];
