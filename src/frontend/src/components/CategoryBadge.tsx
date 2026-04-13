import { cn } from "@/lib/utils";
import { CATEGORY_COLORS, DEFAULT_CATEGORY_COLOR } from "../types";

interface CategoryBadgeProps {
  category: string;
  size?: "sm" | "md";
  className?: string;
}

export function CategoryBadge({
  category,
  size = "md",
  className,
}: CategoryBadgeProps) {
  const colorClass = CATEGORY_COLORS[category] ?? DEFAULT_CATEGORY_COLOR;

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border font-medium",
        size === "sm" ? "px-2 py-0.5 text-xs" : "px-2.5 py-1 text-xs",
        colorClass,
        className,
      )}
    >
      {category}
    </span>
  );
}
