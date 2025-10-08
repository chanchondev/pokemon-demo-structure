import { pokemonService } from "@/api/pokemon/pokemon";
import { useQuery } from "@tanstack/react-query";

export const usePokemonDetail = (nameOrId: string | number, enabled = true) => {
  return useQuery({
    queryKey: ["pokemon-detail", nameOrId],
    queryFn: () => pokemonService.getDetail(nameOrId),
    enabled,
    staleTime: 10 * 60 * 1000,
  });
};
