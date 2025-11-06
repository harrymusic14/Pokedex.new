const typeColors: { [key: string]: string } = {
  fire: '#FF7474',
  water: '#74A2FF',
  grass: '#74FF8A',
  electric: '#FFFA74',
  psychic: '#FF74E8',
  ice: '#74FFF7',
  dragon: '#9F74FF',
  dark: '#747474',
  fairy: '#FFC2E8',
  normal: '#C2C2A3',
  fighting: '#D6783E',
  flying: '#A3A3FF',
  poison: '#C278D6',
  ground: '#E8C278',
  rock: '#C2A378',
  bug: '#A3C254',
  ghost: '#8A78A3',
  steel: '#C2C2D6',
};

export const getTypeColor = (type: string): string => {
  return typeColors[type.toLowerCase()] || '#A8A77A';
};
