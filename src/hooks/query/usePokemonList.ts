import { pokemonService } from "@/api/pokemon/pokemon";
import { useQuery } from "@tanstack/react-query";

export const usePokemonList = (limit: number, offset: number) => {
  return useQuery({
    queryKey: ["pokemon-list", limit, offset],
    queryFn: () => pokemonService.getList(limit, offset),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};
