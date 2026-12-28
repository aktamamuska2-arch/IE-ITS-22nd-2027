export type WorldId =
  | 'math'
  | 'physics'
  | 'stats'
  | 'language'
  | 'economics'
  | 'industrial';

export type Difficulty = 'easy' | 'medium' | 'hard' | 'advanced';

export type MasteryStatus =
  | 'not_started'
  | 'introduced'
  | 'practicing'
  | 'developing'
  | 'proficient'
  | 'mastered';

export type ErrorCategory =
  | 'conceptual'
  | 'formula_selection'
  | 'calculation'
  | 'interpretation'
  | 'procedural'
  | 'time_management';

export type QuestionType =
  | 'multiple_choice'
  | 'multiple_select'
  | 'numerical'
  | 'match'
  | 'fill_blank'
  | 'graph_interpretation'
  | 'diagram_interpretation'
  | 'scenario'
  | 'reading';

export type NavSection =
  | 'home'
  | 'worlds'
  | 'practice'
  | 'arena'
  | 'analytics'
  | 'settings';

export interface WorldMeta {
  id: WorldId;
  name: string;
  subjectId: string;
  shortLabel: string;
  tagline: string;
  description: string;
  color: string;
  accentBg: string;
  accentText: string;
  accentBorder: string;
  topicCount: number;
  visualCharacter: string;
}

export interface WorkedExample {
  title: string;
  problem: string;
  formula?: string;
  steps: {
    label: string;
    explanation: string;
    math?: string;
  }[];
  conclusion: string;
}

export interface KeyFormula {
  label: string;
  latex: string;
  note?: string;
}

export interface QuestionOption {
  id: string;
  label: string;
  distractorReason?: string;
}

export interface MatchPair {
  left: string;
  right: string;
}

export interface Question {
  id: string;
  worldId: WorldId;
  topicId: string;
  subtopic?: string;
  type: QuestionType;
  difficulty: Difficulty;
  competency: string;
  prompt: string;
  passage?: string;
  formula?: string;
  options?: QuestionOption[];
  correctOptionId?: string;
  correctOptionIds?: string[];
  numericalAnswer?: number;
  numericalTolerance?: number;
  numericalUnit?: string;
  fillBlankAnswer?: string[];
  matchPairs?: MatchPair[];
  explanation: string;
  hint?: string;
  errorCategoryOnWrong: ErrorCategory;
  isWorkedInLesson?: boolean;
}

export interface MicroLesson {
  id: string;
  topicId: string;
  order: number;
  title: string;
  kind: 'concept' | 'exploration' | 'practice' | 'checkpoint' | 'review';
  durationMinutes: number;
  intro: string;
  exploration: {
    heading: string;
    body: string;
    latex?: string;
    bullets?: string[];
  }[];
  keyFormulas: KeyFormula[];
  workedExample?: WorkedExample;
  questionIds: string[];
  xpReward: number;
}

export interface Topic {
  id: string;
  worldId: WorldId;
  order: number;
  title: string;
  englishTerm?: string;
  unitName: string;
  unitOrder: number;
  summary: string;
  whyItMatters: string;
  estimatedMinutes: number;
  vizType: string;
  vizTitle: string;
  vizCaption: string;
  vizIsIllustrative?: boolean;
  keyConcepts: string[];
  keyFormulas: KeyFormula[];
  workedExample: WorkedExample;
  prerequisites: string[];
  contentVerified: boolean;
  lessons: MicroLesson[];
}

export interface AttemptRecord {
  id: string;
  questionId: string;
  topicId: string;
  worldId: WorldId;
  correct: boolean;
  difficulty: Difficulty;
  responseTimeMs: number;
  errorCategory?: ErrorCategory;
  timestamp: number;
  source: 'lesson' | 'practice' | 'arena_practice' | 'mock_exam' | 'challenge';
}

export interface MasteryRecord {
  topicId: string;
  worldId: WorldId;
  status: MasteryStatus;
  score: number; // 0-100 internal evidence score
  stars: 0 | 1 | 2 | 3;
  attempts: number;
  correct: number;
  streak: number;
  checkpointPassed: boolean;
  lessonsCompleted: string[];
  difficultySeen: Difficulty[];
  questionTypesSeen: QuestionType[];
  lastReviewedAt: number | null;
  nextReviewAt: number | null;
  easeFactor: number;
  intervalDays: number;
  totalStudySeconds: number;
}

export interface ScheduleItem {
  id: string;
  date: string; // YYYY-MM-DD in Asia/Jakarta
  worldId: WorldId;
  topicId: string;
  lessonTitle: string;
  durationMinutes: number;
  priority: 'high' | 'medium' | 'low';
  status: 'pending' | 'in_progress' | 'done';
  progressPct: number;
  notes?: string;
  isUserDefined: boolean;
}

export interface ExamAttempt {
  id: string;
  mode: 'arena_practice' | 'mock_exam' | 'challenge';
  title: string;
  startedAt: number;
  completedAt: number;
  durationLimitSeconds: number;
  elapsedSeconds: number;
  totalQuestions: number;
  correctCount: number;
  accuracy: number;
  worldIds: WorldId[];
  answers: Record<string, string | string[] | number>;
  flaggedIds: string[];
  questionIds: string[];
  errorBreakdown: Record<ErrorCategory, number>;
  difficultyBreakdown: Record<Difficulty, { total: number; correct: number }>;
  subjectBreakdown: Record<WorldId, { total: number; correct: number }>;
}

export interface DailyActivity {
  date: string; // YYYY-MM-DD Asia/Jakarta
  studyMinutes: number;
  questionsAnswered: number;
  questionsCorrect: number;
  lessonsCompleted: number;
  xpEarned: number;
}

export interface UserProfile {
  name: string;
  targetCompetitionDate: string; // 2027-01-11
  timezone: string; // Asia/Jakarta
  dailyGoalMinutes: number;
  xp: number;
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string | null;
  personalBestChallenge: number;
  unlockedAchievements: string[];
}

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  criteria: string;
}

export interface AcademyState {
  profile: UserProfile;
  mastery: Record<string, MasteryRecord>;
  attempts: AttemptRecord[];
  schedule: ScheduleItem[];
  examAttempts: ExamAttempt[];
  dailyActivity: Record<string, DailyActivity>;
  activeLessonRef: { worldId: WorldId; topicId: string; lessonId: string } | null;
}
