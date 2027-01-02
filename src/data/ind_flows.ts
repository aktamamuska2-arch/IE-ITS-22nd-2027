import type { LessonStep } from '../types/academy';
import { IND_FLOWS_A } from './ind_flows_a';
import { IND_FLOWS_B } from './ind_flows_b';

/**
 * Combined registry of bespoke memory-first, active-recall flows
 * for all 13 PTSI topics (39 MicroLessons).
 */
export const IND_FLOW_MAP: Record<string, LessonStep[]> = {
  ...IND_FLOWS_A,
  ...IND_FLOWS_B,
};
