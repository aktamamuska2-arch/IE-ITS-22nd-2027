import type {
  AttemptRecord,
  Difficulty,
  ErrorCategory,
  MasteryRecord,
  MasteryStatus,
  QuestionType,
  WorldId,
} from '../types/academy';

export const DAY_MS = 86_400_000;

export const MASTERY_LABELS: Record<MasteryStatus, string> = {
  not_started: 'Belum Dimulai',
  introduced: 'Diperkenalkan',
  practicing: 'Berlatih',
  developing: 'Berkembang',
  proficient: 'Mahir',
  mastered: 'Dikuasai',
};

export const ERROR_CATEGORY_LABELS: Record<ErrorCategory, string> = {
  conceptual: 'Kesalahan Konsep',
  formula_selection: 'Pemilihan Rumus',
  calculation: 'Kesalahan Perhitungan',
  interpretation: 'Interpretasi Grafik/Teks',
  procedural: 'Urutan Langkah',
  time_management: 'Manajemen Waktu',
};

export const ERROR_CATEGORY_ADVICE: Record<ErrorCategory, string> = {
  conceptual:
    'Tinjau kembali definisi inti dan intuisi visualisasi sebelum mencoba variasi soal berikutnya.',
  formula_selection:
    'Identifikasi besaran yang diketahui dan ditanyakan terlebih dahulu agar pemilihan rumus tepat.',
  calculation:
    'Periksa tanda positif/negatif, satuan, serta penyederhanaan aljabar pada tiap baris hitungan.',
  interpretation:
    'Baca ulang label sumbu, satuan, atau kalimat bukti pada bacaan secara cermat sebelum menyimpulkan.',
  procedural:
    'Susun tahapan pengerjaan secara berurutan agar tidak ada syarat batas atau langkah yang terlewat.',
  time_management:
    'Biasakan memberi batas 60–90 detik per soal latihan awal; tandai soal sulit untuk ditinjau di akhir.',
};

export function createEmptyMastery(topicId: string, worldId: WorldId): MasteryRecord {
  return {
    topicId,
    worldId,
    status: 'not_started',
    score: 0,
    stars: 0,
    attempts: 0,
    correct: 0,
    streak: 0,
    checkpointPassed: false,
    lessonsCompleted: [],
    difficultySeen: [],
    questionTypesSeen: [],
    lastReviewedAt: null,
    nextReviewAt: null,
    easeFactor: 2.5,
    intervalDays: 0,
    totalStudySeconds: 0,
  };
}

/**
 * Multi-evidence mastery calculation (not just raw accuracy %).
 * Factors: accuracy (35%), consistency/streak (15%), difficulty breadth (20%),
 * question type variety (10%), checkpoint completion (20%).
 */
export function computeMasteryScoreAndStatus(
  record: MasteryRecord,
  totalLessonsInTopic: number
): { score: number; status: MasteryStatus; stars: 0 | 1 | 2 | 3 } {
  const hasLessonProgress = record.lessonsCompleted.length > 0;
  const lessonRatio =
    totalLessonsInTopic > 0
      ? Math.min(1, record.lessonsCompleted.length / totalLessonsInTopic)
      : 0;

  if (record.attempts === 0 && !hasLessonProgress) {
    return { score: 0, status: 'not_started', stars: 0 };
  }

  const accuracy = record.attempts > 0 ? record.correct / record.attempts : 0;
  const consistency = Math.min(1, record.streak / 4);
  const difficultyWeight: Record<Difficulty, number> = {
    easy: 0.25,
    medium: 0.35,
    hard: 0.25,
    advanced: 0.15,
  };
  const diffScore = Math.min(
    1,
    record.difficultySeen.reduce((acc, d) => acc + difficultyWeight[d], 0)
  );
  const varietyScore = Math.min(1, record.questionTypesSeen.length / 2);
  const checkpointScore = record.checkpointPassed ? 1 : 0;

  const rawScore =
    record.attempts === 0
      ? Math.round(lessonRatio * 20)
      : Math.round(
          (accuracy * 0.35 +
            consistency * 0.15 +
            diffScore * 0.2 +
            varietyScore * 0.1 +
            checkpointScore * 0.2) *
            100
        );

  const score = Math.max(0, Math.min(100, rawScore));

  let status: MasteryStatus;
  if (score >= 85 && record.checkpointPassed && record.attempts >= 3 && accuracy >= 0.8) {
    status = 'mastered';
  } else if (score >= 68 && record.attempts >= 2) {
    status = 'proficient';
  } else if (record.attempts >= 2 && (score >= 48 || accuracy >= 0.5)) {
    status = 'developing';
  } else if (record.attempts >= 1) {
    status = 'practicing';
  } else {
    status = 'introduced';
  }

  let stars: 0 | 1 | 2 | 3 = 0;
  if (status === 'mastered') stars = 3;
  else if (status === 'proficient' || status === 'developing') stars = 2;
  else if (status === 'practicing' || hasLessonProgress) stars = 1;

  return { score, status, stars };
}

/**
 * Updates a MasteryRecord after answering a question, applying SM-2-inspired spaced repetition.
 */
export function applyAttemptToMastery(
  prev: MasteryRecord,
  params: {
    correct: boolean;
    difficulty: Difficulty;
    questionType: QuestionType;
    responseTimeMs: number;
    isCheckpoint?: boolean;
    totalLessonsInTopic: number;
    now?: number;
  }
): MasteryRecord {
  const now = params.now ?? Date.now();
  const attempts = prev.attempts + 1;
  const correct = prev.correct + (params.correct ? 1 : 0);
  const streak = params.correct ? prev.streak + 1 : 0;

  const difficultySeen = prev.difficultySeen.includes(params.difficulty)
    ? prev.difficultySeen
    : [...prev.difficultySeen, params.difficulty];

  const questionTypesSeen = prev.questionTypesSeen.includes(params.questionType)
    ? prev.questionTypesSeen
    : [...prev.questionTypesSeen, params.questionType];

  // SM-2 adapted interval update
  let easeFactor = prev.easeFactor;
  let intervalDays = prev.intervalDays;
  if (params.correct) {
    if (intervalDays === 0) intervalDays = 1;
    else if (intervalDays === 1) intervalDays = 3;
    else intervalDays = Math.round(intervalDays * easeFactor);
    easeFactor = Math.min(2.8, Math.max(1.3, easeFactor + 0.08));
  } else {
    intervalDays = 0.5; // Re-queue within ~12 hours
    easeFactor = Math.max(1.3, easeFactor - 0.2);
  }

  const nextReviewAt = now + Math.round(intervalDays * DAY_MS);
  const checkpointPassed = prev.checkpointPassed || (Boolean(params.isCheckpoint) && params.correct);

  const updated: MasteryRecord = {
    ...prev,
    attempts,
    correct,
    streak,
    difficultySeen,
    questionTypesSeen,
    checkpointPassed,
    lastReviewedAt: now,
    nextReviewAt,
    easeFactor,
    intervalDays,
    totalStudySeconds: prev.totalStudySeconds + Math.max(5, Math.min(600, Math.round(params.responseTimeMs / 1000))),
  };

  const { score, status, stars } = computeMasteryScoreAndStatus(
    updated,
    params.totalLessonsInTopic
  );
  return { ...updated, score, status, stars };
}

/**
 * Classifies likely error category, upgrading to `time_management` if user took > 150s on a wrong answer.
 */
export function classifyMistake(
  defaultCategory: ErrorCategory,
  responseTimeMs: number
): ErrorCategory {
  if (responseTimeMs > 150_000) {
    return 'time_management';
  }
  return defaultCategory;
}

/**
 * Checks whether a topic is due for spaced-repetition review.
 */
export function isTopicDueForReview(record: MasteryRecord, now: number = Date.now()): boolean {
  if (record.status === 'not_started') return false;
  if (record.attempts > 0 && record.correct / record.attempts < 0.6) return true;
  if (record.nextReviewAt !== null && record.nextReviewAt <= now) return true;
  return false;
}

/**
 * Calculates the 4 separate readiness indicators strictly from real activity (no fabricated scores).
 */
export function computeReadinessComponents(
  masteryMap: Record<string, MasteryRecord>,
  attempts: AttemptRecord[],
  totalTopics: number,
  now: number = Date.now()
): {
  conceptMastery: number;
  accuracy: number;
  speed: number;
  retention: number;
  hasSufficientData: boolean;
} {
  const records = Object.values(masteryMap);
  const totalScoreSum = records.reduce((sum, r) => sum + r.score, 0);
  const conceptMastery = totalTopics > 0 ? Math.round(totalScoreSum / totalTopics) : 0;

  const accuracy =
    attempts.length > 0
      ? Math.round((attempts.filter((a) => a.correct).length / attempts.length) * 100)
      : 0;

  // Speed benchmark: 60s or less on average gives 100; 180s or more gives 20.
  let speed = 0;
  if (attempts.length > 0) {
    const avgSec =
      attempts.reduce((sum, a) => sum + a.responseTimeMs / 1000, 0) / attempts.length;
    speed = Math.round(Math.max(15, Math.min(100, 100 - ((avgSec - 45) / 135) * 80)));
  }

  // Retention: share of practiced topics not currently overdue for review
  const practiced = records.filter((r) => r.attempts > 0);
  const retention =
    practiced.length > 0
      ? Math.round(
          (practiced.filter((r) => !isTopicDueForReview(r, now)).length / practiced.length) * 100
        )
      : 0;

  return {
    conceptMastery,
    accuracy,
    speed,
    retention,
    hasSufficientData: attempts.length >= 5,
  };
}
