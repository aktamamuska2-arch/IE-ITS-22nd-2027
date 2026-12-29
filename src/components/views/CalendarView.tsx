import { useMemo, useState } from 'react';
import {
  Activity,
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Calendar as CalendarIcon,
  CheckCircle2,
  Clock,
  Coffee,
  Compass,
  Plus,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Swords,
  Target,
  Trash2,
  X,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type {
  AcademyState,
  NavSection,
  ScheduleActivityKind,
  ScheduleItem,
  WorldId,
} from '../../types/academy';
import { WORLDS, WORLD_MAP } from '../../data/worlds';
import { ALL_QUESTIONS, getTopicById, getTopicsByWorld } from '../../data/curriculum';
import { formatDateID, getDaysUntil, getJakartaDateString } from '../../lib/date';
import { MASTERY_LABELS } from '../../lib/mastery';
import {
  ACTIVITY_KIND_LABELS,
  COMPETITION_TIMELINE_DATES,
  OFFICIAL_PRELIM_COMPOSITION,
  OFFICIAL_PRELIM_DURATION_MINUTES,
  OFFICIAL_PRELIM_TOTAL_QUESTIONS,
  PREP_PHASES,
  RECOVERY_DAY_SUMMARY_CARDS,
  buildStrategicPreliminarySchedule,
  computePlannerMetrics,
  computeTopPreliminaryWeaknesses,
  getDayBlueprint,
  getPhaseForDate,
  resolveAdaptiveScheduleItem,
} from '../../lib/studyPlanner';

interface CalendarViewProps {
  state: AcademyState;
  onNavigate: (section: NavSection) => void;
  onOpenLesson: (worldId: WorldId, topicId: string, lessonId: string) => void;
  onLaunchPractice: (preset: { filter: 'all' | 'due' | WorldId; countHint?: number }) => void;
  onLaunchArenaPrelim: () => void;
  onAddScheduleItem: (item: ScheduleItem) => void;
  onDeleteScheduleItem: (id: string) => void;
  onUpdateScheduleStatus: (id: string, status: ScheduleItem['status']) => void;
  onMergeMissingPlan: () => void;
}

type CalendarTab = 'sprint' | 'month' | 'analytics';

const WORLD_MONOS: Record<WorldId, string> = {
  math: '∑',
  physics: 'F',
  stats: 'σ',
  language: 'Aa',
  economics: '⚖',
  industrial: '⚙',
};

const PRIORITY_LABELS: Record<ScheduleItem['priority'], string> = {
  high: 'Prioritas Tinggi',
  medium: 'Prioritas Sedang',
  low: 'Prioritas Ringan',
};

function buildMonthGrid(year: number, monthZeroIndexed: number): Array<{ dateStr: string; inMonth: boolean; dayNum: number }> {
  const firstDay = new Date(Date.UTC(year, monthZeroIndexed, 1));
  const lastDay = new Date(Date.UTC(year, monthZeroIndexed + 1, 0));
  const firstWeekdayMon = (firstDay.getUTCDay() + 6) % 7; // 0=Mon..6=Sun
  const totalDays = lastDay.getUTCDate();

  const cells: Array<{ dateStr: string; inMonth: boolean; dayNum: number }> = [];
  for (let i = 0; i < firstWeekdayMon; i++) {
    const dt = new Date(Date.UTC(year, monthZeroIndexed, 1 - (firstWeekdayMon - i)));
    cells.push({
      dateStr: dt.toISOString().slice(0, 10),
      inMonth: false,
      dayNum: dt.getUTCDate(),
    });
  }
  for (let d = 1; d <= totalDays; d++) {
    const dt = new Date(Date.UTC(year, monthZeroIndexed, d));
    cells.push({
      dateStr: dt.toISOString().slice(0, 10),
      inMonth: true,
      dayNum: d,
    });
  }
  while (cells.length % 7 !== 0) {
    const tailOffset = cells.length - firstWeekdayMon - totalDays + 1;
    const dt = new Date(Date.UTC(year, monthZeroIndexed + 1, tailOffset));
    cells.push({
      dateStr: dt.toISOString().slice(0, 10),
      inMonth: false,
      dayNum: dt.getUTCDate(),
    });
  }
  return cells;
}

export function CalendarView({
  state,
  onNavigate,
  onOpenLesson,
  onLaunchPractice,
  onLaunchArenaPrelim,
  onAddScheduleItem,
  onDeleteScheduleItem,
  onUpdateScheduleStatus,
  onMergeMissingPlan,
}: CalendarViewProps) {
  const today = getJakartaDateString();
  const defaultSelectedDate =
    today >= '2026-12-29' && today <= '2027-01-11' ? today : '2026-12-30';

  const [selectedDate, setSelectedDate] = useState<string>(defaultSelectedDate);
  const [activeTab, setActiveTab] = useState<CalendarTab>('sprint');
  const [monthCursor, setMonthCursor] = useState<'2026-12' | '2027-01'>(
    defaultSelectedDate.startsWith('2027-01') ? '2027-01' : '2026-12'
  );
  const [showAddModal, setShowAddModal] = useState(false);

  // Add Agenda form state
  const [formDate, setFormDate] = useState<string>(selectedDate);
  const [formWorldId, setFormWorldId] = useState<WorldId>('math');
  const [formTopicId, setFormTopicId] = useState<string>('math-01');
  const [formActivityKind, setFormActivityKind] = useState<ScheduleActivityKind>('learning');
  const [formDuration, setFormDuration] = useState<number>(30);
  const [formPriority, setFormPriority] = useState<ScheduleItem['priority']>('high');
  const [formNotes, setFormNotes] = useState<string>('');

  const weaknessReport = useMemo(
    () => computeTopPreliminaryWeaknesses(state, ALL_QUESTIONS),
    [state]
  );

  const resolvedSchedule = useMemo(
    () => state.schedule.map((item) => resolveAdaptiveScheduleItem(item, weaknessReport)),
    [state.schedule, weaknessReport]
  );

  const metrics = useMemo(
    () => computePlannerMetrics(resolvedSchedule, state.mastery),
    [resolvedSchedule, state.mastery]
  );

  const defaultPlanCount = useMemo(() => {
    const defaults = buildStrategicPreliminarySchedule();
    const existingKeys = new Set(state.schedule.map((s) => s.planKey ?? s.id));
    return defaults.filter((d) => !existingKeys.has(d.planKey ?? d.id)).length;
  }, [state.schedule]);

  const timelineDates = useMemo(() => {
    const extraDates = Array.from(
      new Set(resolvedSchedule.map((s) => s.date).filter((d) => !COMPETITION_TIMELINE_DATES.includes(d)))
    ).sort();
    const combined = Array.from(new Set([...COMPETITION_TIMELINE_DATES, ...extraDates])).sort();
    return combined;
  }, [resolvedSchedule]);

  const dayItems = useMemo(
    () => resolvedSchedule.filter((s) => s.date === selectedDate),
    [resolvedSchedule, selectedDate]
  );

  const selectedBlueprint = getDayBlueprint(selectedDate);
  const selectedPhase = getPhaseForDate(selectedDate);
  const dayPlannedMinutes = dayItems.reduce((sum, item) => sum + item.durationMinutes, 0);
  const dayDoneCount = dayItems.filter((item) => item.status === 'done').length;
  const daysLeft = getDaysUntil(state.profile.targetCompetitionDate, today);

  const monthCells = useMemo(
    () =>
      monthCursor === '2026-12'
        ? buildMonthGrid(2026, 11)
        : buildMonthGrid(2027, 0),
    [monthCursor]
  );

  const openAddForSelectedDate = () => {
    setFormDate(selectedDate);
    setShowAddModal(true);
  };

  const handleWorldSelect = (nextWorld: WorldId) => {
    setFormWorldId(nextWorld);
    const list = getTopicsByWorld(nextWorld);
    if (list[0]) setFormTopicId(list[0].id);
  };

  const handleSubmitAgenda = (e: React.FormEvent) => {
    e.preventDefault();
    const worldTopics = getTopicsByWorld(formWorldId);
    const topic = worldTopics.find((t) => t.id === formTopicId) ?? worldTopics[0];
    if (!topic) return;
    const phase = getPhaseForDate(formDate);

    onAddScheduleItem({
      id: `sch-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      date: formDate,
      worldId: formWorldId,
      topicId: topic.id,
      lessonId: topic.lessons[0]?.id,
      lessonTitle: topic.title,
      durationMinutes: Math.max(10, Math.min(240, formDuration)),
      priority: formPriority,
      status: 'pending',
      progressPct: 0,
      notes: formNotes.trim() || undefined,
      isUserDefined: true,
      activityKind: formActivityKind,
      phaseId: phase?.id,
      competencyGoal: `Target penguasaan topik ${topic.title}.`,
      practiceActivity: `Selesaikan micro-lesson dan latihan soal pada ${topic.title}.`,
    });

    setSelectedDate(formDate);
    setFormNotes('');
    setShowAddModal(false);
  };

  const renderAgendaAction = (item: ScheduleItem) => {
    const kind = item.activityKind ?? 'learning';
    const topic = getTopicById(item.topicId);
    const targetLessonId = item.lessonId ?? topic?.lessons[0]?.id;

    if (kind === 'mock_exam') {
      return (
        <button
          type="button"
          onClick={onLaunchArenaPrelim}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] px-3.5 py-2 text-xs font-bold text-white transition-colors whitespace-nowrap"
        >
          <Swords className="h-3.5 w-3.5" />
          Mulai Simulasi Resmi
        </button>
      );
    }
    if (kind === 'analysis') {
      return (
        <button
          type="button"
          onClick={() => onNavigate('analytics')}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] px-3.5 py-2 text-xs font-bold text-white transition-colors whitespace-nowrap"
        >
          <BarChart3 className="h-3.5 w-3.5" />
          Buka Statistik
        </button>
      );
    }
    if (kind === 'light_practice') {
      return (
        <button
          type="button"
          onClick={() => onLaunchPractice({ filter: 'all', countHint: 20 })}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] px-3.5 py-2 text-xs font-bold text-white transition-colors whitespace-nowrap"
        >
          <BookOpen className="h-3.5 w-3.5" />
          Mulai 20 Soal Campuran
        </button>
      );
    }
    if (kind === 'recovery') {
      return (
        <button
          type="button"
          onClick={() => onNavigate('worlds')}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#C7D2FE] bg-[#EEF2FF] hover:bg-[#E0E7FF] px-3.5 py-2 text-xs font-bold text-[#4338CA] transition-colors whitespace-nowrap"
        >
          <Coffee className="h-3.5 w-3.5" />
          Tinjau Jalur Belajar
        </button>
      );
    }
    if (kind === 'competition') {
      return (
        <button
          type="button"
          onClick={() => onNavigate('arena')}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#D97706] hover:bg-[#B45309] px-3.5 py-2 text-xs font-bold text-white transition-colors whitespace-nowrap"
        >
          <Award className="h-3.5 w-3.5" />
          Buka Arena Ujian
        </button>
      );
    }
    if (kind === 'remediation' && item.isAdaptiveSlot && !weaknessReport.hasSimulationData) {
      return (
        <button
          type="button"
          onClick={onLaunchArenaPrelim}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#FCD34D] bg-[#FEF3C7] hover:bg-amber-200/70 px-3.5 py-2 text-xs font-bold text-amber-950 transition-colors whitespace-nowrap"
        >
          <Swords className="h-3.5 w-3.5" />
          Jalankan Simulasi Dulu
        </button>
      );
    }

    return (
      <div className="flex flex-wrap items-center gap-2">
        {topic && targetLessonId && (
          <button
            type="button"
            onClick={() => onOpenLesson(topic.worldId, topic.id, targetLessonId)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] px-3.5 py-2 text-xs font-bold text-white transition-colors whitespace-nowrap"
          >
            <Compass className="h-3.5 w-3.5" />
            Mulai Lesson
          </button>
        )}
        <button
          type="button"
          onClick={() => onLaunchPractice({ filter: item.worldId })}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#CBD8EC] bg-white hover:bg-[#F1F6FE] px-3 py-2 text-xs font-semibold text-slate-700 transition-colors whitespace-nowrap"
        >
          <BookOpen className="h-3.5 w-3.5" />
          Latihan {WORLD_MAP[item.worldId].shortLabel}
        </button>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Control Center Header */}
      <section className="rounded-2xl border border-[#93C5FD] bg-gradient-to-r from-[#EAF2FF] via-[#F4F8FF] to-[#ECFDF5] p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#1D4ED8] font-mono tabular-nums">
              <span>Asia/Jakarta · {formatDateID(today)}</span>
              <span aria-hidden="true">·</span>
              <span className="text-amber-700">
                H-{daysLeft >= 0 ? daysLeft : 0} menuju 11 Jan 2027
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              Pusat Kendali &amp; Kalender IE ITS 22nd
            </h1>
            <p className="text-sm text-slate-700 leading-relaxed">
              Peta belajar 14 hari menuju Preliminary (80 soal · 150 menit) dengan keseimbangan beban kognitif, rantai prasyarat, simulasi penuh, dan remediasi berbasis bukti.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 shrink-0">
            <div className="rounded-xl border border-[#BFDBFE] bg-white px-4 py-3">
              <div className="text-[11px] font-semibold text-slate-500">Agenda Selesai</div>
              <div className="mt-0.5 font-mono text-xl font-extrabold text-[#1D4ED8] tabular-nums">
                {metrics.doneSessions}/{metrics.totalSessions}
              </div>
              <div className="text-[11px] text-slate-500 font-mono tabular-nums">
                {Math.round(metrics.totalMinutesPlanned / 60)} jam terencana
              </div>
            </div>
            <div className="rounded-xl border border-[#86EFAC] bg-white px-4 py-3">
              <div className="text-[11px] font-semibold text-slate-500">Penguasaan Topik</div>
              <div className="mt-0.5 font-mono text-xl font-extrabold text-[#15803D] tabular-nums">
                {metrics.masteredTopicsCount}/{metrics.totalTopicsCount}
              </div>
              <div className="text-[11px] text-slate-500">
                Terpisah dari status agenda
              </div>
            </div>
          </div>
        </div>

        {/* Toolbar Controls */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#D4E2F6] pt-4">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setActiveTab('sprint')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                activeTab === 'sprint'
                  ? 'bg-[#2563EB] text-white shadow-xs'
                  : 'border border-[#CBD8EC] bg-white text-slate-700 hover:bg-[#F7FAFE]'
              }`}
            >
              <Target className="h-3.5 w-3.5" />
              Sprint 14 Hari
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('month')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                activeTab === 'month'
                  ? 'bg-[#2563EB] text-white shadow-xs'
                  : 'border border-[#CBD8EC] bg-white text-slate-700 hover:bg-[#F7FAFE]'
              }`}
            >
              <CalendarIcon className="h-3.5 w-3.5" />
              Kalender Bulanan
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('analytics')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                activeTab === 'analytics'
                  ? 'bg-[#2563EB] text-white shadow-xs'
                  : 'border border-[#CBD8EC] bg-white text-slate-700 hover:bg-[#F7FAFE]'
              }`}
            >
              <Activity className="h-3.5 w-3.5" />
              Distribusi Bidang
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {defaultPlanCount > 0 && (
              <button
                type="button"
                onClick={onMergeMissingPlan}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#BFDBFE] bg-white hover:bg-[#EFF6FF] px-3 py-2 text-xs font-semibold text-[#1D4ED8] transition-colors whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Lengkapi {defaultPlanCount} Agenda Strategis
              </button>
            )}
            <button
              type="button"
              onClick={openAddForSelectedDate}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors whitespace-nowrap"
            >
              <Plus className="h-3.5 w-3.5" />
              Tambah Agenda
            </button>
          </div>
        </div>
      </section>

      {/* Interactive Phase Progression Strip */}
      <section aria-label="Fase persiapan" className="rounded-2xl border border-[#CBD8EC] bg-white p-4 shadow-xs">
        <div className="flex items-center justify-between gap-3 mb-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Alur Fase Persiapan (29 Des 2026 – 11 Jan 2027)
          </h2>
          <span className="text-[11px] font-mono text-slate-500 tabular-nums">
            Klik fase untuk lompat ke tanggal terkait
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-9 gap-2">
          {PREP_PHASES.map((phase) => {
            const isActivePhase = selectedPhase?.id === phase.id;
            const phaseItems = resolvedSchedule.filter((s) => phase.dates.includes(s.date));
            const phaseDone = phaseItems.filter((s) => s.status === 'done').length;
            return (
              <button
                key={phase.id}
                type="button"
                onClick={() => {
                  const target = phase.dates[0];
                  setSelectedDate(target);
                  setMonthCursor(target.startsWith('2027-01') ? '2027-01' : '2026-12');
                }}
                className={`flex flex-col justify-between rounded-xl border p-2.5 text-left transition-all ${
                  isActivePhase
                    ? 'shadow-sm ring-2 ring-[#2563EB]/25'
                    : 'hover:bg-slate-50 border-[#DCE6F5]'
                }`}
                style={
                  isActivePhase
                    ? {
                        backgroundColor: phase.softBg,
                        borderColor: phase.accentColor,
                      }
                    : undefined
                }
              >
                <div className="space-y-0.5">
                  <div
                    className="text-[10px] font-mono font-bold tabular-nums"
                    style={{ color: phase.accentColor }}
                  >
                    {phase.dateRangeLabel}
                  </div>
                  <div className="text-xs font-bold text-slate-900 leading-snug">
                    {phase.shortLabel}
                  </div>
                </div>
                <div className="mt-2 font-mono text-[10px] font-semibold text-slate-500 tabular-nums">
                  {phase.id === 'rest_day'
                    ? '0 sesi (Bebas)'
                    : `${phaseDone}/${phaseItems.length} sesi`}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* TAB 1: SPRINT 14 HARI OR TAB 2: KALENDER BULANAN */}
      {activeTab === 'analytics' ? (
        <section className="grid gap-6 lg:grid-cols-[1.25fr_1fr]">
          {/* Daily Cognitive Load Chart */}
          <div className="rounded-2xl border border-[#CBD8EC] bg-white p-5 sm:p-6 shadow-xs space-y-4">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">
                Beban Durasi Belajar Harian (29 Des – 11 Jan)
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">
                Target awal ~90 menit/hari saat Core &amp; Konsolidasi, puncak 150 menit pada simulasi 6 Jan, lalu melandai pada 9–10 Jan.
              </p>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={metrics.dailySeries} margin={{ top: 8, right: 8, left: -16, bottom: 4 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="shortDate" tick={{ fontSize: 11, fill: '#475569' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#475569' }} unit="m" />
                  <Tooltip
                    formatter={(val) => [`${val ?? 0} menit`, 'Durasi Terjadwal']}
                    labelFormatter={(label) => {
                      const found = metrics.dailySeries.find((d) => d.shortDate === label);
                      return found ? `${formatDateID(found.date, false)} · ${found.phaseLabel}` : String(label);
                    }}
                  />
                  <Bar dataKey="plannedMinutes" radius={[6, 6, 0, 0]}>
                    {metrics.dailySeries.map((entry) => {
                      const p = getPhaseForDate(entry.date);
                      return (
                        <Cell
                          key={entry.date}
                          fill={entry.date === selectedDate ? '#1D4ED8' : p?.accentColor ?? '#2563EB'}
                        />
                      );
                    })}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Subject Distribution vs Preliminary Quota */}
          <div className="rounded-2xl border border-[#CBD8EC] bg-white p-5 sm:p-6 shadow-xs space-y-4">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">
                Proporsi Bidang vs Komposisi Preliminary
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">
                Bidang 15 soal (Statistika, Inggris, PIE, PTSI) mendapat 4 sesi terarah; bidang 10 soal (Matematika, Fisika) mendapat 3 sesi.
              </p>
            </div>
            <div className="space-y-3">
              {metrics.worldDistribution.map((w) => {
                const maxMin = Math.max(125, ...metrics.worldDistribution.map((x) => x.minutes));
                const widthPct = Math.round((w.minutes / maxMin) * 100);
                return (
                  <div key={w.worldId} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-2 font-bold text-slate-900">
                        <span
                          className="inline-flex h-5 w-5 items-center justify-center rounded-md font-mono text-[10px] font-bold text-white"
                          style={{ backgroundColor: w.color }}
                        >
                          {WORLD_MONOS[w.worldId]}
                        </span>
                        {w.name}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-slate-600 tabular-nums">
                        {w.sessions} sesi · {w.minutes} mnt · Bobot {w.prelimQuota}/80 soal
                      </span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${Math.max(8, widthPct)}%`, backgroundColor: w.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="rounded-xl border border-[#DCE6F5] bg-[#F4F8FF] p-3 text-xs text-slate-700 leading-relaxed">
              <strong>Catatan Transparansi:</strong> Guidebook IE 101 menetapkan kuota per bidang (total 80 soal / 150 menit), tanpa memecah jumlah soal per sub-topik. Prioritas topik dipilih berdasarkan rantai prasyarat &amp; daya ungkit konseptual.
            </div>
          </div>
        </section>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[360px_1fr] items-start">
          {/* LEFT: TIMELINE SELECTOR OR MONTHLY CALENDAR GRID */}
          <aside className="rounded-2xl border border-[#CBD8EC] bg-white p-4 shadow-xs space-y-3">
            {activeTab === 'sprint' ? (
              <>
                <div className="flex items-center justify-between px-1">
                  <h2 className="text-sm font-extrabold text-slate-900">Daftar Hari (14 Hari)</h2>
                  <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                    29 Des – 11 Jan
                  </span>
                </div>
                <div className="space-y-1.5 max-h-[680px] overflow-y-auto pr-1">
                  {timelineDates.map((dateStr) => {
                    const items = resolvedSchedule.filter((s) => s.date === dateStr);
                    const totalMin = items.reduce((acc, s) => acc + s.durationMinutes, 0);
                    const doneCnt = items.filter((s) => s.status === 'done').length;
                    const phase = getPhaseForDate(dateStr);
                    const isSelected = dateStr === selectedDate;
                    const isToday = dateStr === today;
                    const isRestDay = dateStr === '2026-12-29';

                    return (
                      <button
                        key={dateStr}
                        type="button"
                        onClick={() => setSelectedDate(dateStr)}
                        className={`w-full rounded-xl border p-3 text-left transition-all ${
                          isSelected
                            ? 'border-[#2563EB] bg-[#EFF6FF] shadow-xs ring-1 ring-[#93C5FD]'
                            : 'border-[#E2EAF6] bg-white hover:bg-[#F7FAFE]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="font-mono text-xs font-bold text-slate-900 tabular-nums">
                              {formatDateID(dateStr, false)}
                            </span>
                            {isToday && (
                              <span className="rounded bg-[#2563EB] px-1.5 py-0.5 text-[10px] font-bold text-white">
                                Hari Ini
                              </span>
                            )}
                          </div>
                          <span
                            className="text-[11px] font-bold whitespace-nowrap"
                            style={{ color: phase?.accentColor ?? '#475569' }}
                          >
                            {phase?.shortLabel ?? 'Agenda'}
                          </span>
                        </div>

                        <div className="mt-1.5 flex items-center justify-between gap-2 text-[11px] text-slate-600 font-mono tabular-nums">
                          {isRestDay && items.length === 0 ? (
                            <span className="font-sans text-slate-500">Hari Bebas · Tanpa agenda belajar</span>
                          ) : items.length === 0 ? (
                            <span className="font-sans text-slate-400">Belum ada sesi</span>
                          ) : (
                            <span>
                              {items.length} sesi · {totalMin} mnt
                            </span>
                          )}
                          {items.length > 0 && (
                            <span
                              className={
                                doneCnt === items.length ? 'font-bold text-[#16A34A]' : 'text-slate-500'
                              }
                            >
                              {doneCnt}/{items.length} selesai
                            </span>
                          )}
                        </div>

                        {items.length > 0 && (
                          <div className="mt-2 flex gap-1">
                            {items.map((it) => (
                              <span
                                key={it.id}
                                className="h-1.5 flex-1 rounded-full"
                                style={{
                                  backgroundColor:
                                    it.status === 'done'
                                      ? '#16A34A'
                                      : WORLD_MAP[it.worldId].color,
                                  opacity: it.status === 'done' ? 1 : 0.72,
                                }}
                                title={`${WORLD_MAP[it.worldId].shortLabel}: ${it.lessonTitle}`}
                              />
                            ))}
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-sm font-extrabold text-slate-900">
                    {monthCursor === '2026-12' ? 'Desember 2026' : 'Januari 2027'}
                  </h2>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setMonthCursor('2026-12')}
                      className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
                        monthCursor === '2026-12'
                          ? 'bg-[#2563EB] text-white'
                          : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      Des
                    </button>
                    <button
                      type="button"
                      onClick={() => setMonthCursor('2027-01')}
                      className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
                        monthCursor === '2027-01'
                          ? 'bg-[#2563EB] text-white'
                          : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      Jan
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-slate-500 pt-1">
                  {['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map((wd) => (
                    <div key={wd} className="py-1">
                      {wd}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-1">
                  {monthCells.map((cell) => {
                    const items = resolvedSchedule.filter((s) => s.date === cell.dateStr);
                    const phase = getPhaseForDate(cell.dateStr);
                    const isSelected = cell.dateStr === selectedDate;
                    const isRestDay = cell.dateStr === '2026-12-29';
                    const isCompetition = cell.dateStr === '2027-01-11';
                    return (
                      <button
                        key={cell.dateStr}
                        type="button"
                        onClick={() => setSelectedDate(cell.dateStr)}
                        className={`min-h-[54px] rounded-lg border p-1.5 text-left transition-all flex flex-col justify-between ${
                          isSelected
                            ? 'border-[#2563EB] bg-[#EFF6FF] ring-1 ring-[#93C5FD]'
                            : cell.inMonth
                            ? isCompetition
                              ? 'border-[#FCD34D] bg-[#FEF3C7]/70'
                              : isRestDay
                              ? 'border-slate-200 bg-slate-50'
                              : 'border-[#E2EAF6] bg-white hover:bg-[#F7FAFE]'
                            : 'border-transparent bg-slate-50/50 text-slate-400'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={`font-mono text-[11px] font-bold tabular-nums ${
                              cell.inMonth ? 'text-slate-800' : 'text-slate-400'
                            }`}
                          >
                            {cell.dayNum}
                          </span>
                          {items.length > 0 && (
                            <span className="font-mono text-[9px] font-bold text-[#1D4ED8] tabular-nums">
                              {items.length}
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap gap-0.5 mt-1">
                          {isRestDay ? (
                            <span className="text-[9px] font-semibold text-slate-400">Bebas</span>
                          ) : (
                            items.slice(0, 4).map((it) => (
                              <span
                                key={it.id}
                                className="h-1.5 w-2 rounded-full"
                                style={{ backgroundColor: WORLD_MAP[it.worldId].color }}
                              />
                            ))
                          )}
                          {items.length === 0 && phase && !isRestDay && (
                            <span
                              className="h-1.5 w-1.5 rounded-full"
                              style={{ backgroundColor: phase.accentColor }}
                            />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </aside>

          {/* RIGHT: DAILY FOCUS DASHBOARD */}
          <section className="space-y-5 min-w-0">
            {/* Selected Day Mission Card */}
            <div className="rounded-2xl border border-[#CBD8EC] bg-white overflow-hidden shadow-xs">
              <div
                className="border-b px-5 py-4 sm:px-6 flex flex-wrap items-start justify-between gap-4"
                style={{
                  backgroundColor: selectedPhase?.softBg ?? '#EEF4FD',
                  borderColor: selectedPhase?.borderColor ?? '#D5E3F7',
                }}
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                    <span
                      className="font-mono tabular-nums"
                      style={{ color: selectedPhase?.accentColor ?? '#1D4ED8' }}
                    >
                      {formatDateID(selectedDate)}
                    </span>
                    <span className="text-slate-300" aria-hidden="true">·</span>
                    <span className="text-slate-700">
                      {selectedPhase?.title ?? 'Agenda Harian Pribadi'}
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                    {selectedBlueprint?.dayTitle ?? `Agenda ${formatDateID(selectedDate, false)}`}
                  </h2>
                </div>

                <div className="flex items-center gap-3 text-xs font-mono tabular-nums shrink-0">
                  <div className="rounded-xl border border-black/10 bg-white px-3 py-2 text-right">
                    <div className="text-[10px] font-sans font-semibold text-slate-500">Durasi Hari Ini</div>
                    <div className="text-sm font-extrabold text-slate-900">
                      {dayPlannedMinutes} mnt
                    </div>
                  </div>
                  {dayItems.length > 0 && (
                    <div className="rounded-xl border border-black/10 bg-white px-3 py-2 text-right">
                      <div className="text-[10px] font-sans font-semibold text-slate-500">Progres Sesi</div>
                      <div className="text-sm font-extrabold text-[#16A34A]">
                        {dayDoneCount}/{dayItems.length}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {selectedBlueprint && (
                <div className="px-5 py-4 sm:px-6 bg-white border-b border-[#E7EFFA] grid gap-3 sm:grid-cols-2 text-xs">
                  <div className="space-y-1">
                    <div className="font-bold text-slate-900">Misi Hari Ini</div>
                    <p className="text-slate-600 leading-relaxed">{selectedBlueprint.missionSummary}</p>
                  </div>
                  <div className="space-y-1">
                    <div className="font-bold text-slate-900">Alasan Strategis</div>
                    <p className="text-slate-600 leading-relaxed">{selectedBlueprint.strategyRationale}</p>
                  </div>
                </div>
              )}

              {/* Phase-Specific Intelligent Panels */}
              <div className="p-5 sm:p-6 space-y-5">
                {selectedDate === '2026-12-29' && (
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="inline-flex items-center gap-1.5 text-sm font-extrabold text-slate-900">
                        <Coffee className="h-4 w-4 text-slate-600" />
                        Hari Bebas — Tanpa Agenda Belajar Terjadwal
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed max-w-xl">
                        Tanggal 29 Desember 2026 dikosongkan secara sengaja agar Anda memulai fase pembelajaran utama (30 Des) dengan kondisi fokus optimal.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedDate('2026-12-30')}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] px-4 py-2 text-xs font-bold text-white transition-colors whitespace-nowrap shrink-0"
                    >
                      Lihat Rencana 30 Des
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}

                {selectedDate === '2027-01-06' && (
                  <div className="rounded-xl border border-[#86EFAC] bg-[#F0FDF4] p-5 space-y-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="text-xs font-bold uppercase tracking-wider text-[#15803D]">
                          Simulasi Penuh Terakhir · Komposisi Resmi Preliminary
                        </div>
                        <h3 className="text-lg font-extrabold text-slate-900">
                          {OFFICIAL_PRELIM_TOTAL_QUESTIONS} Soal Pilihan Ganda · {OFFICIAL_PRELIM_DURATION_MINUTES} Menit
                        </h3>
                        <p className="text-xs text-slate-700">
                          Skoring bertingkat: Mudah +3/-1 · Menengah +5/-3 · Sulit +7/-5 · Kosong 0. Tidak ada simulasi penuh lain setelah 6 Jan.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={onLaunchArenaPrelim}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] px-4 py-2.5 text-xs font-bold text-white shadow-xs whitespace-nowrap"
                      >
                        <Swords className="h-4 w-4" />
                        Buka Arena Preliminary
                      </button>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 text-xs">
                      {OFFICIAL_PRELIM_COMPOSITION.map((comp) => (
                        <div
                          key={comp.worldId}
                          className="rounded-lg border border-emerald-200 bg-white px-3 py-2 flex items-center justify-between"
                        >
                          <span className="font-semibold text-slate-800 truncate">
                            {WORLD_MAP[comp.worldId].shortLabel}
                          </span>
                          <span className="font-mono font-bold text-slate-900 tabular-nums">
                            {comp.questionCount}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {selectedDate === '2027-01-07' && (
                  <div className="rounded-xl border border-[#DDD6FE] bg-[#F5F3FF] p-5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="space-y-1">
                        <div className="text-xs font-bold text-[#6D28D9]">
                          Ringkasan Data Simulasi Aktual
                        </div>
                        {weaknessReport.hasSimulationData ? (
                          <div className="text-sm font-bold text-slate-900">
                            Simulasi terbaru: {weaknessReport.latestExamTitle} — Akurasi{' '}
                            <span className="font-mono tabular-nums text-[#6D28D9]">
                              {weaknessReport.latestExamAccuracy}%
                            </span>
                          </div>
                        ) : (
                          <div className="text-sm font-semibold text-slate-800">
                            Belum ada data simulasi yang direkam.
                          </div>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onNavigate('analytics')}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] px-4 py-2 text-xs font-bold text-white whitespace-nowrap"
                      >
                        <BarChart3 className="h-3.5 w-3.5" />
                        Buka Statistik Lengkap
                      </button>
                    </div>
                    {!weaknessReport.hasSimulationData && (
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Diagnostik kesalahan, pacing waktu per soal, dan pemetaan akurasi per bidang akan otomatis terisi setelah Anda menyelesaikan Simulasi Preliminary pada 6 Januari.
                      </p>
                    )}
                  </div>
                )}

                {selectedDate === '2027-01-08' && (
                  <div className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB] p-5 space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <div className="text-xs font-bold text-[#B45309]">
                          Mesin Remediasi Terarah (Top 3 Kelemahan Aktual)
                        </div>
                        <h3 className="text-base font-extrabold text-slate-900">
                          {weaknessReport.hasSimulationData
                            ? '3 Prioritas Perbaikan Terbesar Berdasarkan Data Simulasi'
                            : 'Menunggu Data Hasil Simulasi Preliminary'}
                        </h3>
                      </div>
                      {!weaknessReport.hasSimulationData && (
                        <button
                          type="button"
                          onClick={onLaunchArenaPrelim}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#D97706] hover:bg-[#B45309] px-3.5 py-2 text-xs font-bold text-white whitespace-nowrap"
                        >
                          <Swords className="h-3.5 w-3.5" />
                          Simulasi Sekarang
                        </button>
                      )}
                    </div>
                    {weaknessReport.hasSimulationData ? (
                      <div className="grid gap-3 md:grid-cols-3">
                        {weaknessReport.weaknesses.map((w) => (
                          <div
                            key={w.rank}
                            className="rounded-xl border border-amber-200 bg-white p-3.5 space-y-2 text-xs"
                          >
                            <div className="flex items-center justify-between font-mono font-bold text-amber-800">
                              <span>Prioritas #{w.rank}</span>
                              <span className="tabular-nums">{w.accuracyPct}% akurat</span>
                            </div>
                            <div className="font-bold text-slate-900">
                              {w.worldName} · {w.topicTitle}
                            </div>
                            <p className="text-[11px] text-slate-600 leading-relaxed">
                              {w.reasonSummary}
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-amber-900/90 leading-relaxed">
                        {weaknessReport.waitingMessage}
                      </p>
                    )}
                  </div>
                )}

                {selectedDate === '2027-01-10' && (
                  <div className="rounded-xl border border-[#C7D2FE] bg-[#EEF2FF]/70 p-5 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="text-xs font-bold text-[#4338CA]">
                          Recovery Day · Ringkasan Rumus &amp; Catatan Jebakan (Tanpa Latihan Berat)
                        </div>
                        <p className="text-xs text-slate-700 mt-0.5">
                          Cukup baca ulang poin kunci 6 bidang ini selama ~25 menit, lalu istirahat penuh.
                        </p>
                      </div>
                    </div>
                    <div className="grid gap-3 md:grid-cols-2">
                      {RECOVERY_DAY_SUMMARY_CARDS.map((card) => (
                        <div
                          key={card.worldId}
                          className="rounded-xl border border-[#DCE6F5] bg-white p-4 space-y-2 text-xs"
                        >
                          <div
                            className="font-bold"
                            style={{ color: WORLD_MAP[card.worldId].color }}
                          >
                            {card.title}
                          </div>
                          <ul className="space-y-1 text-slate-700 list-disc pl-4">
                            {card.keyRules.map((rule) => (
                              <li key={rule}>{rule}</li>
                            ))}
                          </ul>
                          <div className="rounded-lg bg-amber-50 border border-amber-200 px-2.5 py-1.5 text-[11px] text-amber-900">
                            <strong>Waspada:</strong> {card.trapWarning}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {selectedDate === '2027-01-11' && (
                  <div className="rounded-xl border border-[#FCD34D] bg-[#FEF3C7]/70 p-5 space-y-3 text-xs">
                    <div className="flex items-center gap-2 font-extrabold text-sm text-amber-950">
                      <ShieldCheck className="h-4 w-4 text-amber-700" />
                      Daftar Periksa Eksekusi Hari Kompetisi
                    </div>
                    <ul className="grid gap-2 sm:grid-cols-2 text-amber-950/90 list-disc pl-4">
                      <li>Komposisi: Mat 10, Fis 10, Stat 15, Eng 15, PIE 15, PTSI 15 (80 soal / 150 mnt).</li>
                      <li>Strategi risiko: soal Hard salah bernilai -5; kosong bernilai 0.</li>
                      <li>Jaga pacing rata-rata ~1,8 menit per soal, amankan soal yakin lebih dulu.</li>
                      <li>Sisakan 10–15 menit terakhir untuk memeriksa soal bertanda ragu.</li>
                    </ul>
                  </div>
                )}

                {/* AGENDA ITEMS FOR SELECTED DATE */}
                {dayItems.length === 0 ? (
                  selectedDate !== '2026-12-29' && (
                    <div className="rounded-xl border border-dashed border-[#BFDBFE] bg-[#F4F8FF] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <div className="text-sm font-bold text-slate-900">
                          Belum ada agenda pada tanggal ini.
                        </div>
                        <p className="text-xs text-slate-600">
                          Tambahkan sesi belajar atau latihan khusus sesuai kebutuhan Anda.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={openAddForSelectedDate}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] px-4 py-2 text-xs font-bold text-white whitespace-nowrap shrink-0"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        Tambah Sesi ke Tanggal Ini
                      </button>
                    </div>
                  )
                ) : (
                  <div className="space-y-3">
                    {dayItems.map((item) => {
                      const world = WORLD_MAP[item.worldId];
                      const topic = getTopicById(item.topicId);
                      const mastery = state.mastery[item.topicId];
                      const masteryLabel = mastery
                        ? MASTERY_LABELS[mastery.status]
                        : 'Belum Dimulai';
                      const masteryScore = mastery?.score ?? 0;
                      const kind = item.activityKind ?? 'learning';
                      const isDone = item.status === 'done';

                      return (
                        <article
                          key={item.id}
                          className={`rounded-2xl border p-4 sm:p-5 transition-colors space-y-3.5 ${
                            isDone
                              ? 'border-[#86EFAC] bg-[#F0FDF4]/60'
                              : 'border-[#CBD8EC] bg-white'
                          }`}
                        >
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div className="flex items-start gap-3 min-w-0">
                              <div
                                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold text-white shadow-2xs"
                                style={{ backgroundColor: world.color }}
                              >
                                {WORLD_MONOS[item.worldId]}
                              </div>
                              <div className="min-w-0 space-y-1">
                                <div className="flex flex-wrap items-center gap-2 text-xs">
                                  <span className="font-bold" style={{ color: world.color }}>
                                    {world.shortLabel}
                                  </span>
                                  <span className="text-slate-300" aria-hidden="true">·</span>
                                  <span className="font-semibold text-slate-700">
                                    {ACTIVITY_KIND_LABELS[kind]}
                                  </span>
                                  <span className="text-slate-300" aria-hidden="true">·</span>
                                  <span className="inline-flex items-center gap-1 font-mono tabular-nums text-slate-600">
                                    <Clock className="h-3 w-3" />
                                    {item.durationMinutes} mnt
                                  </span>
                                  <span className="text-slate-300" aria-hidden="true">·</span>
                                  <span className="text-slate-600">
                                    {PRIORITY_LABELS[item.priority]}
                                  </span>
                                  {item.isUserDefined && (
                                    <>
                                      <span className="text-slate-300" aria-hidden="true">·</span>
                                      <span className="font-semibold text-[#1D4ED8]">Agenda Kustom</span>
                                    </>
                                  )}
                                </div>
                                <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                                  {item.lessonTitle}
                                </h3>
                                {topic && (
                                  <div className="text-[11px] text-slate-500">
                                    Topik Kurikulum: <strong className="text-slate-700">{topic.title}</strong>
                                    {' · '}
                                    Penguasaan Topik:{' '}
                                    <span className="font-mono font-bold text-slate-800 tabular-nums">
                                      {masteryLabel} ({masteryScore}%)
                                    </span>
                                  </div>
                                )}
                              </div>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              <select
                                aria-label={`Status agenda ${item.lessonTitle}`}
                                value={item.status}
                                onChange={(e) =>
                                  onUpdateScheduleStatus(
                                    item.id,
                                    e.target.value as ScheduleItem['status']
                                  )
                                }
                                className="rounded-xl border border-[#CBD8EC] bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800 focus:border-[#2563EB] focus:outline-none"
                              >
                                <option value="pending">Belum Dimulai</option>
                                <option value="in_progress">Sedang Dikerjakan</option>
                                <option value="done">Selesai Sesi</option>
                              </select>
                              <button
                                type="button"
                                aria-label={`Hapus agenda ${item.lessonTitle}`}
                                onClick={() => onDeleteScheduleItem(item.id)}
                                className="rounded-xl p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-colors"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </div>

                          {(item.competencyGoal || item.practiceActivity || item.notes) && (
                            <div className="grid gap-2.5 sm:grid-cols-2 rounded-xl border border-[#E5EDF8] bg-[#F8FAFE] p-3.5 text-xs">
                              {item.competencyGoal && (
                                <div className="space-y-0.5">
                                  <div className="font-bold text-slate-800 flex items-center gap-1">
                                    <Sparkles className="h-3.5 w-3.5 text-[#2563EB]" />
                                    Tujuan Kompetensi
                                  </div>
                                  <p className="text-slate-600 leading-relaxed">{item.competencyGoal}</p>
                                </div>
                              )}
                              {item.practiceActivity && (
                                <div className="space-y-0.5">
                                  <div className="font-bold text-slate-800 flex items-center gap-1">
                                    <CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" />
                                    Aktivitas Latihan
                                  </div>
                                  <p className="text-slate-600 leading-relaxed">{item.practiceActivity}</p>
                                </div>
                              )}
                              {item.notes && (
                                <div className="sm:col-span-2 text-[11px] text-slate-600 border-t border-[#E5EDF8] pt-2">
                                  <strong>Catatan:</strong> {item.notes}
                                </div>
                              )}
                            </div>
                          )}

                          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                            {renderAgendaAction(item)}
                            <span className="text-[11px] text-slate-500">
                              {isDone
                                ? 'Sesi terjadwal selesai (penguasaan topik dihitung terpisah dari skor latihan)'
                                : 'Tandai selesai setelah sesi selesai dilakukan'}
                            </span>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ADD AGENDA MODAL */}
      {showAddModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Tambah Agenda Belajar Baru"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
        >
          <form
            onSubmit={handleSubmitAgenda}
            className="w-full max-w-lg rounded-2xl border border-[#CBD8EC] bg-white p-6 space-y-4 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-slate-900">Tambah Agenda Belajar</h3>
              <button
                type="button"
                aria-label="Tutup modal agenda"
                onClick={() => setShowAddModal(false)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 text-xs">
              <label className="flex flex-col gap-1.5 font-semibold text-slate-700">
                Tanggal (Asia/Jakarta)
                <input
                  type="date"
                  value={formDate}
                  onChange={(e) => setFormDate(e.target.value)}
                  required
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900 focus:border-[#2563EB] focus:bg-white focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5 font-semibold text-slate-700">
                Jenis Aktivitas
                <select
                  value={formActivityKind}
                  onChange={(e) => setFormActivityKind(e.target.value as ScheduleActivityKind)}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900 focus:border-[#2563EB] focus:bg-white focus:outline-none"
                >
                  <option value="learning">Pembelajaran Konsep</option>
                  <option value="practice">Latihan Terstruktur</option>
                  <option value="remediation">Remediasi Terarah</option>
                  <option value="light_practice">Latihan Ringan</option>
                  <option value="recovery">Recovery &amp; Ringkasan</option>
                </select>
              </label>

              <label className="flex flex-col gap-1.5 font-semibold text-slate-700">
                Bidang
                <select
                  value={formWorldId}
                  onChange={(e) => handleWorldSelect(e.target.value as WorldId)}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900 focus:border-[#2563EB] focus:bg-white focus:outline-none"
                >
                  {WORLDS.map((w) => (
                    <option key={w.id} value={w.id}>
                      {w.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5 font-semibold text-slate-700">
                Durasi (menit)
                <input
                  type="number"
                  min={10}
                  max={240}
                  value={formDuration}
                  onChange={(e) => setFormDuration(Number(e.target.value))}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-slate-900 focus:border-[#2563EB] focus:bg-white focus:outline-none"
                />
              </label>

              <label className="sm:col-span-2 flex flex-col gap-1.5 font-semibold text-slate-700">
                Topik Kurikulum Resmi
                <select
                  value={formTopicId}
                  onChange={(e) => setFormTopicId(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900 focus:border-[#2563EB] focus:bg-white focus:outline-none"
                >
                  {getTopicsByWorld(formWorldId).map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.title}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5 font-semibold text-slate-700">
                Prioritas
                <select
                  value={formPriority}
                  onChange={(e) => setFormPriority(e.target.value as ScheduleItem['priority'])}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900 focus:border-[#2563EB] focus:bg-white focus:outline-none"
                >
                  <option value="high">Tinggi</option>
                  <option value="medium">Sedang</option>
                  <option value="low">Rendah</option>
                </select>
              </label>

              <label className="flex flex-col gap-1.5 font-semibold text-slate-700">
                Catatan Opsional
                <input
                  type="text"
                  value={formNotes}
                  onChange={(e) => setFormNotes(e.target.value)}
                  placeholder="Misal: Fokus soal tipe HOTS"
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900 focus:border-[#2563EB] focus:bg-white focus:outline-none"
                />
              </label>
            </div>

            {formDate === '2026-12-29' && (
              <div className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-[11px] text-amber-900">
                Pengingat: 29 Desember 2026 ditetapkan sebagai Hari Bebas dalam rencana standar. Anda tetap dapat menambah agenda secara manual jika diinginkan.
              </div>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Batal
              </button>
              <button
                type="submit"
                className="rounded-xl bg-[#16A34A] hover:bg-[#15803D] px-5 py-2 text-xs font-bold text-white shadow-xs"
              >
                Simpan ke Kalender
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
