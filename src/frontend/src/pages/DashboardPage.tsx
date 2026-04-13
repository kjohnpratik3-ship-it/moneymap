import { AmountDisplay } from "@/components/AmountDisplay";
import { CategoryBadge } from "@/components/CategoryBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useMonthNavigation } from "@/hooks/useMonthNavigation";
import { useMonthlySummary } from "@/hooks/useMonthlySummary";
import { useTransactionsByMonth } from "@/hooks/useTransactions";
import { type CategoryBreakdown, MONTH_NAMES, type Transaction } from "@/types";
import { ChevronLeft, ChevronRight, TrendingDown } from "lucide-react";
import { motion } from "motion/react";
import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const SKELETON_BARS = Array.from({ length: 22 }, (_, i) => ({
  id: `bar-skel-${i}`,
  height: `${25 + ((i * 17) % 60)}%`,
}));
const CHART_COLORS = [
  "#3b6fe8",
  "#f5a623",
  "#5b9bd5",
  "#4db6ac",
  "#8e7cc3",
  "#e57373",
  "#81c784",
];
const getCategoryHex = (index: number) =>
  CHART_COLORS[index % CHART_COLORS.length];

const formatUSD = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);

const formatUSDFull = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(value);

// ---- Month Navigation ----
interface MonthNavProps {
  label: string;
  isCurrentMonth: boolean;
  goToPrevMonth: () => void;
  goToNextMonth: () => void;
  goToToday: () => void;
}

function MonthNavigation({
  label,
  isCurrentMonth,
  goToPrevMonth,
  goToNextMonth,
  goToToday,
}: MonthNavProps) {
  return (
    <div className="flex items-center justify-between mb-6">
      <h1 className="text-2xl font-bold font-display text-foreground">
        Overview: {label}
      </h1>
      <div className="flex items-center gap-1">
        {!isCurrentMonth && (
          <button
            type="button"
            onClick={goToToday}
            className="text-xs text-primary hover:text-primary/80 transition-colors duration-200 mr-2 font-medium"
            data-ocid="nav-today-btn"
          >
            Today
          </button>
        )}
        <button
          type="button"
          onClick={goToPrevMonth}
          aria-label="Previous month"
          className="p-2 rounded-lg hover:bg-muted transition-colors duration-200 text-muted-foreground hover:text-foreground"
          data-ocid="nav-prev-month"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <span className="text-sm font-semibold text-foreground min-w-[128px] text-center tabular-nums">
          {label}
        </span>
        <button
          type="button"
          onClick={goToNextMonth}
          aria-label="Next month"
          className="p-2 rounded-lg hover:bg-muted transition-colors duration-200 text-muted-foreground hover:text-foreground"
          data-ocid="nav-next-month"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

// ---- Total Spending Stat Card ----
function TotalSpendingCard({
  total,
  isLoading,
  label,
}: {
  total: number;
  isLoading: boolean;
  label: string;
}) {
  return (
    <Card
      className="border-0 shadow-md bg-primary text-primary-foreground"
      data-ocid="stat-total-spending"
    >
      <CardContent className="pt-6 pb-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-primary-foreground/70 uppercase tracking-wider mb-1">
              Total Spending
            </p>
            {isLoading ? (
              <Skeleton className="h-9 w-40 bg-primary-foreground/20" />
            ) : (
              <p className="text-3xl font-bold font-display tabular-nums text-primary-foreground">
                {formatUSDFull(total)}
              </p>
            )}
            <p className="text-xs text-primary-foreground/60 mt-1">{label}</p>
          </div>
          <div className="p-3 rounded-xl bg-primary-foreground/15">
            <TrendingDown className="h-7 w-7 text-primary-foreground" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// ---- Daily Bar Chart ----
interface DailyBar {
  date: string;
  amount: number;
}

function buildDailyData(
  transactions: Transaction[],
  year: number,
  month: number,
): DailyBar[] {
  const daysInMonth = new Date(year, month, 0).getDate();
  const dailyMap: Record<number, number> = {};

  for (const t of transactions) {
    const parts = t.date.split("-");
    const day = Number.parseInt(parts[2] ?? "0", 10);
    if (day > 0) {
      dailyMap[day] = (dailyMap[day] ?? 0) + Math.abs(t.amount);
    }
  }

  return Array.from({ length: daysInMonth }, (_, i) => ({
    date: String(i + 1),
    amount: dailyMap[i + 1] ?? 0,
  }));
}

function SpendingBarChart({
  transactions,
  year,
  month,
  isLoading,
}: {
  transactions: Transaction[];
  year: number;
  month: number;
  isLoading: boolean;
}) {
  const data = buildDailyData(transactions, year, month);
  const monthName = MONTH_NAMES[month - 1];

  return (
    <Card
      className="border border-border shadow-subtle"
      data-ocid="chart-bar-spending"
    >
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold text-foreground">
          Monthly Spending
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Daily spending — {monthName} {year}
        </p>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex items-end gap-1 h-52 px-1">
            {SKELETON_BARS.map((bar) => (
              <div
                key={bar.id}
                className="flex-1 bg-muted rounded-sm animate-pulse"
                style={{ height: bar.height }}
              />
            ))}
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={220}>
            <BarChart
              data={data}
              margin={{ top: 4, right: 4, left: -10, bottom: 0 }}
            >
              <XAxis
                dataKey="date"
                tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
                tickLine={false}
                axisLine={false}
                interval={4}
              />
              <YAxis
                tickFormatter={formatUSD}
                tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
                tickLine={false}
                axisLine={false}
                width={54}
              />
              <Tooltip
                formatter={(value: number) => [formatUSD(value), "Spent"]}
                labelFormatter={(l) => `Day ${l}`}
                contentStyle={{
                  borderRadius: "8px",
                  border: "1px solid hsl(var(--border))",
                  background: "hsl(var(--card))",
                  color: "hsl(var(--foreground))",
                  fontSize: "12px",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                }}
                cursor={{ fill: "hsl(var(--muted))" }}
              />
              <Bar
                dataKey="amount"
                fill={CHART_COLORS[0]}
                radius={[3, 3, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
}

// ---- Pie Chart + Category Breakdown ----
function SpendingBreakdownCard({
  breakdown,
  isLoading,
  label,
}: {
  breakdown: CategoryBreakdown[];
  isLoading: boolean;
  label: string;
}) {
  const pieData = breakdown.map((b) => ({
    name: b.category,
    value: b.total,
    percentage: b.percentage,
  }));

  return (
    <Card
      className="border border-border shadow-subtle"
      data-ocid="card-breakdown"
    >
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-semibold text-foreground">
            Spending Breakdown
          </CardTitle>
          <span className="text-xs text-muted-foreground">{label}</span>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-3">
            <Skeleton className="h-36 w-36 rounded-full mx-auto mb-4" />
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-4 w-full" />
            ))}
          </div>
        ) : breakdown.length === 0 ? (
          <div
            className="py-10 text-center text-muted-foreground text-sm"
            data-ocid="empty-breakdown"
          >
            No spending data for this month.
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={46}
                  outerRadius={72}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell
                      key={`cell-${entry.name}`}
                      fill={getCategoryHex(index)}
                      stroke="transparent"
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number) => [formatUSD(value), "Amount"]}
                  contentStyle={{
                    borderRadius: "8px",
                    border: "1px solid hsl(var(--border))",
                    background: "hsl(var(--card))",
                    color: "hsl(var(--foreground))",
                    fontSize: "12px",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2" data-ocid="breakdown-list">
              {breakdown.map((b, index) => (
                <div
                  key={b.category}
                  className="flex items-center justify-between text-sm"
                  data-ocid={`breakdown-row-${b.category
                    .toLowerCase()
                    .replace(/\s+/g, "-")}`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                      style={{ background: getCategoryHex(index) }}
                    />
                    <span className="text-foreground truncate font-medium text-xs">
                      {b.category}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 ml-2 flex-shrink-0">
                    <span className="text-muted-foreground tabular-nums text-xs w-8 text-right">
                      {b.percentage.toFixed(0)}%
                    </span>
                    <span className="font-semibold tabular-nums text-foreground text-xs w-16 text-right">
                      {formatUSD(b.total)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// ---- Recent Transactions ----
function TransactionRow({ transaction }: { transaction: Transaction }) {
  const date = new Date(`${transaction.date}T00:00:00`);
  const day = date.getDate();
  const mon = MONTH_NAMES[date.getMonth()]?.slice(0, 3) ?? "";

  return (
    <div
      className="flex items-center justify-between py-3 border-b border-border last:border-0 gap-3"
      data-ocid={`txn-row-${transaction.id.toString()}`}
    >
      <div className="flex items-center gap-3 min-w-0 flex-1">
        <span className="text-xs text-muted-foreground tabular-nums flex-shrink-0 w-12">
          {mon} {day}
        </span>
        <p className="text-sm font-medium text-foreground truncate min-w-0">
          {transaction.description ?? transaction.category}
        </p>
      </div>
      <div className="flex items-center gap-3 flex-shrink-0">
        <CategoryBadge category={transaction.category} size="sm" />
        <AmountDisplay amount={transaction.amount} size="sm" />
      </div>
    </div>
  );
}

function RecentTransactionsCard({
  transactions,
  isLoading,
}: {
  transactions: Transaction[];
  isLoading: boolean;
}) {
  const sorted = [...transactions]
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
    .slice(0, 10);

  return (
    <Card
      className="border border-border shadow-subtle"
      data-ocid="card-recent-transactions"
    >
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold text-foreground">
          Recent Transactions
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center gap-3">
                <Skeleton className="h-4 w-12" />
                <Skeleton className="h-4 flex-1" />
                <Skeleton className="h-5 w-20 rounded-full" />
                <Skeleton className="h-4 w-16" />
              </div>
            ))}
          </div>
        ) : sorted.length === 0 ? (
          <div
            className="py-12 text-center"
            data-ocid="empty-state-transactions"
          >
            <div className="text-4xl mb-3">💳</div>
            <p className="text-sm font-semibold text-foreground mb-1">
              No transactions yet
            </p>
            <p className="text-xs text-muted-foreground">
              Add your first transaction to start tracking spending.
            </p>
          </div>
        ) : (
          <div data-ocid="transactions-list">
            {sorted.map((t) => (
              <TransactionRow key={t.id.toString()} transaction={t} />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// ---- Dashboard Page ----
export default function DashboardPage() {
  const {
    year,
    month,
    label,
    isCurrentMonth,
    goToPrevMonth,
    goToNextMonth,
    goToToday,
  } = useMonthNavigation();

  const { data: summary, isLoading: summaryLoading } = useMonthlySummary(
    year,
    month,
  );
  const { data: transactions = [], isLoading: txLoading } =
    useTransactionsByMonth(year, month);

  const totalSpending = summary?.totalSpending ?? 0;
  const breakdown = summary?.breakdown ?? [];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <MonthNavigation
          label={label}
          isCurrentMonth={isCurrentMonth}
          goToPrevMonth={goToPrevMonth}
          goToNextMonth={goToNextMonth}
          goToToday={goToToday}
        />

        {/* Total Spending Stat */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-6"
        >
          <TotalSpendingCard
            total={totalSpending}
            isLoading={summaryLoading}
            label={label}
          />
        </motion.div>

        {/* Grid: bar chart (2/3) + pie breakdown (1/3) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, delay: 0.1 }}
          >
            <SpendingBarChart
              transactions={transactions}
              year={year}
              month={month}
              isLoading={txLoading}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, delay: 0.15 }}
          >
            <SpendingBreakdownCard
              breakdown={breakdown}
              isLoading={summaryLoading}
              label={label}
            />
          </motion.div>
        </div>

        {/* Recent Transactions — full width */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.22 }}
        >
          <RecentTransactionsCard
            transactions={transactions}
            isLoading={txLoading}
          />
        </motion.div>
      </div>
    </div>
  );
}
