# Pokédex 2.0 - AI Assistant Instructions

## Project Overview
This is a modern Pokédex application built with React, TypeScript, and Vite. The app fetches Pokémon data from the PokéAPI and provides an interactive interface with animations and filtering capabilities.

## Architecture

### Core Components
- `App.tsx`: Main application container with search, filtering, and layout logic
- `PokemonCard.tsx`: Individual Pokémon display card with hover animations
- `PokemonDetailView.tsx`: Modal view for detailed Pokémon information
- `PokemonTypeFilter.tsx`: Type filtering component with animated buttons
- `Loader.tsx`: Loading spinner with Pokéball animation

### Data Flow
1. `usePokemon` hook (`hooks/usePokemon.ts`) manages data fetching and state
2. Pokemon data is typed via `types/index.ts`
3. Type colors and utilities in `utils/pokemonTypes.ts`

## Key Patterns

### State Management
- React hooks for local state (`useState`, `useMemo`)
- Custom `usePokemon` hook for data fetching
- Memoized filtering and type extraction for performance

### Styling
- Tailwind CSS with custom configuration (`tailwind.config.js`)
- Custom animations defined in Tailwind config
- Type-specific color system in `pokemonTypes.ts`
- Responsive design with mobile-first approach

### Animations
- Framer Motion for card and modal animations
- Custom keyframes for Pokéball and emergence effects
- Transition utilities from Tailwind

## Development Workflow

### Setup
```bash
npm install
npm run dev
```

### Key Commands
- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run lint`: Run ESLint checks

### Type Safety
- Strict TypeScript configuration
- Interface-first approach for data structures
- ESLint with TypeScript integration

## Project Conventions

### Component Structure
- Functional components with TypeScript interfaces
- Props interfaces defined at top of files
- Consistent use of React.FC type

### Styling Guidelines
- Tailwind classes organized by category
- Custom colors defined in tailwind config
- CSS variables for theme colors

### File Organization
- Components in `src/components/`
- Hooks in `src/hooks/`
- Types in `src/types/`
- Utilities in `src/utils/`

## Common Tasks
1. Adding a new component: Create in `src/components/` with TypeScript interface
2. Modifying styles: Update `tailwind.config.js` for global changes
3. Adding new Pokémon data fields: Update `Pokemon` interface in `types/index.ts`
4. Adding animations: Use Framer Motion or add to Tailwind keyframes