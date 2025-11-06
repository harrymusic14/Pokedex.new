import React from 'react';
import { motion } from 'framer-motion';
import { getTypeColor } from '../utils/pokemonTypes';

interface PokemonTypeFilterProps {
  types: string[];
  selectedType: string;
  onSelectType: (type: string) => void;
}

const PokemonTypeFilter: React.FC<PokemonTypeFilterProps> = ({ types, selectedType, onSelectType }) => {
  return (
    <div className="flex justify-center flex-wrap gap-2 sm:gap-3 mb-8 sm:mb-12 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
      {types.map((type) => {
        const isActive = selectedType === type;
        const color = type === 'all' ? '#A3A3A3' : getTypeColor(type);

        return (
          <motion.button
            key={type}
            onClick={() => onSelectType(type)}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            className={`px-4 py-2 text-sm font-semibold rounded-full transition-all duration-300 border-2 capitalize ${
              isActive
                ? 'text-white shadow-lg'
                : 'text-text-secondary bg-surface hover:bg-border'
            }`}
            style={{
              borderColor: isActive ? color : 'transparent',
              backgroundColor: isActive ? color : undefined,
              boxShadow: isActive ? `0 0 15px ${color}80` : 'none'
            }}
          >
            {type}
          </motion.button>
        );
      })}
    </div>
  );
};

export default PokemonTypeFilter;
