export enum ViewState {
  HOME = 'HOME',
  COLLECTIONS = 'COLLECTIONS',
  LEVELS = 'LEVELS',
  GAME = 'GAME',
}

export interface PuzzleConfig {
  rows: number;
  cols: number;
}

export interface LevelData {
  id: string;
  collectionId: string;
  number: number;
  imageUrl: string;
  config: PuzzleConfig;
  unlocked: boolean;
  completed: boolean;
  bestTime?: number; // in seconds
}

export interface CollectionData {
  id: string;
  name: string;
  levels: LevelData[];
  thumbnailUrl: string;
  unlocked: boolean;
  requiredStarsToUnlock: number;
}

export interface Piece {
  id: number;
  correctRow: number;
  correctCol: number;
  currentX: number;
  currentY: number;
  groupId: number; // Pieces in the same group move together
  width: number;
  height: number;
  bgX: number;
  bgY: number;
}

export interface GameState {
  pieces: Piece[];
  isComplete: boolean;
  moves: number;
  startTime: number;
  elapsedTime: number;
}

export interface UserSettings {
  musicEnabled: boolean;
  soundEnabled: boolean;
  animationsEnabled: boolean;
}

export interface UserProgress {
  totalStars: number;
  completedLevels: string[]; // Level IDs
  bestTimes: Record<string, number>;
  levelStars: Record<string, number>; // Stars earned per level (1-3)
  settings: UserSettings;
}
