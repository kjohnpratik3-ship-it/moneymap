import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Category {
    name: string;
    isDefault: boolean;
}
export type UserId = Principal;
export type TransactionId = bigint;
export type Timestamp = bigint;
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
export interface backendInterface {
    addCustomCategory(name: string): Promise<boolean>;
    addTransaction(input: TransactionInput): Promise<Transaction>;
    deleteTransaction(id: TransactionId): Promise<boolean>;
    editTransaction(id: TransactionId, input: TransactionInput): Promise<Transaction | null>;
    getCategories(): Promise<Array<Category>>;
    getMonthlySummary(year: bigint, month: bigint): Promise<MonthlySummary>;
    getTransactions(): Promise<Array<Transaction>>;
    getTransactionsByMonth(year: bigint, month: bigint): Promise<Array<Transaction>>;
}
