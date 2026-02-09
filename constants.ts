import { CollectionData } from './types';

export const SNAP_DISTANCE = 40; // Pixels
export const PIECE_BORDER_SIZE = 4; // Visual white border for "card" look

// Helper to generate mock levels
const generateLevels = (collectionId: string, count: number, startImageId: number): any[] => {
  return Array.from({ length: count }).map((_, i) => ({
    id: `${collectionId}-lvl-${i + 1}`,
    collectionId,
    number: i + 1,
    imageUrl: `https://picsum.photos/id/${startImageId + i}/800/800`,
    config: {
      rows: Math.min(6, 2 + Math.floor(i / 3)), // Progressive difficulty: 2x2, then 3x3, etc.
      cols: Math.min(6, 2 + Math.floor(i / 3)),
    },
    unlocked: i === 0, // First level unlocked by default
    completed: false,
  }));
};

export const MOCK_COLLECTIONS: CollectionData[] = [
  {
    id: 'nature',
    name: 'Nature Wonders',
    thumbnailUrl: 'https://picsum.photos/id/10/300/300',
    requiredStarsToUnlock: 0,
    unlocked: true,
    levels: generateLevels('nature', 12, 10),
  },
  {
    id: 'animals',
    name: 'Animal Friends',
    thumbnailUrl: 'https://picsum.photos/id/237/300/300',
    requiredStarsToUnlock: 5,
    unlocked: false,
    levels: generateLevels('animals', 12, 164),
  },
  {
    id: 'architecture',
    name: 'Urban Life',
    thumbnailUrl: 'https://picsum.photos/id/122/300/300',
    requiredStarsToUnlock: 15,
    unlocked: false,
    levels: generateLevels('architecture', 12, 54),
  },
  {
    id: 'abstract',
    name: 'Abstract Art',
    thumbnailUrl: 'https://picsum.photos/id/106/300/300',
    requiredStarsToUnlock: 30,
    unlocked: false,
    levels: generateLevels('abstract', 12, 88),
  },
];
