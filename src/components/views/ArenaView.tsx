import { useEffect, useState } from 'react';
import { Award, CheckCircle2, Clock, Flag, ShieldAlert } from 'lucide-react';
import type {
  AcademyState,
  AttemptRecord,
  Difficulty,
  ErrorCategory,
  ExamAttempt,
  Question,
  WorldId,
} from '../../types/academy';
import { WORLDS, WORLD_MAP } from '../../data/worlds';
import { ALL_QUESTIONS, getTopicById } from '../../data/curriculum';
import { formatTimerMMSS } from '../../lib/date';
import { ERROR_CATEGORY_LABELS } from '../../lib/mastery';
import { OFFICIAL_SCORING_RULES, officialExamScore } from '../../lib/econIndEval';
import { computeEnglishCompetencyProfile } from '../../lib/englishEval';
import { QuestionCard } from '../QuestionCard';

interface ArenaViewProps {
  state: AcademyState;
  highlightPrelimNonce?: number;
  onSaveExamAttempt: (exam: ExamAttempt) => void;
  onNavigateToTopic?: (worldId: WorldId, topicId: string, lessonId: string) => void;
}

type ArenaMode = 'lobby' | 'running' | 'review';

const OFFICIAL_PRELIM_DURATION_MIN = 150;
const OFFICIAL_PRELIM_QUOTAS: Array<{ worldId: WorldId; label: string; quota: number }> = [
  { worldId: 'math', label: 'Mathematics', quota: 10 },
  { worldId: 'physics', label: 'Physics', quota: 10 },
  { worldId: 'stats', label: 'Statistics', quota: 15 },
  { worldId: 'economics', label: 'PIE (Economics)', quota: 15 },
  { worldId: 'industrial', label: 'PTSI (Industrial)', quota: 15 },
  { worldId: 'language', label: 'English', quota: 15 },
];
const OFFICIAL_PRELIM_TOTAL = OFFICIAL_PRELIM_QUOTAS.reduce((acc, item) => acc + item.quota, 0);

function isMcqCompatible(q: Question): boolean {
  return (
    (q.type === 'multiple_choice' || q.type === 'graph_interpretation' || q.type === 'reading') &&
    Boolean(q.options && q.options.length >= 2)
  );
}

export function ArenaView({
  state,
  highlightPrelimNonce = 0,
  onSaveExamAttempt,
  onNavigateToTopic,
}: ArenaViewProps) {
  const [view, setView] = useState<ArenaMode>('lobby');
  const [selectedMode, setSelectedMode] = useState<'arena_practice' | 'mock_exam' | 'challenge'>('mock_exam');
  const [selectedWorlds, setSelectedWorlds] = useState<WorldId[]>(WORLDS.map((w) => w.id));
  const [questionCount, setQuestionCount] = useState(12);
  const [durationMinutes, setDurationMinutes] = useState(20);

  const [examQuestions, setExamQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | string[] | number>>({});
  const [correctness, setCorrectness] = useState<Record<string, boolean>>({});
  const [errorCats, setErrorCats] = useState<Record<string, ErrorCategory | undefined>>({});
  const [flagged, setFlagged] = useState<string[]>([]);
  const [remainingSec, setRemainingSec] = useState(0);
  const [startedAt, setStartedAt] = useState(0);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
  const [lastResult, setLastResult] = useState<ExamAttempt | null>(null);
  const [isOfficialPreset, setIsOfficialPreset] = useState(false);
  const [activeDurationMin, setActiveDurationMin] = useState(20);
  const [lastOfficialScore, setLastOfficialScore] = useState<ReturnType<typeof officialExamScore> | null>(null);

  useEffect(() => {
    if (view !== 'running') return;
    const timer = window.setInterval(() => {
      setRemainingSec((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [view]);

  const toggleWorld = (wId: WorldId) => {
    setSelectedWorlds((prev) =>
      prev.includes(wId) ? (prev.length > 1 ? prev.filter((x) => x !== wId) : prev) : [...prev, wId]
    );
  };

  const startSession = (mode: 'arena_practice' | 'mock_exam' | 'challenge') => {
    setSelectedMode(mode);
    setIsOfficialPreset(false);
    setLastOfficialScore(null);
    const pool = ALL_QUESTIONS.filter((q) => selectedWorlds.includes(q.worldId));
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    const chosen = shuffled.slice(0, Math.min(questionCount, shuffled.length));
    const limitMin = mode === 'challenge' ? 5 : mode === 'arena_practice' ? 10 : durationMinutes;
    setActiveDurationMin(limitMin);
    setExamQuestions(chosen);
    setCurrentIdx(0);
    setAnswers({});
    setCorrectness({});
    setErrorCats({});
    setFlagged([]);
    setRemainingSec(limitMin * 60);
    setStartedAt(Date.now());
    setShowSubmitConfirm(false);
    setView('running');
  };

  const startOfficialPreliminary = () => {
    setSelectedMode('mock_exam');
    setIsOfficialPreset(true);
    setLastOfficialScore(null);
    setSelectedWorlds(OFFICIAL_PRELIM_QUOTAS.map((item) => item.worldId));

    const chosen: Question[] = [];
    const usedIds = new Set<string>();
    for (const item of OFFICIAL_PRELIM_QUOTAS) {
      const worldMcq = ALL_QUESTIONS.filter(
        (q) => q.worldId === item.worldId && isMcqCompatible(q) && !usedIds.has(q.id)
      );
      const shuffled = [...worldMcq].sort(() => Math.random() - 0.5);
      const picked = shuffled.slice(0, item.quota);
      for (const q of picked) {
        usedIds.add(q.id);
        chosen.push(q);
      }
    }

    setActiveDurationMin(OFFICIAL_PRELIM_DURATION_MIN);
    setExamQuestions(chosen);
    setCurrentIdx(0);
    setAnswers({});
    setCorrectness({});
    setErrorCats({});
    setFlagged([]);
    setRemainingSec(OFFICIAL_PRELIM_DURATION_MIN * 60);
    setStartedAt(Date.now());
    setShowSubmitConfirm(false);
    setView('running');
  };

  const finalizeExam = () => {
    const completedAt = Date.now();
    const elapsedSeconds = Math.max(1, Math.round((completedAt - startedAt) / 1000));
    const errorBreakdown: Record<ErrorCategory, number> = {
      conceptual: 0,
      formula_selection: 0,
      calculation: 0,
      interpretation: 0,
      procedural: 0,
      time_management: 0,
    };
    const difficultyBreakdown: Record<Difficulty, { total: number; correct: number }> = {
      easy: { total: 0, correct: 0 },
      medium: { total: 0, correct: 0 },
      hard: { total: 0, correct: 0 },
      advanced: { total: 0, correct: 0 },
    };
    const subjectBreakdown: Record<WorldId, { total: number; correct: number }> = {
      math: { total: 0, correct: 0 },
      physics: { total: 0, correct: 0 },
      stats: { total: 0, correct: 0 },
      language: { total: 0, correct: 0 },
      economics: { total: 0, correct: 0 },
      industrial: { total: 0, correct: 0 },
    };

    let correctCount = 0;
    for (const q of examQuestions) {
      const ok = Boolean(correctness[q.id]);
      if (ok) correctCount++;
      difficultyBreakdown[q.difficulty].total++;
      if (ok) difficultyBreakdown[q.difficulty].correct++;
      subjectBreakdown[q.worldId].total++;
      if (ok) subjectBreakdown[q.worldId].correct++;
      if (!ok) {
        const cat = errorCats[q.id] ?? q.errorCategoryOnWrong;
        errorBreakdown[cat]++;
      }
    }

    const scoreItems = examQuestions.map((q) => {
      const isAnswered = answers[q.id] !== undefined;
      if (!isAnswered) return { difficulty: q.difficulty, status: 'blank' as const };
      return {
        difficulty: q.difficulty,
        status: correctness[q.id] ? ('correct' as const) : ('wrong' as const),
      };
    });

    const result: ExamAttempt = {
      id: `exam-${completedAt}`,
      mode: selectedMode,
      title: isOfficialPreset
        ? 'Simulasi Preliminary IE Games 22nd Edition'
        : selectedMode === 'mock_exam'
        ? 'Simulasi Mock Examination'
        : selectedMode === 'challenge'
        ? 'Speed Challenge'
        : 'Practice Arena',
      startedAt,
      completedAt,
      durationLimitSeconds: activeDurationMin * 60,
      elapsedSeconds,
      totalQuestions: examQuestions.length,
      correctCount,
      accuracy:
        examQuestions.length > 0 ? Math.round((correctCount / examQuestions.length) * 100) : 0,
      worldIds: selectedWorlds,
      answers,
      flaggedIds: flagged,
      questionIds: examQuestions.map((q) => q.id),
      errorBreakdown,
      difficultyBreakdown,
      subjectBreakdown,
    };

    setLastOfficialScore(isOfficialPreset ? officialExamScore(scoreItems) : null);
    setLastResult(result);
    onSaveExamAttempt(result);
    setShowSubmitConfirm(false);
    setView('review');
  };

  if (view === 'running' && examQuestions[currentIdx]) {
    const q = examQuestions[currentIdx];
    const isFlagged = flagged.includes(q.id);
    const answeredTotal = Object.keys(answers).length;

    return (
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#C5D5EC] bg-[#EEF3FB] px-6 py-4 shadow-xs">
          <div className="space-y-0.5">
            <div className="text-xs font-medium text-slate-500">
              {isOfficialPreset
                ? 'Preset Resmi Preliminary IE Games 22nd Edition (Skor Bertingkat)'
                : selectedMode === 'mock_exam'
                ? 'Simulasi Ujian (Non-Resmi)'
                : selectedMode === 'challenge'
                ? 'Challenge Arena'
                : 'Practice Arena'}
            </div>
            <div className="text-sm font-bold text-slate-900">
              Soal {currentIdx + 1} dari {examQuestions.length} · Terjawab {answeredTotal}
            </div>
          </div>
          <div className="flex items-center gap-5">
            <div
              className={`inline-flex items-center gap-2 font-mono text-xl font-bold tabular-nums ${
                remainingSec < 60 ? 'text-amber-600' : 'text-slate-900'
              }`}
            >
              <Clock className="h-4 w-4 text-slate-400" />
              {formatTimerMMSS(remainingSec)}
            </div>
            <button
              type="button"
              onClick={() => setShowSubmitConfirm(true)}
              className="rounded-xl bg-[#16A34A] px-4 py-2 text-xs font-bold text-white hover:bg-[#15803D] transition-colors whitespace-nowrap shadow-xs"
            >
              Selesai &amp; Kumpulkan
            </button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_250px]">
          <div className="space-y-4">
            <QuestionCard
              key={q.id}
              question={q}
              examMode
              initialValue={answers[q.id]}
              onAnswered={(res) => {
                setAnswers((prev) => ({ ...prev, [res.questionId]: res.userAnswer }));
                setCorrectness((prev) => ({ ...prev, [res.questionId]: res.correct }));
                setErrorCats((prev) => ({ ...prev, [res.questionId]: res.errorCategory }));
              }}
            />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 shadow-xs"
              >
                Sebelumnya
              </button>
              <button
                type="button"
                onClick={() =>
                  setFlagged((prev) =>
                    prev.includes(q.id) ? prev.filter((x) => x !== q.id) : [...prev, q.id]
                  )
                }
                className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors shadow-xs ${
                  isFlagged
                    ? 'border-amber-300 bg-amber-50 text-amber-800'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Flag className="h-3.5 w-3.5" />
                {isFlagged ? 'Ditandai Review' : 'Tandai untuk Review'}
              </button>
              <button
                type="button"
                disabled={currentIdx + 1 >= examQuestions.length}
                onClick={() => setCurrentIdx((i) => Math.min(examQuestions.length - 1, i + 1))}
                className="rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-bold text-white disabled:opacity-40 hover:bg-[#1D4ED8] shadow-xs"
              >
                Berikutnya
              </button>
            </div>
          </div>

          <aside className="rounded-2xl border border-[#C5D5EC] bg-[#EEF3FB] p-4 space-y-3 h-fit shadow-xs">
            <div className="text-xs font-bold text-slate-900">Navigator Soal</div>
            <div className="grid grid-cols-5 gap-2">
              {examQuestions.map((item, idx) => {
                const isDone = answers[item.id] !== undefined;
                const isFlag = flagged.includes(item.id);
                const isCur = idx === currentIdx;
                let cls = 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100';
                if (isFlag) cls = 'bg-amber-50 text-amber-800 border-amber-300';
                else if (isDone) cls = 'bg-blue-50 text-blue-700 border-blue-200';
                if (isCur) cls += ' ring-2 ring-[#2563EB] ring-offset-1';
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`Ke soal nomor ${idx + 1}`}
                    onClick={() => setCurrentIdx(idx)}
                    className={`h-9 rounded-lg border font-mono text-xs font-bold transition-all ${cls}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
            <div className="border-t border-slate-100 pt-2.5 text-[11px] text-slate-500 space-y-1">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-sm bg-blue-100 border border-blue-300" />
                Biru: Terjawab
              </div>
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-sm bg-amber-100 border border-amber-300" />
                Emas: Ditandai Review
              </div>
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-sm bg-slate-100 border border-slate-300" />
                Abu: Belum dijawab
              </div>
            </div>
          </aside>
        </div>

        {showSubmitConfirm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
            <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-xl">
              <div className="flex items-center gap-2 text-slate-900 font-bold">
                <ShieldAlert className="h-5 w-5 text-amber-500" />
                <span>Konfirmasi Pengumpulan</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Anda telah menjawab <strong className="text-slate-900">{answeredTotal}</strong> dari{' '}
                <strong className="text-slate-900">{examQuestions.length}</strong> soal.
                {answeredTotal < examQuestions.length &&
                  (isOfficialPreset
                    ? ' Soal yang dikosongkan bernilai 0 (tanpa penalti).'
                    : ' Soal yang belum dijawab akan dinilai salah.')}
              </p>
              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowSubmitConfirm(false)}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Lanjutkan Mengerjakan
                </button>
                <button
                  type="button"
                  onClick={finalizeExam}
                  className="rounded-xl bg-[#16A34A] px-4 py-2 text-xs font-bold text-white hover:bg-[#15803D]"
                >
                  Ya, Kumpulkan
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (view === 'review' && lastResult) {
    const englishSessionAttempts: AttemptRecord[] = lastResult.questionIds
      .map((qId) => ALL_QUESTIONS.find((q) => q.id === qId))
      .filter((q): q is Question => Boolean(q && q.worldId === 'language'))
      .map((q) => ({
        id: `session-${q.id}`,
        questionId: q.id,
        topicId: q.topicId,
        worldId: 'language',
        correct: Boolean(correctness[q.id]),
        difficulty: q.difficulty,
        responseTimeMs: Math.round((lastResult.elapsedSeconds * 1000) / Math.max(1, lastResult.totalQuestions)),
        errorCategory: correctness[q.id] ? undefined : errorCats[q.id] ?? q.errorCategoryOnWrong,
        timestamp: lastResult.completedAt,
        source: lastResult.mode,
      }));
    const englishSessionProfile =
      englishSessionAttempts.length > 0
        ? computeEnglishCompetencyProfile(englishSessionAttempts, ALL_QUESTIONS, state.mastery)
        : null;

    return (
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 space-y-6 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-bold text-emerald-700 inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4" />
                Evaluasi Selesai
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{lastResult.title}</h2>
            </div>
            <button
              type="button"
              onClick={() => setView('lobby')}
              className="rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-bold text-white hover:bg-[#1D4ED8] shadow-xs"
            >
              Kembali ke Arena
            </button>
          </div>

          {lastOfficialScore && (
            <div className="rounded-xl border border-blue-200 bg-[#EFF6FF] p-4 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-[11px] font-bold uppercase tracking-wider text-blue-700">
                  Skor Resmi Preliminary (Guidebook IE 101 hlm. 8)
                </div>
                <div className="font-mono text-2xl font-extrabold text-slate-900 tabular-nums">
                  {lastOfficialScore.score}{' '}
                  <span className="text-sm font-medium text-slate-500">
                    / {lastOfficialScore.maxScore} poin maksimal
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap gap-4 text-xs font-mono font-semibold tabular-nums">
                <span className="text-emerald-700">Benar: {lastOfficialScore.correctCount}</span>
                <span className="text-rose-700">Salah: {lastOfficialScore.wrongCount}</span>
                <span className="text-slate-600">Kosong: {lastOfficialScore.blankCount}</span>
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-y border-slate-200 py-5 text-center">
            <div>
              <div className="font-mono text-2xl font-extrabold text-slate-900 tabular-nums">
                {lastResult.accuracy}%
              </div>
              <div className="text-xs text-slate-500">Akurasi</div>
            </div>
            <div>
              <div className="font-mono text-2xl font-extrabold text-slate-900 tabular-nums">
                {lastResult.correctCount}/{lastResult.totalQuestions}
              </div>
              <div className="text-xs text-slate-500">Benar</div>
            </div>
            <div>
              <div className="font-mono text-2xl font-extrabold text-slate-900 tabular-nums">
                {formatTimerMMSS(lastResult.elapsedSeconds)}
              </div>
              <div className="text-xs text-slate-500">Waktu Tempuh</div>
            </div>
            <div>
              <div className="font-mono text-2xl font-extrabold text-slate-900 tabular-nums">
                {Math.round(lastResult.elapsedSeconds / Math.max(1, lastResult.totalQuestions))}s
              </div>
              <div className="text-xs text-slate-500">Rata-rata / Soal</div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 text-xs">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
              <div className="font-bold text-slate-900">Performa per Mata Pelajaran</div>
              {Object.entries(lastResult.subjectBreakdown)
                .filter(([, v]) => v.total > 0)
                .map(([wId, v]) => (
                  <div key={wId} className="flex justify-between font-mono tabular-nums text-slate-700">
                    <span className="font-sans font-medium">{WORLD_MAP[wId as WorldId].shortLabel}</span>
                    <span>
                      {v.correct}/{v.total} ({Math.round((v.correct / v.total) * 100)}%)
                    </span>
                  </div>
                ))}
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
              <div className="font-bold text-slate-900">Kategori Kesalahan</div>
              {Object.entries(lastResult.errorBreakdown)
                .filter(([, cnt]) => cnt > 0)
                .map(([cat, cnt]) => (
                  <div key={cat} className="flex justify-between font-mono tabular-nums text-slate-700">
                    <span className="font-sans font-medium">{ERROR_CATEGORY_LABELS[cat as ErrorCategory]}</span>
                    <span>{cnt} soal</span>
                  </div>
                ))}
              {Object.values(lastResult.errorBreakdown).every((c) => c === 0) && (
                <div className="text-emerald-700 font-medium">Tidak ada kesalahan pada sesi ini.</div>
              )}
            </div>
          </div>

          {englishSessionProfile && (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900">
                    Analisis Kompetensi Bahasa Inggris (Sesi Ini)
                  </h3>
                  <p className="text-xs text-slate-600">
                    Pemetaan akurasi per sub-kompetensi dan rekomendasi lab remedial otomatis.
                  </p>
                </div>
                <span className="font-mono text-xs font-bold text-[#0D9488] tabular-nums">
                  {englishSessionProfile.totalAttempts} soal English ·{' '}
                  {englishSessionProfile.overallAccuracy ?? 0}% akurat
                </span>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4 text-xs">
                {englishSessionProfile.competencies
                  .filter((c) => c.attempts > 0)
                  .map((c) => (
                    <div
                      key={c.competency}
                      className="rounded-xl border border-emerald-200 bg-white p-3 space-y-1"
                    >
                      <div className="font-bold text-slate-900">{c.label}</div>
                      <div className="font-mono text-lg font-extrabold text-[#0D9488] tabular-nums">
                        {c.correct}/{c.attempts} ({c.accuracy}%)
                      </div>
                      <div className="text-[11px] text-slate-500">{c.statusLabel}</div>
                    </div>
                  ))}
              </div>

              {englishSessionProfile.remedialRecommendations.length > 0 && (
                <div className="space-y-2">
                  <div className="text-xs font-bold text-amber-900">
                    Rekomendasi Lab Remedial Berdasarkan Kesalahanmu:
                  </div>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {englishSessionProfile.remedialRecommendations.map((rec) => {
                      const targetTopic = getTopicById(rec.topicId);
                      return (
                        <div
                          key={rec.misconceptionTag}
                          className="rounded-xl border border-amber-200 bg-white p-3 text-xs space-y-1.5"
                        >
                          <div className="font-bold text-slate-900">
                            {rec.remedialLabel} ({rec.count}x)
                          </div>
                          <p className="text-[11px] text-slate-600">{rec.advice}</p>
                          {onNavigateToTopic && targetTopic?.lessons[0] && (
                            <button
                              type="button"
                              onClick={() =>
                                onNavigateToTopic('language', targetTopic.id, targetTopic.lessons[0].id)
                              }
                              className="inline-flex items-center rounded-lg bg-[#0D9488] px-3 py-1.5 text-[11px] font-bold text-white hover:opacity-95"
                            >
                              Latih Ulang: {targetTopic.title}
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="space-y-3">
            <h3 className="text-lg font-bold text-slate-900">Pembahasan Soal</h3>
            {lastResult.questionIds.map((qId, idx) => {
              const q = ALL_QUESTIONS.find((item) => item.id === qId);
              if (!q) return null;
              const ok = Boolean(correctness[qId]);
              return (
                <div
                  key={qId}
                  className={`rounded-xl border p-4 text-xs space-y-1.5 ${
                    ok
                      ? 'border-emerald-200 bg-emerald-50/70'
                      : 'border-amber-200 bg-amber-50/70'
                  }`}
                >
                  <div className="font-bold text-slate-900">
                    {idx + 1}. {ok ? 'Benar' : 'Belum Tepat'} — {q.prompt}
                  </div>
                  <p className="text-slate-700 leading-relaxed">{q.explanation}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-[#BFDBFE] bg-gradient-to-r from-[#EAF2FF] via-[#F2F6FE] to-[#EEF2FF] p-5 sm:p-6 shadow-xs space-y-2">
        <div className="text-xs font-bold text-[#1D4ED8]">Simulasi Ujian &amp; Tantangan Kecepatan</div>
        <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">Competitive Arena</h2>
        <p className="text-sm text-slate-700 max-w-2xl leading-relaxed">
          Pilih preset resmi Preliminary IE Games 22nd Edition sesuai Guidebook IE 101 (hlm. 4, 7–8) atau atur simulasi latihan fleksibel.
        </p>
      </div>

      {/* Official Preliminary Preset */}
      <div
        className={`rounded-2xl border bg-gradient-to-br from-[#E6F0FF] via-[#F1F6FF] to-[#ECFDF5] p-6 space-y-5 shadow-sm ${
          highlightPrelimNonce > 0
            ? 'border-[#16A34A] ring-2 ring-[#16A34A]/30'
            : 'border-[#93C5FD]'
        }`}
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#1D4ED8]">
              Preset Resmi · Guidebook IE 101 22nd Edition (hlm. 4, 7–8)
            </div>
            <h3 className="text-xl font-extrabold text-slate-900">
              Preliminary Round IE Games 22nd Edition
            </h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Format resmi: <span className="text-slate-900 font-semibold">{OFFICIAL_PRELIM_TOTAL} soal pilihan ganda</span> dalam{' '}
              <span className="text-slate-900 font-semibold">{OFFICIAL_PRELIM_DURATION_MIN} menit</span> dengan sistem skor bertingkat.
              Guidebook tidak merinci jumlah pasti soal per tingkat kesulitan, sehingga simulasi mengambil soal MCQ yang tersedia per bidang tanpa duplikasi.
            </p>
          </div>
          <button
            type="button"
            onClick={startOfficialPreliminary}
            className="rounded-xl bg-[#16A34A] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#15803D] transition-colors whitespace-nowrap shadow-xs"
          >
            Mulai Simulasi Resmi
          </button>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
            {OFFICIAL_PRELIM_QUOTAS.map((item) => {
              const available = ALL_QUESTIONS.filter(
                (q) => q.worldId === item.worldId && isMcqCompatible(q)
              ).length;
              const isShort = available < item.quota;
              return (
                <div
                  key={item.worldId}
                  className="rounded-xl border border-[#CBD8EC] bg-white px-3 py-2.5 flex items-center justify-between gap-2 shadow-2xs"
                >
                  <span className="text-slate-800 font-semibold truncate">{item.label}</span>
                  <span
                    className={`font-mono font-bold tabular-nums whitespace-nowrap ${
                      isShort ? 'text-amber-600' : 'text-emerald-600'
                    }`}
                  >
                    {Math.min(available, item.quota)}/{item.quota}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="rounded-xl border border-[#CBD8EC] bg-white p-3.5 space-y-2 text-xs shadow-2xs">
            <div className="font-bold text-slate-900">Aturan Penilaian (Benar / Salah / Kosong)</div>
            <div className="grid grid-cols-3 gap-2 font-mono text-[11px] tabular-nums">
              {Object.entries(OFFICIAL_SCORING_RULES).map(([tier, rule]) => (
                <div key={tier} className="rounded-lg border border-[#D4E1F4] bg-[#F1F6FE] p-2 text-center">
                  <div className="text-slate-600 uppercase font-semibold">{tier}</div>
                  <div className="text-slate-900 font-bold mt-0.5">
                    +{rule.correct} / {rule.wrong} / {rule.blank}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mode Cards */}
      <div className="grid gap-5 md:grid-cols-3">
        {[
          {
            id: 'arena_practice' as const,
            title: 'Practice Arena',
            tag: 'Fokus 10 Menit',
            cardStyle: 'border-[#93C5FD] border-t-4 border-t-[#2563EB] bg-white',
            tagStyle: 'text-[#1D4ED8] bg-[#E8F1FF]',
            btnStyle: 'bg-[#2563EB] hover:bg-[#1D4ED8]',
            desc: 'Latihan berbatas waktu 10 menit untuk menguji fokus mata pelajaran pilihan.',
            cta: 'Mulai Practice',
          },
          {
            id: 'mock_exam' as const,
            title: 'Mock Examination',
            tag: 'Ruang Ujian',
            cardStyle: 'border-[#86EFAC] border-t-4 border-t-[#16A34A] bg-white',
            tagStyle: 'text-[#15803D] bg-[#E7F9EE]',
            btnStyle: 'bg-[#16A34A] hover:bg-[#15803D]',
            desc: 'Simulasi ruang ujian komputer lengkap dengan timer, navigator, mark for review, dan evaluasi.',
            cta: 'Mulai Mock Exam',
          },
          {
            id: 'challenge' as const,
            title: 'Challenge Arena',
            tag: 'Sprint 5 Menit',
            cardStyle: 'border-[#FCD34D] border-t-4 border-t-[#D97706] bg-white',
            tagStyle: 'text-[#B45309] bg-[#FEF3DC]',
            btnStyle: 'bg-[#D97706] hover:bg-[#B45309]',
            desc: 'Tantangan kecepatan 5 menit. Rekor pribadi terbaik: ' + state.profile.personalBestChallenge + '%',
            cta: 'Mulai Challenge',
          },
        ].map((m) => (
          <div
            key={m.id}
            className={`flex flex-col justify-between rounded-2xl border p-6 space-y-5 shadow-xs hover:shadow-md transition-all ${m.cardStyle}`}
          >
            <div className="space-y-2">
              <span className={`inline-block rounded-lg px-2.5 py-1 text-[11px] font-bold ${m.tagStyle}`}>
                {m.tag}
              </span>
              <h3 className="text-xl font-extrabold text-slate-900">{m.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{m.desc}</p>
            </div>
            <button
              type="button"
              onClick={() => startSession(m.id)}
              className={`w-full rounded-xl py-2.5 text-xs font-bold text-white transition-colors shadow-xs ${m.btnStyle}`}
            >
              {m.cta}
            </button>
          </div>
        ))}
      </div>

      {/* Configuration */}
      <div className="overflow-hidden rounded-2xl border border-[#CBD8EC] bg-white shadow-xs">
        <div className="border-b border-[#D5E3F7] bg-[#EEF4FD] px-6 py-4">
          <h3 className="text-lg font-extrabold text-slate-900">Konfigurasi Simulasi</h3>
        </div>
        <div className="p-6 space-y-5">
        <div className="flex flex-wrap gap-2">
          {WORLDS.map((w) => {
            const active = selectedWorlds.includes(w.id);
            return (
              <button
                key={w.id}
                type="button"
                onClick={() => toggleWorld(w.id)}
                className={`rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'border-transparent shadow-xs'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
                style={active ? { backgroundColor: w.color, color: '#FFFFFF' } : undefined}
              >
                {w.shortLabel}
              </button>
            );
          })}
        </div>
        <div className="grid gap-5 sm:grid-cols-2 max-w-lg text-xs">
          <label className="flex flex-col gap-2 text-slate-600 font-semibold">
            <span>
              Jumlah Soal: <span className="font-mono text-slate-900">{questionCount}</span>
            </span>
            <input
              type="range"
              min={5}
              max={25}
              step={1}
              value={questionCount}
              onChange={(e) => setQuestionCount(Number(e.target.value))}
              className="accent-[#2563EB]"
            />
          </label>
          <label className="flex flex-col gap-2 text-slate-600 font-semibold">
            <span>
              Durasi Mock Exam: <span className="font-mono text-slate-900">{durationMinutes} mnt</span>
            </span>
            <input
              type="range"
              min={5}
              max={60}
              step={5}
              value={durationMinutes}
              onChange={(e) => setDurationMinutes(Number(e.target.value))}
              className="accent-[#2563EB]"
            />
          </label>
        </div>
        </div>
      </div>

      {/* History */}
      {state.examAttempts.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-xs">
          <div className="flex items-center gap-2 text-base font-extrabold text-slate-900">
            <Award className="h-4 w-4 text-amber-500" />
            Riwayat Simulasi
          </div>
          <div className="divide-y divide-slate-100 text-xs">
            {state.examAttempts.slice(0, 6).map((ex) => (
              <div key={ex.id} className="flex items-center justify-between py-3">
                <div>
                  <span className="font-bold text-slate-900">{ex.title}</span>
                  <span className="ml-2 text-slate-500">
                    · {ex.correctCount}/{ex.totalQuestions} benar · {formatTimerMMSS(ex.elapsedSeconds)}
                  </span>
                </div>
                <span className="font-mono font-bold text-slate-900 tabular-nums">{ex.accuracy}%</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
