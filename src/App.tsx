import { useEffect, useState, useCallback } from 'react';
import {
  BarChart3,
  BookOpen,
  Compass,
  Home,
  Settings,
  Swords,
} from 'lucide-react';
import type {
  AcademyState,
  AttemptRecord,
  ErrorCategory,
  ExamAttempt,
  NavSection,
  ScheduleItem,
  WorldId,
} from './types/academy';
import {
  ALL_QUESTIONS,
  ALL_TOPICS,
  createInitialAcademyState,
  getTopicById,
} from './data/curriculum';
import { WORLDS } from './data/worlds';
import { applyAttemptToMastery, computeMasteryScoreAndStatus, createEmptyMastery } from './lib/mastery';
import { clearAcademyState, loadAcademyState, saveAcademyState } from './lib/storage';
import { getDaysUntil, getJakartaDateString, addDays } from './lib/date';
import { HomeView } from './components/views/HomeView';
import { WorldsView } from './components/views/WorldsView';
import { LessonRunner } from './components/views/LessonRunner';
import { PracticeView } from './components/views/PracticeView';
import { ArenaView } from './components/views/ArenaView';
import { AnalyticsView } from './components/views/AnalyticsView';
import { SettingsView } from './components/views/SettingsView';

const NAV_ITEMS: { id: NavSection; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'worlds', label: 'Six Worlds', icon: Compass },
  { id: 'practice', label: 'Practice', icon: BookOpen },
  { id: 'arena', label: 'Arena', icon: Swords },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

function evaluateAchievements(state: AcademyState): string[] {
  const unlocked = new Set(state.profile.unlockedAchievements);
  const masteryList = Object.values(state.mastery);
  const lessonsDone = masteryList.reduce((s, m) => s + m.lessonsCompleted.length, 0);
  const touchedWorlds = new Set(
    masteryList.filter((m) => m.lessonsCompleted.length > 0 || m.attempts > 0).map((m) => m.worldId)
  );
  if (lessonsDone >= 1) unlocked.add('first_lesson');
  if (state.attempts.length >= 10) unlocked.add('ten_questions');
  if (masteryList.some((m) => m.status === 'mastered')) unlocked.add('first_mastery');
  if (touchedWorlds.size >= WORLDS.length) unlocked.add('explorer_six');
  if (state.examAttempts.some((e) => e.mode === 'mock_exam')) unlocked.add('mock_finisher');
  if (state.profile.currentStreak >= 3) unlocked.add('streak_3');
  return Array.from(unlocked);
}

function bumpStreak(profile: AcademyState['profile'], today: string): AcademyState['profile'] {
  if (profile.lastActiveDate === today) return profile;
  const yesterday = addDays(today, -1);
  const nextStreak = profile.lastActiveDate === yesterday ? profile.currentStreak + 1 : 1;
  return {
    ...profile,
    currentStreak: nextStreak,
    longestStreak: Math.max(profile.longestStreak, nextStreak),
    lastActiveDate: today,
  };
}

export default function App() {
  const [state, setState] = useState<AcademyState>(createInitialAcademyState);
  const [hydrated, setHydrated] = useState(false);
  const [activeNav, setActiveNav] = useState<NavSection>('home');
  const [selectedWorldId, setSelectedWorldId] = useState<WorldId | null>(null);
  const [activeLesson, setActiveLesson] = useState<{
    worldId: WorldId;
    topicId: string;
    lessonId: string;
  } | null>(null);

  useEffect(() => {
    loadAcademyState().then((loaded) => {
      if (loaded) {
        // Ensure all 65 topics exist in mastery map if upgrading
        const mergedMastery = { ...loaded.mastery };
        for (const t of ALL_TOPICS) {
          if (!mergedMastery[t.id]) {
            mergedMastery[t.id] = createEmptyMastery(t.id, t.worldId);
          }
        }
        setState({ ...loaded, mastery: mergedMastery });
      }
      setHydrated(true);
    });
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    void saveAcademyState(state);
  }, [state, hydrated]);

  const handleOpenLesson = useCallback((worldId: WorldId, topicId: string, lessonId: string) => {
    setSelectedWorldId(worldId);
    setActiveLesson({ worldId, topicId, lessonId });
    setActiveNav('worlds');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleRecordAttempt = useCallback(
    (payload: {
      questionId: string;
      topicId: string;
      worldId: WorldId;
      correct: boolean;
      responseTimeMs: number;
      errorCategory?: ErrorCategory;
      isCheckpoint?: boolean;
      source?: AttemptRecord['source'];
    }) => {
      const q = ALL_QUESTIONS.find((item) => item.id === payload.questionId);
      const topic = getTopicById(payload.topicId);
      if (!q || !topic) return;

      const today = getJakartaDateString();
      const attempt: AttemptRecord = {
        id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        questionId: payload.questionId,
        topicId: payload.topicId,
        worldId: payload.worldId,
        correct: payload.correct,
        difficulty: q.difficulty,
        responseTimeMs: payload.responseTimeMs,
        errorCategory: payload.errorCategory,
        timestamp: Date.now(),
        source: payload.source ?? 'lesson',
      };

      setState((prev) => {
        const prevMastery = prev.mastery[payload.topicId] ?? createEmptyMastery(payload.topicId, payload.worldId);
        const updatedMastery = applyAttemptToMastery(prevMastery, {
          correct: payload.correct,
          difficulty: q.difficulty,
          questionType: q.type,
          responseTimeMs: payload.responseTimeMs,
          isCheckpoint: payload.isCheckpoint,
          totalLessonsInTopic: topic.lessons.length,
        });

        const xpGain = payload.correct ? 15 : 5;
        const prevDay = prev.dailyActivity[today] ?? {
          date: today,
          studyMinutes: 0,
          questionsAnswered: 0,
          questionsCorrect: 0,
          lessonsCompleted: 0,
          xpEarned: 0,
        };

        const nextProfile = {
          ...bumpStreak(prev.profile, today),
          xp: prev.profile.xp + xpGain,
        };

        const nextState: AcademyState = {
          ...prev,
          profile: nextProfile,
          mastery: { ...prev.mastery, [payload.topicId]: updatedMastery },
          attempts: [attempt, ...prev.attempts],
          dailyActivity: {
            ...prev.dailyActivity,
            [today]: {
              ...prevDay,
              studyMinutes: prevDay.studyMinutes + Math.max(0.5, payload.responseTimeMs / 60000),
              questionsAnswered: prevDay.questionsAnswered + 1,
              questionsCorrect: prevDay.questionsCorrect + (payload.correct ? 1 : 0),
              xpEarned: prevDay.xpEarned + xpGain,
            },
          },
        };
        nextState.profile.unlockedAchievements = evaluateAchievements(nextState);
        return nextState;
      });
    },
    []
  );

  const handleCompleteLesson = useCallback(
    (payload: {
      topicId: string;
      lessonId: string;
      worldId: WorldId;
      xpReward: number;
      studyMinutes: number;
    }) => {
      const topic = getTopicById(payload.topicId);
      if (!topic) return;
      const today = getJakartaDateString();

      setState((prev) => {
        const prevM = prev.mastery[payload.topicId] ?? createEmptyMastery(payload.topicId, payload.worldId);
        const already = prevM.lessonsCompleted.includes(payload.lessonId);
        const lessonsCompleted = already
          ? prevM.lessonsCompleted
          : [...prevM.lessonsCompleted, payload.lessonId];
        const updatedM = {
          ...prevM,
          lessonsCompleted,
          lastReviewedAt: Date.now(),
          totalStudySeconds: prevM.totalStudySeconds + payload.studyMinutes * 60,
        };
        const { score, status, stars } = computeMasteryScoreAndStatus(updatedM, topic.lessons.length);

        const prevDay = prev.dailyActivity[today] ?? {
          date: today,
          studyMinutes: 0,
          questionsAnswered: 0,
          questionsCorrect: 0,
          lessonsCompleted: 0,
          xpEarned: 0,
        };

        const nextProfile = {
          ...bumpStreak(prev.profile, today),
          xp: prev.profile.xp + (already ? 10 : payload.xpReward),
        };

        const nextState: AcademyState = {
          ...prev,
          profile: nextProfile,
          mastery: {
            ...prev.mastery,
            [payload.topicId]: { ...updatedM, score, status, stars },
          },
          dailyActivity: {
            ...prev.dailyActivity,
            [today]: {
              ...prevDay,
              studyMinutes: prevDay.studyMinutes + payload.studyMinutes,
              lessonsCompleted: prevDay.lessonsCompleted + (already ? 0 : 1),
              xpEarned: prevDay.xpEarned + (already ? 10 : payload.xpReward),
            },
          },
        };
        nextState.profile.unlockedAchievements = evaluateAchievements(nextState);
        return nextState;
      });
    },
    []
  );

  const handleSaveExamAttempt = useCallback((exam: ExamAttempt) => {
    const today = getJakartaDateString();
    setState((prev) => {
      const xpGain = 40 + Math.round(exam.accuracy * 0.5);
      const personalBest =
        exam.mode === 'challenge'
          ? Math.max(prev.profile.personalBestChallenge, exam.accuracy)
          : prev.profile.personalBestChallenge;

      const avgResponseMs = Math.max(
        1000,
        Math.round((exam.elapsedSeconds * 1000) / Math.max(1, exam.totalQuestions))
      );
      const nextMastery = { ...prev.mastery };
      const newAttempts: AttemptRecord[] = [];
      let answeredCorrect = 0;

      for (const qId of exam.questionIds) {
        const q = ALL_QUESTIONS.find((item) => item.id === qId);
        const topic = q ? getTopicById(q.topicId) : undefined;
        if (!q || !topic) continue;

        const userAns = exam.answers[qId];
        const wasAnswered = userAns !== undefined;
        let correct = false;
        if (wasAnswered) {
          if (q.type === 'multiple_select' && Array.isArray(userAns)) {
            const target = [...(q.correctOptionIds ?? [])].sort();
            const picked = [...userAns].sort();
            correct =
              target.length === picked.length &&
              target.every((v, idx) => v === picked[idx]);
          } else if (
            q.type === 'numerical' ||
            (q.numericalAnswer !== undefined && !q.options)
          ) {
            const raw = typeof userAns === 'number' ? userAns : parseFloat(String(userAns).replace(',', '.'));
            const tol = q.numericalTolerance ?? 0.05;
            correct =
              !Number.isNaN(raw) &&
              q.numericalAnswer !== undefined &&
              Math.abs(raw - q.numericalAnswer) <= tol;
          } else if (q.type === 'fill_blank') {
            const clean = String(userAns).trim().toLowerCase();
            correct = (q.fillBlankAnswer ?? []).some((a) => a.toLowerCase() === clean);
          } else {
            correct = String(userAns) === q.correctOptionId;
          }
        }
        if (correct) answeredCorrect++;

        const errorCategory: ErrorCategory | undefined = correct
          ? undefined
          : wasAnswered
          ? q.errorCategoryOnWrong
          : 'time_management';

        newAttempts.push({
          id: `att-exam-${exam.completedAt}-${qId}`,
          questionId: qId,
          topicId: q.topicId,
          worldId: q.worldId,
          correct,
          difficulty: q.difficulty,
          responseTimeMs: avgResponseMs,
          errorCategory,
          timestamp: exam.completedAt,
          source: exam.mode,
        });

        const prevM = nextMastery[q.topicId] ?? createEmptyMastery(q.topicId, q.worldId);
        nextMastery[q.topicId] = applyAttemptToMastery(prevM, {
          correct,
          difficulty: q.difficulty,
          questionType: q.type,
          responseTimeMs: avgResponseMs,
          isCheckpoint: exam.mode === 'mock_exam',
          totalLessonsInTopic: topic.lessons.length,
        });
      }

      const prevDay = prev.dailyActivity[today] ?? {
        date: today,
        studyMinutes: 0,
        questionsAnswered: 0,
        questionsCorrect: 0,
        lessonsCompleted: 0,
        xpEarned: 0,
      };

      const nextState: AcademyState = {
        ...prev,
        profile: {
          ...bumpStreak(prev.profile, today),
          xp: prev.profile.xp + xpGain,
          personalBestChallenge: personalBest,
        },
        mastery: nextMastery,
        attempts: [...newAttempts, ...prev.attempts],
        examAttempts: [exam, ...prev.examAttempts],
        dailyActivity: {
          ...prev.dailyActivity,
          [today]: {
            ...prevDay,
            studyMinutes: prevDay.studyMinutes + exam.elapsedSeconds / 60,
            questionsAnswered: prevDay.questionsAnswered + newAttempts.length,
            questionsCorrect: prevDay.questionsCorrect + answeredCorrect,
            xpEarned: prevDay.xpEarned + xpGain,
          },
        },
      };
      nextState.profile.unlockedAchievements = evaluateAchievements(nextState);
      return nextState;
    });
  }, []);

  const handleUpdateScheduleStatus = useCallback((id: string, status: ScheduleItem['status']) => {
    setState((prev) => ({
      ...prev,
      schedule: prev.schedule.map((s) =>
        s.id === id ? { ...s, status, progressPct: status === 'done' ? 100 : status === 'in_progress' ? 50 : 0 } : s
      ),
    }));
  }, []);

  const handleAddScheduleItem = useCallback((item: ScheduleItem) => {
    setState((prev) => ({ ...prev, schedule: [...prev.schedule, item] }));
  }, []);

  const handleDeleteScheduleItem = useCallback((id: string) => {
    setState((prev) => ({ ...prev, schedule: prev.schedule.filter((s) => s.id !== id) }));
  }, []);

  const handleUpdateProfile = useCallback((patch: Partial<AcademyState['profile']>) => {
    setState((prev) => ({ ...prev, profile: { ...prev.profile, ...patch } }));
  }, []);

  const handleResetAllData = useCallback(() => {
    void clearAcademyState();
    setState(createInitialAcademyState());
  }, []);

  const daysLeft = getDaysUntil(state.profile.targetCompetitionDate);
  const currentTopic = activeLesson ? getTopicById(activeLesson.topicId) : undefined;
  const currentLesson = currentTopic?.lessons.find((l) => l.id === activeLesson?.lessonId);
  const nextLessonObj =
    currentTopic && currentLesson
      ? currentTopic.lessons.find((l) => l.order === currentLesson.order + 1)
      : undefined;

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#111827] flex flex-col lg:flex-row">
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex lg:w-60 lg:shrink-0 lg:flex-col lg:border-r lg:border-slate-200 lg:bg-white lg:sticky lg:top-0 lg:h-screen">
        <div className="px-6 py-5 border-b border-slate-100">
          <button
            type="button"
            onClick={() => {
              setActiveLesson(null);
              setActiveNav('home');
            }}
            className="text-left"
          >
            <div className="font-display text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap">
              IE ITS Academy
            </div>
          </button>
        </div>
        <nav className="flex-1 space-y-1 p-3" aria-label="Navigasi utama">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveLesson(null);
                  setActiveNav(item.id);
                }}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-blue-50 text-blue-800'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
        <div className="border-t border-slate-100 p-4 text-xs text-slate-500 space-y-1">
          <div className="font-medium text-slate-700">IE ITS 22nd 2027</div>
          <div className="font-mono tabular-nums">{daysLeft >= 0 ? daysLeft : 0} hari tersisa · WIB</div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Clean Mobile Header */}
        <header className="flex items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 py-3 lg:hidden sticky top-0 z-20">
          <button
            type="button"
            onClick={() => {
              setActiveLesson(null);
              setActiveNav('home');
            }}
            className="font-display text-base font-extrabold tracking-tight text-slate-900 whitespace-nowrap"
          >
            IE ITS Academy
          </button>
          <span className="font-mono text-xs tabular-nums text-slate-600 whitespace-nowrap">
            {daysLeft >= 0 ? daysLeft : 0} hari lagi
          </span>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-8 pb-24 lg:pb-12 max-w-6xl w-full mx-auto">
          {!hydrated ? (
            <div className="py-16 text-center text-sm text-slate-500">Memuat progres belajar...</div>
          ) : activeLesson && currentTopic && currentLesson ? (
            <LessonRunner
              key={currentLesson.id}
              topic={currentTopic}
              lesson={currentLesson}
              onExit={() => setActiveLesson(null)}
              onRecordAttempt={(p) => handleRecordAttempt({ ...p, source: 'lesson' })}
              onCompleteLesson={handleCompleteLesson}
              onNextLesson={
                nextLessonObj
                  ? () => handleOpenLesson(currentTopic.worldId, currentTopic.id, nextLessonObj.id)
                  : undefined
              }
            />
          ) : activeNav === 'home' ? (
            <HomeView
              state={state}
              onNavigate={setActiveNav}
              onSelectWorld={(id) => setSelectedWorldId(id)}
              onOpenLesson={handleOpenLesson}
              onUpdateScheduleStatus={handleUpdateScheduleStatus}
            />
          ) : activeNav === 'worlds' ? (
            <WorldsView
              state={state}
              selectedWorldId={selectedWorldId}
              onSelectWorld={setSelectedWorldId}
              onOpenLesson={handleOpenLesson}
            />
          ) : activeNav === 'practice' ? (
            <PracticeView state={state} onRecordAttempt={handleRecordAttempt} />
          ) : activeNav === 'arena' ? (
            <ArenaView state={state} onSaveExamAttempt={handleSaveExamAttempt} />
          ) : activeNav === 'analytics' ? (
            <AnalyticsView state={state} onOpenTopic={handleOpenLesson} />
          ) : (
            <SettingsView
              state={state}
              onUpdateProfile={handleUpdateProfile}
              onAddScheduleItem={handleAddScheduleItem}
              onDeleteScheduleItem={handleDeleteScheduleItem}
              onUpdateScheduleStatus={handleUpdateScheduleStatus}
              onResetAllData={handleResetAllData}
              onImportState={(next) => setState(next)}
            />
          )}
        </main>
      </div>

      {/* Compact Mobile Bottom Nav (<= 64px, well under 15% cap) */}
      <nav
        aria-label="Navigasi seluler"
        className="fixed bottom-0 inset-x-0 z-20 flex items-center justify-around border-t border-slate-200 bg-white px-1 py-1.5 lg:hidden"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeNav === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveLesson(null);
                setActiveNav(item.id);
              }}
              className={`flex flex-col items-center gap-0.5 rounded-md px-2 py-1 text-[10px] font-medium whitespace-nowrap ${
                active ? 'text-blue-700' : 'text-slate-500'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label === 'Six Worlds' ? 'Worlds' : item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
