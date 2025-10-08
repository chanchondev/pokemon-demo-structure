import type { FavoritePokemon } from "@/types/pokemon.type";
import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

interface PokemonStore {
  favorites: FavoritePokemon[];
  searchHistory: string[];
  addFavorite: (pokemon: FavoritePokemon) => void;
  removeFavorite: (id: number) => void;
  isFavorite: (id: number) => boolean;
  addSearchHistory: (query: string) => void;
}

export const usePokemonStore = create<PokemonStore>()(
  subscribeWithSelector((set, get) => ({
    favorites: [],
    searchHistory: [],

    addFavorite: (pokemon) =>
      set((state) => ({
        favorites: [...state.favorites, pokemon],
      })),

    removeFavorite: (id) =>
      set((state) => ({
        favorites: state.favorites.filter((p) => p.id !== id),
      })),

    isFavorite: (id) => get().favorites.some((p) => p.id === id),

    addSearchHistory: (query) =>
      set((state) => ({
        searchHistory: [
          query,
          ...state.searchHistory.filter((q) => q !== query),
        ].slice(0, 5),
      })),
  }))
);

// Selectors for optimized re-renders
export const useFavorites = () => usePokemonStore((state) => state.favorites);
export const useFavoriteCount = () =>
  usePokemonStore((state) => state.favorites.length);
export const useIsFavorite = (id: number) =>
  usePokemonStore((state) => state.isFavorite(id));
