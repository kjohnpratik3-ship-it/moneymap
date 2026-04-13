import { cn } from "@/lib/utils";

interface AmountDisplayProps {
  amount: number;
  size?: "sm" | "md" | "lg" | "xl";
  showSign?: boolean;
  className?: string;
}

const sizeClasses = {
  sm: "text-sm font-medium tabular-nums",
  md: "text-base font-semibold tabular-nums",
  lg: "text-lg font-bold tabular-nums",
  xl: "text-2xl font-bold tabular-nums font-display",
};

export function AmountDisplay({
  amount,
  size = "md",
  showSign = true,
  className,
}: AmountDisplayProps) {
  const isNegative = amount < 0;
  const absValue = Math.abs(amount);
  const formatted = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(absValue);

  const sign = showSign ? (isNegative ? "-" : "+") : "";
  const colorClass = isNegative
    ? "text-destructive"
    : amount > 0
      ? "text-success"
      : "text-foreground";

  return (
    <span className={cn(sizeClasses[size], colorClass, className)}>
      {sign}
      {formatted}
    </span>
  );
}

export function SpendingAmount({
  amount,
  size = "md",
  className,
}: Omit<AmountDisplayProps, "showSign">) {
  const formatted = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Math.abs(amount));

  return (
    <span className={cn(sizeClasses[size], "text-foreground", className)}>
      {formatted}
    </span>
  );
}
