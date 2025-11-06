/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#9E7FFF',
        secondary: '#38bdf8',
        accent: '#f472b6',
        background: {
          dark: '#111111',
          light: '#FFFFFF'
        },
        surface: {
          dark: '#1E1E1E',
          light: '#F5F5F5'
        },
        text: {
          dark: '#FFFFFF',
          light: '#111111'
        },
        'text-secondary': {
          dark: '#A3A3A3',
          light: '#666666'
        },
        border: {
          dark: '#2F2F2F',
          light: '#E5E5E5'
        },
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
      },
      fontFamily: {
        sans: ['"Inter"', 'sans-serif'],
      },
      keyframes: {
        'pokeball-open': {
          '0%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(-15deg)' },
          '50%': { transform: 'rotate(10deg)' },
          '75%': { transform: 'rotate(-5deg)' },
          '100%': { transform: 'rotate(0deg)' },
        },
        'pokemon-emerge': {
          '0%': { opacity: 0, transform: 'scale(0.2) translateY(50px)' },
          '100%': { opacity: 1, transform: 'scale(1) translateY(0)' },
        },
        'shine': {
          '0%': { 'background-position': '-200% 0' },
          '100%': { 'background-position': '200% 0' },
        },
        'fade-in-up': {
          '0%': { opacity: 0, transform: 'translateY(20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        }
      },
      animation: {
        'pokeball-open': 'pokeball-open 1s ease-in-out forwards',
        'pokemon-emerge': 'pokemon-emerge 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.5s forwards',
        'shine': 'shine 1.5s infinite linear',
        'fade-in-up': 'fade-in-up 0.5s ease-out forwards',
      }
    },
  },
  plugins: [],
}
