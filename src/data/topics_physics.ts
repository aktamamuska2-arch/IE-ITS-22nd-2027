import type { Topic } from '../types/academy';
import { PHYSICS_TOPICS_A } from './topics_physics_a';
import { PHYSICS_TOPICS_B } from './topics_physics_b';

/**
 * Reconstructed Physics World curriculum (10 official topics matching
 * Guidebook IE 101 22nd Edition, hlm. 15–16 — zero generic template lessons).
 */
export const PHYSICS_TOPICS: Topic[] = [
  ...PHYSICS_TOPICS_A,
  ...PHYSICS_TOPICS_B,
];
