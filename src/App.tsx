import React, { useState, useMemo, useEffect } from 'react';
import { Search, Sun, Moon } from 'lucide-react';
import usePokemon from './hooks/usePokemon';
import PokemonCard from './components/PokemonCard';
import PokemonDetailView from './components/PokemonDetailView';
import Loader from './components/Loader';
import PokemonTypeFilter from './components/PokemonTypeFilter';
import { Pokemon } from './types';

// Tema por defecto
const THEME_KEY = 'pokedex-theme';
const getInitialTheme = () => localStorage.getItem(THEME_KEY) === 'light' ? 'light' : 'dark';

const App: React.FC = () => {
  const { pokemonList, loading } = usePokemon();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPokemon, setSelectedPokemon] = useState<Pokemon | null>(null);
  const [selectedType, setSelectedType] = useState<string>('all');
  const [theme, setTheme] = useState(getInitialTheme());

  useEffect(() => {
    localStorage.setItem(THEME_KEY, theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const uniqueTypes = useMemo(() => {
    const allTypes = new Set<string>();
    pokemonList.forEach(p => p.types.forEach(t => allTypes.add(t)));
    return ['all', ...Array.from(allTypes).sort()];
  }, [pokemonList]);

  const filteredPokemon = useMemo(() =>
    pokemonList.filter(p => {
      const nameMatch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
      const typeMatch = selectedType === 'all' ? true : p.types.includes(selectedType);
      return nameMatch && typeMatch;
    }),
  [pokemonList, searchTerm, selectedType]);

  const handleSelectPokemon = (pokemon: Pokemon) => {
    setSelectedPokemon(pokemon);
  };

  const handleCloseDetail = () => {
    setSelectedPokemon(null);
  };

  return (
    <div className={`min-h-screen font-sans p-4 sm:p-8 relative overflow-hidden transition-colors duration-300 ${
      theme === 'dark' ? 'bg-background-dark text-text-dark' : 'bg-background-light text-text-light'
    }`}>
      <div className={`absolute inset-0 ${
        theme === 'dark' 
          ? 'bg-[radial-gradient(circle_at_center,_rgba(158,127,255,0.1)_0%,_rgba(17,17,17,0)_50%)]'
          : 'bg-[radial-gradient(circle_at_center,_rgba(158,127,255,0.2)_0%,_rgba(255,255,255,0)_50%)]'
      }`}></div>
      <div className="container mx-auto relative z-10">
        <header className="text-center my-8 sm:my-12 animate-fade-in-up">
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-all duration-300 hover:scale-110 ${
                theme === 'dark' 
                  ? 'bg-surface-dark hover:bg-border-dark text-yellow-400' 
                  : 'bg-surface-light hover:bg-border-light text-blue-500'
              }`}
              title={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            >
              {theme === 'dark' ? (
                <Sun className="w-6 h-6" />
              ) : (
                <Moon className="w-6 h-6" />
              )}
            </button>
            <img src="/pokeball.svg" alt="Pokeball" className="h-12 w-12" />
            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
              Pokédex Search
            </h1>
          </div>
          <p className="text-text-secondary mt-4 text-lg">The ultimate tool for Pokémon trainers.</p>
        </header>

        <main>
          <div className="mb-8 sticky top-8 z-20 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" />
              <input
                type="text"
                placeholder="Search for a Pokémon..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`w-full rounded-full py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-300 ${
                  theme === 'dark'
                    ? 'bg-surface-dark border-border-dark text-text-dark'
                    : 'bg-surface-light border-border-light text-text-light'
                }`}
              />
            </div>
          </div>

          {!loading && (
            <PokemonTypeFilter
              types={uniqueTypes}
              selectedType={selectedType}
              onSelectType={setSelectedType}
            />
          )}

          {loading ? (
            <Loader />
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
              {filteredPokemon.map((p, index) => (
                <div key={p.id} className="animate-fade-in-up" style={{ animationDelay: `${0.3 + index * 0.05}s`}}>
                  <PokemonCard pokemon={p} onSelect={handleSelectPokemon} />
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
      
      <PokemonDetailView pokemon={selectedPokemon} onClose={handleCloseDetail} />
    </div>
  );
};

export default App;
