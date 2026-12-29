import { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Check,
  Clock,
  Flame,
  RotateCcw,
  Zap,
} from 'lucide-react';
import type { AcademyState, NavSection, ScheduleItem, WorldId } from '../../types/academy';
import { WORLDS, WORLD_MAP } from '../../data/worlds';
import { ALL_TOPICS, getTopicById, getTopicsByWorld } from '../../data/curriculum';
import { addDays, formatDateID, getDaysUntil, getJakartaDateString } from '../../lib/date';
import { isTopicDueForReview } from '../../lib/mastery';

interface HomeViewProps {
  state: AcademyState;
  onNavigate: (section: NavSection) => void;
  onSelectWorld: (id: WorldId) => void;
  onOpenLesson: (worldId: WorldId, topicId: string, lessonId: string) => void;
  onUpdateScheduleStatus: (id: string, status: ScheduleItem['status']) => void;
}

const WORLD_MONOS: Record<WorldId, string> = {
  math: '∑',
  physics: 'F',
  stats: 'σ',
  language: 'Aa',
  economics: '⚖',
  industrial: '⚙',
};

const WEEK_INITIALS_MON_TO_SUN = ['S', 'S', 'R', 'K', 'J', 'S', 'M'];

function getMondayOfWeek(todayStr: string): string {
  const [y, m, d] = todayStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  const dow = dt.getUTCDay(); // 0=Sun, 1=Mon
  const diffToMon = dow === 0 ? -6 : 1 - dow;
  return addDays(todayStr, diffToMon);
}

export function HomeView({
  state,
  onNavigate,
  onSelectWorld,
  onOpenLesson,
  onUpdateScheduleStatus,
}: HomeViewProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const today = getJakartaDateString();
  const daysLeft = getDaysUntil(state.profile.targetCompetitionDate, today);
  const todaySchedule = state.schedule.filter((s) => s.date === today);
  const unfinishedPast = state.schedule.filter((s) => s.date < today && s.status !== 'done');

  const masteryValues = Object.values(state.mastery);
  const totalLessonsDone = masteryValues.reduce((s, m) => s + m.lessonsCompleted.length, 0);
  const masteredCount = masteryValues.filter((m) => m.status === 'mastered').length;
  const dueTopics = masteryValues.filter((m) => isTopicDueForReview(m));

  const suggestedTopic =
    (dueTopics[0] && getTopicById(dueTopics[0].topicId)) ??
    ALL_TOPICS.find((t) => state.mastery[t.id]?.lessonsCompleted.length === 0) ??
    ALL_TOPICS[0];

  const suggestedWorld = WORLD_MAP[suggestedTopic.worldId];
  const suggestedWorldTopics = getTopicsByWorld(suggestedTopic.worldId);
  const suggestedDone = state.mastery[suggestedTopic.id]?.lessonsCompleted.length ?? 0;
  const suggestedTotal = suggestedTopic.lessons.length;
  const suggestedPct =
    suggestedTotal > 0 ? Math.round((suggestedDone / suggestedTotal) * 100) : 0;
  const nextSuggestedLesson =
    suggestedTopic.lessons.find(
      (l) => !state.mastery[suggestedTopic.id]?.lessonsCompleted.includes(l.id)
    ) ?? suggestedTopic.lessons[0];

  const todayXP = state.dailyActivity[today]?.xpEarned ?? 0;
  const dailyXpTarget = Math.max(30, state.profile.dailyGoalMinutes);
  const dailyPct = Math.min(100, Math.round((todayXP / dailyXpTarget) * 100));

  const mondayStr = getMondayOfWeek(today);
  const weekDays = WEEK_INITIALS_MON_TO_SUN.map((label, idx) => {
    const dateKey = addDays(mondayStr, idx);
    const active = (state.dailyActivity[dateKey]?.xpEarned ?? 0) > 0;
    const isToday = dateKey === today;
    return { label, dateKey, active, isToday };
  });

  // Ring math for Daily Goal card
  const ringR = 23;
  const ringC = 2 * Math.PI * ringR;
  const ringOffset = ringC * (1 - dailyPct / 100);

  return (
    <div className="grid gap-7 xl:grid-cols-[1fr_310px] items-start">
      {/* LEFT MAIN COLUMN */}
      <div className="space-y-7 min-w-0">
        {/* Greeting Masthead */}
        <section className="rounded-2xl border border-[#BFDBFE] bg-gradient-to-r from-[#EBF2FF] via-[#F4F8FF] to-[#ECFDF5] px-6 py-5 shadow-[0_2px_10px_rgba(37,99,235,0.06)] space-y-1.5">
          <div className="text-xs font-bold text-[#1D4ED8]">
            {formatDateID(today)} · Target IE ITS 11 Jan 2027
          </div>
          <h1 className="text-3xl sm:text-[34px] font-extrabold tracking-tight text-slate-900">
            Selamat datang, {state.profile.name}!
          </h1>
          <p className="text-sm text-slate-700 leading-relaxed">
            {dailyPct >= 100
              ? 'Target harian tercapai! Setiap XP berikutnya memperkuat kesiapan IE ITS 22nd.'
              : 'Pilih topik interaktif di bawah atau lanjutkan jalur belajarmu hari ini.'}
          </p>
        </section>

        {/* Featured "Lanjut Belajar" Hero Card (Screenshot 1) */}
        <section className="rounded-2xl border border-[#93C5FD] bg-white shadow-[0_10px_28px_rgba(37,99,235,0.10)] overflow-hidden">
          <div className="grid md:grid-cols-[1.18fr_0.82fr] items-stretch">
            <div className="p-6 sm:p-7 flex flex-col justify-between gap-5">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                  <span style={{ color: suggestedWorld.color }}>{suggestedWorld.name}</span>
                  <span className="text-slate-300" aria-hidden="true">·</span>
                  <span className="text-slate-500 font-medium">
                    Topik {suggestedTopic.order} dari {suggestedWorldTopics.length}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-[28px] font-extrabold tracking-tight text-slate-900 leading-tight">
                  {suggestedTopic.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">
                  {suggestedTopic.summary}
                </p>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500 font-medium">Progres topik</span>
                    <span className="font-mono font-bold text-[#2563EB] tabular-nums">
                      {suggestedPct}%
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-slate-100 border border-slate-200/80 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#16A34A] transition-all"
                      style={{ width: `${Math.max(suggestedPct, suggestedDone > 0 ? 6 : 0)}%` }}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenLesson(
                        suggestedTopic.worldId,
                        suggestedTopic.id,
                        nextSuggestedLesson.id
                      )
                    }
                    className="inline-flex items-center gap-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors whitespace-nowrap"
                  >
                    Lanjut belajar
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectWorld(suggestedTopic.worldId);
                      onNavigate('worlds');
                    }}
                    className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-xs transition-colors whitespace-nowrap"
                  >
                    Lihat jalur
                  </button>
                </div>
              </div>
            </div>

            {/* Right Isometric STEM Visual */}
            <div className="relative min-h-[210px] bg-gradient-to-br from-[#E2ECFF] to-[#D4E4FF] overflow-hidden border-t md:border-t-0 md:border-l border-[#C7DCFF]">
              {!heroImgFailed ? (
                <img
                  src="/src/assets/images/hero_stem_isometric_1798470819530.jpg"
                  alt="Ilustrasi geometri, grafik parabola, dan mekanika IE ITS Academy"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center p-6">
                  <div className="font-display text-5xl font-extrabold text-[#2563EB]/25">
                    IE · 65
                  </div>
                </div>
              )}
              <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-white to-transparent hidden md:block" />
            </div>
          </div>
        </section>

        {/* "Rekomendasi untukmu" 2-Card Action Row (Screenshot 1) */}
        <section className="space-y-3.5">
          <h3 className="text-lg font-bold text-slate-900">Rekomendasi untukmu</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {/* Left Blue Card: Spaced Repetition / Review */}
            <button
              type="button"
              onClick={() => {
                if (dueTopics.length > 0) {
                  const t = getTopicById(dueTopics[0].topicId);
                  if (t) {
                    onOpenLesson(t.worldId, t.id, t.lessons[t.lessons.length - 1].id);
                    return;
                  }
                }
                onNavigate('analytics');
              }}
              className="group relative overflow-hidden rounded-2xl border border-[#93C5FD] bg-[#DFECFF] p-5 text-left transition-all hover:border-[#60A5FA] hover:shadow-md"
            >
              <div
                className="pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 rounded-full border-[14px] border-[#BFDBFE]/90"
                aria-hidden="true"
              />
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1D4ED8] text-white shadow-xs">
                  <RotateCcw className="h-5 w-5" />
                </div>
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#BFDBFE] bg-white text-slate-700 group-hover:text-[#1D4ED8] transition-colors">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
              <div className="mt-4 space-y-1 relative">
                <div className="text-xs font-semibold text-[#1D4ED8]">Pengulangan terjadwal</div>
                <div className="font-display text-base font-bold text-slate-900">
                  {dueTopics.length > 0
                    ? `Tinjau ${dueTopics.length} topik perlu review`
                    : 'Mulai antrean ulasan'}
                </div>
                <p className="text-xs text-slate-700 leading-relaxed max-w-[90%]">
                  Selesaikan pelajaran interaktif atau tinjau diagnostik penguasaanmu.
                </p>
              </div>
            </button>

            {/* Right Rose Card: Focused Practice & Arena */}
            <button
              type="button"
              onClick={() => onNavigate('arena')}
              className="group relative overflow-hidden rounded-2xl border border-[#FDA4AF] bg-[#FFE4E8] p-5 text-left transition-all hover:border-[#FB7185] hover:shadow-md"
            >
              <div
                className="pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 rounded-full border-[14px] border-[#FECDD3]/90"
                aria-hidden="true"
              />
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#BE123C] text-white shadow-xs">
                  <Zap className="h-5 w-5" />
                </div>
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 group-hover:text-[#BE123C] transition-colors">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
              <div className="mt-4 space-y-1 relative">
                <div className="text-xs font-semibold text-[#BE123C]">Latihan &amp; simulasi resmi</div>
                <div className="font-display text-base font-bold text-slate-900">
                  Competitive Arena Preliminary
                </div>
                <p className="text-xs text-slate-700 leading-relaxed max-w-[90%]">
                  Uji kecepatan dan akurasimu dengan preset soal 6 bidang IE ITS.
                </p>
              </div>
            </button>
          </div>
        </section>

        {/* Explore 6 Worlds Grid */}
        <section className="space-y-3.5">
          <div className="flex items-baseline justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Jelajahi Enam Dunia</h3>
              <p className="text-xs text-slate-500">
                Bebas pilih mata pelajaran kapan saja tanpa harus berurutan.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('worlds')}
              className="text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors whitespace-nowrap"
            >
              Lihat jalur →
            </button>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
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
                  className={`group flex flex-col justify-between overflow-hidden rounded-2xl border ${w.accentBorder} ${w.accentBg} p-4.5 text-left shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-all hover:-translate-y-0.5 hover:shadow-md`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-bold ${w.accentText}`}
                      >
                        <span
                          className="inline-flex h-6 w-6 items-center justify-center rounded-lg text-white font-mono text-xs font-bold shadow-2xs"
                          style={{ backgroundColor: w.color }}
                        >
                          {WORLD_MONOS[w.id]}
                        </span>
                        {w.shortLabel}
                      </span>
                      <span className="rounded-md bg-white/80 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-700 tabular-nums">
                        {w.topicCount} topik
                      </span>
                    </div>
                    <div className="font-display text-base font-bold text-slate-900 group-hover:text-[#1D4ED8] transition-colors">
                      {w.name}
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed line-clamp-2">
                      {w.tagline}
                    </p>
                  </div>

                  <div className="mt-4 space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] font-mono tabular-nums text-slate-700">
                      <span>
                        {done}/{total} lesson
                      </span>
                      <span className="font-bold text-slate-900">{pct}%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-white/90 border border-black/5 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${Math.max(pct, done > 0 ? 5 : 0)}%`,
                          backgroundColor: w.color,
                        }}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* User Personal & Strategic Study Schedule */}
        <section className="overflow-hidden rounded-2xl border border-[#CBD8EC] bg-white shadow-[0_2px_10px_rgba(15,23,42,0.04)]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D5E3F7] bg-[#EEF4FD] px-5 py-4 sm:px-6">
            <div>
              <h3 className="text-base font-bold text-slate-900">Agenda Belajar Hari Ini</h3>
              <p className="text-xs text-slate-600">
                Terhubung langsung dengan Pusat Kendali Kalender IE ITS 22nd.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('calendar')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#BFDBFE] bg-white px-3 py-1.5 text-xs font-semibold text-[#1D4ED8] hover:bg-[#EFF6FF] transition-colors whitespace-nowrap"
            >
              <Calendar className="h-3.5 w-3.5" />
              Buka Kalender
            </button>
          </div>

          <div className="p-5 sm:p-6 space-y-4">
          {todaySchedule.length === 0 ? (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-dashed border-[#BFDBFE] bg-[#F1F6FE] p-4">
              <div className="space-y-1">
                <div className="text-sm font-semibold text-slate-800">
                  {today === '2026-12-29'
                    ? '29 Desember adalah Hari Bebas (Tanpa Agenda Belajar).'
                    : 'Belum ada agenda belajar khusus untuk tanggal hari ini.'}
                </div>
                <p className="text-xs text-slate-600">
                  {today === '2026-12-29'
                    ? 'Rencana pembelajaran utama dimulai 30 Desember 2026. Anda dapat meninjau peta 14 hari di Kalender.'
                    : 'Buka Kalender Persiapan untuk meninjau fase 30 Des–11 Jan atau menambahkan sesi belajar.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('calendar')}
                className="rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0"
              >
                Lihat Kalender 14 Hari
              </button>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {todaySchedule.map((item) => {
                const world = WORLD_MAP[item.worldId];
                const topic = getTopicById(item.topicId);
                const targetLessonId = item.lessonId ?? topic?.lessons[0]?.id;
                return (
                  <div
                    key={item.id}
                    className="flex flex-col gap-3 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-bold" style={{ color: world.color }}>
                          {world.shortLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                          <Clock className="h-3 w-3" />
                          {item.durationMinutes} mnt
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          Prioritas{' '}
                          {item.priority === 'high'
                            ? 'Tinggi'
                            : item.priority === 'medium'
                            ? 'Sedang'
                            : 'Rendah'}
                        </span>
                      </div>
                      <div className="text-sm font-semibold text-slate-900">
                        {item.lessonTitle}
                      </div>
                      {item.competencyGoal && (
                        <p className="text-xs text-slate-600 line-clamp-1">{item.competencyGoal}</p>
                      )}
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
                        className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-700"
                      >
                        <option value="pending">Belum Dimulai</option>
                        <option value="in_progress">Sedang Dikerjakan</option>
                        <option value="done">Selesai Sesi</option>
                      </select>
                      {item.activityKind === 'mock_exam' ? (
                        <button
                          type="button"
                          onClick={() => onNavigate('arena')}
                          className="rounded-lg bg-[#16A34A] hover:bg-[#15803D] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors whitespace-nowrap"
                        >
                          Buka Arena
                        </button>
                      ) : item.activityKind === 'analysis' ? (
                        <button
                          type="button"
                          onClick={() => onNavigate('analytics')}
                          className="rounded-lg bg-[#7C3AED] hover:bg-[#6D28D9] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors whitespace-nowrap"
                        >
                          Buka Statistik
                        </button>
                      ) : topic && targetLessonId ? (
                        <button
                          type="button"
                          onClick={() => onOpenLesson(topic.worldId, topic.id, targetLessonId)}
                          className="rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors whitespace-nowrap"
                        >
                          Buka
                        </button>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {unfinishedPast.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-amber-700">
              <span>
                Terdapat <strong>{unfinishedPast.length}</strong> sesi dari hari sebelumnya yang belum selesai.
              </span>
              <button
                type="button"
                onClick={() => onNavigate('calendar')}
                className="font-semibold text-[#1D4ED8] hover:underline"
              >
                Tinjau di Kalender →
              </button>
            </div>
          )}
          </div>
        </section>
      </div>

      {/* RIGHT PROGRESS RAIL (Screenshot 1) */}
      <aside className="space-y-4">
        {/* Daily XP Ring + Weekly Streak Tiles */}
        <div className="rounded-2xl border border-[#93C5FD] bg-gradient-to-br from-[#E6F0FF] via-[#F2F7FF] to-white p-5 shadow-[0_4px_14px_rgba(37,99,235,0.08)] space-y-5">
          <div className="flex items-center gap-4">
            <div className="relative flex h-14 w-14 shrink-0 items-center justify-center">
              <svg className="h-14 w-14 -rotate-90" viewBox="0 0 56 56" aria-hidden="true">
                <circle
                  cx="28"
                  cy="28"
                  r={ringR}
                  fill="none"
                  stroke="#CBD8EC"
                  strokeWidth="5"
                />
                <circle
                  cx="28"
                  cy="28"
                  r={ringR}
                  fill="none"
                  stroke={dailyPct >= 100 ? '#16A34A' : '#2563EB'}
                  strokeWidth="5"
                  strokeDasharray={ringC}
                  strokeDashoffset={ringOffset}
                  strokeLinecap="round"
                />
              </svg>
              <span className="absolute font-mono text-xs font-bold text-slate-900 tabular-nums">
                {dailyPct}%
              </span>
            </div>
            <div className="min-w-0">
              <div className="font-display text-base font-bold text-slate-900 tabular-nums">
                {todayXP} dari {dailyXpTarget} XP
              </div>
              <div className="text-xs text-slate-600 flex items-center gap-1.5 mt-0.5">
                <span>Target harian</span>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => onNavigate('settings')}
                  className="font-semibold text-[#1D4ED8] hover:underline"
                >
                  Ubah
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-1.5">
            {weekDays.map((d) => (
              <div key={d.dateKey} className="flex flex-col items-center gap-1.5">
                <div
                  className={`flex h-9 w-full items-center justify-center rounded-lg border text-xs font-bold transition-colors ${
                    d.active
                      ? 'border-[#16A34A] bg-[#16A34A] text-white shadow-xs'
                      : d.isToday
                      ? 'border-[#2563EB] bg-white text-[#2563EB] ring-1 ring-[#93C5FD]'
                      : 'border-[#CBD8EC] bg-white/85 text-slate-500'
                  }`}
                >
                  {d.active ? <Check className="h-4 w-4 stroke-[2.5]" /> : '·'}
                </div>
                <span
                  className={`text-[11px] font-semibold ${
                    d.isToday ? 'text-[#1D4ED8]' : 'text-slate-600'
                  }`}
                >
                  {d.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Warm Amber Streak & IE ITS Countdown Card */}
        <div className="rounded-2xl border border-[#F59E0B] bg-gradient-to-br from-[#FDE68A] via-[#FEF3C7] to-[#FFFBEB] p-4 flex items-center gap-3.5 shadow-[0_4px_14px_rgba(245,158,11,0.14)]">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 border border-amber-400/60">
            <Flame className="h-6 w-6 fill-amber-500 text-amber-600" />
          </div>
          <div className="min-w-0">
            <div className="font-display text-base font-bold text-slate-900 tabular-nums">
              {state.profile.currentStreak} hari beruntun
            </div>
            <div className="text-xs font-semibold text-amber-900 tabular-nums">
              {daysLeft >= 0 ? daysLeft : 0} hari menuju IE ITS 22nd
            </div>
          </div>
        </div>

        {/* 3 Pastel Metric Tiles (Screenshot 1 bottom-right) */}
        <div className="grid grid-cols-3 gap-2.5">
          <div className="rounded-2xl border border-[#93C5FD] bg-[#DCEBFF] p-3.5 text-center shadow-2xs">
            <div className="font-mono text-xl font-extrabold text-[#1D4ED8] tabular-nums">
              {totalLessonsDone}
            </div>
            <div className="mt-0.5 text-[11px] font-semibold text-slate-700">Pelajaran</div>
          </div>
          <div className="rounded-2xl border border-[#86EFAC] bg-[#DCFCE7] p-3.5 text-center shadow-2xs">
            <div className="font-mono text-xl font-extrabold text-[#15803D] tabular-nums">
              {masteredCount}
            </div>
            <div className="mt-0.5 text-[11px] font-semibold text-slate-700">Dikuasai</div>
          </div>
          <div className="rounded-2xl border border-[#FCD34D] bg-[#FEF3C7] p-3.5 text-center shadow-2xs">
            <div className="font-mono text-xl font-extrabold text-[#B45309] tabular-nums">
              {state.profile.xp}
            </div>
            <div className="mt-0.5 text-[11px] font-semibold text-slate-700">Total XP</div>
          </div>
        </div>
      </aside>
    </div>
  );
}
