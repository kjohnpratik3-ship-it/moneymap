import type { Principal } from "@icp-sdk/core/principal";

export type TransactionId = bigint;
export type Timestamp = bigint;
export type UserId = Principal;

export interface Category {
  name: string;
  isDefault: boolean;
}

export interface CategoryBreakdown {
  total: number;
  category: string;
  percentage: number;
}

export interface MonthlySummary {
  month: bigint;
  totalSpending: number;
  breakdown: Array<CategoryBreakdown>;
  year: bigint;
}

export interface TransactionInput {
  date: string;
  description?: string;
  category: string;
  amount: number;
}

export interface Transaction {
  id: TransactionId;
  owner: UserId;
  date: string;
  createdAt: Timestamp;
  description?: string;
  category: string;
  amount: number;
}

export interface MonthYear {
  year: number;
  month: number; // 1-based
}

export const CATEGORY_COLORS: Record<string, string> = {
  Groceries: "bg-chart-1/20 text-primary border-chart-1/40",
  Transport: "bg-chart-3/20 text-chart-3 border-chart-3/40",
  "Dining Out": "bg-chart-2/20 text-accent border-chart-2/40",
  Utilities: "bg-chart-4/20 text-chart-4 border-chart-4/40",
  Shopping: "bg-secondary text-secondary-foreground border-border",
  Subscriptions: "bg-chart-5/20 text-chart-5 border-chart-5/40",
  Entertainment: "bg-chart-2/15 text-accent border-chart-2/30",
  Health: "bg-chart-4/15 text-chart-4 border-chart-4/30",
  Travel: "bg-chart-3/15 text-chart-3 border-chart-3/30",
  Other: "bg-muted text-muted-foreground border-border",
};

export const DEFAULT_CATEGORY_COLOR =
  "bg-muted text-muted-foreground border-border";

export const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
