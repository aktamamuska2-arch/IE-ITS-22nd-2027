import type { Difficulty, MicroLesson, Question, Topic } from '../types/academy';

export interface CheckpointTierMeta {
  difficulty: Difficulty;
  level: 1 | 2 | 3 | 4;
  label: string;
  shortLabel: string;
  badgeClass: string;
  barClass: string;
}

export const CHECKPOINT_TIERS: CheckpointTierMeta[] = [
  {
    difficulty: 'easy',
    level: 1,
    label: 'Level 1 · Dasar (Umum)',
    shortLabel: 'Dasar',
    badgeClass: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    barClass: 'bg-emerald-500',
  },
  {
    difficulty: 'medium',
    level: 2,
    label: 'Level 2 · Menengah (Aplikasi)',
    shortLabel: 'Menengah',
    badgeClass: 'border-blue-200 bg-blue-50 text-blue-800',
    barClass: 'bg-blue-500',
  },
  {
    difficulty: 'hard',
    level: 3,
    label: 'Level 3 · Sulit (Analisis)',
    shortLabel: 'Sulit',
    badgeClass: 'border-amber-200 bg-amber-50 text-amber-800',
    barClass: 'bg-amber-500',
  },
  {
    difficulty: 'advanced',
    level: 4,
    label: 'Level 4 · Sangat Susah (Sintesis)',
    shortLabel: 'Sangat Susah',
    badgeClass: 'border-rose-200 bg-rose-50 text-rose-800',
    barClass: 'bg-rose-500',
  },
];

export const DIFFICULTY_RANK: Record<Difficulty, number> = {
  easy: 1,
  medium: 2,
  hard: 3,
  advanced: 4,
};

export const CHECKPOINT_TIER_MAP: Record<Difficulty, CheckpointTierMeta> = {
  easy: CHECKPOINT_TIERS[0],
  medium: CHECKPOINT_TIERS[1],
  hard: CHECKPOINT_TIERS[2],
  advanced: CHECKPOINT_TIERS[3],
};

export interface TierResultSummary {
  tier: CheckpointTierMeta;
  total: number;
  correct: number;
  accuracyPct: number;
}

/**
 * Builds an ordered 10–15 question progressive-difficulty checkpoint exam
 * (easy -> medium -> hard -> advanced) without mutating lesson.questionIds.
 *
 * Priority order:
 * 1. The checkpoint lesson's own dedicated questions (always included first).
 * 2. Remaining verified questions from the same topic (comprehensive topic mastery).
 * 3. Sibling topics within the same unit (worldId + unitOrder), balanced across missing tiers.
 * 4. Same-world fallback only if a single-topic unit has fewer than `minCount` questions.
 */
export function buildTieredCheckpointQuestions(params: {
  topic: Topic;
  lesson: MicroLesson;
  allTopics: Topic[];
  allQuestions: Question[];
  minCount?: number;
  maxCount?: number;
  targetCount?: number;
}): Question[] {
  const {
    topic,
    lesson,
    allTopics,
    allQuestions,
    minCount = 10,
    maxCount = 15,
    targetCount = 12,
  } = params;

  const qById = new Map(allQuestions.map((q) => [q.id, q]));
  const picked = new Map<string, Question>();

  const addQuestion = (q: Question | undefined) => {
    if (!q || picked.has(q.id) || picked.size >= maxCount) return;
    picked.set(q.id, q);
  };

  // 1. Always preserve the checkpoint lesson's own dedicated items
  for (const id of lesson.questionIds) {
    addQuestion(qById.get(id));
  }

  // Helper to sort candidates deterministically while favoring underrepresented difficulty tiers
  const pickFromPool = (pool: Question[], goalSize: number) => {
    if (picked.size >= goalSize) return;
    const remaining = pool.filter((q) => !picked.has(q.id));
    if (remaining.length === 0) return;

    const buckets: Record<Difficulty, Question[]> = {
      easy: [],
      medium: [],
      hard: [],
      advanced: [],
    };
    for (const q of remaining) {
      buckets[q.difficulty].push(q);
    }
    const tierOrder: Difficulty[] = ['easy', 'medium', 'hard', 'advanced'];

    // Round-robin pick from the tier with the fewest already-picked questions,
    // preferring hardest missing tiers once easy/medium reach baseline.
    let progress = true;
    while (picked.size < goalSize && progress) {
      progress = false;
      const counts: Record<Difficulty, number> = {
        easy: 0,
        medium: 0,
        hard: 0,
        advanced: 0,
      };
      for (const p of picked.values()) counts[p.difficulty]++;

      const sortedTiers = [...tierOrder].sort((a, b) => {
        if (counts[a] !== counts[b]) return counts[a] - counts[b];
        return DIFFICULTY_RANK[b] - DIFFICULTY_RANK[a];
      });

      for (const tier of sortedTiers) {
        const nextQ = buckets[tier].shift();
        if (nextQ) {
          addQuestion(nextQ);
          progress = true;
          break;
        }
      }
    }
  };

  const goal = Math.max(minCount, Math.min(maxCount, targetCount));

  // 2. Same topic questions (checkpoint is the final exam after all topic lessons)
  const sameTopicPool = allQuestions.filter((q) => q.topicId === topic.id);
  pickFromPool(sameTopicPool, goal);

  // 3. Sibling topics in the same unit (worldId + unitOrder)
  if (picked.size < goal) {
    const unitTopicIds = new Set(
      allTopics
        .filter((t) => t.worldId === topic.worldId && t.unitOrder === topic.unitOrder && t.id !== topic.id)
        .map((t) => t.id)
    );
    const sameUnitPool = allQuestions.filter((q) => unitTopicIds.has(q.topicId));
    pickFromPool(sameUnitPool, goal);
  }

  // 4. Same-world fallback (e.g. a 1-topic strand with 9 questions)
  if (picked.size < minCount) {
    const sameWorldPool = allQuestions.filter((q) => q.worldId === topic.worldId);
    pickFromPool(sameWorldPool, Math.max(minCount, goal));
  }

  // Strictly order from Easy -> Medium -> Hard -> Advanced (stable within tier by id)
  return Array.from(picked.values()).sort((a, b) => {
    const rankDiff = DIFFICULTY_RANK[a.difficulty] - DIFFICULTY_RANK[b.difficulty];
    if (rankDiff !== 0) return rankDiff;
    return a.id.localeCompare(b.id);
  });
}

export function summarizeCheckpointByTier(
  questions: Question[],
  answersById: Record<string, boolean>
): TierResultSummary[] {
  const summaries: TierResultSummary[] = [];
  for (const tier of CHECKPOINT_TIERS) {
    const items = questions.filter((q) => q.difficulty === tier.difficulty);
    if (items.length === 0) continue;
    const correct = items.filter((q) => answersById[q.id] === true).length;
    summaries.push({
      tier,
      total: items.length,
      correct,
      accuracyPct: Math.round((correct / items.length) * 100),
    });
  }
  return summaries;
}
