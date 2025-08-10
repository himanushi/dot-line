export type Difficulty = 'easy' | 'medium' | 'hard';
export type ShapeType = 'circle' | 'square';
export type MarkType = 'circle' | 'triangle' | 'square' | 'star' | 'diamond' | 'cross' | 'heart' | 'pentagon' | 'hexagon' | 'plus';

export interface Position {
  x: number;
  y: number;
}

export interface Mark {
  id: string;
  type: MarkType;
  position: Position;
  color: string;
  pairId: string;
}

export interface Puzzle {
  shape: ShapeType;
  marks: Mark[];
  size: number;
  difficulty: Difficulty;
}

export interface PuzzleConfig {
  difficulty: Difficulty;
  shape: ShapeType;
  pairCount?: number;
}