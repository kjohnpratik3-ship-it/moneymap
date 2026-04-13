import { useCallback, useState } from "react";
import { MONTH_NAMES, type MonthYear } from "../types";

function clampMonth(year: number, month: number): MonthYear {
  if (month < 1) return { year: year - 1, month: 12 };
  if (month > 12) return { year: year + 1, month: 1 };
  return { year, month };
}

export function useMonthNavigation(
  initialYear?: number,
  initialMonth?: number,
) {
  const now = new Date();
  const [current, setCurrent] = useState<MonthYear>({
    year: initialYear ?? now.getFullYear(),
    month: initialMonth ?? now.getMonth() + 1,
  });

  const goToPrevMonth = useCallback(() => {
    setCurrent((c) => clampMonth(c.year, c.month - 1));
  }, []);

  const goToNextMonth = useCallback(() => {
    setCurrent((c) => clampMonth(c.year, c.month + 1));
  }, []);

  const goToToday = useCallback(() => {
    const d = new Date();
    setCurrent({ year: d.getFullYear(), month: d.getMonth() + 1 });
  }, []);

  const isCurrentMonth =
    current.year === now.getFullYear() && current.month === now.getMonth() + 1;

  const label = `${MONTH_NAMES[current.month - 1]} ${current.year}`;

  return {
    year: current.year,
    month: current.month,
    label,
    isCurrentMonth,
    goToPrevMonth,
    goToNextMonth,
    goToToday,
  };
}
