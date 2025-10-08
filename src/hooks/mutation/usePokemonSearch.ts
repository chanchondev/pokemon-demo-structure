import { pokemonService } from "@/api/pokemon/pokemon";
import { usePokemonStore } from "@/store/pokemonStore";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const usePokemonSearch = () => {
  const addSearchHistory = usePokemonStore((state) => state.addSearchHistory);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: pokemonService.search,
    onSuccess: (data) => {
      addSearchHistory(data.name);
      // Prefetch data into cache
      queryClient.setQueryData(["pokemon-detail", data.name], data);
    },
  });
};
