import type { Question } from '../types/academy';
import { PHYSICS_QUESTIONS_A } from './questions_physics_a';
import { PHYSICS_QUESTIONS_B } from './questions_physics_b';

export const PHYSICS_QUESTIONS: Question[] = [
  ...PHYSICS_QUESTIONS_A,
  ...PHYSICS_QUESTIONS_B,
];
