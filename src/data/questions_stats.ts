import type { Question } from '../types/academy';
import { STATS_QUESTIONS_A } from './questions_stats_a';
import { STATS_QUESTIONS_B } from './questions_stats_b';

export const STATS_QUESTIONS: Question[] = [
  ...STATS_QUESTIONS_A,
  ...STATS_QUESTIONS_B,
];
