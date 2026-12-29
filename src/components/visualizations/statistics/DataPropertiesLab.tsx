import { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  descriptiveStatsFull,
  groupedDescriptiveStats,
  normalPDF,
} from '../../../lib/statsPhysicsEval';

type Mode = 'central' | 'spread' | 'shape' | 'boxplot' | 'grouped';

const PRESETS: Record<string, { label: string; values: number[]; sampleNote: string }> = {
  guidebook_n6: {
    label: 'Guidebook n=6 (4,9–11,7)',
    values: [4.9, 6.3, 7.7, 8.9, 10.3, 11.7],
    sampleNote: 'Contoh kuartil guidebook hlm. 134',
  },
  saham_n8: {
    label: 'Guidebook Saham (n=8)',
    values: [17, 16, 21, 18, 13, 16, 12, 11],
    sampleNote: 'Contoh variansi sampel guidebook hlm. 134–135',
  },
  uang_saku: {
    label: 'Uang Saku + Outlier 6000',
    values: [800, 900, 900, 1000, 6000],
    sampleNote: 'Contoh dampak outlier ekstrem guidebook hlm. 136',
  },
  box_demo: {
    label: 'Uji Box Plot & Fence',
    values: [10, 12, 13, 14, 15, 16, 17, 18, 19, 30, 42],
    sampleNote: 'Memuat suspect & highly suspect outlier',
  },
};

const GROUPED_BASE = [
  { lower: 14.5, upper: 19.5, freq: 18 },
  { lower: 19.5, upper: 24.5, freq: 74 },
  { lower: 24.5, upper: 29.5, freq: 62 },
  { lower: 29.5, upper: 34.5, freq: 26 },
  { lower: 34.5, upper: 39.5, freq: 20 },
];

export function DataPropertiesLab({ initialMode }: { initialMode?: string }) {
  const [mode, setMode] = useState<Mode>(
    initialMode === 'spread' ||
      initialMode === 'shape' ||
      initialMode === 'boxplot' ||
      initialMode === 'grouped'
      ? initialMode
      : 'central'
  );
  const [rawText, setRawText] = useState('10, 12, 13, 14, 15, 16, 17, 18, 19, 30, 42');
  const [outlierPull, setOutlierPull] = useState(0);
  const [empMu, setEmpMu] = useState(70);
  const [empSigma, setEmpSigma] = useState(5);
  const [groupedClasses, setGroupedClasses] = useState(GROUPED_BASE);

  const values = useMemo(() => {
    const parsed = rawText
      .split(/[,;\s]+/)
      .map((s) => parseFloat(s))
      .filter((n) => Number.isFinite(n));
    if (parsed.length === 0) return [10, 12, 14];
    if (outlierPull !== 0 && parsed.length > 0) {
      const next = [...parsed];
      next[next.length - 1] = Number((next[next.length - 1] + outlierPull).toFixed(2));
      return next;
    }
    return parsed;
  }, [rawText, outlierPull]);

  const stats = useMemo(() => descriptiveStatsFull(values), [values]);
  const grouped = useMemo(() => groupedDescriptiveStats(groupedClasses), [groupedClasses]);

  const empiricalData = useMemo(() => {
    const pts: { x: number; pdf: number; band: string }[] = [];
    const start = empMu - 3.5 * empSigma;
    const end = empMu + 3.5 * empSigma;
    const step = (end - start) / 70;
    for (let i = 0; i <= 70; i++) {
      const x = start + i * step;
      const dist = Math.abs(x - empMu) / empSigma;
      const band = dist <= 1 ? '68%' : dist <= 2 ? '95%' : dist <= 3 ? '99.7%' : 'Ekor';
      pts.push({ x: Number(x.toFixed(1)), pdf: Number(normalPDF(x, empMu, empSigma).toFixed(4)), band });
    }
    return pts;
  }, [empMu, empSigma]);

  // SVG Boxplot horizontal coordinate mapper
  const boxCoords = useMemo(() => {
    const lo = Math.min(stats.min, stats.outerLowerFence);
    const hi = Math.max(stats.max, stats.outerUpperFence);
    const span = Math.max(1e-6, hi - lo);
    const mapX = (val: number) => 40 + ((val - lo) / span) * 440;
    const normalVals = stats.points.filter((p) => p.boxClass === 'normal').map((p) => p.value);
    const wLow = normalVals.length > 0 ? Math.min(...normalVals) : stats.q1;
    const wHigh = normalVals.length > 0 ? Math.max(...normalVals) : stats.q3;
    return { mapX, wLow, wHigh };
  }, [stats]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-200 pb-3">
        {[
          { id: 'central' as const, label: 'Pemusatan & Outlier' },
          { id: 'spread' as const, label: 'Variansi (s² vs σ²) & Kuartil' },
          { id: 'shape' as const, label: 'Empirical Rule & Skewness' },
          { id: 'boxplot' as const, label: 'Box Plot & Pagar Fence' },
          { id: 'grouped' as const, label: 'Kalkulator Data Kelompok' },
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

      {mode !== 'grouped' && mode !== 'shape' && (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-2.5 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-medium text-slate-700">Data Pengamatan (pisahkan koma)</span>
            <div className="flex flex-wrap gap-2">
              {Object.entries(PRESETS).map(([k, p]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => {
                    setRawText(p.values.join(', '));
                    setOutlierPull(0);
                  }}
                  className="text-[11px] text-[#6D28D9] hover:underline"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-3 items-center">
            <input
              type="text"
              value={rawText}
              onChange={(e) => {
                setRawText(e.target.value);
                setOutlierPull(0);
              }}
              aria-label="Data numerik"
              className="sm:col-span-2 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-2 font-mono text-xs text-slate-900"
            />
            <label className="space-y-1">
              <span className="text-[11px] text-slate-500">
                Geser Nilai Terakhir: <strong className="font-mono text-[#B45309]">{outlierPull >= 0 ? `+${outlierPull}` : outlierPull}</strong>
              </span>
              <input
                type="range"
                min={-10}
                max={40}
                step={1}
                value={outlierPull}
                onChange={(e) => setOutlierPull(Number(e.target.value))}
                className="w-full accent-[#D49A4F]"
              />
            </label>
          </div>
        </div>
      )}

      {mode === 'central' && (
        <div className="grid gap-4 sm:grid-cols-3 text-xs">
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-1">
            <div className="text-slate-500">Mean (x̄) — Sensitif Outlier</div>
            <div className="font-mono text-2xl font-semibold text-[#6D28D9] tabular-nums">
              {stats.mean.toFixed(2)}
            </div>
            <div className="text-[11px] text-slate-500">Titik tumpu seluruh {stats.count} pengamatan</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-1">
            <div className="text-slate-500">Median (Q₂) — Tahan Outlier</div>
            <div className="font-mono text-2xl font-semibold text-[#15803D] tabular-nums">
              {stats.median.toFixed(2)}
            </div>
            <div className="text-[11px] text-slate-500">Posisi tengah ({(stats.count + 1) / 2}) setelah urut</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-1">
            <div className="text-slate-500">Modus — Frekuensi Terbanyak</div>
            <div className="font-mono text-2xl font-semibold text-[#B45309] tabular-nums">
              {stats.modes.length > 0 ? stats.modes.join(', ') : 'Tidak ada'}
            </div>
            <div className="text-[11px] text-slate-500">
              Bentuk terdeteksi: {stats.shapeLabel.replace('_', '-')}
            </div>
          </div>
        </div>
      )}

      {mode === 'spread' && (
        <div className="grid gap-4 lg:grid-cols-2 text-xs">
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2.5">
            <div className="font-semibold text-slate-900">Kuartil Guidebook (Pos = i(n+1)/4) &amp; Range</div>
            <div className="grid grid-cols-2 gap-2.5 font-mono tabular-nums">
              <div className="rounded-lg bg-slate-50 p-2.5 border border-slate-200">
                <span className="text-slate-500 block text-[11px]">Q₁ (Pos {((stats.count + 1) / 4).toFixed(2)})</span>
                <strong className="text-slate-900">{stats.q1}</strong>
              </div>
              <div className="rounded-lg bg-slate-50 p-2.5 border border-slate-200">
                <span className="text-slate-500 block text-[11px]">Q₃ (Pos {(3 * (stats.count + 1) / 4).toFixed(2)})</span>
                <strong className="text-slate-900">{stats.q3}</strong>
              </div>
              <div className="rounded-lg bg-slate-50 p-2.5 border border-slate-200">
                <span className="text-slate-500 block text-[11px]">IQR = Q₃ − Q₁</span>
                <strong className="text-[#6D28D9]">{stats.iqr.toFixed(2)}</strong>
              </div>
              <div className="rounded-lg bg-slate-50 p-2.5 border border-slate-200">
                <span className="text-slate-500 block text-[11px]">Range = Max − Min</span>
                <strong className="text-[#B45309]">{stats.range.toFixed(2)}</strong>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2.5">
            <div className="font-semibold text-slate-900">Variansi Sampel (n−1) vs Populasi (N)</div>
            <div className="grid grid-cols-2 gap-2.5 font-mono tabular-nums">
              <div className="rounded-lg bg-slate-50 p-2.5 border border-slate-200">
                <span className="text-[#1D4ED8] block text-[11px]">Sampel s² (÷ {Math.max(1, stats.count - 1)})</span>
                <strong className="text-base text-slate-900">{stats.sampleVariance?.toFixed(2) ?? 'N/A'}</strong>
                <span className="block text-[11px] text-slate-500">s = {stats.sampleStdDev?.toFixed(2) ?? 'N/A'}</span>
              </div>
              <div className="rounded-lg bg-slate-50 p-2.5 border border-slate-200">
                <span className="text-[#15803D] block text-[11px]">Populasi σ² (÷ {stats.count})</span>
                <strong className="text-base text-slate-900">{stats.popVariance.toFixed(2)}</strong>
                <span className="block text-[11px] text-slate-500">σ = {stats.popStdDev.toFixed(2)}</span>
              </div>
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              Karena pembagi sampel <span className="font-mono">n − 1 &lt; N</span>, variansi sampel <span className="font-mono">s²</span> selalu lebih besar daripada <span className="font-mono">σ²</span> agar menjadi penduga tak-bias.
            </p>
          </div>
        </div>
      )}

      {mode === 'shape' && (
        <div className="grid gap-4 lg:grid-cols-3 text-xs">
          <div className="lg:col-span-2 h-60 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={empiricalData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="x" tick={{ fontSize: 11, fill: '#475569' }} />
                <YAxis tick={{ fontSize: 11, fill: '#475569' }} />
                <Tooltip contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#CBD5E1', color: '#0F172A', fontSize: 12 }} />
                <Area type="monotone" dataKey="pdf" name="Kepadatan Lonceng" stroke="#9A80E8" fill="#9A80E8" fillOpacity={0.28} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
            <div className="font-semibold text-slate-900">Empirical Rule (68–95–99,7)</div>
            <label className="block space-y-1">
              <span className="text-slate-600">Mean (μ): <strong className="font-mono text-slate-900">{empMu}</strong></span>
              <input type="range" min={50} max={90} value={empMu} onChange={(e) => setEmpMu(Number(e.target.value))} className="w-full accent-[#9A80E8]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Standar Deviasi (σ): <strong className="font-mono text-slate-900">{empSigma}</strong></span>
              <input type="range" min={2} max={12} value={empSigma} onChange={(e) => setEmpSigma(Number(e.target.value))} className="w-full accent-[#9A80E8]" />
            </label>
            <div className="space-y-1 font-mono text-[11px] border-t border-slate-200 pt-2">
              <div className="text-[#15803D]">68% (μ ± 1σ): [{empMu - empSigma}, {empMu + empSigma}]</div>
              <div className="text-[#1D4ED8]">95% (μ ± 2σ): [{empMu - 2 * empSigma}, {empMu + 2 * empSigma}]</div>
              <div className="text-[#6D28D9]">99,7% (μ ± 3σ): [{empMu - 3 * empSigma}, {empMu + 3 * empSigma}]</div>
            </div>
          </div>
        </div>
      )}

      {mode === 'boxplot' && (
        <div className="space-y-4 text-xs">
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
            <div className="mb-2 flex flex-wrap justify-between gap-2 text-slate-700">
              <span className="font-semibold">Diagram Box Plot &amp; Pagar Outlier (Inner ±1,5 IQR, Outer ±3 IQR)</span>
              <span className="font-mono text-[11px] text-slate-500">
                IF: [{stats.innerLowerFence.toFixed(1)}, {stats.innerUpperFence.toFixed(1)}] · OF: [{stats.outerLowerFence.toFixed(1)}, {stats.outerUpperFence.toFixed(1)}]
              </span>
            </div>
            <svg viewBox="0 0 520 130" className="w-full h-36">
              {/* Axis line */}
              <line x1="30" y1="100" x2="490" y2="100" stroke="#CBD5E1" strokeWidth="1.5" />
              {/* Outer fences */}
              <line x1={boxCoords.mapX(stats.outerLowerFence)} y1="18" x2={boxCoords.mapX(stats.outerLowerFence)} y2="100" stroke="#C96662" strokeDasharray="4 4" strokeWidth="1.5" />
              <line x1={boxCoords.mapX(stats.outerUpperFence)} y1="18" x2={boxCoords.mapX(stats.outerUpperFence)} y2="100" stroke="#C96662" strokeDasharray="4 4" strokeWidth="1.5" />
              {/* Inner fences */}
              <line x1={boxCoords.mapX(stats.innerLowerFence)} y1="24" x2={boxCoords.mapX(stats.innerLowerFence)} y2="100" stroke="#D49A4F" strokeDasharray="3 3" strokeWidth="1.5" />
              <line x1={boxCoords.mapX(stats.innerUpperFence)} y1="24" x2={boxCoords.mapX(stats.innerUpperFence)} y2="100" stroke="#D49A4F" strokeDasharray="3 3" strokeWidth="1.5" />
              {/* Whiskers */}
              <line x1={boxCoords.mapX(boxCoords.wLow)} y1="60" x2={boxCoords.mapX(stats.q1)} y2="60" stroke="#1D4ED8" strokeWidth="2" />
              <line x1={boxCoords.mapX(stats.q3)} y1="60" x2={boxCoords.mapX(boxCoords.wHigh)} y2="60" stroke="#1D4ED8" strokeWidth="2" />
              <line x1={boxCoords.mapX(boxCoords.wLow)} y1="48" x2={boxCoords.mapX(boxCoords.wLow)} y2="72" stroke="#1D4ED8" strokeWidth="2" />
              <line x1={boxCoords.mapX(boxCoords.wHigh)} y1="48" x2={boxCoords.mapX(boxCoords.wHigh)} y2="72" stroke="#1D4ED8" strokeWidth="2" />
              {/* Box Q1..Q3 */}
              <rect
                x={boxCoords.mapX(stats.q1)}
                y="40"
                width={Math.max(2, boxCoords.mapX(stats.q3) - boxCoords.mapX(stats.q1))}
                height="40"
                fill="#9A80E8"
                fillOpacity="0.25"
                stroke="#9A80E8"
                strokeWidth="2"
              />
              {/* Median */}
              <line x1={boxCoords.mapX(stats.median)} y1="40" x2={boxCoords.mapX(stats.median)} y2="80" stroke="#7BC89B" strokeWidth="3" />
              {/* Outliers */}
              {stats.points
                .filter((p) => p.boxClass !== 'normal')
                .map((p, idx) => (
                  <g key={idx}>
                    <circle
                      cx={boxCoords.mapX(p.value)}
                      cy="60"
                      r="5"
                      fill={p.boxClass === 'highly_suspect' ? '#C96662' : '#D49A4F'}
                    />
                    <text
                      x={boxCoords.mapX(p.value)}
                      y="32"
                      textAnchor="middle"
                      fill={p.boxClass === 'highly_suspect' ? '#F5A5A2' : '#E5B567'}
                      fontSize="10"
                      fontFamily="monospace"
                    >
                      {p.value} ({p.boxClass === 'highly_suspect' ? 'HS' : 'S'})
                    </text>
                  </g>
                ))}
              <text x={boxCoords.mapX(stats.q1)} y="116" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="monospace">Q1={stats.q1}</text>
              <text x={boxCoords.mapX(stats.median)} y="16" textAnchor="middle" fill="#15803D" fontSize="10" fontFamily="monospace">Me={stats.median}</text>
              <text x={boxCoords.mapX(stats.q3)} y="116" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="monospace">Q3={stats.q3}</text>
            </svg>
          </div>
        </div>
      )}

      {mode === 'grouped' && (
        <div className="grid gap-4 lg:grid-cols-2 text-xs">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-900">Tabel Distribusi Frekuensi (Contoh Guidebook n=200)</span>
              <button type="button" onClick={() => setGroupedClasses(GROUPED_BASE)} className="text-[11px] text-[#1D4ED8] hover:underline">
                Reset Guidebook
              </button>
            </div>
            <div className="space-y-1.5">
              {groupedClasses.map((c, idx) => (
                <div key={idx} className="grid grid-cols-3 items-center gap-2 rounded-lg bg-[#F8FAFC] px-3 py-1.5 border border-slate-200">
                  <span className="font-mono text-slate-700">{c.lower} – {c.upper}</span>
                  <span className="font-mono text-slate-500">m = {(c.lower + c.upper) / 2}</span>
                  <input
                    type="number"
                    min={0}
                    value={c.freq}
                    onChange={(e) => {
                      const val = Math.max(0, Number(e.target.value));
                      setGroupedClasses((prev) => prev.map((row, rIdx) => (rIdx === idx ? { ...row, freq: val } : row)));
                    }}
                    className="rounded border border-slate-200 bg-slate-50 px-2 py-1 font-mono text-slate-900"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2.5 font-mono tabular-nums">
            <div className="font-sans font-semibold text-slate-900">Hasil Data Kelompok (∑f = {grouped.totalFreq})</div>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-lg bg-slate-50 p-3 border border-slate-200">
                <span className="font-sans text-slate-500 block text-[11px]">Mean Kelompok</span>
                <strong className="text-base text-[#6D28D9]">{grouped.mean.toFixed(2)}</strong>
              </div>
              <div className="rounded-lg bg-slate-50 p-3 border border-slate-200">
                <span className="font-sans text-slate-500 block text-[11px]">Median (Me)</span>
                <strong className="text-base text-[#15803D]">{grouped.median.toFixed(2)}</strong>
              </div>
              <div className="rounded-lg bg-slate-50 p-3 border border-slate-200">
                <span className="font-sans text-slate-500 block text-[11px]">Modus (Mo)</span>
                <strong className="text-base text-[#B45309]">{grouped.mode?.toFixed(2) ?? 'N/A'}</strong>
              </div>
              <div className="rounded-lg bg-slate-50 p-3 border border-slate-200">
                <span className="font-sans text-slate-500 block text-[11px]">Variansi Sampel s²</span>
                <strong className="text-base text-slate-900">{grouped.sampleVariance?.toFixed(2) ?? 'N/A'}</strong>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
