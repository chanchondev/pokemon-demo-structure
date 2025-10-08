"use client";

import type React from "react";
import { useState, useEffect } from "react";
import { Search, Loader2 } from "lucide-react";
import NiceModal from "@ebay/nice-modal-react";
import { PokemonDetailModal } from "./pokemon-detail-modal";
import { usePokemonSearch } from "@/hooks/mutation/usePokemonSearch";
import { usePokemonStore } from "@/store/pokemonStore";

export const SearchBar: React.FC = () => {
  const [query, setQuery] = useState("");
  const { mutate: search, isPending, isError, data } = usePokemonSearch();
  const searchHistory = usePokemonStore((state) => state.searchHistory);

  const handleSearch = (searchQuery: string) => {
    if (searchQuery.trim()) {
      search(searchQuery.trim());
    }
  };

  useEffect(() => {
    if (data) {
      NiceModal.show(PokemonDetailModal, { pokemonId: data.id });
      setQuery("");
    }
  }, [data]);

  return (
    <div className="w-full max-w-2xl mx-auto mb-8">
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch(query)}
          placeholder="Search Pokémon by name or ID..."
          className="w-full px-4 py-3 pl-12 pr-20 rounded-xl border-2 border-gray-300 focus:border-blue-500 focus:outline-none"
        />
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <button
          onClick={() => handleSearch(query)}
          disabled={isPending}
          className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-1.5 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-400 transition-colors"
        >
          {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : "Search"}
        </button>
      </div>

      {isError && (
        <div className="mt-2 text-red-500 text-sm">
          Pokémon not found. Try again!
        </div>
      )}

      {searchHistory.length > 0 && (
        <div className="mt-3 flex gap-2 flex-wrap">
          <span className="text-sm text-gray-500">Recent:</span>
          {searchHistory.map((term) => (
            <button
              key={term}
              onClick={() => handleSearch(term)}
              className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-full text-sm capitalize transition-colors"
            >
              {term}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
