import type { Question } from '../types/academy';
import { QUESTIONS_MATH_A } from './questions_math_a';
import { QUESTIONS_MATH_B } from './questions_math_b';

/**
 * Complete validated question bank for Mathematical World (16 topics × 8 questions = 128 items).
 * Preserves legacy IDs (q-math-01-a ... q-math-16-a) so existing IndexedDB attempt records stay intact.
 */
export const MATH_QUESTIONS: Question[] = [
  ...QUESTIONS_MATH_A,
  ...QUESTIONS_MATH_B,
];
