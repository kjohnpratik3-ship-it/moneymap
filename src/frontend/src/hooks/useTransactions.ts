import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { Transaction, TransactionId, TransactionInput } from "../types";

export function useTransactions() {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<Transaction[]>({
    queryKey: ["transactions"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTransactions();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useTransactionsByMonth(year: number, month: number) {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<Transaction[]>({
    queryKey: ["transactions", year, month],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTransactionsByMonth(BigInt(year), BigInt(month));
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddTransaction() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation<Transaction, Error, TransactionInput>({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addTransaction(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
      queryClient.invalidateQueries({ queryKey: ["monthly-summary"] });
    },
  });
}

export function useEditTransaction() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation<
    Transaction | null,
    Error,
    { id: TransactionId; input: TransactionInput }
  >({
    mutationFn: async ({ id, input }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.editTransaction(id, input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
      queryClient.invalidateQueries({ queryKey: ["monthly-summary"] });
    },
  });
}

export function useDeleteTransaction() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation<boolean, Error, TransactionId>({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteTransaction(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
      queryClient.invalidateQueries({ queryKey: ["monthly-summary"] });
    },
  });
}
