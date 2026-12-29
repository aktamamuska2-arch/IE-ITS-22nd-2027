import { useEffect, useMemo, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import type { AcademyState, Difficulty, ErrorCategory, WorldId } from '../../types/academy';
import { WORLDS, WORLD_MAP } from '../../data/worlds';
import { ALL_QUESTIONS, getTopicById } from '../../data/curriculum';
import { isTopicDueForReview } from '../../lib/mastery';
import { QuestionCard } from '../QuestionCard';

interface PracticeViewProps {
  state: AcademyState;
  preset?: {
    filter: 'all' | 'due' | WorldId;
    countHint?: number;
    nonce: number;
  } | null;
  onRecordAttempt: (payload: {
    questionId: string;
    topicId: string;
    worldId: WorldId;
    correct: boolean;
    responseTimeMs: number;
    errorCategory?: ErrorCategory;
    source: 'practice';
  }) => void;
}

export function PracticeView({ state, preset, onRecordAttempt }: PracticeViewProps) {
  const [worldFilter, setWorldFilter] = useState<'all' | 'due' | WorldId>(preset?.filter ?? 'all');
  const [diffFilter, setDiffFilter] = useState<'all' | Difficulty>('all');
  const [idx, setIdx] = useState(0);
  const [sessionStats, setSessionStats] = useState({ total: 0, correct: 0 });
  const [targetCount, setTargetCount] = useState<number | null>(preset?.countHint ?? null);

  useEffect(() => {
    if (!preset) return;
    setWorldFilter(preset.filter);
    setDiffFilter('all');
    setIdx(0);
    setSessionStats({ total: 0, correct: 0 });
    setTargetCount(preset.countHint ?? null);
  }, [preset]);

  const filteredQuestions = useMemo(() => {
    return ALL_QUESTIONS.filter((q) => {
      if (worldFilter === 'due') {
        const m = state.mastery[q.topicId];
        if (!m || !isTopicDueForReview(m)) return false;
      } else if (worldFilter !== 'all' && q.worldId !== worldFilter) {
        return false;
      }
      if (diffFilter !== 'all' && q.difficulty !== diffFilter) return false;
      return true;
    });
  }, [worldFilter, diffFilter, state.mastery]);

  const safeIdx = filteredQuestions.length > 0 ? idx % filteredQuestions.length : 0;
  const activeQ = filteredQuestions[safeIdx];
  const topic = activeQ ? getTopicById(activeQ.topicId) : undefined;
  const world = activeQ ? WORLD_MAP[activeQ.worldId] : undefined;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 rounded-2xl border border-[#BFDBFE] bg-gradient-to-r from-[#EAF2FF] via-[#F2F6FF] to-[#ECFDF5] p-5 sm:p-6 shadow-xs">
        <div className="space-y-1.5">
          <div className="text-xs font-bold text-[#1D4ED8]">Bank Soal &amp; Diagnostik Langsung</div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">Latihan Fokus</h2>
          <p className="text-sm text-slate-700 max-w-2xl">
            Latihan lintas format (pilihan ganda, numerik, isian, multi-pilih, bacaan, dan grafik) dengan diagnostik langsung.
          </p>
        </div>
        <div className="rounded-xl border border-[#93C5FD] bg-white px-4 py-2 text-xs font-mono tabular-nums text-slate-700 shadow-xs space-y-0.5">
          <div>
            Sesi ini: <strong className="text-[#1D4ED8]">{sessionStats.correct}/{sessionStats.total}</strong> benar
          </div>
          {targetCount !== null && (
            <div className="text-[11px] font-semibold text-emerald-700">
              Target Latihan Ringan: {Math.min(sessionStats.total, targetCount)}/{targetCount} soal
            </div>
          )}
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#C5D5EC] bg-[#EEF3FB] p-3.5 shadow-xs">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              setWorldFilter('all');
              setIdx(0);
            }}
            className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              worldFilter === 'all'
                ? 'bg-[#2563EB] text-white shadow-xs'
                : 'border border-[#CBD8EC] bg-white text-slate-700 hover:bg-[#F7FAFE] hover:text-slate-900'
            }`}
          >
            Semua ({ALL_QUESTIONS.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setWorldFilter('due');
              setIdx(0);
            }}
            className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              worldFilter === 'due'
                ? 'bg-amber-500 text-white shadow-xs'
                : 'bg-[#FEF3C7] text-amber-900 border border-[#FCD34D] hover:bg-amber-200/70'
            }`}
          >
            Review Ulang
          </button>
          {WORLDS.map((w) => {
            const active = worldFilter === w.id;
            return (
              <button
                key={w.id}
                type="button"
                onClick={() => {
                  setWorldFilter(w.id);
                  setIdx(0);
                }}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  active
                    ? 'shadow-xs'
                    : 'border border-[#CBD8EC] bg-white text-slate-700 hover:bg-[#F7FAFE] hover:text-slate-900'
                }`}
                style={active ? { backgroundColor: w.color, color: '#FFFFFF' } : undefined}
              >
                {w.shortLabel}
              </button>
            );
          })}
        </div>

        <select
          aria-label="Filter tingkat kesulitan"
          value={diffFilter}
          onChange={(e) => {
            setDiffFilter(e.target.value as 'all' | Difficulty);
            setIdx(0);
          }}
          className="rounded-xl border border-[#CBD8EC] bg-white px-3 py-1.5 text-xs font-medium text-slate-800 focus:border-[#2563EB] focus:outline-none"
        >
          <option value="all">Semua Kesulitan</option>
          <option value="easy">Dasar</option>
          <option value="medium">Menengah</option>
          <option value="hard">Sulit</option>
          <option value="advanced">Lanjut</option>
        </select>
      </div>

      {!activeQ ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center space-y-4 shadow-xs">
          <p className="text-sm text-slate-600">
            {worldFilter === 'due'
              ? 'Tidak ada soal pada antrean review ulang saat ini.'
              : 'Tidak ada soal yang cocok dengan kombinasi filter ini.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setWorldFilter('all');
              setDiffFilter('all');
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#16A34A] px-4 py-2 text-xs font-bold text-white hover:bg-[#15803D] shadow-xs"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Tampilkan Semua Soal
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-500 px-1">
            <span className="font-medium text-slate-700">
              {world?.name} · {topic?.title}
            </span>
            <span className="font-mono font-semibold tabular-nums text-slate-800">
              Soal {safeIdx + 1} / {filteredQuestions.length}
            </span>
          </div>
          <QuestionCard
            key={`${activeQ.id}-${safeIdx}`}
            question={activeQ}
            accentColor={world?.color ?? '#2563EB'}
            showNextButton
            nextLabel="Soal Berikutnya"
            onAnswered={(res) => {
              setSessionStats((prev) => ({
                total: prev.total + 1,
                correct: prev.correct + (res.correct ? 1 : 0),
              }));
              onRecordAttempt({
                questionId: res.questionId,
                topicId: activeQ.topicId,
                worldId: activeQ.worldId,
                correct: res.correct,
                responseTimeMs: res.responseTimeMs,
                errorCategory: res.errorCategory,
                source: 'practice',
              });
            }}
            onNext={() => setIdx((i) => i + 1)}
          />
        </div>
      )}
    </div>
  );
}
