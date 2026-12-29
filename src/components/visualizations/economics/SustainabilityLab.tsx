import { useState } from 'react';

interface Props {
  initialMode?: string;
}

export function SustainabilityLab({ initialMode }: Props) {
  const [mode, setMode] = useState<'circular' | 'growth'>(initialMode === 'growth' ? 'growth' : 'circular');
  const [recoveryRate, setRecoveryRate] = useState(60);

  const virginInput = 100 - Math.round(recoveryRate * 0.72);
  const wasteOutput = 100 - Math.round(recoveryRate * 0.85);
  const circularIndex = Math.round(recoveryRate * 0.9);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'circular' as const, label: 'Ekonomi Linier vs Sirkular' },
          { id: 'growth' as const, label: '3 Pilar Keberlanjutan & Pertumbuhan' },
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

      {mode === 'circular' ? (
        <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
          <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 space-y-4 text-xs">
            <div>
              <div className="text-[#BE123C] font-semibold mb-1.5">Model Linier (Take → Make → Dispose)</div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded border border-rose-200 bg-[#FEF2F2] p-2">100% Bahan Primer</div>
                <div className="rounded border border-rose-200 bg-[#FEF2F2] p-2">Produksi &amp; Pakai</div>
                <div className="rounded border border-rose-200 bg-[#FEF2F2] p-2">100% Limbah Akhir</div>
              </div>
            </div>
            <div className="border-t border-slate-200 pt-3">
              <div className="text-[#15803D] font-semibold mb-1.5">Model Sirkular (Reuse / Remanufacture / Recycle)</div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded border border-emerald-200 bg-[#ECFDF5] p-2">{virginInput}% Bahan Primer</div>
                <div className="rounded border border-blue-200 bg-[#EFF6FF] p-2">Kembali ke Siklus ({recoveryRate}%)</div>
                <div className="rounded border border-amber-200 bg-[#FFFBEB] p-2">{wasteOutput}% Limbah Residu</div>
              </div>
            </div>
          </div>

          <div className="space-y-4 text-xs">
            <label className="block space-y-1.5 text-slate-600">
              <div className="flex justify-between">
                <span>Tingkat Pemulihan Material (ilustratif)</span>
                <span className="font-mono text-[#15803D]">{recoveryRate}%</span>
              </div>
              <input type="range" min={0} max={90} step={5} value={recoveryRate} onChange={(e) => setRecoveryRate(Number(e.target.value))} className="w-full accent-[#67C587]" />
            </label>
            <div className="grid grid-cols-2 gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3">
              <div><div className="text-[11px] text-slate-500">Penghematan Bahan Primer</div><div className="font-mono text-base font-semibold text-[#15803D]">−{100 - virginInput}%</div></div>
              <div><div className="text-[11px] text-slate-500">Indeks Sirkularitas</div><div className="font-mono text-base font-semibold text-[#0E7490]">{circularIndex}/100</div></div>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Model ilustratif pengayaan untuk membandingkan dampak reuse, remanufacturing, dan recycling terhadap timbulan limbah pabrik.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid gap-3 md:grid-cols-3 text-xs">
          <div className="rounded-lg border border-blue-200 bg-[#F8FAFC] p-4 space-y-1.5">
            <div className="font-semibold text-[#1D4ED8]">Pilar Ekonomi (Core)</div>
            <p className="text-slate-700 leading-relaxed">Pertumbuhan GDP riil, produktivitas tenaga kerja, efisiensi biaya, dan inovasi teknologi.</p>
          </div>
          <div className="rounded-lg border border-amber-200 bg-[#F8FAFC] p-4 space-y-1.5">
            <div className="font-semibold text-[#B45309]">Pilar Sosial (Core)</div>
            <p className="text-slate-700 leading-relaxed">Pemerataan pendapatan (Dana Desa, PKH, BPNT), keselamatan kerja, dan akses pendidikan.</p>
          </div>
          <div className="rounded-lg border border-emerald-200 bg-[#F8FAFC] p-4 space-y-1.5">
            <div className="font-semibold text-[#15803D]">Pilar Lingkungan (Enrichment)</div>
            <p className="text-slate-700 leading-relaxed">Daya dukung sumber daya alam, emisi karbon rendah, dan desain rantai pasok sirkular.</p>
          </div>
        </div>
      )}
    </div>
  );
}
