
export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export interface Pokemon {
  id: number;
  name: string;
  image: string;
}

export interface GameState {
  currentPokemon: Pokemon | null;
  options: string[];
  score: number;
  isRevealed: boolean;
  isCatching: boolean;
  isLoading: boolean;
  message: string;
  errorIds: string[];
  difficulty: Difficulty;
  timeLeft: number;
}
