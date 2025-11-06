import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, BarChart, Weight, Ruler } from 'lucide-react';
import { Pokemon } from '../types';
import { getTypeColor } from '../utils/pokemonTypes';

interface PokemonDetailViewProps {
  pokemon: Pokemon | null;
  onClose: () => void;
}

const PokemonDetailView: React.FC<PokemonDetailViewProps> = ({ pokemon, onClose }) => {
  const typeColor = pokemon ? getTypeColor(pokemon.types[0]) : '#FFFFFF';

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 50 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      transition: { type: 'spring', damping: 25, stiffness: 200, delay: 0.2 }
    },
    exit: { 
      opacity: 0, 
      scale: 0.8, 
      y: 50,
      transition: { duration: 0.2 }
    },
  };

  const pokeballVariants = {
    initial: { scale: 0, rotate: 0 },
    animate: { scale: 1, rotate: 360, transition: { duration: 0.5, ease: "easeOut" } },
    open: { 
      scale: [1, 1.2, 1],
      transition: { duration: 0.5, delay: 0.5 }
    },
    exit: { scale: 0, transition: { duration: 0.3 } }
  };

  return (
    <AnimatePresence>
      {pokemon && (
        <motion.div
          className="fixed inset-0 bg-black bg-opacity-70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          onClick={onClose}
        >
          <motion.div
            className={`w-full max-w-2xl rounded-3xl border shadow-2xl relative overflow-hidden transition-colors duration-300 bg-surface-light border-border-light text-text-light dark:bg-surface-dark dark:border-border-dark dark:text-text-dark`}
            variants={modalVariants}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute top-0 left-0 w-full h-48" style={{ background: `linear-gradient(180deg, ${typeColor}40 0%, transparent 100%)` }}></div>
            
            <button onClick={onClose} className="absolute top-4 right-4 text-text-secondary hover:text-primary transition-colors z-20">
              <X size={24} />
            </button>

            <div className="relative p-8">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="relative w-48 h-48 flex-shrink-0">
                  <motion.div 
                    className="absolute inset-0 flex items-center justify-center"
                    variants={pokeballVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                  >
                    <motion.img 
                      src="/pokeball.svg" 
                      alt="Pokeball" 
                      className="w-full h-full"
                      variants={{
                        animate: { rotate: [0, -15, 10, -5, 0], transition: { delay: 0.5, duration: 1 } },
                      }}
                    />
                  </motion.div>
                  <motion.img
                    layoutId={`pokemon-image-${pokemon.id}`}
                    src={pokemon.sprite}
                    alt={pokemon.name}
                    className="absolute inset-0 w-full h-full object-contain"
                    initial={{ opacity: 0, scale: 0.2 }}
                    animate={{ opacity: 1, scale: 1.2, transition: { delay: 0.8, duration: 0.5, ease: "backOut" } }}
                  />
                </div>

                <div className="text-center md:text-left w-full">
                  <p className="text-text-secondary text-lg">#{String(pokemon.id).padStart(3, '0')}</p>
                  <h2 className="text-4xl font-bold capitalize" style={{ color: typeColor }}>{pokemon.name}</h2>
                  <div className="flex justify-center md:justify-start gap-2 mt-2">
                    {pokemon.types.map(type => (
                      <span key={type} className="type-badge" style={{ backgroundColor: getTypeColor(type) }}>
                        {type}
                      </span>
                    ))}
                  </div>
                  <div className="flex justify-center md:justify-start gap-6 mt-4 text-text-secondary">
                    <div className="flex items-center gap-2">
                      <Weight size={18} /> <span>{pokemon.weight / 10} kg</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Ruler size={18} /> <span>{pokemon.height / 10} m</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2"><BarChart size={20} /> Base Stats</h3>
                <div className="space-y-3">
                  {pokemon.stats.map(stat => (
                    <div key={stat.name} className="grid grid-cols-4 items-center gap-2">
                      <span className="text-sm font-semibold capitalize text-text-secondary col-span-1">{stat.name.replace('special-attack', 'Sp. Atk').replace('special-defense', 'Sp. Def')}</span>
                      <div className="col-span-3 flex items-center gap-2">
                        <div className="w-full bg-border rounded-full h-2.5">
                          <motion.div
                            className="h-2.5 rounded-full"
                            style={{ backgroundColor: typeColor }}
                            initial={{ width: 0 }}
                            animate={{ width: `${(stat.base_stat / 255) * 100}%` }}
                            transition={{ duration: 0.8, delay: 1, ease: "easeInOut" }}
                          ></motion.div>
                        </div>
                        <span className="font-bold text-sm w-8 text-right">{stat.base_stat}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PokemonDetailView;
