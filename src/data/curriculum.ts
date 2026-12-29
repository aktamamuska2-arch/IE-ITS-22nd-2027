import type { AcademyState, MasteryRecord, Question, Topic, WorldId } from '../types/academy';
import { MATH_TOPICS } from './topics_math';
import { PHYSICS_TOPICS } from './topics_physics';
import { STATS_TOPICS } from './topics_stats';
import { LANGUAGE_TOPICS } from './topics_lang';
import { ECONOMICS_TOPICS, INDUSTRIAL_TOPICS } from './topics_econ_ind';
import { QUESTIONS } from './questions';
import { MATH_QUESTIONS } from './questions_math';
import { PHYSICS_QUESTIONS } from './questions_physics';
import { STATS_QUESTIONS } from './questions_stats';
import { LANGUAGE_QUESTIONS } from './questions_lang';
import { ECONOMICS_QUESTIONS } from './questions_econ';
import { INDUSTRIAL_QUESTIONS } from './questions_ind';
import { createEmptyMastery } from '../lib/mastery';
import { getJakartaDateString, TARGET_COMPETITION_DATE } from '../lib/date';
import { buildStrategicPreliminarySchedule, PLANNER_PLAN_VERSION } from '../lib/studyPlanner';

const OTHER_QUESTIONS = QUESTIONS.filter(
  (q) =>
    q.worldId !== 'math' &&
    q.worldId !== 'physics' &&
    q.worldId !== 'stats' &&
    q.worldId !== 'language' &&
    q.worldId !== 'economics' &&
    q.worldId !== 'industrial'
);

export const ALL_QUESTIONS: Question[] = [
  ...MATH_QUESTIONS,
  ...PHYSICS_QUESTIONS,
  ...STATS_QUESTIONS,
  ...LANGUAGE_QUESTIONS,
  ...ECONOMICS_QUESTIONS,
  ...INDUSTRIAL_QUESTIONS,
  ...OTHER_QUESTIONS,
];

const RAW_TOPICS: Topic[] = [
  ...MATH_TOPICS,
  ...PHYSICS_TOPICS,
  ...STATS_TOPICS,
  ...LANGUAGE_TOPICS,
  ...ECONOMICS_TOPICS,
  ...INDUSTRIAL_TOPICS,
];

/**
 * All 6 reconstructed worlds preserve their explicit, non-duplicated per-lesson questionIds
 * without legacy auto-attachment fallbacks.
 */
export const ALL_TOPICS: Topic[] = RAW_TOPICS.map((topic) => {
  if (
    topic.worldId === 'math' ||
    topic.worldId === 'physics' ||
    topic.worldId === 'stats' ||
    topic.worldId === 'language' ||
    topic.worldId === 'economics' ||
    topic.worldId === 'industrial'
  ) {
    return topic;
  }
  const topicQuestions = ALL_QUESTIONS.filter((q) => q.topicId === topic.id);
  const qIds = topicQuestions.map((q) => q.id);
  const updatedLessons = topic.lessons.map((lesson, idx) => {
    const isLast = idx === topic.lessons.length - 1;
    if (isLast && qIds.length > 0) {
      return { ...lesson, questionIds: qIds };
    }
    if (lesson.kind === 'practice' && qIds.length > 1) {
      return { ...lesson, questionIds: qIds.slice(0, 2) };
    }
    return lesson;
  });
  return { ...topic, lessons: updatedLessons };
});

export function getTopicById(topicId: string): Topic | undefined {
  return ALL_TOPICS.find((t) => t.id === topicId);
}

export function getTopicsByWorld(worldId: WorldId): Topic[] {
  return ALL_TOPICS.filter((t) => t.worldId === worldId).sort((a, b) => a.order - b.order);
}

export function getQuestionsByTopic(topicId: string): Question[] {
  return ALL_QUESTIONS.filter((q) => q.topicId === topicId);
}

export function getQuestionsByWorld(worldId: WorldId): Question[] {
  return ALL_QUESTIONS.filter((q) => q.worldId === worldId);
}

export function createInitialAcademyState(): AcademyState {
  const mastery: Record<string, MasteryRecord> = {};
  for (const t of ALL_TOPICS) {
    mastery[t.id] = createEmptyMastery(t.id, t.worldId);
  }

  return {
    profile: {
      name: 'Pejuang IE ITS',
      targetCompetitionDate: TARGET_COMPETITION_DATE,
      timezone: 'Asia/Jakarta',
      dailyGoalMinutes: 90,
      xp: 0,
      currentStreak: 0,
      longestStreak: 0,
      lastActiveDate: null,
      personalBestChallenge: 0,
      unlockedAchievements: [],
    },
    mastery,
    attempts: [],
    schedule: buildStrategicPreliminarySchedule(),
    examAttempts: [],
    dailyActivity: {},
    activeLessonRef: null,
    plannerMeta: {
      seededPlanVersion: PLANNER_PLAN_VERSION,
      seededAt: Date.now(),
    },
  };
}

export function getTodayJakarta(): string {
  return getJakartaDateString();
}
