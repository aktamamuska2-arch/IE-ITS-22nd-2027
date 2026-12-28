import { ArrowRight, Calendar, Clock, Flame, RotateCcw, Trophy } from 'lucide-react';
import type { AcademyState, NavSection, ScheduleItem, WorldId } from '../../types/academy';
import { WORLDS, WORLD_MAP } from '../../data/worlds';
import { ALL_TOPICS, getTopicById, getTopicsByWorld } from '../../data/curriculum';
import { formatDateID, formatDurationMinutes, getDaysUntil, getJakartaDateString } from '../../lib/date';
import { isTopicDueForReview } from '../../lib/mastery';

interface HomeViewProps {
  state: AcademyState;
  onNavigate: (section: NavSection) => void;
  onSelectWorld: (id: WorldId) => void;
  onOpenLesson: (worldId: WorldId, topicId: string, lessonId: string) => void;
  onUpdateScheduleStatus: (id: string, status: ScheduleItem['status']) => void;
}

export function HomeView({
  state,
  onNavigate,
  onSelectWorld,
  onOpenLesson,
  onUpdateScheduleStatus,
}: HomeViewProps) {
  const today = getJakartaDateString();
  const daysLeft = getDaysUntil(state.profile.targetCompetitionDate, today);
  const todaySchedule = state.schedule.filter((s) => s.date === today);
  const unfinishedPast = state.schedule.filter((s) => s.date < today && s.status !== 'done');

  const masteryValues = Object.values(state.mastery);
  const totalStudyMinutes = Math.round(
    masteryValues.reduce((s, m) => s + m.totalStudySeconds, 0) / 60
  );
  const totalLessonsDone = masteryValues.reduce((s, m) => s + m.lessonsCompleted.length, 0);
  const totalQuestions = state.attempts.length;
  const accuracy =
    totalQuestions > 0
      ? Math.round((state.attempts.filter((a) => a.correct).length / totalQuestions) * 100)
      : 0;
  const masteredCount = masteryValues.filter((m) => m.status === 'mastered').length;
  const dueTopics = masteryValues.filter((m) => isTopicDueForReview(m));

  // Suggest next unstarted/in-progress topic if user wants a quick start
  const suggestedTopic =
    (dueTopics[0] && getTopicById(dueTopics[0].topicId)) ??
    ALL_TOPICS.find((t) => state.mastery[t.id]?.lessonsCompleted.length === 0) ??
    ALL_TOPICS[0];

  return (
    <div className="space-y-8">
      {/* Header / Hero Band */}
      <section className="flex flex-col gap-5 rounded-xl border border-slate-200 bg-white p-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-2 max-w-2xl">
          <div className="text-xs font-medium text-slate-500">
            {formatDateID(today)} · Asia/Jakarta · Target 11 Jan 2027
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Selamat datang, {state.profile.name}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Learning-first, Competition-enhanced. Ikuti alur belajar sistematis lintas 6 dunia dan 65 topik dengan visualisasi interaktif sebelum menguji kesiapan di Competitive Arena.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 border-t border-slate-100 pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8 shrink-0">
          <div>
            <div className="font-mono text-3xl font-bold tracking-tight text-blue-700 tabular-nums">
              {daysLeft >= 0 ? daysLeft : 0}
            </div>
            <div className="text-xs text-slate-500">Hari menuju IE ITS</div>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1.5 text-slate-700">
              <Flame className="h-4 w-4 text-amber-600" />
              <span className="font-mono font-semibold tabular-nums">{state.profile.currentStreak}</span>
              <span className="text-slate-500">streak</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-700">
              <Trophy className="h-4 w-4 text-blue-700" />
              <span className="font-mono font-semibold tabular-nums">{state.profile.xp}</span>
              <span className="text-slate-500">XP</span>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Overview KPI Strip */}
      <section className="grid grid-cols-2 gap-3 lg:grid-cols-6">
        {[
          { label: 'Waktu Belajar', val: formatDurationMinutes(totalStudyMinutes) },
          { label: 'Lesson Selesai', val: `${totalLessonsDone}` },
          { label: 'Soal Dikerjakan', val: `${totalQuestions}` },
          { label: 'Akurasi', val: totalQuestions > 0 ? `${accuracy}%` : '—' },
          { label: 'Topik Dikuasai', val: `${masteredCount}/65` },
          { label: 'Perlu Review', val: `${dueTopics.length}` },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3.5"
          >
            <div className="text-[11px] text-slate-500">{kpi.label}</div>
            <div className="mt-1 font-mono text-xl font-bold text-slate-900 tabular-nums">
              {kpi.val}
            </div>
          </div>
        ))}
      </section>

      {/* Today's Learning Journey + Review Suggestion */}
      <section className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-slate-900">Today&apos;s Learning Journey</h3>
              <p className="text-xs text-slate-500">
                Bersumber langsung dari jadwal IE ITS yang Anda atur sendiri.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('settings')}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:underline whitespace-nowrap"
            >
              <Calendar className="h-3.5 w-3.5" />
              Atur Jadwal
            </button>
          </div>

          {todaySchedule.length === 0 ? (
            <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-6 text-center space-y-3">
              <p className="text-sm text-slate-700">
                Belum ada agenda IE ITS yang dimasukkan untuk hari ini.
              </p>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Aplikasi tidak mengarang jadwal belajar Anda secara sepihak. Masukkan jadwal pribadi Anda di menu Settings, atau mulai langsung dari topik rekomendasi.
              </p>
              <div className="flex flex-wrap justify-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('settings')}
                  className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                >
                  Input Jadwal Hari Ini
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenLesson(
                      suggestedTopic.worldId,
                      suggestedTopic.id,
                      suggestedTopic.lessons[0].id
                    )
                  }
                  className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100"
                >
                  Mulai: {suggestedTopic.title}
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-2.5">
              {todaySchedule.map((item) => {
                const world = WORLD_MAP[item.worldId];
                const topic = getTopicById(item.topicId);
                return (
                  <div
                    key={item.id}
                    className="flex flex-col gap-3 rounded-lg border border-slate-200 p-3.5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
                        <span className="font-semibold" style={{ color: world.color }}>
                          {world.shortLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                          <Clock className="h-3 w-3" />
                          {item.durationMinutes} mnt
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          Prioritas {item.priority === 'high' ? 'Tinggi' : item.priority === 'medium' ? 'Sedang' : 'Rendah'}
                        </span>
                      </div>
                      <div className="text-sm font-semibold text-slate-900">
                        {item.lessonTitle}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <select
                        aria-label={`Status ${item.lessonTitle}`}
                        value={item.status}
                        onChange={(e) =>
                          onUpdateScheduleStatus(
                            item.id,
                            e.target.value as ScheduleItem['status']
                          )
                        }
                        className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1.5 text-xs text-slate-700"
                      >
                        <option value="pending">Belum Dimulai</option>
                        <option value="in_progress">Sedang Dikerjakan</option>
                        <option value="done">Selesai</option>
                      </select>
                      {topic && (
                        <button
                          type="button"
                          onClick={() =>
                            onOpenLesson(topic.worldId, topic.id, topic.lessons[0].id)
                          }
                          className="rounded-md bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
                        >
                          Buka
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {unfinishedPast.length > 0 && (
            <div className="border-t border-slate-100 pt-3 text-xs text-amber-800">
              Terdapat <strong>{unfinishedPast.length}</strong> sesi dari hari sebelumnya yang belum ditandai selesai.
            </div>
          )}
        </div>

        {/* Adaptive Recommendation / Spaced Repetition */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <h3 className="text-base font-bold text-slate-900">Saran Adaptif & Review</h3>
            {dueTopics.length > 0 ? (
              <div className="space-y-2">
                <p className="text-xs text-slate-600">
                  Berdasarkan riwayat akurasi dan jeda waktu, topik berikut disarankan untuk diulang (jadwal Anda tidak diubah otomatis):
                </p>
                {dueTopics.slice(0, 3).map((rec) => {
                  const t = getTopicById(rec.topicId);
                  if (!t) return null;
                  return (
                    <button
                      key={rec.topicId}
                      type="button"
                      onClick={() => onOpenLesson(t.worldId, t.id, t.lessons[t.lessons.length - 1].id)}
                      className="flex w-full items-center justify-between rounded-lg border border-amber-200 bg-amber-50/50 px-3 py-2.5 text-left text-xs hover:bg-amber-50"
                    >
                      <span className="font-medium text-slate-900 truncate">{t.title}</span>
                      <RotateCcw className="h-3.5 w-3.5 shrink-0 text-amber-700" />
                    </button>
                  );
                })}
              </div>
            ) : (
              <p className="text-xs text-slate-600 leading-relaxed">
                Belum ada backlog pengulangan mendesak. Mulailah menjelajahi lesson konsep atau coba soal latihan untuk mengaktifkan mesin Spaced Repetition.
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => onNavigate('arena')}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-900 hover:bg-slate-100 transition-colors"
          >
            Masuk Competitive Arena
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </section>

      {/* Six Worlds Quick Navigation */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900">Six Worlds Navigation</h3>
          <button
            type="button"
            onClick={() => onNavigate('worlds')}
            className="text-xs font-medium text-blue-700 hover:underline"
          >
            Lihat Semua Dunia
          </button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {WORLDS.map((w) => {
            const topics = getTopicsByWorld(w.id);
            const done = topics.reduce(
              (s, t) => s + (state.mastery[t.id]?.lessonsCompleted.length ?? 0),
              0
            );
            const total = topics.reduce((s, t) => s + t.lessons.length, 0);
            const pct = Math.round(
              topics.reduce((s, t) => s + (state.mastery[t.id]?.score ?? 0), 0) /
                Math.max(1, topics.length)
            );
            return (
              <button
                key={w.id}
                type="button"
                onClick={() => {
                  onSelectWorld(w.id);
                  onNavigate('worlds');
                }}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 text-left hover:border-slate-300 transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-slate-900">{w.name}</span>
                  <span
                    className="h-2.5 w-2.5 rounded-sm shrink-0"
                    style={{ backgroundColor: w.color }}
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  {w.topicCount} topik · {done}/{total} lesson
                </div>
                <div className="mt-3 h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${pct}%`, backgroundColor: w.color }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
