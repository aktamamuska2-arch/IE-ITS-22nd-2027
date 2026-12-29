import { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { pieChartMetrics } from '../../../lib/statsPhysicsEval';

type Mode = 'charts' | 'inference';
type ChartKind = 'histogram' | 'pie' | 'line';

const HIST_BASE = [
  { kelas: '196–198', mid: 197, freq: 12 },
  { kelas: '198–200', mid: 199, freq: 25 },
  { kelas: '200–202', mid: 201, freq: 35 },
  { kelas: '202–204', mid: 203, freq: 22 },
  { kelas: '204–206', mid: 205, freq: 6 },
];

const LINE_BASE = [
  { bulan: 'Jan', unit: 120 },
  { bulan: 'Feb', unit: 138 },
  { bulan: 'Mar', unit: 165 },
  { bulan: 'Apr', unit: 140 },
  { bulan: 'Mei', unit: 168 },
  { bulan: 'Jun', unit: 185 },
  { bulan: 'Jul', unit: 174 },
  { bulan: 'Agu', unit: 195 },
  { bulan: 'Sep', unit: 210 },
  { bulan: 'Okt', unit: 205 },
  { bulan: 'Nov', unit: 230 },
  { bulan: 'Des', unit: 255 },
];

export function StatisticsFoundationsLab({ initialMode }: { initialMode?: string }) {
  const [mode, setMode] = useState<Mode>(initialMode === 'inference' ? 'inference' : 'charts');
  const [chartKind, setChartKind] = useState<ChartKind>('histogram');
  const [shiftGram, setShiftGram] = useState(0);

  // Pie defect counts (guidebook total 200)
  const [goresan, setGoresan] = useState(90);
  const [penyok, setPenyok] = useState(70);
  const [pudar, setPudar] = useState(40);

  // Line peak adjustment
  const [desPeak, setDesPeak] = useState(255);

  // Inference workbench
  const [sampleMean, setSampleMean] = useState(199.8);
  const [sampleSize, setSampleSize] = useState(100);
  const [sampleSigma, setSampleSigma] = useState(2.5);
  const [claimMu0, setClaimMu0] = useState(200);

  const histData = HIST_BASE.map((b, i) => ({
    ...b,
    freq: Math.max(1, b.freq + Math.round((i - 2) * shiftGram * 2)),
  }));
  const histTotal = histData.reduce((s, b) => s + b.freq, 0);

  const pieMetrics = pieChartMetrics([
    { label: 'Goresan', count: goresan },
    { label: 'Penyok', count: penyok },
    { label: 'Warna Pudar', count: pudar },
  ]);
  const pieColors = ['#D49A4F', '#4EA875', '#C96662'];

  const lineData = LINE_BASE.map((p) => (p.bulan === 'Des' ? { ...p, unit: desPeak } : p));

  const se = sampleSigma / Math.sqrt(Math.max(2, sampleSize));
  const margin95 = 1.96 * se;
  const ciLow = sampleMean - margin95;
  const ciHigh = sampleMean + margin95;
  const zStat = (sampleMean - claimMu0) / se;
  const rejectH0 = Math.abs(zStat) > 1.96;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-200 pb-3">
        {[
          { id: 'charts' as const, label: 'Trio Grafik Deskriptif' },
          { id: 'inference' as const, label: 'Inferensial: Estimasi & Uji Hipotesis' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setMode(t.id)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              mode === t.id
                ? 'bg-[#7C3AED] text-white'
                : 'bg-slate-50 text-slate-600 hover:text-slate-900 border border-slate-200'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {mode === 'charts' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'histogram' as const, label: 'Histogram (Kontinu, Tanpa Celah)' },
                { id: 'pie' as const, label: 'Pie Chart (360° Proporsi)' },
                { id: 'line' as const, label: 'Line Chart (Time-Series)' },
              ].map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setChartKind(c.id)}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    chartKind === c.id
                      ? 'bg-[#F5F3FF] text-[#6D28D9] border border-violet-200'
                      : 'bg-slate-50 text-slate-500 border border-slate-200 hover:text-slate-900'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
            <span className="text-[11px] font-mono text-slate-500">
              {chartKind === 'histogram'
                ? `Total Kemasan: ${histTotal} unit`
                : chartKind === 'pie'
                ? `Total Cacat: ${pieMetrics.total} unit (360°)`
                : '12 Periode Bulanan'}
            </span>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            <div className="lg:col-span-2 h-64 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3">
              {chartKind === 'histogram' && (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={histData} barCategoryGap={0} barGap={0}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                    <XAxis dataKey="kelas" tick={{ fontSize: 11, fill: '#475569' }} />
                    <YAxis tick={{ fontSize: 11, fill: '#475569' }} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#CBD5E1', color: '#0F172A', fontSize: 12 }}
                    />
                    <Bar dataKey="freq" name="Frekuensi (unit)" stroke="#FFFFFF" strokeWidth={1}>
                      {histData.map((_, i) => (
                        <Cell key={i} fill={i === 2 ? '#D49A4F' : '#58946D'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              )}

              {chartKind === 'pie' && (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Tooltip
                      contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#CBD5E1', color: '#0F172A', fontSize: 12 }}
                    />
                    <Pie
                      data={pieMetrics.slices}
                      dataKey="count"
                      nameKey="label"
                      cx="50%"
                      cy="50%"
                      outerRadius={88}
                      label={({ name, percent }) => `${name} (${((percent ?? 0) * 100).toFixed(0)}%)`}
                    >
                      {pieMetrics.slices.map((_, idx) => (
                        <Cell key={idx} fill={pieColors[idx]} stroke="#FFFFFF" strokeWidth={2} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              )}

              {chartKind === 'line' && (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={lineData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="bulan" tick={{ fontSize: 11, fill: '#475569' }} />
                    <YAxis tick={{ fontSize: 11, fill: '#475569' }} domain={[100, 320]} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#CBD5E1', color: '#0F172A', fontSize: 12 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="unit"
                      name="Permintaan (unit)"
                      stroke="#9A80E8"
                      strokeWidth={2.5}
                      dot={{ r: 3.5, fill: '#D49A4F' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3 text-xs">
              {chartKind === 'histogram' && (
                <>
                  <div className="font-semibold text-slate-900">Pengaturan Berat Gula Kontinu</div>
                  <label className="block space-y-1">
                    <span className="text-slate-600">
                      Pergeseran Kemencengan: <strong className="font-mono text-slate-900">{shiftGram}</strong>
                    </span>
                    <input
                      type="range"
                      min={-4}
                      max={4}
                      step={1}
                      value={shiftGram}
                      onChange={(e) => setShiftGram(Number(e.target.value))}
                      className="w-full accent-[#9A80E8]"
                    />
                  </label>
                  <p className="text-slate-600 leading-relaxed">
                    Perhatikan <strong className="text-slate-900">batang saling berimpit tanpa celah</strong> (`barCategoryGap=0`) karena berat adalah data kuantitatif kontinu per interval kelas.
                  </p>
                </>
              )}

              {chartKind === 'pie' && (
                <>
                  <div className="font-semibold text-slate-900">Komposisi Jenis Cacat (360°)</div>
                  <label className="block space-y-1">
                    <span className="text-slate-600">Goresan: <strong className="font-mono text-slate-900">{goresan}</strong> ({pieMetrics.slices[0].angleDeg.toFixed(1)}°)</span>
                    <input type="range" min={10} max={150} value={goresan} onChange={(e) => setGoresan(Number(e.target.value))} className="w-full accent-[#D49A4F]" />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-slate-600">Penyok: <strong className="font-mono text-slate-900">{penyok}</strong> ({pieMetrics.slices[1].angleDeg.toFixed(1)}°)</span>
                    <input type="range" min={10} max={150} value={penyok} onChange={(e) => setPenyok(Number(e.target.value))} className="w-full accent-[#4EA875]" />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-slate-600">Warna Pudar: <strong className="font-mono text-slate-900">{pudar}</strong> ({pieMetrics.slices[2].angleDeg.toFixed(1)}°)</span>
                    <input type="range" min={10} max={150} value={pudar} onChange={(e) => setPudar(Number(e.target.value))} className="w-full accent-[#C96662]" />
                  </label>
                </>
              )}

              {chartKind === 'line' && (
                <>
                  <div className="font-semibold text-slate-900">Tren Permintaan Time-Series</div>
                  <label className="block space-y-1">
                    <span className="text-slate-600">Permintaan Desember: <strong className="font-mono text-slate-900">{desPeak} unit</strong></span>
                    <input type="range" min={150} max={310} value={desPeak} onChange={(e) => setDesPeak(Number(e.target.value))} className="w-full accent-[#9A80E8]" />
                  </label>
                  <p className="text-slate-600 leading-relaxed">
                    Pertumbuhan Jan → Des: <strong className="font-mono text-slate-900">{(((desPeak - 120) / 120) * 100).toFixed(1)}%</strong>. Titik terhubung berurutan khusus untuk data antarwaktu.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3 text-xs">
            <div className="font-semibold text-slate-900">Parameter Sampel Kemasan Produksi</div>
            <label className="block space-y-1">
              <span className="text-slate-600">Rata-rata Sampel (x̄): <strong className="font-mono text-slate-900">{sampleMean.toFixed(1)} g</strong></span>
              <input type="range" min={197} max={203} step={0.1} value={sampleMean} onChange={(e) => setSampleMean(Number(e.target.value))} className="w-full accent-[#9A80E8]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Ukuran Sampel (n): <strong className="font-mono text-slate-900">{sampleSize} kemasan</strong></span>
              <input type="range" min={25} max={250} step={5} value={sampleSize} onChange={(e) => setSampleSize(Number(e.target.value))} className="w-full accent-[#9A80E8]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Simpangan Baku (σ): <strong className="font-mono text-slate-900">{sampleSigma.toFixed(1)} g</strong></span>
              <input type="range" min={1} max={5} step={0.1} value={sampleSigma} onChange={(e) => setSampleSigma(Number(e.target.value))} className="w-full accent-[#9A80E8]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Klaim Hipotesis Nol (μ₀): <strong className="font-mono text-slate-900">{claimMu0.toFixed(1)} g</strong></span>
              <input type="range" min={198} max={202} step={0.5} value={claimMu0} onChange={(e) => setClaimMu0(Number(e.target.value))} className="w-full accent-[#D49A4F]" />
            </label>
          </div>

          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3 text-xs">
            <div className="font-semibold text-slate-900">Keluaran Inferensial Populasi (α = 5%)</div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-slate-500">1. Estimasi Selang 95% μ</div>
                <div className="mt-1 font-mono text-sm font-semibold tabular-nums text-[#6D28D9]">
                  [{ciLow.toFixed(2)}, {ciHigh.toFixed(2)}] g
                </div>
                <div className="mt-1 text-[11px] text-slate-500">Margin error ±{margin95.toFixed(2)} g</div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-slate-500">2. Uji Hipotesis H₀: μ = {claimMu0}</div>
                <div className="mt-1 font-mono text-sm font-semibold tabular-nums text-slate-900">
                  z = {zStat.toFixed(2)}
                </div>
                <div className={`mt-1 text-[11px] font-medium ${rejectH0 ? 'text-[#B45309]' : 'text-[#15803D]'}`}>
                  {rejectH0 ? 'Tolak H₀ (|z| > 1,96)' : 'Gagal Tolak H₀ (konsisten)'}
                </div>
              </div>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Perhatikan: menaikkan ukuran sampel <strong className="font-mono text-slate-900">n</strong> mempersempit interval estimasi dan memperbesar sensitivitas uji hipotesis terhadap penyimpangan kecil.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
