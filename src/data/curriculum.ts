import type { AcademyState, MasteryRecord, Question, Topic, WorldId } from '../types/academy';
import { MATH_TOPICS, PHYSICS_TOPICS } from './topics_math_physics';
import { LANGUAGE_TOPICS, STATS_TOPICS } from './topics_stats_lang';
import { ECONOMICS_TOPICS, INDUSTRIAL_TOPICS } from './topics_econ_ind';
import { QUESTIONS } from './questions';
import { createEmptyMastery } from '../lib/mastery';
import { getJakartaDateString, TARGET_COMPETITION_DATE } from '../lib/date';

const RAW_TOPICS: Topic[] = [
  ...MATH_TOPICS,
  ...PHYSICS_TOPICS,
  ...STATS_TOPICS,
  ...LANGUAGE_TOPICS,
  ...ECONOMICS_TOPICS,
  ...INDUSTRIAL_TOPICS,
];

/**
 * Attaches matching question IDs from the question bank into each topic's checkpoint lesson
 * so every lesson flow is runnable end-to-end.
 */
export const ALL_TOPICS: Topic[] = RAW_TOPICS.map((topic) => {
  const topicQuestions = QUESTIONS.filter((q) => q.topicId === topic.id);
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

export const ALL_QUESTIONS: Question[] = QUESTIONS;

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
    // Empty by default so user sets their own IE ITS schedule as the single source of truth
    schedule: [],
    examAttempts: [],
    dailyActivity: {},
    activeLessonRef: null,
  };
}

export function getTodayJakarta(): string {
  return getJakartaDateString();
}
