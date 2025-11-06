import { useState, useEffect } from 'react';
import axios from 'axios';
import { Pokemon } from '../types';

const usePokemon = () => {
  const [pokemonList, setPokemonList] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        setLoading(true);
        const response = await axios.get('https://pokeapi.co/api/v2/pokemon?limit=151');
        const results = response.data.results;

        const pokemonDataPromises = results.map(async (pokemon: { name: string; url: string }) => {
          const pokeDetails = await axios.get(pokemon.url);
          return {
            id: pokeDetails.data.id,
            name: pokeDetails.data.name,
            sprite: pokeDetails.data.sprites.other['official-artwork'].front_default,
            types: pokeDetails.data.types.map((t: any) => t.type.name),
            stats: pokeDetails.data.stats.map((s: any) => ({
              name: s.stat.name,
              base_stat: s.base_stat,
            })),
            height: pokeDetails.data.height,
            weight: pokeDetails.data.weight,
          };
        });

        const allPokemonData = await Promise.all(pokemonDataPromises);
        setPokemonList(allPokemonData);
      } catch (error) {
        console.error("Failed to fetch Pokémon data", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPokemon();
  }, []);

  return { pokemonList, loading };
};

export default usePokemon;
