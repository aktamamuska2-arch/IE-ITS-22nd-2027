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
import { ALL_QUESTIONS, ALL_TOPICS, getTopicById, getTopicsByWorld } from '../../data/curriculum';
import {
  ERROR_CATEGORY_LABELS,
  MASTERY_LABELS,
  computeReadinessComponents,
  isTopicDueForReview,
} from '../../lib/mastery';
import { computeEnglishCompetencyProfile } from '../../lib/englishEval';

interface AnalyticsViewProps {
  state: AcademyState;
  onOpenTopic: (worldId: WorldId, topicId: string, lessonId: string) => void;
}

const HEATMAP_COLOR: Record<MasteryStatus, string> = {
  not_started: 'bg-[#EEF3FA] text-slate-600 border-[#CBD8EC]',
  introduced: 'bg-blue-50 text-blue-700 border-blue-200',
  practicing: 'bg-amber-50 text-amber-800 border-amber-200',
  developing: 'bg-orange-50 text-orange-800 border-orange-200',
  proficient: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  mastered: 'bg-emerald-600 text-white border-emerald-700',
};

const LIGHT_TOOLTIP_STYLE = {
  backgroundColor: '#FFFFFF',
  border: '1px solid #CBD5E1',
  borderRadius: '12px',
  color: '#0F172A',
  fontSize: '12px',
  boxShadow: '0 4px 12px rgba(15, 23, 42, 0.08)',
};

export function AnalyticsView({ state, onOpenTopic }: AnalyticsViewProps) {
  const readiness = computeReadinessComponents(
    state.mastery,
    state.attempts,
    ALL_TOPICS.length
  );
  const englishProfile = computeEnglishCompetencyProfile(
    state.attempts,
    ALL_QUESTIONS,
    state.mastery
  );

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

  const diffStats = (['easy', 'medium', 'hard', 'advanced'] as const).map((diff) => {
    const items = state.attempts.filter((a) => a.difficulty === diff);
    const ok = items.filter((a) => a.correct).length;
    return {
      difficulty: diff === 'easy' ? 'Dasar' : diff === 'medium' ? 'Menengah' : diff === 'hard' ? 'Sulit' : 'Lanjut',
      akurasi: items.length > 0 ? Math.round((ok / items.length) * 100) : 0,
      jumlah: items.length,
    };
  });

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
    <div className="space-y-8">
      <div className="rounded-2xl border border-[#BFDBFE] bg-gradient-to-r from-[#EAF2FF] via-[#F3F7FF] to-[#EFEAFF] p-5 sm:p-6 shadow-xs space-y-2">
        <div className="text-xs font-bold text-[#1D4ED8]">Diagnostik Kesiapan &amp; Retensi</div>
        <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">Statistik &amp; Kemajuan</h2>
        <p className="text-sm text-slate-700">
          Seluruh grafik dihitung langsung dari riwayat latihan dan penyelesaian materi Anda — tidak ada angka buatan.
        </p>
      </div>

      {/* 4-Component Readiness Overview */}
      <section className="overflow-hidden rounded-2xl border border-[#CBD8EC] bg-white shadow-xs">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#D5E3F7] bg-[#EEF4FD] px-6 py-4">
          <div>
            <h3 className="text-xl font-extrabold text-slate-900">Readiness Overview</h3>
            <p className="text-xs text-slate-600 mt-1">
              Bukan prediksi resmi kelulusan; memisahkan penguasaan konsep, akurasi, kecepatan, dan retensi.
            </p>
          </div>
          {!readiness.hasSufficientData && (
            <span className="rounded-full border border-amber-300 bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
              Kerjakan min. 5 soal untuk data lebih akurat
            </span>
          )}
        </div>
        <div className="p-6">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                label: 'Concept Mastery',
                val: `${readiness.conceptMastery}%`,
                formula: 'Rata-rata skor bukti seluruh 65 topik',
                wellClass: 'border-[#93C5FD] bg-[#E8F1FF]',
                valClass: 'text-[#1D4ED8]',
              },
              {
                label: 'Accuracy',
                val: state.attempts.length > 0 ? `${readiness.accuracy}%` : '—',
                formula: 'Total jawaban benar ÷ total percobaan',
                wellClass: 'border-[#86EFAC] bg-[#E7F9EE]',
                valClass: 'text-[#15803D]',
              },
              {
                label: 'Speed',
                val: state.attempts.length > 0 ? `${readiness.speed}%` : '—',
                formula: 'Benchmark ≤ 45 detik/soal = 100%',
                wellClass: 'border-[#FCD34D] bg-[#FEF3DC]',
                valClass: 'text-[#B45309]',
              },
              {
                label: 'Retention',
                val: Object.values(state.mastery).some((m) => m.attempts > 0) ? `${readiness.retention}%` : '—',
                formula: `Topik aktif tidak overdue (${dueCount} perlu review)`,
                wellClass: 'border-[#C4B5FD] bg-[#EFEAFF]',
                valClass: 'text-[#6D28D9]',
              },
            ].map((c) => (
              <div key={c.label} className={`rounded-xl border p-4 ${c.wellClass}`}>
                <div className="text-xs font-semibold text-slate-700">{c.label}</div>
                <div className={`mt-1.5 font-mono text-2xl font-extrabold tabular-nums ${c.valClass}`}>
                  {c.val}
                </div>
                <div className="mt-1 text-[11px] text-slate-600">{c.formula}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* English Comprehension & Language Lab: 4 Competencies & Misconception Remedial */}
      <section className="overflow-hidden rounded-2xl border border-[#CBD8EC] bg-white shadow-xs">
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#D5E3F7] bg-[#ECFDF5] px-6 py-4">
          <div>
            <h3 className="text-xl font-extrabold text-slate-900">
              English Comprehension &amp; Language Lab — 4 Kompetensi
            </h3>
            <p className="text-xs text-slate-600 mt-1">
              Memisahkan penguasaan bacaan, kosakata kontekstual, tata bahasa, dan pragmatik beserta diagnosis lab remedial.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 font-mono text-xs font-bold text-slate-700 tabular-nums">
            <span>Percobaan: {englishProfile.totalAttempts}</span>
            <span>·</span>
            <span>
              Akurasi:{' '}
              {englishProfile.overallAccuracy !== null
                ? `${englishProfile.overallAccuracy}%`
                : '—'}
            </span>
            <span>·</span>
            <span>Penguasaan 9 Topik: {englishProfile.topicMasteryAvg}%</span>
          </div>
        </div>

        <div className="p-6 space-y-5">
          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {englishProfile.competencies.map((comp) => {
              const targetTopic = getTopicById(comp.recommendedTopicId);
              const badgeCls =
                comp.statusLabel === 'Kuat'
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                  : comp.statusLabel === 'Berkembang'
                  ? 'border-blue-300 bg-blue-50 text-blue-800'
                  : comp.statusLabel === 'Perlu Remedial'
                  ? 'border-amber-300 bg-amber-50 text-amber-900'
                  : 'border-slate-200 bg-slate-50 text-slate-600';
              return (
                <div
                  key={comp.competency}
                  className="flex flex-col justify-between rounded-xl border border-[#CBD8EC] bg-[#F8FAFC] p-4 space-y-3"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-md border px-2 py-0.5 text-[10px] font-bold ${badgeCls}`}
                      >
                        {comp.statusLabel}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-slate-500 tabular-nums">
                        {comp.attempts} soal
                      </span>
                    </div>
                    <div className="text-sm font-extrabold text-slate-900">{comp.label}</div>
                    <div className="font-mono text-2xl font-extrabold text-[#0D9488] tabular-nums">
                      {comp.accuracy !== null ? `${comp.accuracy}%` : '—'}
                    </div>
                    <p className="text-[11px] text-slate-600 leading-relaxed">{comp.description}</p>
                  </div>
                  {targetTopic?.lessons[0] && (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenTopic('language', targetTopic.id, targetTopic.lessons[0].id)
                      }
                      className="w-full rounded-lg border border-[#CBD8EC] bg-white hover:bg-[#EFF6FF] hover:border-[#93C5FD] py-1.5 text-xs font-bold text-[#1D4ED8] transition-colors"
                    >
                      Latih: {targetTopic.title}
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          <div className="rounded-xl border border-[#CBD8EC] bg-[#F8FAFC] p-4 space-y-3">
            <div className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
              Diagnosis Pola Kesalahan &amp; Rekomendasi Lab Remedial
            </div>
            {englishProfile.remedialRecommendations.length === 0 ? (
              <p className="text-xs text-slate-600 leading-relaxed">
                Belum ada pola miskonsepsi Bahasa Inggris tercatat. Jika muncul kesalahan pada Reading Missions, Lesson, atau Arena, sistem otomatis memetakannya ke lab remedial yang tepat.
              </p>
            ) : (
              <div className="grid gap-3 md:grid-cols-2">
                {englishProfile.remedialRecommendations.map((rec) => {
                  const targetTopic = getTopicById(rec.topicId);
                  return (
                    <div
                      key={rec.misconceptionTag}
                      className="rounded-xl border border-amber-200 bg-white p-3.5 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-bold text-amber-900">{rec.remedialLabel}</span>
                        <span className="rounded bg-amber-100 px-2 py-0.5 font-mono text-[11px] font-bold text-amber-900 tabular-nums">
                          {rec.count}x keliru
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-slate-800">{rec.patternLabel}</p>
                      <p className="text-[11px] text-slate-600 leading-relaxed">{rec.advice}</p>
                      {targetTopic?.lessons[0] && (
                        <button
                          type="button"
                          onClick={() =>
                            onOpenTopic('language', targetTopic.id, targetTopic.lessons[0].id)
                          }
                          className="inline-flex items-center rounded-lg bg-[#0D9488] px-3 py-1.5 text-[11px] font-bold text-white hover:opacity-95"
                        >
                          Buka Lab Remedial: {targetTopic.title}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 65-Topic Subject Mastery Heatmap */}
      <section className="overflow-hidden rounded-2xl border border-[#CBD8EC] bg-white shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#D5E3F7] bg-[#EEF4FD] px-6 py-4">
          <div>
            <h3 className="text-xl font-extrabold text-slate-900">Subject Mastery Heatmap (65 Topik)</h3>
            <p className="text-xs text-slate-600 mt-1">Klik kotak topik mana pun untuk langsung membuka materinya.</p>
          </div>
          <div className="flex flex-wrap gap-3 text-[11px] text-slate-700">
            {(['not_started', 'introduced', 'practicing', 'developing', 'proficient', 'mastered'] as MasteryStatus[]).map((st) => (
              <span key={st} className="inline-flex items-center gap-1.5 font-medium">
                <span className={`inline-block h-2.5 w-2.5 rounded-sm border ${HEATMAP_COLOR[st]}`} />
                {MASTERY_LABELS[st]}
              </span>
            ))}
          </div>
        </div>
        <div className="p-6 space-y-5">
          {WORLDS.map((w) => {
            const topics = getTopicsByWorld(w.id);
            return (
              <div key={w.id} className="space-y-2">
                <div className="text-xs font-bold text-slate-800">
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
                        className={`rounded-lg border px-2.5 py-2 text-left text-[10px] transition-all hover:shadow-xs ${HEATMAP_COLOR[st]}`}
                      >
                        <div className="font-mono font-bold tabular-nums">#{t.order}</div>
                        <div className="truncate font-semibold">{t.title}</div>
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
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#CBD8EC] border-t-4 border-t-[#2563EB] bg-white p-6 space-y-4 shadow-xs">
          <h3 className="text-lg font-extrabold text-slate-900">Profil Penguasaan Lintas Dunia</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="#CBD5E1" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: '#475569' }} />
                <Radar dataKey="skor" stroke="#2563EB" fill="#2563EB" fillOpacity={0.22} />
                <Tooltip contentStyle={LIGHT_TOOLTIP_STYLE} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-[#CBD8EC] border-t-4 border-t-[#0D9488] bg-white p-6 space-y-4 shadow-xs">
          <h3 className="text-lg font-extrabold text-slate-900">Performa per Tingkat Kesulitan</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={diffStats} margin={{ top: 10, right: 10, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="difficulty" tick={{ fontSize: 11, fill: '#475569' }} stroke="#CBD5E1" />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#475569' }} stroke="#CBD5E1" />
                <Tooltip contentStyle={LIGHT_TOOLTIP_STYLE} cursor={{ fill: 'rgba(15, 23, 42, 0.04)' }} />
                <Bar dataKey="akurasi" name="Akurasi (%)" fill="#0D9488" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Daily Progress + Error Analysis */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#CBD8EC] border-t-4 border-t-[#7C3AED] bg-white p-6 space-y-4 shadow-xs">
          <h3 className="text-lg font-extrabold text-slate-900">Aktivitas Harian (Jumlah Soal)</h3>
          {dailyData.length === 0 ? (
            <p className="py-12 text-center text-xs text-slate-500">
              Belum ada aktivitas harian tercatat. Selesaikan satu pelajaran atau latihan untuk mulai melihat tren.
            </p>
          ) : (
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dailyData} margin={{ top: 10, right: 10, left: -16, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#475569' }} stroke="#CBD5E1" />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#475569' }} stroke="#CBD5E1" />
                  <Tooltip contentStyle={LIGHT_TOOLTIP_STYLE} cursor={{ fill: 'rgba(15, 23, 42, 0.04)' }} />
                  <Bar dataKey="soal" name="Soal" fill="#7C3AED" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-[#CBD8EC] border-t-4 border-t-[#D97706] bg-white p-6 space-y-4 shadow-xs">
          <h3 className="text-lg font-extrabold text-slate-900">Analisis Kategori Kesalahan</h3>
          {errData.length === 0 ? (
            <p className="py-12 text-center text-xs text-slate-500">
              Belum ada catatan kesalahan. Ketika jawaban salah muncul, sistem mengklasifikasikannya di sini.
            </p>
          ) : (
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={errData} layout="vertical" margin={{ top: 5, right: 16, left: 20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis type="number" allowDecimals={false} tick={{ fontSize: 11, fill: '#475569' }} stroke="#CBD5E1" />
                  <YAxis type="category" dataKey="category" width={120} tick={{ fontSize: 10, fill: '#475569' }} stroke="#CBD5E1" />
                  <Tooltip contentStyle={LIGHT_TOOLTIP_STYLE} cursor={{ fill: 'rgba(15, 23, 42, 0.04)' }} />
                  <Bar dataKey="jumlah" name="Jumlah" fill="#D97706" radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
