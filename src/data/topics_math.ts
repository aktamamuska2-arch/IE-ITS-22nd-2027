import type { Topic } from '../types/academy';
import { MATH_TOPICS_A } from './topics_math_a';
import { MATH_TOPICS_B } from './topics_math_b';

/**
 * Reconstructed Mathematical World curriculum (16 official topics matching
 * Guidebook IE 101 22nd Edition, hlm. 15 — zero generic template lessons).
 */
export const MATH_TOPICS: Topic[] = [
  ...MATH_TOPICS_A,
  ...MATH_TOPICS_B,
];
