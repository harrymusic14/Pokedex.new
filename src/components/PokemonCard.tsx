import React from 'react';
import { motion } from 'framer-motion';
import { Pokemon } from '../types';
import { getTypeColor } from '../utils/pokemonTypes';

interface PokemonCardProps {
  pokemon: Pokemon;
  onSelect: (pokemon: Pokemon) => void;
}

const PokemonCard: React.FC<PokemonCardProps> = ({ pokemon, onSelect }) => {
  const typeColor = getTypeColor(pokemon.types[0]);

  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      transition={{ type: 'spring', stiffness: 300 }}
      onClick={() => onSelect(pokemon)}
      className="rounded-2xl p-4 cursor-pointer border hover:border-primary transition-all duration-300 group dark:bg-surface-dark dark:border-border-dark bg-surface-light border-border-light"
    >
      <div 
        className="rounded-lg aspect-square flex items-center justify-center relative overflow-hidden"
        style={{ backgroundColor: `${typeColor}20` }}
      >
        <div 
          className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity duration-300"
          style={{ background: `radial-gradient(circle, ${typeColor}80 0%, transparent 70%)` }}
        ></div>
        <motion.img
          src={pokemon.sprite}
          alt={pokemon.name}
          className="w-24 h-24 object-contain transition-transform duration-300 group-hover:scale-110"
          layoutId={`pokemon-image-${pokemon.id}`}
        />
      </div>
      <div className="mt-4 text-center">
        <p className="text-text-secondary text-sm">#{String(pokemon.id).padStart(3, '0')}</p>
        <h3 className="font-bold text-lg capitalize truncate">{pokemon.name}</h3>
        <div className="flex justify-center gap-2 mt-2">
          {pokemon.types.map(type => (
            <span key={type} className="type-badge" style={{ backgroundColor: getTypeColor(type) }}>
              {type}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default PokemonCard;
