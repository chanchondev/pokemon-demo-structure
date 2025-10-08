"use client";

import type React from "react";
import { Heart } from "lucide-react";
import NiceModal from "@ebay/nice-modal-react";
import { PokemonDetailModal } from "./pokemon-detail-modal";
import { usePokemonDetail } from "@/hooks/query/usePokemon";
import { useIsFavorite, usePokemonStore } from "@/store/pokemonStore";

interface PokemonCardProps {
  name: string;
  url: string;
}

export const PokemonCard: React.FC<PokemonCardProps> = ({ name, url }) => {
  const id = Number.parseInt(url.split("/")[6]);
  const { data: pokemon } = usePokemonDetail(id);
  const isFavorite = useIsFavorite(id);
  const addFavorite = usePokemonStore((state) => state.addFavorite);
  const removeFavorite = usePokemonStore((state) => state.removeFavorite);

  const showDetail = () => {
    NiceModal.show(PokemonDetailModal, { pokemonId: id });
  };

  const toggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (pokemon) {
      if (isFavorite) {
        removeFavorite(id);
      } else {
        addFavorite({
          id: pokemon.id,
          name: pokemon.name,
          image: pokemon.sprites.other["official-artwork"].front_default,
        });
      }
    }
  };

  return (
    <div
      onClick={showDetail}
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all cursor-pointer overflow-hidden group"
    >
      <div className="bg-gradient-to-br from-blue-400 to-purple-500 p-4 relative">
        <img
          src={
            pokemon?.sprites.other["official-artwork"].front_default ||
            "/placeholder.svg?height=128&width=128"
          }
          alt={name}
          className="w-32 h-32 mx-auto object-contain group-hover:scale-110 transition-transform"
        />
        <button
          onClick={toggleFavorite}
          className="absolute top-2 right-2 p-2 bg-white/80 rounded-full hover:bg-white transition-colors"
        >
          <Heart
            className={`w-4 h-4 ${
              isFavorite ? "fill-red-500 text-red-500" : "text-gray-600"
            }`}
          />
        </button>
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold capitalize text-lg">{name}</h3>
          <span className="text-sm text-gray-500">#{id}</span>
        </div>
        {pokemon?.types && (
          <div className="flex gap-2 mt-2">
            {pokemon.types.map((t) => (
              <span
                key={t.type.name}
                className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs capitalize"
              >
                {t.type.name}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
