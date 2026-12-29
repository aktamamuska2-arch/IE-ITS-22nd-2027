import { useState } from 'react';
import { inflationMetrics } from '../../../lib/econIndEval';

interface Props {
  initialMode?: string;
}

const CAUSES = [
  {
    id: 'demand_pull',
    title: 'Demand-Pull Inflation',
    trigger: 'Permintaan agregat (AD) melampaui kapasitas output pabrik.',
    example: 'Belanja pemerintah dan konsumsi melonjak serentak saat kapasitas sudah penuh.',
    accent: '#5B8DEF',
  },
  {
    id: 'cost_push',
    title: 'Cost-Push Inflation',
    trigger: 'Kenaikan biaya produksi (energi, bahan baku impor, upah).',
    example: 'Harga minyak dunia melonjak sehingga biaya distribusi dan plastik ikut naik.',
    accent: '#E88C95',
  },
  {
    id: 'expected',
    title: 'Inflasi yang Diharapkan (Expected)',
    trigger: 'Ekspektasi kenaikan harga masa depan mendorong kenaikan upah & harga di muka.',
    example: 'Produsen menaikkan harga lebih dulu karena memperkirakan inflasi bahan baku tahun depan.',
    accent: '#E5B567',
  },
];

export function InflationLab({ initialMode }: Props) {
  const [mode, setMode] = useState<'causes' | 'simulator'>(initialMode === 'causes' ? 'causes' : 'simulator');
  const [annualRate, setAnnualRate] = useState(5);
  const [cpiPrev, setCpiPrev] = useState(120);
  const [cpiCurr, setCpiCurr] = useState(126);

  const initialNominal = 10_000_000;
  const calc = inflationMetrics(cpiPrev, cpiCurr, initialNominal);

  const years = Array.from({ length: 11 }, (_, i) => ({
    yr: i,
    realVal: Math.round(initialNominal / Math.pow(1 + annualRate / 100, i)),
  }));

  const w = 440;
  const h = 210;
  const pad = { l: 52, r: 16, t: 18, b: 30 };
  const pw = w - pad.l - pad.r;
  const ph = h - pad.t - pad.b;

  const formatRp = (n: number) => 'Rp' + Math.round(n).toLocaleString('id-ID');

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'simulator' as const, label: 'Kalkulator IHK & Daya Beli' },
          { id: 'causes' as const, label: '3 Syarat & 3 Penyebab Inflasi' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setMode(t.id)}
            className={`rounded-md border px-3 py-1.5 text-xs font-medium ${
              mode === t.id
                ? 'border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8]'
                : 'border-slate-200 bg-slate-50 text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {mode === 'causes' ? (
        <div className="space-y-4">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-2 text-xs">
            <div className="font-semibold text-slate-900">3 Syarat Suatu Kenaikan Harga Disebut Inflasi (Guidebook hlm. 98)</div>
            <div className="grid sm:grid-cols-3 gap-2.5 text-slate-700">
              <div className="rounded border border-slate-200 bg-[#F8FAFC] p-2.5">1. <strong className="text-[#B45309]">Kenaikan harga</strong> dibanding periode sebelumnya</div>
              <div className="rounded border border-slate-200 bg-[#F8FAFC] p-2.5">2. Bersifat <strong className="text-[#B45309]">umum</strong> (meluas lintas barang/jasa)</div>
              <div className="rounded border border-slate-200 bg-[#F8FAFC] p-2.5">3. Berlangsung <strong className="text-[#B45309]">terus-menerus</strong> (bukan sesaat)</div>
            </div>
          </div>
          <div className="grid gap-3 md:grid-cols-3 text-xs">
            {CAUSES.map((c) => (
              <div key={c.id} className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 space-y-2">
                <div className="font-semibold text-sm" style={{ color: c.accent }}>{c.title}</div>
                <p className="text-slate-700 leading-relaxed">{c.trigger}</p>
                <p className="text-slate-500 leading-relaxed"><strong className="text-slate-600">Contoh:</strong> {c.example}</p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
          <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3 space-y-2">
            <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto">
              {[0, 2.5, 5, 7.5, 10].map((m) => {
                const y = pad.t + ph - (m / 10) * ph;
                return (
                  <g key={m}>
                    <line x1={pad.l} y1={y} x2={pad.l + pw} y2={y} stroke="#E2E8F0" strokeWidth="1" />
                    <text x={pad.l - 6} y={y + 3} textAnchor="end" fill="#64748B" fontSize="9" fontFamily="IBM Plex Mono, monospace">{m} jt</text>
                  </g>
                );
              })}
              {years.map((pt, i) => {
                const bw = pw / 13;
                const x = pad.l + (i / 10) * (pw - bw);
                const bh = (pt.realVal / initialNominal) * ph;
                const y = pad.t + ph - bh;
                return (
                  <g key={pt.yr}>
                    <rect x={x} y={y} width={bw} height={bh} rx="2" fill={i === 10 ? '#E88C95' : '#5B8DEF'} opacity={i === 0 ? 1 : 0.78} />
                    <text x={x + bw / 2} y={h - 10} textAnchor="middle" fill="#64748B" fontSize="9" fontFamily="IBM Plex Mono, monospace">T{pt.yr}</text>
                  </g>
                );
              })}
            </svg>
            <div className="flex justify-between text-[11px] text-slate-500 px-1">
              <span>Daya beli Rp10 jt (Tahun 0)</span>
              <span className="font-mono text-[#BE123C]">Tahun 10: {formatRp(years[10].realVal)}</span>
            </div>
          </div>

          <div className="space-y-4 text-xs">
            <label className="block space-y-1.5 text-slate-600">
              <div className="flex justify-between">
                <span>Proyeksi inflasi tahunan (ilustratif)</span>
                <span className="font-mono text-[#B45309]">{annualRate}% / thn</span>
              </div>
              <input type="range" min={1} max={15} step={1} value={annualRate} onChange={(e) => setAnnualRate(Number(e.target.value))} className="w-full accent-[#E5B567]" />
            </label>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 space-y-3">
              <div className="font-semibold text-slate-900">Kalkulator IHK / CPI</div>
              <div className="grid grid-cols-2 gap-3">
                <label className="space-y-1 text-slate-500">
                  <span>IHK t−1</span>
                  <input type="number" value={cpiPrev} onChange={(e) => setCpiPrev(Math.max(1, Number(e.target.value) || 1))} className="w-full rounded border border-slate-200 bg-[#F8FAFC] px-2.5 py-1.5 font-mono text-slate-900" />
                </label>
                <label className="space-y-1 text-slate-500">
                  <span>IHK t</span>
                  <input type="number" value={cpiCurr} onChange={(e) => setCpiCurr(Math.max(1, Number(e.target.value) || 1))} className="w-full rounded border border-slate-200 bg-[#F8FAFC] px-2.5 py-1.5 font-mono text-slate-900" />
                </label>
              </div>
              <div className="grid grid-cols-2 gap-2 border-t border-slate-200 pt-2.5">
                <div>
                  <div className="text-[11px] text-slate-500">Laju Inflasi</div>
                  <div className="font-mono text-base font-semibold text-[#B45309] tabular-nums">{calc.inflationRatePct}%</div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-500">Kategori</div>
                  <div className="text-xs font-semibold text-slate-900 capitalize">{calc.regime}</div>
                </div>
              </div>
              <div className="text-[11px] text-slate-500">
                Nilai riil Rp10 jt pada tahun dasar: <span className="font-mono text-slate-700">{formatRp(calc.realPurchasingPower)}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
