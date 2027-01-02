import type { LessonStep } from '../types/academy';
import { LANG_FLOWS_A } from './lang_flows_a';
import { LANG_FLOWS_B } from './lang_flows_b';

/**
 * Combined handcrafted dynamic flows for all 9 English World topics (36 lessons).
 */
export const LANG_FLOW_MAP: Record<string, LessonStep[]> = {
  ...LANG_FLOWS_A,
  ...LANG_FLOWS_B,
};
