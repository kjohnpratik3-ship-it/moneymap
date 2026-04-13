import type { backendInterface } from "../backend";

const now = BigInt(Date.now()) * BigInt(1_000_000);

export const mockBackend: backendInterface = {
  addCustomCategory: async (_name: string) => true,

  addTransaction: async (input) => ({
    id: BigInt(99),
    owner: { toText: () => "aaaaa-aa" } as any,
    date: input.date,
    createdAt: now,
    description: input.description,
    category: input.category,
    amount: input.amount,
  }),

  deleteTransaction: async (_id) => true,

  editTransaction: async (_id, input) => ({
    id: BigInt(1),
    owner: { toText: () => "aaaaa-aa" } as any,
    date: input.date,
    createdAt: now,
    description: input.description,
    category: input.category,
    amount: input.amount,
  }),

  getCategories: async () => [
    { name: "Housing", isDefault: true },
    { name: "Food & Dining", isDefault: true },
    { name: "Transportation", isDefault: true },
    { name: "Entertainment", isDefault: true },
    { name: "Healthcare", isDefault: true },
    { name: "Shopping", isDefault: true },
    { name: "Savings", isDefault: true },
    { name: "Utilities", isDefault: false },
  ],

  getMonthlySummary: async (_year, _month) => ({
    month: BigInt(4),
    year: BigInt(2026),
    totalSpending: 2847.5,
    breakdown: [
      { category: "Housing", total: 1200.0, percentage: 42.1 },
      { category: "Food & Dining", total: 480.5, percentage: 16.9 },
      { category: "Transportation", total: 320.0, percentage: 11.2 },
      { category: "Entertainment", total: 195.0, percentage: 6.8 },
      { category: "Healthcare", total: 150.0, percentage: 5.3 },
      { category: "Shopping", total: 310.0, percentage: 10.9 },
      { category: "Savings", total: 192.0, percentage: 6.7 },
    ],
  }),

  getTransactions: async () => [
    {
      id: BigInt(1),
      owner: { toText: () => "aaaaa-aa" } as any,
      date: "2026-04-12",
      createdAt: now,
      description: "Monthly rent payment",
      category: "Housing",
      amount: 1200.0,
    },
    {
      id: BigInt(2),
      owner: { toText: () => "aaaaa-aa" } as any,
      date: "2026-04-11",
      createdAt: now,
      description: "Grocery shopping",
      category: "Food & Dining",
      amount: 87.4,
    },
    {
      id: BigInt(3),
      owner: { toText: () => "aaaaa-aa" } as any,
      date: "2026-04-10",
      createdAt: now,
      description: "Metro card top-up",
      category: "Transportation",
      amount: 45.0,
    },
    {
      id: BigInt(4),
      owner: { toText: () => "aaaaa-aa" } as any,
      date: "2026-04-09",
      createdAt: now,
      description: "Netflix subscription",
      category: "Entertainment",
      amount: 15.99,
    },
    {
      id: BigInt(5),
      owner: { toText: () => "aaaaa-aa" } as any,
      date: "2026-04-08",
      createdAt: now,
      description: "Pharmacy",
      category: "Healthcare",
      amount: 32.5,
    },
    {
      id: BigInt(6),
      owner: { toText: () => "aaaaa-aa" } as any,
      date: "2026-04-07",
      createdAt: now,
      description: "Online shopping",
      category: "Shopping",
      amount: 124.99,
    },
    {
      id: BigInt(7),
      owner: { toText: () => "aaaaa-aa" } as any,
      date: "2026-04-06",
      createdAt: now,
      description: "Restaurant dinner",
      category: "Food & Dining",
      amount: 62.0,
    },
  ],

  getTransactionsByMonth: async (_year, _month) => [
    {
      id: BigInt(1),
      owner: { toText: () => "aaaaa-aa" } as any,
      date: "2026-04-12",
      createdAt: now,
      description: "Monthly rent payment",
      category: "Housing",
      amount: 1200.0,
    },
    {
      id: BigInt(2),
      owner: { toText: () => "aaaaa-aa" } as any,
      date: "2026-04-11",
      createdAt: now,
      description: "Grocery shopping",
      category: "Food & Dining",
      amount: 87.4,
    },
    {
      id: BigInt(3),
      owner: { toText: () => "aaaaa-aa" } as any,
      date: "2026-04-10",
      createdAt: now,
      description: "Metro card top-up",
      category: "Transportation",
      amount: 45.0,
    },
  ],
};
