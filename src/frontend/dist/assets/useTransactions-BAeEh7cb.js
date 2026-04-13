import { j as jsxRuntimeExports, f as cn, l as useQueryClient } from "./index-CJfSzp4n.js";
import { u as useActor, a as useQuery, b as useMutation, c as createActor } from "./backend-Dbamurzm.js";
const sizeClasses = {
  sm: "text-sm font-medium tabular-nums",
  md: "text-base font-semibold tabular-nums",
  lg: "text-lg font-bold tabular-nums",
  xl: "text-2xl font-bold tabular-nums font-display"
};
function AmountDisplay({
  amount,
  size = "md",
  showSign = true,
  className
}) {
  const isNegative = amount < 0;
  const absValue = Math.abs(amount);
  const formatted = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(absValue);
  const sign = showSign ? isNegative ? "-" : "+" : "";
  const colorClass = isNegative ? "text-destructive" : amount > 0 ? "text-success" : "text-foreground";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: cn(sizeClasses[size], colorClass, className), children: [
    sign,
    formatted
  ] });
}
function useTransactions() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["transactions"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTransactions();
    },
    enabled: !!actor && !isFetching
  });
}
function useTransactionsByMonth(year, month) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["transactions", year, month],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTransactionsByMonth(BigInt(year), BigInt(month));
    },
    enabled: !!actor && !isFetching
  });
}
function useAddTransaction() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addTransaction(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
      queryClient.invalidateQueries({ queryKey: ["monthly-summary"] });
    }
  });
}
function useEditTransaction() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, input }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.editTransaction(id, input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
      queryClient.invalidateQueries({ queryKey: ["monthly-summary"] });
    }
  });
}
function useDeleteTransaction() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteTransaction(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
      queryClient.invalidateQueries({ queryKey: ["monthly-summary"] });
    }
  });
}
export {
  AmountDisplay as A,
  useTransactions as a,
  useAddTransaction as b,
  useEditTransaction as c,
  useDeleteTransaction as d,
  useTransactionsByMonth as u
};
