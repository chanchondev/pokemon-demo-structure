import type { PokemonDetail } from "./types";

const POKEMON_API = "https://pokeapi.co/api/v2";

export const pokemonService = {
  getList: async (limit = 20, offset = 0) => {
    const res = await fetch(
      `${POKEMON_API}/pokemon?limit=${limit}&offset=${offset}`
    );
    if (!res.ok) throw new Error("Failed to fetch pokemon list");
    return res.json();
  },

  getDetail: async (nameOrId: string | number): Promise<PokemonDetail> => {
    const res = await fetch(`${POKEMON_API}/pokemon/${nameOrId}`);
    if (!res.ok) throw new Error("Failed to fetch pokemon detail");
    return res.json();
  },

  search: async (query: string) => {
    const res = await fetch(`${POKEMON_API}/pokemon/${query.toLowerCase()}`);
    if (!res.ok) throw new Error("Pokemon not found");
    return res.json();
  },
};
