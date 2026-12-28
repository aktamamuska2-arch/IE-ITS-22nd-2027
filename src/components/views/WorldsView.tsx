import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, CheckCircle2, Eye, Play, RotateCcw, Star } from 'lucide-react';
import type { AcademyState, Topic, WorldId } from '../../types/academy';
import { WORLDS, WORLD_MAP } from '../../data/worlds';
import { getTopicsByWorld } from '../../data/curriculum';
import { MASTERY_LABELS, isTopicDueForReview } from '../../lib/mastery';
import { TopicVisualizer } from '../visualizations/TopicVisualizer';

interface WorldsViewProps {
  state: AcademyState;
  selectedWorldId: WorldId | null;
  onSelectWorld: (id: WorldId | null) => void;
  onOpenLesson: (worldId: WorldId, topicId: string, lessonId: string) => void;
}

export function WorldsView({
  state,
  selectedWorldId,
  onSelectWorld,
  onOpenLesson,
}: WorldsViewProps) {
  const [labPreviewTopic, setLabPreviewTopic] = useState<Topic | null>(null);
  const quickLabRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (labPreviewTopic && quickLabRef.current) {
      quickLabRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [labPreviewTopic]);

  if (!selectedWorldId) {
    return (
      <div className="space-y-6">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Six Worlds</h2>
          <p className="text-sm text-slate-600">
            Pilih satu dari enam dunia pembelajaran untuk membuka Learning Path progresif dan laboratorium visual interaktif (total 65 topik).
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {WORLDS.map((world) => {
            const topics = getTopicsByWorld(world.id);
            const totalLessons = topics.reduce((s, t) => s + t.lessons.length, 0);
            const completedLessons = topics.reduce(
              (s, t) => s + (state.mastery[t.id]?.lessonsCompleted.length ?? 0),
              0
            );
            const avgMastery =
              topics.length > 0
                ? Math.round(
                    topics.reduce((s, t) => s + (state.mastery[t.id]?.score ?? 0), 0) /
                      topics.length
                  )
                : 0;
            const nextTopic =
              topics.find((t) => state.mastery[t.id]?.status !== 'mastered') ?? topics[0];

            return (
              <button
                key={world.id}
                type="button"
                onClick={() => onSelectWorld(world.id)}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-slate-300"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="inline-block h-2.5 w-2.5 rounded-sm"
                      style={{ backgroundColor: world.color }}
                      aria-hidden="true"
                    />
                    <span className="text-xs font-mono tabular-nums text-slate-500">
                      {world.topicCount} topik · {completedLessons}/{totalLessons} lesson
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                      {world.name}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                      {world.tagline}
                    </p>
                  </div>
                  <p className="text-[11px] text-slate-500">{world.visualCharacter}</p>
                </div>

                <div className="mt-5 space-y-2 border-t border-slate-100 pt-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500">Mastery</span>
                    <span className="font-mono tabular-nums font-semibold text-slate-900">
                      {avgMastery}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${Math.max(avgMastery, completedLessons > 0 ? 5 : 0)}%`, backgroundColor: world.color }}
                    />
                  </div>
                  {nextTopic && (
                    <div className="truncate text-[11px] text-slate-500">
                      Berikutnya: <span className="font-medium text-slate-700">{nextTopic.title}</span>
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const world = WORLD_MAP[selectedWorldId];
  const topics = getTopicsByWorld(selectedWorldId);

  // Group topics by unitName preserving unitOrder
  const unitsMap = new Map<string, Topic[]>();
  for (const t of topics) {
    const arr = unitsMap.get(t.unitName) ?? [];
    arr.push(t);
    unitsMap.set(t.unitName, arr);
  }
  const units = Array.from(unitsMap.entries());

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => {
              setLabPreviewTopic(null);
              onSelectWorld(null);
            }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke Six Worlds
          </button>
          <div className="flex items-center gap-3">
            <span
              className="inline-block h-3 w-3 rounded-sm"
              style={{ backgroundColor: world.color }}
              aria-hidden="true"
            />
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">{world.name}</h2>
          </div>
          <p className="text-sm text-slate-600 max-w-2xl">{world.description}</p>
        </div>
      </div>

      {/* Interactive Visual Lab Preview Drawer when selected */}
      {labPreviewTopic && (
        <div ref={quickLabRef} className="scroll-mt-4 space-y-2">
          <div className="flex items-center justify-between gap-2 px-1">
            <div className="text-xs font-semibold text-slate-700">
              Laboratorium Cepat: {labPreviewTopic.title}
            </div>
            <button
              type="button"
              onClick={() => setLabPreviewTopic(null)}
              className="text-xs font-medium text-blue-700 hover:underline"
            >
              Tutup Lab
            </button>
          </div>
          <TopicVisualizer topic={labPreviewTopic} />
        </div>
      )}

      {/* Duolingo-inspired Progression Path grouped by Unit */}
      <div className="space-y-8">
        {units.map(([unitName, unitTopics]) => (
          <section key={unitName} className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <h3 className="text-base font-bold text-slate-900">{unitName}</h3>
              <span className="text-xs text-slate-500 font-mono tabular-nums">
                {unitTopics.length} topik
              </span>
            </div>

            <div className="relative space-y-3 pl-5 sm:pl-8 before:absolute before:left-[9px] sm:before:left-[15px] before:top-4 before:bottom-4 before:w-0.5 before:bg-slate-200">
              {unitTopics.map((topic) => {
                const m = state.mastery[topic.id];
                const completedCount = m?.lessonsCompleted.length ?? 0;
                const totalCount = topic.lessons.length;
                const isDone = completedCount >= totalCount && totalCount > 0;
                const isDue = m ? isTopicDueForReview(m) : false;
                const nextLesson =
                  topic.lessons.find((l) => !m?.lessonsCompleted.includes(l.id)) ??
                  topic.lessons[0];

                return (
                  <div
                    key={topic.id}
                    className="relative flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    {/* Node connector marker */}
                    <span
                      className="absolute -left-[19px] sm:-left-[23px] top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 bg-white text-[10px] font-bold"
                      style={{
                        borderColor: isDone ? '#059669' : completedCount > 0 ? world.color : '#cbd5e1',
                        color: isDone ? '#059669' : completedCount > 0 ? world.color : '#64748b',
                      }}
                      aria-hidden="true"
                    >
                      {isDone ? '✓' : topic.order}
                    </span>

                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-medium text-slate-700">
                          {MASTERY_LABELS[m?.status ?? 'not_started']}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {completedCount}/{totalCount} lesson
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          ~{topic.estimatedMinutes} mnt
                        </span>
                        {isDue && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1 font-semibold text-amber-700">
                              <RotateCcw className="h-3 w-3" />
                              Perlu Review
                            </span>
                          </>
                        )}
                      </div>
                      <h4 className="text-base font-semibold text-slate-900">
                        {topic.order}. {topic.title}
                      </h4>
                      <p className="text-xs text-slate-600 max-w-2xl leading-relaxed">
                        {topic.summary}
                      </p>
                      <div className="flex items-center gap-1 pt-0.5" aria-label={`Bintang penguasaan ${m?.stars ?? 0} dari 3`}>
                        {[1, 2, 3].map((s) => (
                          <Star
                            key={s}
                            className={`h-3.5 w-3.5 ${
                              s <= (m?.stars ?? 0)
                                ? 'fill-amber-400 text-amber-500'
                                : 'text-slate-200'
                            }`}
                          />
                        ))}
                        <span className="ml-2 font-mono text-[11px] tabular-nums text-slate-500">
                          Skor Bukti: {m?.score ?? 0}%
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setLabPreviewTopic(topic)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Lihat Visual Lab
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenLesson(world.id, topic.id, nextLesson.id)}
                        style={{ backgroundColor: world.color }}
                        className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold text-white hover:opacity-95 transition-opacity whitespace-nowrap"
                      >
                        {isDone ? (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Ulangi
                          </>
                        ) : (
                          <>
                            <Play className="h-3.5 w-3.5" />
                            {completedCount > 0 ? 'Lanjutkan' : 'Mulai'}
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
