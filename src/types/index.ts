export interface Pokemon {
  id: number;
  name: string;
  sprite: string;
  types: string[];
  stats: {
    name: string;
    base_stat: number;
  }[];
  height: number;
  weight: number;
}
