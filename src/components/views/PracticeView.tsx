import { useMemo, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import type { AcademyState, Difficulty, ErrorCategory, WorldId } from '../../types/academy';
import { WORLDS, WORLD_MAP } from '../../data/worlds';
import { ALL_QUESTIONS, getTopicById } from '../../data/curriculum';
import { isTopicDueForReview } from '../../lib/mastery';
import { QuestionCard } from '../QuestionCard';

interface PracticeViewProps {
  state: AcademyState;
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

export function PracticeView({ state, onRecordAttempt }: PracticeViewProps) {
  const [worldFilter, setWorldFilter] = useState<'all' | 'due' | WorldId>('all');
  const [diffFilter, setDiffFilter] = useState<'all' | Difficulty>('all');
  const [idx, setIdx] = useState(0);
  const [sessionStats, setSessionStats] = useState({ total: 0, correct: 0 });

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
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Practice Center</h2>
          <p className="text-sm text-slate-600">
            Latihan lintas format (pilihan ganda, numerik, isian, multi-pilih, bacaan, dan interpretasi grafik) dengan feedback diagnostik langsung.
          </p>
        </div>
        <div className="text-xs font-mono tabular-nums text-slate-600">
          Sesi ini: <strong>{sessionStats.correct}/{sessionStats.total}</strong> benar
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              setWorldFilter('all');
              setIdx(0);
            }}
            className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
              worldFilter === 'all' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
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
            className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
              worldFilter === 'due' ? 'bg-amber-700 text-white' : 'bg-amber-50 text-amber-800 hover:bg-amber-100'
            }`}
          >
            Review Ulang
          </button>
          {WORLDS.map((w) => (
            <button
              key={w.id}
              type="button"
              onClick={() => {
                setWorldFilter(w.id);
                setIdx(0);
              }}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
                worldFilter === w.id ? 'text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
              style={worldFilter === w.id ? { backgroundColor: w.color } : undefined}
            >
              {w.shortLabel}
            </button>
          ))}
        </div>

        <select
          aria-label="Filter tingkat kesulitan"
          value={diffFilter}
          onChange={(e) => {
            setDiffFilter(e.target.value as 'all' | Difficulty);
            setIdx(0);
          }}
          className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-700"
        >
          <option value="all">Semua Kesulitan</option>
          <option value="easy">Dasar</option>
          <option value="medium">Menengah</option>
          <option value="hard">Sulit</option>
        </select>
      </div>

      {!activeQ ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center space-y-3">
          <p className="text-sm text-slate-700">
            {worldFilter === 'due'
              ? 'Tidak ada soal pada antrean review ulang saat ini. Bagus!'
              : 'Tidak ada soal yang cocok dengan kombinasi filter ini.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setWorldFilter('all');
              setDiffFilter('all');
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Tampilkan Semua Soal
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>
              {world?.name} · {topic?.title}
            </span>
            <span className="font-mono tabular-nums">
              Soal {safeIdx + 1} / {filteredQuestions.length}
            </span>
          </div>
          <QuestionCard
            key={`${activeQ.id}-${safeIdx}`}
            question={activeQ}
            accentColor={world?.color ?? '#1D4ED8'}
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
