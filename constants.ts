import { Shape } from './types';

export const COLS = 10;
export const ROWS = 20;
export const BLOCK_SIZE = 30;

export const SHAPES: Record<string, Shape> = {
  I: [[0, 0, 0, 0], [1, 1, 1, 1], [0, 0, 0, 0], [0, 0, 0, 0]],
  J: [[1, 0, 0], [1, 1, 1], [0, 0, 0]],
  L: [[0, 0, 1], [1, 1, 1], [0, 0, 0]],
  O: [[1, 1], [1, 1]],
  S: [[0, 1, 1], [1, 1, 0], [0, 0, 0]],
  T: [[0, 1, 0], [1, 1, 1], [0, 0, 0]],
  Z: [[1, 1, 0], [0, 1, 1], [0, 0, 0]],
};

// Neon Rainbow Colors
export const COLORS = [
  '#FF00FF', // Neon Magenta
  '#00FFFF', // Neon Cyan
  '#FFFF00', // Neon Yellow
  '#00FF00', // Neon Green
  '#FF0000', // Neon Red
  '#0000FF', // Neon Blue
  '#FF8000', // Neon Orange
];

export const RAINBOW_COLORS = [
  '#FF0000', '#FF7F00', '#FFFF00', '#00FF00', '#0000FF', '#4B0082', '#8B00FF'
];
