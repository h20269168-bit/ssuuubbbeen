export type Point = { x: number; y: number };

export type Shape = number[][];

export interface Piece {
  pos: Point;
  shape: Shape;
  color: string;
}

export type Board = (string | null)[][];

export interface GameState {
  board: Board;
  activePiece: Piece;
  nextPiece: Piece;
  score: number;
  level: number;
  lines: number;
  gameOver: boolean;
  isPaused: boolean;
}
