import { useEffect, useState } from 'react';
import { Award, CheckCircle2, Clock, Flag, ShieldAlert } from 'lucide-react';
import type {
  AcademyState,
  Difficulty,
  ErrorCategory,
  ExamAttempt,
  Question,
  WorldId,
} from '../../types/academy';
import { WORLDS, WORLD_MAP } from '../../data/worlds';
import { ALL_QUESTIONS } from '../../data/curriculum';
import { formatTimerMMSS } from '../../lib/date';
import { ERROR_CATEGORY_LABELS } from '../../lib/mastery';
import { QuestionCard } from '../QuestionCard';

interface ArenaViewProps {
  state: AcademyState;
  onSaveExamAttempt: (exam: ExamAttempt) => void;
}

type ArenaMode = 'lobby' | 'running' | 'review';

export function ArenaView({ state, onSaveExamAttempt }: ArenaViewProps) {
  const [view, setView] = useState<ArenaMode>('lobby');
  const [selectedMode, setSelectedMode] = useState<'arena_practice' | 'mock_exam' | 'challenge'>('mock_exam');
  const [selectedWorlds, setSelectedWorlds] = useState<WorldId[]>(WORLDS.map((w) => w.id));
  const [questionCount, setQuestionCount] = useState(12);
  const [durationMinutes, setDurationMinutes] = useState(20);

  // Active exam state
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
    const pool = ALL_QUESTIONS.filter((q) => selectedWorlds.includes(q.worldId));
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    const chosen = shuffled.slice(0, Math.min(questionCount, shuffled.length));
    const limitMin = mode === 'challenge' ? 5 : mode === 'arena_practice' ? 10 : durationMinutes;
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

    const result: ExamAttempt = {
      id: `exam-${completedAt}`,
      mode: selectedMode,
      title:
        selectedMode === 'mock_exam'
          ? 'Simulasi Mock Examination'
          : selectedMode === 'challenge'
          ? 'Speed Challenge'
          : 'Practice Arena',
      startedAt,
      completedAt,
      durationLimitSeconds:
        (selectedMode === 'challenge' ? 5 : selectedMode === 'arena_practice' ? 10 : durationMinutes) *
        60,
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
      <div className="mx-auto max-w-5xl space-y-5">
        {/* Serious Exam Room Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-300 bg-slate-900 px-5 py-3.5 text-white">
          <div className="space-y-0.5">
            <div className="text-[11px] text-slate-400">
              {selectedMode === 'mock_exam' ? 'Simulasi Ujian (Non-Resmi)' : selectedMode === 'challenge' ? 'Challenge Arena' : 'Practice Arena'}
            </div>
            <div className="text-sm font-semibold">
              Soal {currentIdx + 1} dari {examQuestions.length} · Terjawab {answeredTotal}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className={`inline-flex items-center gap-1.5 font-mono text-lg font-bold tabular-nums ${remainingSec < 60 ? 'text-amber-400' : 'text-white'}`}>
              <Clock className="h-4 w-4" />
              {formatTimerMMSS(remainingSec)}
            </div>
            <button
              type="button"
              onClick={() => setShowSubmitConfirm(true)}
              className="rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500 whitespace-nowrap"
            >
              Selesai & Kumpulkan
            </button>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1fr_240px]">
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
                className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 disabled:opacity-40"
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
                className={`inline-flex items-center gap-1.5 rounded-lg border px-4 py-2 text-xs font-medium ${
                  isFlagged
                    ? 'border-amber-500 bg-amber-50 text-amber-900'
                    : 'border-slate-200 bg-white text-slate-700'
                }`}
              >
                <Flag className="h-3.5 w-3.5" />
                {isFlagged ? 'Ditandai Review' : 'Tandai untuk Review'}
              </button>
              <button
                type="button"
                disabled={currentIdx + 1 >= examQuestions.length}
                onClick={() => setCurrentIdx((i) => Math.min(examQuestions.length - 1, i + 1))}
                className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white disabled:opacity-40"
              >
                Berikutnya
              </button>
            </div>
          </div>

          {/* Question Navigator Panel */}
          <aside className="rounded-xl border border-slate-200 bg-white p-4 space-y-3 h-fit">
            <div className="text-xs font-semibold text-slate-800">Navigator Soal</div>
            <div className="grid grid-cols-5 gap-2">
              {examQuestions.map((item, idx) => {
                const isDone = answers[item.id] !== undefined;
                const isFlag = flagged.includes(item.id);
                const isCur = idx === currentIdx;
                let cls = 'bg-slate-100 text-slate-700 border-slate-200';
                if (isFlag) cls = 'bg-amber-100 text-amber-900 border-amber-400';
                else if (isDone) cls = 'bg-blue-50 text-blue-800 border-blue-300';
                if (isCur) cls += ' ring-2 ring-slate-900';
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`Ke soal nomor ${idx + 1}`}
                    onClick={() => setCurrentIdx(idx)}
                    className={`h-9 rounded-md border font-mono text-xs font-semibold ${cls}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
            <div className="border-t border-slate-100 pt-2 text-[11px] text-slate-500 space-y-1">
              <div>Biru: Terjawab</div>
              <div>Kuning: Ditandai Review</div>
              <div>Abu: Belum dijawab</div>
            </div>
          </aside>
        </div>

        {/* Submit Confirmation Dialog */}
        {showSubmitConfirm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
            <div className="w-full max-w-md rounded-xl bg-white p-6 space-y-4 shadow-xl">
              <div className="flex items-center gap-2 text-slate-900 font-bold">
                <ShieldAlert className="h-5 w-5 text-amber-600" />
                <span>Konfirmasi Pengumpulan</span>
              </div>
              <p className="text-sm text-slate-600">
                Anda telah menjawab <strong>{answeredTotal}</strong> dari{' '}
                <strong>{examQuestions.length}</strong> soal.
                {answeredTotal < examQuestions.length && ' Soal yang belum dijawab akan dinilai salah.'}
              </p>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowSubmitConfirm(false)}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-medium text-slate-700"
                >
                  Lanjutkan Mengerjakan
                </button>
                <button
                  type="button"
                  onClick={finalizeExam}
                  className="rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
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
    return (
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-medium text-emerald-700 inline-flex items-center gap-1">
                <CheckCircle2 className="h-4 w-4" />
                Evaluasi Selesai
              </div>
              <h2 className="text-2xl font-bold text-slate-900">{lastResult.title}</h2>
            </div>
            <button
              type="button"
              onClick={() => setView('lobby')}
              className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white"
            >
              Kembali ke Arena
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 border-y border-slate-100 py-4 text-center">
            <div>
              <div className="font-mono text-2xl font-bold text-slate-900 tabular-nums">
                {lastResult.accuracy}%
              </div>
              <div className="text-xs text-slate-500">Akurasi</div>
            </div>
            <div>
              <div className="font-mono text-2xl font-bold text-slate-900 tabular-nums">
                {lastResult.correctCount}/{lastResult.totalQuestions}
              </div>
              <div className="text-xs text-slate-500">Benar</div>
            </div>
            <div>
              <div className="font-mono text-2xl font-bold text-slate-900 tabular-nums">
                {formatTimerMMSS(lastResult.elapsedSeconds)}
              </div>
              <div className="text-xs text-slate-500">Waktu Tempuh</div>
            </div>
            <div>
              <div className="font-mono text-2xl font-bold text-slate-900 tabular-nums">
                {Math.round(lastResult.elapsedSeconds / Math.max(1, lastResult.totalQuestions))}s
              </div>
              <div className="text-xs text-slate-500">Rata-rata / Soal</div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 text-xs">
            <div className="rounded-lg bg-slate-50 p-4 space-y-2">
              <div className="font-semibold text-slate-900">Performa per Mata Pelajaran</div>
              {Object.entries(lastResult.subjectBreakdown)
                .filter(([, v]) => v.total > 0)
                .map(([wId, v]) => (
                  <div key={wId} className="flex justify-between font-mono tabular-nums">
                    <span className="font-sans">{WORLD_MAP[wId as WorldId].shortLabel}</span>
                    <span>
                      {v.correct}/{v.total} ({Math.round((v.correct / v.total) * 100)}%)
                    </span>
                  </div>
                ))}
            </div>
            <div className="rounded-lg bg-slate-50 p-4 space-y-2">
              <div className="font-semibold text-slate-900">Kategori Kesalahan</div>
              {Object.entries(lastResult.errorBreakdown)
                .filter(([, cnt]) => cnt > 0)
                .map(([cat, cnt]) => (
                  <div key={cat} className="flex justify-between font-mono tabular-nums">
                    <span className="font-sans">{ERROR_CATEGORY_LABELS[cat as ErrorCategory]}</span>
                    <span>{cnt} soal</span>
                  </div>
                ))}
              {Object.values(lastResult.errorBreakdown).every((c) => c === 0) && (
                <div className="text-emerald-700">Tidak ada kesalahan pada sesi ini.</div>
              )}
            </div>
          </div>

          {/* Detailed review */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-900">Pembahasan Soal</h3>
            {lastResult.questionIds.map((qId, idx) => {
              const q = ALL_QUESTIONS.find((item) => item.id === qId);
              if (!q) return null;
              const ok = Boolean(correctness[qId]);
              return (
                <div key={qId} className={`rounded-lg border p-4 text-xs space-y-1.5 ${ok ? 'border-emerald-200 bg-emerald-50/40' : 'border-amber-200 bg-amber-50/40'}`}>
                  <div className="font-semibold text-slate-900">
                    {idx + 1}. {ok ? 'Benar' : 'Belum Tepat'} — {q.prompt}
                  </div>
                  <p className="text-slate-700">{q.explanation}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Lobby
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">Competitive Arena</h2>
        <p className="text-sm text-slate-600">
          Simulasi ruang ujian mandiri yang dapat dikonfigurasi. Parameter ujian di sini bersifat latihan fleksibel, bukan klaim format resmi IE ITS.
        </p>
      </div>

      {/* Mode Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        {[
          {
            id: 'arena_practice' as const,
            title: 'Practice Arena',
            desc: 'Latihan berbatas waktu 10 menit untuk menguji fokus mata pelajaran pilihan.',
            cta: 'Mulai Practice',
          },
          {
            id: 'mock_exam' as const,
            title: 'Mock Examination',
            desc: 'Simulasi ruang ujian komputer lengkap dengan timer, navigator, mark for review, dan evaluasi.',
            cta: 'Mulai Mock Exam',
          },
          {
            id: 'challenge' as const,
            title: 'Challenge Arena',
            desc: 'Tantangan kecepatan 5 menit. Rekor pribadi terbaik: ' + state.profile.personalBestChallenge + '%',
            cta: 'Mulai Challenge',
          },
        ].map((m) => (
          <div
            key={m.id}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 space-y-4"
          >
            <div className="space-y-1.5">
              <h3 className="text-base font-bold text-slate-900">{m.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{m.desc}</p>
            </div>
            <button
              type="button"
              onClick={() => startSession(m.id)}
              className="w-full rounded-lg bg-slate-900 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 transition-colors"
            >
              {m.cta}
            </button>
          </div>
        ))}
      </div>

      {/* Configuration */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <h3 className="text-sm font-bold text-slate-900">Konfigurasi Simulasi</h3>
        <div className="flex flex-wrap gap-2">
          {WORLDS.map((w) => {
            const active = selectedWorlds.includes(w.id);
            return (
              <button
                key={w.id}
                type="button"
                onClick={() => toggleWorld(w.id)}
                className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                  active ? 'text-white border-transparent' : 'bg-white border-slate-200 text-slate-600'
                }`}
                style={active ? { backgroundColor: w.color } : undefined}
              >
                {w.shortLabel}
              </button>
            );
          })}
        </div>
        <div className="grid gap-4 sm:grid-cols-2 max-w-lg text-xs">
          <label className="flex flex-col gap-1 text-slate-600 font-medium">
            Jumlah Soal: <span className="font-mono text-slate-900">{questionCount}</span>
            <input
              type="range"
              min={5}
              max={25}
              step={1}
              value={questionCount}
              onChange={(e) => setQuestionCount(Number(e.target.value))}
              className="accent-slate-900"
            />
          </label>
          <label className="flex flex-col gap-1 text-slate-600 font-medium">
            Durasi Mock Exam: <span className="font-mono text-slate-900">{durationMinutes} mnt</span>
            <input
              type="range"
              min={5}
              max={60}
              step={5}
              value={durationMinutes}
              onChange={(e) => setDurationMinutes(Number(e.target.value))}
              className="accent-slate-900"
            />
          </label>
        </div>
      </div>

      {/* History */}
      {state.examAttempts.length > 0 && (
        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <Award className="h-4 w-4 text-blue-700" />
            Riwayat Simulasi
          </div>
          <div className="divide-y divide-slate-100 text-xs">
            {state.examAttempts.slice(0, 6).map((ex) => (
              <div key={ex.id} className="flex items-center justify-between py-2.5">
                <div>
                  <span className="font-semibold text-slate-900">{ex.title}</span>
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
