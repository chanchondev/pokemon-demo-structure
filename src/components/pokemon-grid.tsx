"use client";

import type React from "react";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { PokemonCard } from "./pokemon-card";
import { usePokemonList } from "@/hooks/query/usePokemonList";
import type { PokemonListItem } from "@/types/pokemon.type";

export const PokemonGrid: React.FC = () => {
  const [page, setPage] = useState(0);
  const limit = 20;
  const { data, isLoading } = usePokemonList(limit, page * limit);

  return (
    <div>
      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-12 h-12 animate-spin text-blue-500" />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {data?.results.map((pokemon: PokemonListItem) => (
              <PokemonCard
                key={pokemon.name}
                name={pokemon.name}
                url={pokemon.url}
              />
            ))}
          </div>

          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              disabled={page === 0}
              className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-300 transition-colors"
            >
              Previous
            </button>
            <span className="px-6 py-2 bg-gray-100 rounded-lg font-medium">
              Page {page + 1}
            </span>
            <button
              onClick={() => setPage((p) => p + 1)}
              className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
};
