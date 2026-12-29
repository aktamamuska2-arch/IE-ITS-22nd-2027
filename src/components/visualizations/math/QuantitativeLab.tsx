import { useState } from 'react';
import { compoundPercent, mixtureConcentration, solveProportion } from '../../../lib/mathEval';
import { MathSlider, Readout, SegmentedToggle, fmtNum } from './MathVizPrimitives';

export function QuantitativeLab() {
  const [mode, setMode] = useState<'percent' | 'proportion' | 'mixture'>('percent');

  // Percent compounding
  const [p1, setP1] = useState(20);
  const [p2, setP2] = useState(-20);
  const pctRes = compoundPercent(100, p1, p2);

  // Proportion
  const [propKind, setPropKind] = useState<'direct' | 'inverse'>('inverse');
  const [workers1, setWorkers1] = useState(6);
  const [days1, setDays1] = useState(12);
  const [workers2, setWorkers2] = useState(9);
  const propAns = solveProportion(propKind, workers1, days1, workers2);

  // Mixture
  const [vol1, setVol1] = useState(40);
  const [c1, setC1] = useState(20);
  const [vol2, setVol2] = useState(60);
  const [c2, setC2] = useState(50);
  const mix = mixtureConcentration(vol1, c1, vol2, c2);

  return (
    <div className="space-y-4">
      <SegmentedToggle
        options={[
          { id: 'percent', label: 'Persentase Beruntun' },
          { id: 'proportion', label: 'Senilai vs Berbalik Nilai' },
          { id: 'mixture', label: 'Campuran & Rata-rata Tertimbang' },
        ]}
        value={mode}
        onChange={setMode}
      />

      {mode === 'percent' && (
        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <MathSlider label="Perubahan Tahap 1" value={p1} min={-50} max={80} step={5} unit="%" onChange={setP1} />
            <MathSlider label="Perubahan Tahap 2" value={p2} min={-50} max={80} step={5} unit="%" onChange={setP2} />
          </div>

          <div className="space-y-2.5 rounded-xl border border-slate-200 bg-slate-50 p-4">
            {[
              { label: 'Basis Awal', val: 100, color: 'bg-slate-400' },
              { label: `Tahap 1 (${p1 >= 0 ? '+' : ''}${p1}%)`, val: pctRes.after1, color: 'bg-blue-600' },
              { label: `Tahap 2 (${p2 >= 0 ? '+' : ''}${p2}%)`, val: pctRes.after2, color: pctRes.netPct >= 0 ? 'bg-emerald-600' : 'bg-amber-600' },
            ].map((row) => (
              <div key={row.label} className="space-y-1">
                <div className="flex justify-between text-xs font-medium text-slate-700">
                  <span>{row.label}</span>
                  <span className="font-mono tabular-nums">{fmtNum(row.val, 2)}</span>
                </div>
                <div className="h-3 w-full rounded bg-white border border-slate-200 overflow-hidden">
                  <div className={`h-full ${row.color} transition-all`} style={{ width: `${Math.min(100, (row.val / 220) * 100)}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <Readout
              label="Perubahan Bersih"
              value={`${pctRes.netPct >= 0 ? '+' : ''}${fmtNum(pctRes.netPct, 2)}%`}
              sub="Bukan penjumlahan langsung p₁ + p₂!"
              tone={pctRes.netPct >= 0 ? 'emerald' : 'amber'}
            />
            <Readout
              label="Faktor Pengali Gabungan"
              value={`${fmtNum(1 + p1 / 100, 2)} × ${fmtNum(1 + p2 / 100, 2)} = ${fmtNum(pctRes.after2 / 100, 3)}`}
              sub="Tahap 2 dihitung dari basis baru"
              tone="blue"
            />
          </div>
        </div>
      )}

      {mode === 'proportion' && (
        <div className="space-y-4">
          <SegmentedToggle
            options={[
              { id: 'direct', label: 'Senilai (y₁/x₁ = y₂/x₂)' },
              { id: 'inverse', label: 'Berbalik Nilai (x₁·y₁ = x₂·y₂)' },
            ]}
            value={propKind}
            onChange={setPropKind}
          />
          <div className="grid gap-3 sm:grid-cols-3">
            <MathSlider label={propKind === 'direct' ? 'Unit awal (x₁)' : 'Pekerja awal (x₁)'} value={workers1} min={2} max={20} step={1} onChange={setWorkers1} />
            <MathSlider label={propKind === 'direct' ? 'Biaya awal (y₁)' : 'Waktu awal (y₁)'} value={days1} min={2} max={30} step={1} onChange={setDays1} />
            <MathSlider label={propKind === 'direct' ? 'Unit baru (x₂)' : 'Pekerja baru (x₂)'} value={workers2} min={2} max={24} step={1} onChange={setWorkers2} />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Readout
              label="Hasil y₂"
              value={propAns !== null ? fmtNum(propAns, 2) : '—'}
              sub={
                propKind === 'direct'
                  ? 'Makin besar x → makin besar y'
                  : 'Makin banyak pekerja → makin singkat waktu'
              }
              tone="blue"
            />
            <Readout
              label="Konstanta Invarian"
              value={
                propKind === 'direct'
                  ? `y/x = ${fmtNum(days1 / workers1, 2)}`
                  : `x·y = ${fmtNum(workers1 * days1, 0)} orang-hari`
              }
              sub={propKind === 'direct' ? 'Rasio konstan' : 'Total beban kerja konstan'}
              tone="emerald"
            />
          </div>
        </div>
      )}

      {mode === 'mixture' && (
        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <MathSlider label="Volume Larutan A" value={vol1} min={10} max={100} step={5} unit=" L" onChange={setVol1} />
            <MathSlider label="Kadar A" value={c1} min={0} max={100} step={5} unit="%" onChange={setC1} />
            <MathSlider label="Volume Larutan B" value={vol2} min={10} max={100} step={5} unit=" L" onChange={setVol2} />
            <MathSlider label="Kadar B" value={c2} min={0} max={100} step={5} unit="%" onChange={setC2} />
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <Readout label="Total Volume" value={`${fmtNum(mix.totalVol, 0)} L`} sub="V₁ + V₂" />
            <Readout label="Zat Terlarut Total" value={`${fmtNum(mix.soluteTotal, 2)} L`} sub="V₁·c₁ + V₂·c₂" />
            <Readout label="Kadar Akhir Campuran" value={`${fmtNum(mix.finalPct, 2)}%`} sub="Rata-rata tertimbang volume" tone="blue" />
          </div>
        </div>
      )}
    </div>
  );
}
