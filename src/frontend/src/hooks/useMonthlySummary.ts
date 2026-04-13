import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { MonthlySummary } from "../types";

export function useMonthlySummary(year: number, month: number) {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<MonthlySummary>({
    queryKey: ["monthly-summary", year, month],
    queryFn: async () => {
      if (!actor) {
        return {
          year: BigInt(year),
          month: BigInt(month),
          totalSpending: 0,
          breakdown: [],
        };
      }
      return actor.getMonthlySummary(BigInt(year), BigInt(month));
    },
    enabled: !!actor && !isFetching,
  });
}
