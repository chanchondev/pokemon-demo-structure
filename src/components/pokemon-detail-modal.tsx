"use client";

import { Loader2, Heart } from "lucide-react";
import NiceModal, { useModal } from "@ebay/nice-modal-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { usePokemonDetail } from "@/hooks/query/usePokemon";
import { useIsFavorite, usePokemonStore } from "@/store/pokemonStore";

export const PokemonDetailModal = NiceModal.create<{ pokemonId: number }>(
  ({ pokemonId }) => {
    const modal = useModal();
    const { data: pokemon, isLoading } = usePokemonDetail(
      pokemonId,
      modal.visible
    );
    const isFavorite = useIsFavorite(pokemonId);
    const addFavorite = usePokemonStore((state) => state.addFavorite);
    const removeFavorite = usePokemonStore((state) => state.removeFavorite);

    const toggleFavorite = () => {
      if (pokemon) {
        if (isFavorite) {
          removeFavorite(pokemon.id);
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
      <Dialog
        open={modal.visible}
        onOpenChange={(open) => !open && modal.hide()}
      >
        <DialogContent className="max-w-2xl p-0 gap-0 max-h-[90vh]">
          {isLoading ? (
            <div className="flex items-center justify-center p-12">
              <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
            </div>
          ) : pokemon ? (
            <>
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-8 text-white">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-3xl font-bold capitalize">
                    {pokemon.name}
                  </h2>
                  <button
                    onClick={toggleFavorite}
                    className="p-3 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
                  >
                    <Heart
                      className={`w-6 h-6 ${
                        isFavorite ? "fill-red-500 text-red-500" : ""
                      }`}
                    />
                  </button>
                </div>
                <div className="flex gap-2">
                  {pokemon.types.map((t) => (
                    <span
                      key={t.type.name}
                      className="px-3 py-1 bg-white/20 rounded-full text-sm capitalize"
                    >
                      {t.type.name}
                    </span>
                  ))}
                </div>
              </div>

              <ScrollArea className="max-h-[calc(90vh-200px)]">
                <div className="p-8">
                  <img
                    src={
                      pokemon.sprites.other["official-artwork"].front_default ||
                      "/placeholder.svg"
                    }
                    alt={pokemon.name}
                    className="w-64 h-64 mx-auto object-contain"
                  />

                  <div className="grid grid-cols-2 gap-4 mt-6">
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold">
                        {pokemon.height / 10}m
                      </div>
                      <div className="text-sm text-gray-600">Height</div>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold">
                        {pokemon.weight / 10}kg
                      </div>
                      <div className="text-sm text-gray-600">Weight</div>
                    </div>
                  </div>

                  <div className="mt-6">
                    <h3 className="font-bold text-lg mb-3">Stats</h3>
                    {pokemon.stats.map((stat) => (
                      <div key={stat.stat.name} className="mb-2">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="capitalize">
                            {stat.stat.name.replace("-", " ")}
                          </span>
                          <span className="font-bold">{stat.base_stat}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-500 h-2 rounded-full transition-all"
                            style={{
                              width: `${(stat.base_stat / 255) * 100}%`,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollArea>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    );
  }
);
