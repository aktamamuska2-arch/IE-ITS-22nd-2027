import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Eye,
  Play,
  RotateCcw,
  Star,
  Swords,
} from 'lucide-react';
import type {
  AcademyState,
  EnglishStrand,
  ErrorCategory,
  Topic,
  WorldId,
} from '../../types/academy';
import { WORLDS, WORLD_MAP } from '../../data/worlds';
import { getTopicsByWorld } from '../../data/curriculum';
import { MASTERY_LABELS, isTopicDueForReview, normalizeCheckpointThreshold } from '../../lib/mastery';
import { ENGLISH_STRAND_META } from '../../lib/englishEval';
import { TopicVisualizer } from '../visualizations/TopicVisualizer';
import { ReadingMissionPanel } from './ReadingMissionPanel';

interface WorldsViewProps {
  state: AcademyState;
  selectedWorldId: WorldId | null;
  onSelectWorld: (id: WorldId | null) => void;
  onOpenLesson: (worldId: WorldId, topicId: string, lessonId: string) => void;
  onOpenArena?: () => void;
  onRecordAttempt?: (payload: {
    questionId: string;
    topicId: string;
    worldId: WorldId;
    correct: boolean;
    responseTimeMs: number;
    errorCategory?: ErrorCategory;
    source?: 'lesson' | 'practice';
  }) => void;
}

const WORLD_SYMBOLS: Record<WorldId, string> = {
  math: '∑',
  physics: 'F=ma',
  stats: 'σ²',
  language: 'Aa',
  economics: '⚖',
  industrial: '⚙',
};

const NODE_OFFSETS = [0, 56, 0, -56];

export function WorldsView({
  state,
  selectedWorldId,
  onSelectWorld,
  onOpenLesson,
  onOpenArena,
  onRecordAttempt,
}: WorldsViewProps) {
  const [labPreviewTopic, setLabPreviewTopic] = useState<Topic | null>(null);
  const [englishStrandFilter, setEnglishStrandFilter] = useState<'all' | EnglishStrand>('all');
  const [showReadingMissions, setShowReadingMissions] = useState(true);
  const [bannerImgFailed, setBannerImgFailed] = useState(false);
  const quickLabRef = useRef<HTMLDivElement | null>(null);

  const activeWorldId: WorldId = selectedWorldId ?? 'math';
  const world = WORLD_MAP[activeWorldId];
  const topics = getTopicsByWorld(activeWorldId);
  const visibleTopics =
    activeWorldId === 'language' && englishStrandFilter !== 'all'
      ? topics.filter((t) => t.strand === englishStrandFilter)
      : topics;

  useEffect(() => {
    if (labPreviewTopic && quickLabRef.current) {
      quickLabRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [labPreviewTopic]);

  const totalLessonsAll = WORLDS.reduce(
    (sum, w) =>
      sum + getTopicsByWorld(w.id).reduce((acc, t) => acc + t.lessons.length, 0),
    0
  );

  const worldTotalLessons = topics.reduce((s, t) => s + t.lessons.length, 0);
  const worldCompletedLessons = topics.reduce(
    (s, t) => s + (state.mastery[t.id]?.lessonsCompleted.length ?? 0),
    0
  );
  const worldPct =
    worldTotalLessons > 0
      ? Math.round((worldCompletedLessons / worldTotalLessons) * 100)
      : 0;

  return (
    <div className="space-y-6">
      {/* Top Illustrated Learning Path Banner (Screenshot 2) */}
      <section className="relative overflow-hidden rounded-2xl border border-slate-200 bg-[#0F2D4A] shadow-[0_8px_24px_rgba(15,23,42,0.08)]">
        {!bannerImgFailed && (
          <img
            src="/src/assets/images/banner_learning_path_1798470823367.jpg"
            alt="Peta jalur belajar interaktif IE ITS Academy"
            referrerPolicy="no-referrer"
            onError={() => setBannerImgFailed(true)}
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B2239]/90 via-[#0E3152]/75 to-[#0E3152]/30" />

        <div className="relative flex flex-col gap-5 p-6 sm:p-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2 max-w-xl">
            <div className="text-xs font-bold text-amber-300">
              6 Dunia · 65 Topik · Bebas pilih urutan sesukamu
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Jalur belajar
            </h1>
            <p className="text-sm text-slate-100/90 leading-relaxed">
              {totalLessonsAll} micro-lesson visual dari Matematika, Fisika, Statistika, Ekonomi, Bahasa Inggris, hingga PTSI siap dimainkan kapan saja.
            </p>
          </div>
          {onOpenArena && (
            <button
              type="button"
              onClick={onOpenArena}
              className="inline-flex items-center gap-2 rounded-xl bg-white hover:bg-slate-50 px-5 py-2.5 text-sm font-bold text-slate-900 shadow-sm transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
            >
              <Swords className="h-4 w-4 text-[#2563EB]" />
              Competitive Arena
            </button>
          )}
        </div>
      </section>

      {/* 6-World Interactive Switcher Grid (Screenshot 2 colored stage tiles) */}
      <section aria-label="Pilih Dunia Pembelajaran">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {WORLDS.map((w, idx) => {
            const isSelected = w.id === activeWorldId;
            const wTopics = getTopicsByWorld(w.id);
            const wTotal = wTopics.reduce((s, t) => s + t.lessons.length, 0);
            const wDone = wTopics.reduce(
              (s, t) => s + (state.mastery[t.id]?.lessonsCompleted.length ?? 0),
              0
            );
            return (
              <button
                key={w.id}
                type="button"
                onClick={() => {
                  setLabPreviewTopic(null);
                  onSelectWorld(w.id);
                }}
                style={
                  isSelected
                    ? { backgroundColor: w.color, borderColor: w.color }
                    : undefined
                }
                className={`rounded-2xl border p-3.5 text-left transition-all ${
                  isSelected
                    ? 'text-white shadow-md -translate-y-0.5'
                    : `${w.accentBg} ${w.accentBorder} hover:-translate-y-0.5 hover:shadow-sm`
                }`}
              >
                <div className="flex items-center justify-between gap-1 text-[11px] font-semibold">
                  <span className={isSelected ? 'text-white/90' : w.accentText}>
                    Dunia {idx + 1}
                  </span>
                  <span
                    className={`font-mono font-bold ${
                      isSelected ? 'text-white' : w.accentText
                    }`}
                  >
                    {WORLD_SYMBOLS[w.id]}
                  </span>
                </div>
                <div
                  className={`mt-1 font-display text-sm font-bold truncate ${
                    isSelected ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  {w.shortLabel}
                </div>
                <div
                  className={`mt-1 font-mono text-[11px] tabular-nums ${
                    isSelected ? 'text-white/90' : 'text-slate-700 font-medium'
                  }`}
                >
                  {wDone}/{wTotal} lesson
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active World Solid Color Banner Card (Screenshot 2 "Tahap 1 dari 10" card) */}
      <section
        className="rounded-2xl p-6 sm:p-7 text-white shadow-md relative overflow-hidden"
        style={{ backgroundColor: world.color }}
      >
        <div className="flex items-center justify-between gap-6">
          <div className="space-y-3 flex-1 min-w-0">
            <div className="text-xs font-semibold text-white/85">
              {world.shortLabel} · {topics.length} topik · {world.visualCharacter}
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              {world.name}
            </h2>
            <p className="text-xs sm:text-sm text-white/90 max-w-2xl leading-relaxed">
              {world.description}
            </p>
            <div className="flex items-center gap-4 pt-1 max-w-md">
              <div className="h-2.5 flex-1 rounded-full bg-white/25 overflow-hidden">
                <div
                  className="h-full rounded-full bg-white transition-all"
                  style={{
                    width: `${Math.max(worldPct, worldCompletedLessons > 0 ? 5 : 0)}%`,
                  }}
                />
              </div>
              <span className="font-mono text-xs font-bold tabular-nums text-white">
                {worldPct}%
              </span>
            </div>
          </div>

          <div className="hidden sm:flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-white/25 bg-white/15 font-display text-2xl font-extrabold text-white">
            {WORLD_SYMBOLS[world.id]}
          </div>
        </div>
      </section>

      {/* Optional Guidebook Scope Clarification */}
      {activeWorldId === 'math' && (
        <p className="rounded-xl border border-[#BFDBFE] bg-[#EDF4FF] px-4 py-2.5 text-xs text-slate-700 leading-relaxed">
          Cakupan 16 topik sesuai <strong className="text-slate-900">Guidebook IE 101 22nd Edition (hlm. 15)</strong>. Skema skor Preliminary hlm. 8: Easy +3/−1, Medium +5/−3, Hard +7/−5.
        </p>
      )}
      {activeWorldId === 'physics' && (
        <p className="rounded-xl border border-[#5EEAD4] bg-[#E6FAF7] px-4 py-2.5 text-xs text-slate-700 leading-relaxed">
          Cakupan 10 topik sesuai kisi-kisi <strong className="text-slate-900">Guidebook IE 101 22nd Edition (hlm. 15–16)</strong> dengan validasi fisika SI standar internasional.
        </p>
      )}
      {activeWorldId === 'stats' && (
        <p className="rounded-xl border border-[#C4B5FD] bg-[#EFEAFF] px-4 py-2.5 text-xs text-slate-700 leading-relaxed">
          Materi dan konvensi kuartil/peluang terverifikasi terhadap <strong className="text-slate-900">Guidebook IE 101 22nd Edition (hlm. 116–156)</strong>.
        </p>
      )}
      {activeWorldId === 'language' && (
        <div className="space-y-4">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/80 px-4 py-3 text-xs text-slate-700 leading-relaxed flex flex-wrap items-center justify-between gap-3">
            <div>
              Cakupan 9 topik sesuai <strong className="text-slate-900">Guidebook IE 101 22nd Edition (hlm. 16–17)</strong>. Materi bacaan, contoh, dan soal disusun secara pedagogis untuk latihan IE Games (15 soal Preliminary tanpa pembagian kuota per topik).
            </div>
            <button
              type="button"
              onClick={() => setShowReadingMissions((v) => !v)}
              className="rounded-lg border border-emerald-300 bg-white px-3 py-1.5 text-xs font-bold text-emerald-800 hover:bg-emerald-50 whitespace-nowrap"
            >
              {showReadingMissions ? 'Sembunyikan Reading Missions' : 'Buka Reading Missions (5 Teks)'}
            </button>
          </div>

          {showReadingMissions && (
            <ReadingMissionPanel
              onRecordAttempt={onRecordAttempt}
              onOpenTopicLesson={(topicId) => {
                const target = topics.find((t) => t.id === topicId);
                if (target?.lessons[0]) {
                  onOpenLesson('language', target.id, target.lessons[0].id);
                }
              }}
            />
          )}

          {/* 3 Learning Strands Filter */}
          <div className="rounded-2xl border border-[#CBD8EC] bg-white p-4 space-y-3 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
                3 Learning Strands · 9 Topik Resmi Bahasa Inggris
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setEnglishStrandFilter('all')}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    englishStrandFilter === 'all'
                      ? 'border-[#0D9488] bg-[#0D9488] text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  Semua 9 Topik
                </button>
                {(Object.keys(ENGLISH_STRAND_META) as EnglishStrand[]).map((strandId) => {
                  const meta = ENGLISH_STRAND_META[strandId];
                  const active = englishStrandFilter === strandId;
                  return (
                    <button
                      key={strandId}
                      type="button"
                      onClick={() => setEnglishStrandFilter(strandId)}
                      className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                        active
                          ? 'border-[#0D9488] bg-[#0D9488] text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {meta.label} ({meta.topicIds.length})
                    </button>
                  );
                })}
              </div>
            </div>
            {englishStrandFilter !== 'all' && (
              <p className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-700">
                <strong className="text-slate-900">
                  {ENGLISH_STRAND_META[englishStrandFilter].englishTitle}:
                </strong>{' '}
                {ENGLISH_STRAND_META[englishStrandFilter].description}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Inline Interactive Visual Lab Drawer when clicked */}
      {labPreviewTopic && (
        <div ref={quickLabRef} className="scroll-mt-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2 px-1">
            <div className="text-sm font-bold text-slate-900">
              Laboratorium Visual: {labPreviewTopic.title}
            </div>
            <button
              type="button"
              onClick={() => setLabPreviewTopic(null)}
              className="whitespace-nowrap shrink-0 text-xs font-semibold text-[#2563EB] hover:underline"
            >
              Tutup Lab
            </button>
          </div>
          <TopicVisualizer topic={labPreviewTopic} />
        </div>
      )}

      {/* Topic Units with Winding Interactive Lesson Nodes (Screenshot 3!) */}
      <div className="space-y-6">
        {visibleTopics.map((topic) => {
          const m = state.mastery[topic.id];
          const completedIds = m?.lessonsCompleted ?? [];
          const completedCount = completedIds.length;
          const totalCount = topic.lessons.length;
          const topicPct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
          const isDue = m ? isTopicDueForReview(m) : false;
          const nextLesson =
            topic.lessons.find((l) => !completedIds.includes(l.id)) ?? topic.lessons[0];

          return (
            <section
              key={topic.id}
              className="rounded-2xl border border-[#CBD8EC] bg-white overflow-hidden shadow-[0_4px_14px_rgba(15,23,42,0.05)]"
            >
              {/* Unit Card Header (Screenshot 3 top bar) */}
              <div className="p-5 sm:p-6 border-b border-[#D5E3F7] bg-gradient-to-r from-[#F6F9FF] via-white to-white space-y-4">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white font-display text-base font-bold shadow-xs"
                      style={{ backgroundColor: world.color }}
                    >
                      {topic.order}
                    </div>
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-bold" style={{ color: world.color }}>
                          {topic.unitName}
                        </span>
                        {topic.strand && ENGLISH_STRAND_META[topic.strand] && (
                          <>
                            <span className="text-slate-300" aria-hidden="true">·</span>
                            <span
                              className={`rounded-md border px-2 py-0.5 text-[10px] font-bold ${
                                ENGLISH_STRAND_META[topic.strand].badgeClass
                              }`}
                            >
                              {ENGLISH_STRAND_META[topic.strand].englishTitle}
                            </span>
                          </>
                        )}
                        <span className="text-slate-300" aria-hidden="true">·</span>
                        <span className="font-semibold text-slate-600">
                          {MASTERY_LABELS[m?.status ?? 'not_started']}
                        </span>
                        <span className="text-slate-300" aria-hidden="true">·</span>
                        <span className="font-mono text-slate-500 tabular-nums">
                          ~{topic.estimatedMinutes} mnt
                        </span>
                        {isDue && (
                          <>
                            <span className="text-slate-300" aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1 font-semibold text-amber-700">
                              <RotateCcw className="h-3 w-3" />
                              Perlu Review
                            </span>
                          </>
                        )}
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                        {topic.order}. {topic.title}
                      </h3>
                      <p className="text-xs text-slate-500 leading-relaxed max-w-2xl">
                        {topic.summary}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <div className="flex items-center gap-1 mr-1" aria-label={`Bintang ${m?.stars ?? 0} dari 3`}>
                      {[1, 2, 3].map((s) => (
                        <Star
                          key={s}
                          className={`h-4 w-4 ${
                            s <= (m?.stars ?? 0)
                              ? 'fill-amber-400 text-amber-500'
                              : 'text-slate-200'
                          }`}
                        />
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => setLabPreviewTopic(topic)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors whitespace-nowrap"
                    >
                      <Eye className="h-3.5 w-3.5 text-slate-500" />
                      Lihat Visual Lab
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenLesson(world.id, topic.id, nextLesson.id)}
                      style={{ backgroundColor: world.color }}
                      className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-white shadow-xs hover:opacity-90 transition-opacity whitespace-nowrap"
                    >
                      <Play className="h-3.5 w-3.5" />
                      {completedCount > 0 ? 'Lanjutkan' : 'Mulai'}
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="h-2 flex-1 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${Math.max(topicPct, completedCount > 0 ? 6 : 0)}%`,
                        backgroundColor: completedCount >= totalCount ? '#16A34A' : world.color,
                      }}
                    />
                  </div>
                  <span className="font-mono text-xs font-bold text-[#2563EB] tabular-nums whitespace-nowrap">
                    {completedCount}/{totalCount} selesai
                  </span>
                </div>
              </div>

              {/* Winding Circular Node Path (Screenshot 3!) */}
              <div className="relative bg-[#EAF1FC] bg-[radial-gradient(#C2D3EB_1.2px,transparent_1.2px)] [background-size:20px_20px] py-7 px-4 sm:px-8">
                <div className="mx-auto max-w-md space-y-6 relative">
                  {topic.lessons.map((lesson, idx) => {
                    const done = completedIds.includes(lesson.id);
                    const isNext = !done && lesson.id === nextLesson.id;
                    const offset = NODE_OFFSETS[idx % NODE_OFFSETS.length];
                    const nextOffset = NODE_OFFSETS[(idx + 1) % NODE_OFFSETS.length];
                    const labelOnRight = offset <= 0;
                    const hasNext = idx < topic.lessons.length - 1;

                    return (
                      <div key={lesson.id} className="relative flex items-center justify-center min-h-[68px]">
                        {/* Dashed Curved Track to Next Node */}
                        {hasNext && (
                          <svg
                            className="pointer-events-none absolute top-[34px] left-1/2 -translate-x-1/2 w-[180px] h-[92px] overflow-visible"
                            viewBox="-90 0 180 92"
                            aria-hidden="true"
                          >
                            <path
                              d={`M ${offset} 0 C ${offset} 46, ${nextOffset} 46, ${nextOffset} 92`}
                              fill="none"
                              stroke={done ? '#16A34A' : '#94B0D8'}
                              strokeWidth="5"
                              strokeDasharray="6 6"
                              strokeLinecap="round"
                            />
                          </svg>
                        )}

                        <div
                          className="relative z-10 flex items-center"
                          style={{ transform: `translateX(${offset}px)` }}
                        >
                          <button
                            type="button"
                            onClick={() => onOpenLesson(world.id, topic.id, lesson.id)}
                            aria-label={`${lesson.order}. ${lesson.title}`}
                            className={`group relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-[3px] font-display text-base font-extrabold transition-transform hover:scale-105 ${
                              done
                                ? 'bg-[#16A34A] border-[#15803D] text-white shadow-sm'
                                : isNext
                                ? 'bg-white text-slate-900 shadow-[0_0_0_6px_rgba(37,99,235,0.12)]'
                                : 'bg-white border-slate-300 text-slate-700 hover:border-slate-400 shadow-xs'
                            }`}
                            style={
                              isNext && !done
                                ? { borderColor: world.color, color: world.color }
                                : undefined
                            }
                          >
                            {done ? <Check className="h-6 w-6 stroke-[2.75]" /> : idx + 1}
                          </button>

                          {/* Lesson Label Positioned Cleanly Left or Right of Circle */}
                          <button
                            type="button"
                            onClick={() => onOpenLesson(world.id, topic.id, lesson.id)}
                            className={`absolute top-1/2 -translate-y-1/2 w-[150px] sm:w-[210px] text-left group ${
                              labelOnRight
                                ? 'left-full ml-4 text-left'
                                : 'right-full mr-4 text-right'
                            }`}
                          >
                            <div className="text-[11px] font-semibold text-slate-600">
                              {lesson.kind === 'checkpoint'
                                ? `Ujian Checkpoint (≥${Math.round(
                                    normalizeCheckpointThreshold(lesson.checkpointPassThreshold) * 100
                                  )}%)`
                                : lesson.kind === 'concept'
                                ? 'Konsep'
                                : 'Latihan'}{' '}
                              · +{lesson.xpReward} XP
                            </div>
                            <div className="text-xs sm:text-sm font-bold text-slate-800 group-hover:text-[#2563EB] transition-colors leading-snug">
                              {lesson.title}
                            </div>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
