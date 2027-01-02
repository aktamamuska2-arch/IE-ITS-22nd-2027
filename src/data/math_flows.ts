import type { LessonStep } from '../types/academy';
import { MATH_FLOWS_A } from './math_flows_a';
import { MATH_FLOWS_B } from './math_flows_b';

/**
 * Complete handcrafted Duolingo-Math dynamic flows for all 16 Mathematics topics (53 lessons).
 */
export const MATH_FLOW_MAP: Record<string, LessonStep[]> = {
  ...MATH_FLOWS_A,
  ...MATH_FLOWS_B,
};
