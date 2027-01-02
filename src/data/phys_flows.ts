import type { LessonStep } from '../types/academy';
import { PHYS_FLOWS_A } from './phys_flows_a';
import { PHYS_FLOWS_B } from './phys_flows_b';

/**
 * Combined Physics World bespoke IPA inquiry flows for all 10 topics (36 lessons).
 */
export const PHYS_FLOW_MAP: Record<string, LessonStep[]> = {
  ...PHYS_FLOWS_A,
  ...PHYS_FLOWS_B,
};
