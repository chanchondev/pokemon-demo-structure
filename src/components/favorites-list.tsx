"use client";

import type React from "react";
import { useState, useEffect } from "react";
import { Heart, X, Star } from "lucide-react";
import NiceModal from "@ebay/nice-modal-react";
import { PokemonDetailModal } from "./pokemon-detail-modal";
import {
  useFavoriteCount,
  useFavorites,
  usePokemonStore,
} from "@/store/pokemonStore";

export const FavoritesList: React.FC = () => {
  const favorites = useFavorites();
  const favoriteCount = useFavoriteCount();
  const [isOpen, setIsOpen] = useState(false);

  // Subscribe to store changes (demo zustand subscribe)
  useEffect(() => {
    const unsubscribe = usePokemonStore.subscribe(
      (state) => state.favorites,
      (favorites) => {
        console.log("Favorites changed:", favorites.length);
      }
    );

    return unsubscribe;
  }, []);

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 p-4 bg-red-500 text-white rounded-full shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
      >
        <Heart className="w-6 h-6 fill-white" />
        {favoriteCount > 0 && (
          <span className="absolute -top-2 -right-2 w-7 h-7 bg-yellow-400 text-red-600 rounded-full flex items-center justify-center text-sm font-bold">
            {favoriteCount}
          </span>
        )}
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-80 bg-white rounded-xl shadow-2xl overflow-hidden">
      <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Heart className="w-5 h-5 fill-white" />
          <h3 className="font-bold">Favorites ({favoriteCount})</h3>
        </div>
        <button
          onClick={() => setIsOpen(false)}
          className="p-1 hover:bg-white/20 rounded"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="max-h-96 overflow-y-auto p-4">
        {favorites.length === 0 ? (
          <div className="text-center text-gray-500 py-8">
            <Star className="w-12 h-12 mx-auto mb-2 text-gray-300" />
            <p>No favorites yet!</p>
          </div>
        ) : (
          <div className="space-y-2">
            {favorites.map((pokemon) => (
              <div
                key={pokemon.id}
                onClick={() =>
                  NiceModal.show(PokemonDetailModal, { pokemonId: pokemon.id })
                }
                className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
              >
                <img
                  src={pokemon.image || "/placeholder.svg"}
                  alt={pokemon.name}
                  className="w-12 h-12 object-contain"
                />
                <span className="font-medium capitalize flex-1">
                  {pokemon.name}
                </span>
                <span className="text-sm text-gray-500">#{pokemon.id}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
