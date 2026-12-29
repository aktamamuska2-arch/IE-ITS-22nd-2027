import { useEffect, useState, useCallback } from 'react';
import {
  BarChart3,
  BookOpen,
  Calendar,
  Compass,
  Flame,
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
import { CalendarView } from './components/views/CalendarView';
import { SettingsView } from './components/views/SettingsView';
import { mergeMissingDefaultSchedule, migrateAcademyStateWithPlanner } from './lib/studyPlanner';

const NAV_ITEMS: { id: NavSection; label: string; mobileLabel: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Hari Ini', mobileLabel: 'Hari Ini', icon: Home },
  { id: 'calendar', label: 'Kalender', mobileLabel: 'Kalender', icon: Calendar },
  { id: 'worlds', label: 'Jalur Belajar', mobileLabel: 'Jalur', icon: Compass },
  { id: 'practice', label: 'Latihan', mobileLabel: 'Latihan', icon: BookOpen },
  { id: 'arena', label: 'Arena', mobileLabel: 'Arena', icon: Swords },
  { id: 'analytics', label: 'Statistik', mobileLabel: 'Statistik', icon: BarChart3 },
  { id: 'settings', label: 'Pengaturan', mobileLabel: 'Atur', icon: Settings },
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
  const [practicePreset, setPracticePreset] = useState<{
    filter: 'all' | 'due' | WorldId;
    countHint?: number;
    nonce: number;
  } | null>(null);
  const [arenaPrelimNonce, setArenaPrelimNonce] = useState(0);

  useEffect(() => {
    loadAcademyState().then((loaded) => {
      if (loaded) {
        const mergedMastery = { ...loaded.mastery };
        for (const t of ALL_TOPICS) {
          if (!mergedMastery[t.id]) {
            mergedMastery[t.id] = createEmptyMastery(t.id, t.worldId);
          }
        }
        setState(migrateAcademyStateWithPlanner({ ...loaded, mastery: mergedMastery }));
      }
      setHydrated(true);
    });
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    void saveAcademyState(state);
  }, [state, hydrated]);

  const handleNavigate = useCallback((section: NavSection) => {
    setActiveLesson(null);
    setActiveNav(section);
    window.scrollTo({ top: 0 });
  }, []);

  const handleOpenLesson = useCallback((worldId: WorldId, topicId: string, lessonId: string) => {
    setSelectedWorldId(worldId);
    setActiveLesson({ worldId, topicId, lessonId });
    setActiveNav('worlds');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleLaunchPractice = useCallback(
    (preset: { filter: 'all' | 'due' | WorldId; countHint?: number }) => {
      setPracticePreset({ ...preset, nonce: Date.now() });
      setActiveLesson(null);
      setActiveNav('practice');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const handleLaunchArenaPrelim = useCallback(() => {
    setArenaPrelimNonce((n) => n + 1);
    setActiveLesson(null);
    setActiveNav('arena');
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
      deferCheckpointEval?: boolean;
      source?: AttemptRecord['source'];
    }) => {
      const q = ALL_QUESTIONS.find((item) => item.id === payload.questionId);
      const topic = getTopicById(payload.topicId);
      if (!q || !topic) return;
      const topicQs = ALL_QUESTIONS.filter((item) => item.topicId === payload.topicId);
      const availability = {
        availableDifficulties: Array.from(new Set(topicQs.map((item) => item.difficulty))),
        availableTypes: Array.from(new Set(topicQs.map((item) => item.type))),
        totalAvailableQuestions: topicQs.length,
      };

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
          questionId: payload.questionId,
          correct: payload.correct,
          difficulty: q.difficulty,
          questionType: q.type,
          responseTimeMs: payload.responseTimeMs,
          isCheckpoint: payload.isCheckpoint,
          deferCheckpointEval: payload.deferCheckpointEval,
          totalLessonsInTopic: topic.lessons.length,
          availability,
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
      isCheckpoint?: boolean;
      checkpointPassed?: boolean;
      checkpointAccuracy?: number;
      checkpointAttemptCount?: number;
    }) => {
      const topic = getTopicById(payload.topicId);
      if (!topic) return;
      const topicQs = ALL_QUESTIONS.filter((item) => item.topicId === payload.topicId);
      const availability = {
        availableDifficulties: Array.from(new Set(topicQs.map((item) => item.difficulty))),
        availableTypes: Array.from(new Set(topicQs.map((item) => item.type))),
        totalAvailableQuestions: topicQs.length,
      };
      const today = getJakartaDateString();

      setState((prev) => {
        const prevM = prev.mastery[payload.topicId] ?? createEmptyMastery(payload.topicId, payload.worldId);
        const shouldMarkLessonDone = !payload.isCheckpoint || Boolean(payload.checkpointPassed);
        const already = prevM.lessonsCompleted.includes(payload.lessonId);
        const lessonsCompleted =
          already || !shouldMarkLessonDone
            ? prevM.lessonsCompleted
            : [...prevM.lessonsCompleted, payload.lessonId];
        const updatedM = {
          ...prevM,
          lessonsCompleted,
          checkpointPassed: prevM.checkpointPassed || Boolean(payload.checkpointPassed),
          lastCheckpointAccuracy:
            payload.checkpointAccuracy !== undefined
              ? payload.checkpointAccuracy
              : prevM.lastCheckpointAccuracy,
          lastCheckpointAttemptCount:
            payload.checkpointAttemptCount !== undefined
              ? payload.checkpointAttemptCount
              : prevM.lastCheckpointAttemptCount,
          lastReviewedAt: Date.now(),
          totalStudySeconds: prevM.totalStudySeconds + payload.studyMinutes * 60,
        };
        const { score, status, stars, blockers } = computeMasteryScoreAndStatus(
          updatedM,
          topic.lessons.length,
          availability
        );

        const prevDay = prev.dailyActivity[today] ?? {
          date: today,
          studyMinutes: 0,
          questionsAnswered: 0,
          questionsCorrect: 0,
          lessonsCompleted: 0,
          xpEarned: 0,
        };

        const xpDelta = already || !shouldMarkLessonDone ? 10 : payload.xpReward;
        const nextProfile = {
          ...bumpStreak(prev.profile, today),
          xp: prev.profile.xp + xpDelta,
        };

        const nextState: AcademyState = {
          ...prev,
          profile: nextProfile,
          mastery: {
            ...prev.mastery,
            [payload.topicId]: { ...updatedM, score, status, stars, masteryBlockers: blockers },
          },
          dailyActivity: {
            ...prev.dailyActivity,
            [today]: {
              ...prevDay,
              studyMinutes: prevDay.studyMinutes + payload.studyMinutes,
              lessonsCompleted: prevDay.lessonsCompleted + (already || !shouldMarkLessonDone ? 0 : 1),
              xpEarned: prevDay.xpEarned + xpDelta,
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
          questionId: qId,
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

  const handleMergeMissingPlan = useCallback(() => {
    setState((prev) => ({
      ...prev,
      schedule: mergeMissingDefaultSchedule(prev.schedule),
    }));
  }, []);

  const handleUpdateProfile = useCallback((patch: Partial<AcademyState['profile']>) => {
    setState((prev) => ({ ...prev, profile: { ...prev.profile, ...patch } }));
  }, []);

  const handleResetAllData = useCallback(() => {
    void clearAcademyState();
    setState(createInitialAcademyState());
  }, []);

  const today = getJakartaDateString();
  const todayXP = state.dailyActivity[today]?.xpEarned ?? 0;
  const dailyXpTarget = Math.max(30, state.profile.dailyGoalMinutes);
  const dailyGoalPct = Math.min(100, Math.round((todayXP / dailyXpTarget) * 100));
  const daysLeft = getDaysUntil(state.profile.targetCompetitionDate, today);

  const currentTopic = activeLesson ? getTopicById(activeLesson.topicId) : undefined;
  const currentLesson = currentTopic?.lessons.find((l) => l.id === activeLesson?.lessonId);
  const nextLessonObj =
    currentTopic && currentLesson
      ? currentTopic.lessons.find((l) => l.order === currentLesson.order + 1)
      : undefined;

  // Distraction-free lesson runner mode (like Brilliant / Love Math screens 4-6)
  if (hydrated && activeLesson && currentTopic && currentLesson) {
    return (
      <div className="min-h-screen bg-[#E5EDF8] text-slate-900">
        <LessonRunner
          key={currentLesson.id}
          topic={currentTopic}
          lesson={currentLesson}
          onExit={() => {
            setActiveLesson(null);
            window.scrollTo({ top: 0 });
          }}
          onRecordAttempt={(p) => handleRecordAttempt({ ...p, source: 'lesson' })}
          onCompleteLesson={handleCompleteLesson}
          onNextLesson={
            nextLessonObj
              ? () => handleOpenLesson(currentTopic.worldId, currentTopic.id, nextLessonObj.id)
              : undefined
          }
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen text-slate-900 flex flex-col lg:flex-row">
      {/* Tinted Sky-Slate Left Sidebar (balances 60-30-10 vs pure white cards) */}
      <aside className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col lg:border-r lg:border-[#CBD8EC] lg:bg-[#EEF3FB] lg:sticky lg:top-0 lg:h-screen">
        <div className="px-5 py-5 border-b border-[#DCE6F5]">
          <button
            type="button"
            onClick={() => handleNavigate('home')}
            className="flex items-center gap-3 text-left focus-visible:outline-2 w-full"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] text-white font-display font-bold text-lg shadow-sm">
              IE
            </div>
            <div className="min-w-0">
              <div className="font-display text-base font-bold tracking-tight text-slate-900 truncate">
                IE ITS Academy
              </div>
              <div className="text-[11px] font-medium text-slate-600 truncate">
                Belajar visual interaktif
              </div>
            </div>
          </button>
        </div>

        <nav className="flex-1 space-y-1.5 px-3.5 py-4" aria-label="Navigasi utama">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-all whitespace-nowrap ${
                  active
                    ? 'bg-[#2563EB] text-white border border-[#1D4ED8] shadow-[0_3px_10px_rgba(37,99,235,0.22)]'
                    : 'border border-transparent text-slate-700 hover:bg-white/80 hover:text-slate-900'
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    active ? 'text-white' : 'text-slate-500'
                  }`}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Bottom Warm Streak & Daily Target Card */}
        <div className="px-3.5 pb-5 space-y-3">
          <div className="rounded-2xl border border-[#F59E0B]/60 bg-gradient-to-br from-[#FEF3C7] to-[#FFF9EB] p-3.5 space-y-2.5 shadow-xs">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-400/25 border border-amber-300 text-amber-700">
                <Flame className="h-5 w-5 fill-amber-500 text-amber-600" />
              </div>
              <div className="min-w-0">
                <div className="font-display text-sm font-bold text-slate-900 tabular-nums">
                  {state.profile.currentStreak} hari beruntun
                </div>
                <div className="text-[11px] font-semibold text-amber-900 font-mono tabular-nums">
                  {todayXP} / {dailyXpTarget} XP hari ini
                </div>
              </div>
            </div>
            <div className="h-2 w-full rounded-full bg-amber-900/15 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#16A34A] transition-all"
                style={{ width: `${dailyGoalPct}%` }}
              />
            </div>
          </div>

          <div className="space-y-1.5 rounded-xl bg-white/75 border border-[#D4E0F2] px-3 py-2.5 text-xs text-slate-600">
            <div className="flex items-center justify-between font-semibold">
              <span>IE ITS 22nd 2027</span>
              <span className="font-mono tabular-nums font-bold text-amber-700">
                {daysLeft >= 0 ? daysLeft : 0} hari lagi
              </span>
            </div>
            <button
              type="button"
              onClick={() => handleNavigate('calendar')}
              className="inline-flex items-center gap-1.5 text-slate-600 hover:text-[#2563EB] transition-colors font-semibold"
            >
              <Calendar className="h-3.5 w-3.5" />
              Buka kalender persiapan
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Clean Mobile Header */}
        <header className="flex items-center justify-between gap-4 border-b border-[#CBD8EC] bg-[#EEF3FB]/95 backdrop-blur-sm px-4 py-3 lg:hidden sticky top-0 z-20">
          <button
            type="button"
            onClick={() => handleNavigate('home')}
            className="flex items-center gap-2.5 whitespace-nowrap"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563EB] text-white font-display font-bold text-sm">
              IE
            </div>
            <span className="font-display text-base font-bold tracking-tight text-slate-900">
              IE ITS Academy
            </span>
          </button>
          <span className="font-mono text-xs font-bold tabular-nums text-amber-700 whitespace-nowrap">
            {daysLeft >= 0 ? daysLeft : 0} hari lagi
          </span>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-8 lg:px-10 lg:py-8 pb-24 lg:pb-12 max-w-[1220px] w-full mx-auto">
          {!hydrated ? (
            <div className="py-20 text-center text-sm text-slate-600">Memuat progres belajar...</div>
          ) : activeNav === 'home' ? (
            <HomeView
              state={state}
              onNavigate={handleNavigate}
              onSelectWorld={(id) => setSelectedWorldId(id)}
              onOpenLesson={handleOpenLesson}
              onUpdateScheduleStatus={handleUpdateScheduleStatus}
            />
          ) : activeNav === 'calendar' ? (
            <CalendarView
              state={state}
              onNavigate={handleNavigate}
              onOpenLesson={handleOpenLesson}
              onLaunchPractice={handleLaunchPractice}
              onLaunchArenaPrelim={handleLaunchArenaPrelim}
              onAddScheduleItem={handleAddScheduleItem}
              onDeleteScheduleItem={handleDeleteScheduleItem}
              onUpdateScheduleStatus={handleUpdateScheduleStatus}
              onMergeMissingPlan={handleMergeMissingPlan}
            />
          ) : activeNav === 'worlds' ? (
            <WorldsView
              state={state}
              selectedWorldId={selectedWorldId}
              onSelectWorld={setSelectedWorldId}
              onOpenLesson={handleOpenLesson}
              onOpenArena={() => handleNavigate('arena')}
              onRecordAttempt={(p) => handleRecordAttempt({ ...p, source: p.source ?? 'practice' })}
            />
          ) : activeNav === 'practice' ? (
            <PracticeView
              state={state}
              preset={practicePreset}
              onRecordAttempt={handleRecordAttempt}
            />
          ) : activeNav === 'arena' ? (
            <ArenaView
              state={state}
              highlightPrelimNonce={arenaPrelimNonce}
              onSaveExamAttempt={handleSaveExamAttempt}
              onNavigateToTopic={handleOpenLesson}
            />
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
              onImportState={(next) => setState(migrateAcademyStateWithPlanner(next))}
            />
          )}
        </main>
      </div>

      {/* Compact Mobile Bottom Nav */}
      <nav
        aria-label="Navigasi seluler"
        className="fixed bottom-0 inset-x-0 z-20 grid grid-cols-7 border-t border-[#CBD8EC] bg-[#EEF3FB]/95 backdrop-blur-sm px-1 py-1.5 lg:hidden"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeNav === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavigate(item.id)}
              className={`flex flex-col items-center justify-center gap-0.5 rounded-lg px-1 py-1 text-[9.5px] font-semibold whitespace-nowrap transition-colors ${
                active ? 'text-white bg-[#2563EB] shadow-xs' : 'text-slate-600'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="truncate max-w-full">{item.mobileLabel}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
