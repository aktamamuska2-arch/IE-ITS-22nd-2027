import { useState } from 'react';
import { timeStudyMetrics } from '../../../lib/econIndEval';

interface Props {
  initialMode?: string;
}

const STS_STEPS = [
  '1. Select — Pilih pekerjaan yang akan diukur',
  '2. Define — Definisikan elemen kerja secara jelas',
  '3. Obtain & Record — Amati dan catat waktu stopwatch',
  '4. Extend — Validasi & hitung Observed Time (OT)',
  '5. Measure — Tentukan Performance Rating (PR)',
  '6. Compute — Hitung Normal Time (NT = OT × PR)',
  '7. Determine — Terapkan Allowance Factor → Standard Time (ST)',
];

export function TimeStudyLab({ initialMode }: Props) {
  const [mode, setMode] = useState<'calculator' | 'steps'>(initialMode === 'steps' ? 'steps' : 'calculator');
  const [obsInput, setObsInput] = useState('19, 20, 21, 19.5, 20.5');
  const [ratingPct, setRatingPct] = useState(110);
  const [allowancePct, setAllowancePct] = useState(15);

  const parsedObs = obsInput
    .split(',')
    .map((s) => Number(s.trim()))
    .filter((n) => Number.isFinite(n) && n > 0);

  const calc = timeStudyMetrics(
    parsedObs.length > 0 ? parsedObs : [20],
    ratingPct / 100,
    allowancePct / 100
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'calculator' as const, label: 'Kalkulator Dual Allowance' },
          { id: 'steps' as const, label: '7 Langkah Stopwatch Time Study' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setMode(t.id)}
            className={`rounded-md border px-3 py-1.5 text-xs font-medium ${
              mode === t.id ? 'border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8]' : 'border-slate-200 bg-slate-50 text-slate-600'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {mode === 'steps' ? (
        <div className="space-y-2 text-xs">
          {STS_STEPS.map((step) => (
            <div key={step} className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-slate-800">
              {step}
            </div>
          ))}
          <p className="text-[11px] text-slate-500 pt-1">
            4 teknik pengukuran kerja (hlm. 60): Historical Time, Stopwatch Time Study, Predetermined Time Standard, dan Work Sampling.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-[1.1fr_1fr] text-xs">
          <div className="space-y-3">
            <label className="block space-y-1.5 text-slate-600">
              <span>Data Observasi Stopwatch (detik, pisahkan koma)</span>
              <input
                type="text"
                value={obsInput}
                onChange={(e) => setObsInput(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-2 font-mono text-slate-900"
              />
            </label>
            <label className="block space-y-1.5 text-slate-600">
              <div className="flex justify-between"><span>Performance Rating (PR)</span><span className="font-mono text-[#2563EB]">{ratingPct}%</span></div>
              <input type="range" min={70} max={135} step={5} value={ratingPct} onChange={(e) => setRatingPct(Number(e.target.value))} className="w-full accent-[#5B8DEF]" />
            </label>
            <label className="block space-y-1.5 text-slate-600">
              <div className="flex justify-between"><span>Allowance (A)</span><span className="font-mono text-[#B45309]">{allowancePct}%</span></div>
              <input type="range" min={0} max={35} step={1} value={allowancePct} onChange={(e) => setAllowancePct(Number(e.target.value))} className="w-full accent-[#E5B567]" />
            </label>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-[11px] text-slate-600 space-y-1">
              <div>n = <span className="font-mono text-slate-900">{calc.n}</span> · Rentang = <span className="font-mono text-slate-900">{calc.rangeObserved}s</span> · Std Dev = <span className="font-mono text-slate-900">{calc.stdDev}s</span></div>
              <div>Guidebook hlm. 63 menyajikan <strong className="text-slate-900">dua konvensi AF</strong>: berbasis waktu pekerjaan (1 + A) dan berbasis total hari kerja (1 / (1 − A)).</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3.5">
              <div className="text-[11px] text-slate-500">Observed Time (OT)</div>
              <div className="font-mono text-xl font-semibold text-slate-900 mt-1">{calc.observedTime}s</div>
            </div>
            <div className="rounded-lg border border-blue-200 bg-[#EFF6FF] p-3.5">
              <div className="text-[11px] text-[#1D4ED8]">Normal Time (NT)</div>
              <div className="font-mono text-xl font-semibold text-[#1D4ED8] mt-1">{calc.normalTime}s</div>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-[#ECFDF5] p-3.5">
              <div className="text-[11px] text-[#15803D]">ST_job = NT × (1 + A)</div>
              <div className="font-mono text-xl font-semibold text-[#15803D] mt-1">{calc.standardTimeJob}s</div>
              <div className="text-[10px] text-slate-600 mt-1">AF = {calc.allowanceFactorJob} · {calc.unitsPerHourJob} unit/jam</div>
            </div>
            <div className="rounded-lg border border-amber-200 bg-[#FFFBEB] p-3.5">
              <div className="text-[11px] text-[#B45309]">ST_day = NT / (1 − A)</div>
              <div className="font-mono text-xl font-semibold text-[#B45309] mt-1">{calc.standardTimeDay}s</div>
              <div className="text-[10px] text-slate-600 mt-1">AF = {calc.allowanceFactorDay} · {calc.unitsPerHourDay} unit/jam</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
