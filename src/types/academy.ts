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
  | 'calendar'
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

export type VerificationStatus =
  | 'pending_verification'
  | 'source_matched'
  | 'mathematically_validated'
  | 'verified_against_guidebook';

export type EnglishStrand =
  | 'reading_comprehension'
  | 'grammar_architecture'
  | 'conversational_pragmatics';

export type EnglishCompetencyArea =
  | 'reading_comprehension'
  | 'vocabulary_in_context'
  | 'grammar_accuracy'
  | 'interpretation_pragmatics';

export type PassageDifficulty = 'foundation' | 'intermediate' | 'advanced';

export interface PassageSentence {
  id: string;
  text: string;
  role:
    | 'Topic Sentence'
    | 'Supporting Evidence'
    | 'Example'
    | 'Contrast'
    | 'Cause-Effect'
    | 'Concession'
    | 'Addition'
    | 'Sequence'
    | 'Conclusion';
  discourseMarkers?: string[];
  pronounRefs?: { pronoun: string; referent: string }[];
  noteId: string;
}

export interface VocabAnnotation {
  word: string;
  partOfSpeech: 'noun' | 'verb' | 'adjective' | 'adverb';
  contextualMeaning: string;
  definition: string;
  synonyms: string[];
  antonyms: string[];
  wordFamily: string[];
  clueType:
    | 'definition'
    | 'example'
    | 'contrast'
    | 'cause-effect'
    | 'restatement'
    | 'morphology';
  collocations: string[];
  exampleSentence: string;
}

export interface ReadingPassage {
  id: string;
  title: string;
  difficulty: PassageDifficulty;
  theme: string;
  estimatedReadingMinutes: number;
  paragraphs: PassageSentence[][];
  mainIdea: {
    topic: string;
    statedOrImplied: 'stated' | 'implied';
    statement: string;
    purpose: string;
  };
  attitude: {
    toneLabel: string;
    certaintyLevel: number; // 0-100
    summary: string;
    evidencePhrases: { phrase: string; category: 'Evaluative Diction' | 'Hedging' | 'Modality' }[];
  };
  vocabAnnotations: VocabAnnotation[];
  questionIds: string[];
  testedCompetencies: EnglishCompetencyArea[];
}

export interface DialogueTurn {
  speaker: string;
  line: string;
  functionLabel:
    | 'Request'
    | 'Invitation'
    | 'Suggestion'
    | 'Offer'
    | 'Agreement'
    | 'Disagreement'
    | 'Clarification'
    | 'Polite Refusal'
    | 'Inquiry'
    | 'Confirmation';
  literalMeaning: string;
  impliedMeaning: string;
  clues: string[];
}

export interface DialogueScript {
  id: string;
  title: string;
  setting: string;
  relationship: string;
  socialRegister: 'formal' | 'semi-formal' | 'casual';
  turns: DialogueTurn[];
  overallIntentSummary: string;
  questionIds: string[];
}

export interface SourceReference {
  documentName: string;
  page?: string;
  section?: string;
  sectionId?: string;
  note?: string;
}

export interface Subtopic {
  id: string;
  title: string;
  description: string;
  competency: string;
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
  passageId?: string;
  dialogueId?: string;
  textualEvidence?: string;
  englishCompetency?: EnglishCompetencyArea;
  misconceptionTag?: string;
  remedialVizType?: string;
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
  solutionSteps?: string[];
  hint?: string;
  errorCategoryOnWrong: ErrorCategory;
  isWorkedInLesson?: boolean;
  coreTier?: 'core' | 'enrichment';
  verificationStatus?: VerificationStatus;
  sourceRef?: SourceReference;
}

export interface MicroLesson {
  id: string;
  topicId: string;
  subtopicId?: string;
  order: number;
  title: string;
  kind:
    | 'concept'
    | 'exploration'
    | 'reasoning'
    | 'guided_practice'
    | 'practice'
    | 'challenge'
    | 'checkpoint'
    | 'review';
  durationMinutes: number;
  coreTier?: 'core' | 'enrichment';
  learningObjectives?: string[];
  intro: string;
  exploration: {
    heading: string;
    body: string;
    latex?: string;
    bullets?: string[];
  }[];
  derivationSteps?: {
    label: string;
    explanation: string;
    latex?: string;
  }[];
  keyFormulas: KeyFormula[];
  workedExample?: WorkedExample;
  vizType?: string;
  vizMode?: string;
  vizTitle?: string;
  vizCaption?: string;
  passageId?: string;
  dialogueId?: string;
  questionIds: string[];
  checkpointPassThreshold?: number;
  xpReward: number;
  verificationStatus?: VerificationStatus;
  sourceRef?: SourceReference;
  flowSteps?: LessonStep[];
}

export interface LessonDeepDive {
  title: string;
  body: string;
  latex?: string;
  bullets?: string[];
}

export type LessonStep =
  | {
      id: string;
      kind: 'hook';
      phaseLabel?: string;
      title: string;
      story: string;
      promptQuestion: string;
      highlights?: { label: string; value: string; note?: string }[];
      emoji?: string;
    }
  | {
      id: string;
      kind: 'concept';
      phaseLabel?: string;
      title: string;
      body: string;
      analogy?: { label: string; text: string };
      points?: { term: string; desc: string }[];
      latex?: string;
      deepDive?: LessonDeepDive;
    }
  | {
      id: string;
      kind: 'compare';
      phaseLabel?: string;
      title: string;
      intro?: string;
      left: { title: string; subtitle?: string; points: string[]; example?: string };
      right: { title: string; subtitle?: string; points: string[]; example?: string };
      ruleOfThumb?: string;
      deepDive?: LessonDeepDive;
    }
  | {
      id: string;
      kind: 'mini_check';
      phaseLabel?: string;
      title: string;
      question: string;
      options: string[];
      correctIndex: number;
      feedbackCorrect: string;
      feedbackWrong: string;
      takeaway?: string;
    }
  | {
      id: string;
      kind: 'viz';
      phaseLabel?: string;
      title: string;
      mission: string;
      watchFor?: string;
      vizType?: string;
      vizMode?: string;
    }
  | {
      id: string;
      kind: 'formula_reveal';
      phaseLabel?: string;
      title: string;
      plainWords: string;
      latex: string;
      symbols?: { symbol: string; meaning: string }[];
      quickCheck?: string;
      deepDive?: LessonDeepDive;
    }
  | {
      id: string;
      kind: 'example_walk';
      phaseLabel?: string;
      title: string;
      scenario: string;
      formula?: string;
      steps: { label: string; explanation: string; math?: string }[];
      conclusion: string;
      tip?: string;
    }
  | {
      id: string;
      kind: 'trap';
      phaseLabel?: string;
      title: string;
      myth: string;
      fact: string;
      whyItMatters?: string;
      quickExample?: string;
    }
  | {
      id: string;
      kind: 'flashcard_deck';
      phaseLabel?: string;
      title: string;
      intro?: string;
      mnemonic?: { code: string; expansion: string; hint?: string };
      cards: {
        front: string;
        cue?: string;
        back: string;
        example?: string;
      }[];
      deepDive?: LessonDeepDive;
    }
  | {
      id: string;
      kind: 'sorter';
      phaseLabel?: string;
      title: string;
      prompt: string;
      buckets: { id: string; label: string; hint?: string }[];
      items: {
        text: string;
        bucketId: string;
        why: string;
      }[];
      takeaway?: string;
    }
  | {
      id: string;
      kind: 'sequence_order';
      phaseLabel?: string;
      title: string;
      prompt: string;
      mnemonic?: string;
      stepsInOrder: { label: string; detail?: string }[];
      whyOrderMatters?: string;
    }
  | {
      id: string;
      kind: 'algebra_stepper';
      phaseLabel?: string;
      title: string;
      problem: string;
      givenExpression: string;
      stages: {
        prompt: string;
        currentExpression: string;
        options: string[];
        correctIndex: number;
        resultingExpression: string;
        feedbackCorrect: string;
        feedbackWrong: string;
      }[];
      finalResult: string;
      boundaryTip?: string;
    }
  | {
      id: string;
      kind: 'phenomenon_predict';
      phaseLabel?: string;
      title: string;
      phenomenon: string;
      question: string;
      options: string[];
      correctIndex: number;
      mechanism: string;
      scalingRule?: string;
      unitCheck?: string;
    }
  | {
      id: string;
      kind: 'data_detective';
      phaseLabel?: string;
      title: string;
      scenario: string;
      dataSnapshot?: { label: string; value: string }[];
      question: string;
      options: string[];
      correctIndex: number;
      diagnosis: string;
      ruleOrFormula?: string;
      biasWatch?: string;
    }
  | {
      id: string;
      kind: 'evidence_spotter';
      phaseLabel?: string;
      title: string;
      skillTag: string;
      excerpt: string;
      cluePhrase: string;
      question: string;
      options: string[];
      correctIndex: number;
      reasoning: string;
      distractorTip?: string;
    }
  | {
      id: string;
      kind: 'grammar_repair';
      phaseLabel?: string;
      title: string;
      instruction: string;
      originalSentence: string;
      stages: {
        prompt: string;
        currentSentence: string;
        options: string[];
        correctIndex: number;
        repairedSentence: string;
        feedbackCorrect: string;
        feedbackWrong: string;
      }[];
      finalSentence: string;
      grammarRule?: string;
    }
  | {
      id: string;
      kind: 'question';
      phaseLabel?: string;
      questionId: string;
    }
  | {
      id: string;
      kind: 'checkpoint_exam';
      phaseLabel?: string;
      title?: string;
      intro?: string;
    };

export interface Topic {
  id: string;
  worldId: WorldId;
  order: number;
  title: string;
  englishTerm?: string;
  strand?: EnglishStrand;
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
  subtopics?: Subtopic[];
  keyFormulas: KeyFormula[];
  workedExample: WorkedExample;
  prerequisites: string[];
  contentVerified: boolean;
  verificationStatus?: VerificationStatus;
  sourceRef?: SourceReference;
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
  distinctQuestionsSeen?: string[];
  distinctQuestionsCorrect?: string[];
  lastCheckpointAccuracy?: number;
  lastCheckpointAttemptCount?: number;
  masteryBlockers?: string[];
  lastReviewedAt: number | null;
  nextReviewAt: number | null;
  easeFactor: number;
  intervalDays: number;
  totalStudySeconds: number;
}

export type ScheduleActivityKind =
  | 'learning'
  | 'practice'
  | 'mock_exam'
  | 'analysis'
  | 'remediation'
  | 'light_practice'
  | 'recovery'
  | 'competition';

export type SchedulePhaseId =
  | 'rest_day'
  | 'core_learning'
  | 'consolidation'
  | 'final_mock'
  | 'analysis'
  | 'remediation'
  | 'light_practice'
  | 'recovery'
  | 'competition';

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
  activityKind?: ScheduleActivityKind;
  phaseId?: SchedulePhaseId;
  lessonId?: string;
  competencyGoal?: string;
  practiceActivity?: string;
  targetWorlds?: WorldId[];
  isAdaptiveSlot?: boolean;
  remediationRank?: 1 | 2 | 3;
  planKey?: string;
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

export interface PlannerMeta {
  seededPlanVersion: string;
  seededAt: number;
}

export interface AcademyState {
  profile: UserProfile;
  mastery: Record<string, MasteryRecord>;
  attempts: AttemptRecord[];
  schedule: ScheduleItem[];
  examAttempts: ExamAttempt[];
  dailyActivity: Record<string, DailyActivity>;
  activeLessonRef: { worldId: WorldId; topicId: string; lessonId: string } | null;
  plannerMeta?: PlannerMeta;
}
