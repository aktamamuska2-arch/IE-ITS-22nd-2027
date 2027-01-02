import type { LessonStep } from '../types/academy';
import { ECON_FLOWS_A } from './econ_flows_a';
import { ECON_FLOWS_B } from './econ_flows_b';

/**
 * Combined map of bespoke Duolingo-Math-style dynamic learning flows for all 33 Economics lessons.
 */
export const ECON_FLOW_MAP: Record<string, LessonStep[]> = {
  ...ECON_FLOWS_A,
  ...ECON_FLOWS_B,
};
