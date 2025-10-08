import "./App.css";
import { FavoritesList } from "./components/favorites-list";
import { PokemonGrid } from "./components/pokemon-grid";
import { SearchBar } from "./components/search-bar";
function App() {
  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container mx-auto px-4 py-8">
          <header className="text-center mb-12">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
              Pokédex Demo
            </h1>
            <p className="text-gray-600">
              Best Practices: Zustand + TanStack Query + NiceModal + TypeScript
            </p>
          </header>

          <SearchBar />
          <PokemonGrid />
          <FavoritesList />
        </div>
      </div>
    </>
  );
}

export default App;
