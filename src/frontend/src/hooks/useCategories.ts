import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { Category } from "../types";

export function useCategories() {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<Category[]>({
    queryKey: ["categories"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCategories();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCategoryNames() {
  const { data: categories } = useCategories();
  return categories?.map((c) => c.name) ?? [];
}

export function useAddCustomCategory() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation<boolean, Error, string>({
    mutationFn: async (name) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addCustomCategory(name);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
    },
  });
}
