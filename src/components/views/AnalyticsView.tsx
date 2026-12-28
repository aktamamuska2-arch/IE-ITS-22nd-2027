import {
  Bar,
  BarChart,
  CartesianGrid,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { AcademyState, ErrorCategory, MasteryStatus, WorldId } from '../../types/academy';
import { WORLDS } from '../../data/worlds';
import { ALL_TOPICS, getTopicsByWorld } from '../../data/curriculum';
import {
  ERROR_CATEGORY_LABELS,
  MASTERY_LABELS,
  computeReadinessComponents,
  isTopicDueForReview,
} from '../../lib/mastery';

interface AnalyticsViewProps {
  state: AcademyState;
  onOpenTopic: (worldId: WorldId, topicId: string, lessonId: string) => void;
}

const HEATMAP_COLOR: Record<MasteryStatus, string> = {
  not_started: 'bg-slate-100 text-slate-500 border-slate-200',
  introduced: 'bg-blue-50 text-blue-800 border-blue-200',
  practicing: 'bg-amber-50 text-amber-800 border-amber-200',
  developing: 'bg-amber-100 text-amber-900 border-amber-300',
  proficient: 'bg-emerald-100 text-emerald-900 border-emerald-300',
  mastered: 'bg-emerald-600 text-white border-emerald-700',
};

export function AnalyticsView({ state, onOpenTopic }: AnalyticsViewProps) {
  const readiness = computeReadinessComponents(
    state.mastery,
    state.attempts,
    ALL_TOPICS.length
  );

  // Daily progress data from real activity
  const dailyData = Object.values(state.dailyActivity)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(-10)
    .map((d) => ({
      date: d.date.slice(5),
      soal: d.questionsAnswered,
      akurasi:
        d.questionsAnswered > 0
          ? Math.round((d.questionsCorrect / d.questionsAnswered) * 100)
          : 0,
      menit: Math.round(d.studyMinutes),
    }));

  // Performance by difficulty from real attempts
  const diffStats = (['easy', 'medium', 'hard', 'advanced'] as const).map((diff) => {
    const items = state.attempts.filter((a) => a.difficulty === diff);
    const ok = items.filter((a) => a.correct).length;
    return {
      difficulty: diff === 'easy' ? 'Dasar' : diff === 'medium' ? 'Menengah' : diff === 'hard' ? 'Sulit' : 'Lanjut',
      akurasi: items.length > 0 ? Math.round((ok / items.length) * 100) : 0,
      jumlah: items.length,
    };
  });

  // Radar across 6 worlds based strictly on real mastery evidence scores
  const radarData = WORLDS.map((w) => {
    const topics = getTopicsByWorld(w.id);
    const avg =
      topics.length > 0
        ? Math.round(
            topics.reduce((s, t) => s + (state.mastery[t.id]?.score ?? 0), 0) /
              topics.length
          )
        : 0;
    return { subject: w.shortLabel, skor: avg };
  });

  // Error categories from real wrong attempts
  const errCounts: Record<ErrorCategory, number> = {
    conceptual: 0,
    formula_selection: 0,
    calculation: 0,
    interpretation: 0,
    procedural: 0,
    time_management: 0,
  };
  for (const a of state.attempts) {
    if (!a.correct && a.errorCategory) errCounts[a.errorCategory]++;
  }
  const errData = Object.entries(errCounts)
    .filter(([, v]) => v > 0)
    .map(([k, v]) => ({ category: ERROR_CATEGORY_LABELS[k as ErrorCategory], jumlah: v }));

  const dueCount = Object.values(state.mastery).filter((m) => isTopicDueForReview(m)).length;

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">Analytics Dashboard</h2>
        <p className="text-sm text-slate-600">
          Seluruh grafik dihitung langsung dari riwayat latihan dan penyelesaian lesson Anda — tidak ada angka buatan.
        </p>
      </div>

      {/* 4-Component Readiness Overview (no fake single prediction score) */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-slate-900">Readiness Overview (4 Komponen Terpisah)</h3>
            <p className="text-xs text-slate-500">
              Bukan prediksi resmi kelulusan kompetisi; indikator ini memisahkan penguasaan konsep, akurasi, kecepatan, dan retensi.
            </p>
          </div>
          {!readiness.hasSufficientData && (
            <span className="text-xs text-amber-700 font-medium">
              Kerjakan min. 5 soal untuk data lebih akurat
            </span>
          )}
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: 'Concept Mastery',
              val: `${readiness.conceptMastery}%`,
              formula: 'Rata-rata skor bukti seluruh 65 topik',
            },
            {
              label: 'Accuracy',
              val: state.attempts.length > 0 ? `${readiness.accuracy}%` : '—',
              formula: 'Total jawaban benar ÷ total percobaan',
            },
            {
              label: 'Speed',
              val: state.attempts.length > 0 ? `${readiness.speed}%` : '—',
              formula: 'Benchmark ≤ 45 detik/soal = 100%',
            },
            {
              label: 'Retention',
              val: Object.values(state.mastery).some((m) => m.attempts > 0) ? `${readiness.retention}%` : '—',
              formula: `Topik aktif tidak overdue (${dueCount} perlu review)`,
            },
          ].map((c) => (
            <div key={c.label} className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
              <div className="text-xs font-medium text-slate-600">{c.label}</div>
              <div className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                {c.val}
              </div>
              <div className="mt-1 text-[11px] text-slate-500">{c.formula}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 65-Topic Subject Mastery Heatmap */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-slate-900">Subject Mastery Heatmap (65 Topik)</h3>
            <p className="text-xs text-slate-500">Klik kotak topik mana pun untuk langsung membuka materinya.</p>
          </div>
          <div className="flex flex-wrap gap-2 text-[10px] text-slate-600">
            {(['not_started', 'introduced', 'practicing', 'developing', 'proficient', 'mastered'] as MasteryStatus[]).map((st) => (
              <span key={st} className="inline-flex items-center gap-1">
                <span className={`inline-block h-2.5 w-2.5 rounded-sm border ${HEATMAP_COLOR[st]}`} />
                {MASTERY_LABELS[st]}
              </span>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          {WORLDS.map((w) => {
            const topics = getTopicsByWorld(w.id);
            return (
              <div key={w.id} className="space-y-1.5">
                <div className="text-xs font-semibold text-slate-700">
                  {w.name} ({topics.length})
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-1.5">
                  {topics.map((t) => {
                    const m = state.mastery[t.id];
                    const st = m?.status ?? 'not_started';
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => onOpenTopic(w.id, t.id, t.lessons[0].id)}
                        title={`${t.title} — ${MASTERY_LABELS[st]} (${m?.score ?? 0}%)`}
                        className={`rounded-md border px-2 py-2 text-left text-[10px] transition-opacity hover:opacity-85 ${HEATMAP_COLOR[st]}`}
                      >
                        <div className="font-mono font-bold tabular-nums">#{t.order}</div>
                        <div className="truncate font-medium">{t.title}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Charts Row */}
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
          <h3 className="text-sm font-bold text-slate-900">Profil Penguasaan Lintas Dunia</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11 }} />
                <Radar dataKey="skor" stroke="#1D4ED8" fill="#1D4ED8" fillOpacity={0.22} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
          <h3 className="text-sm font-bold text-slate-900">Performa per Tingkat Kesulitan</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={diffStats} margin={{ top: 10, right: 10, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="difficulty" tick={{ fontSize: 11 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="akurasi" name="Akurasi (%)" fill="#0F766E" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Daily Progress + Error Analysis */}
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
          <h3 className="text-sm font-bold text-slate-900">Aktivitas Harian (Jumlah Soal)</h3>
          {dailyData.length === 0 ? (
            <p className="py-12 text-center text-xs text-slate-500">
              Belum ada aktivitas harian tercatat. Selesaikan satu lesson atau latihan untuk mulai melihat tren.
            </p>
          ) : (
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dailyData} margin={{ top: 10, right: 10, left: -16, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="soal" name="Soal" fill="#6D28D9" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
          <h3 className="text-sm font-bold text-slate-900">Analisis Kategori Kesalahan</h3>
          {errData.length === 0 ? (
            <p className="py-12 text-center text-xs text-slate-500">
              Belum ada catatan kesalahan. Ketika jawaban salah muncul, sistem mengklasifikasikannya di sini.
            </p>
          ) : (
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={errData} layout="vertical" margin={{ top: 5, right: 16, left: 20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis type="number" allowDecimals={false} tick={{ fontSize: 11 }} />
                  <YAxis type="category" dataKey="category" width={120} tick={{ fontSize: 10 }} />
                  <Tooltip />
                  <Bar dataKey="jumlah" name="Jumlah" fill="#B45309" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
