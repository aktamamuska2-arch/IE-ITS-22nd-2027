import { useMemo, useState } from 'react';
import {
  proportionalStrataAllocation,
  simulateProbabilitySampling,
  type PopulationUnit,
  type ProbabilitySamplingMethod,
} from '../../../lib/statsPhysicsEval';

type Mode = 'probability' | 'stratified_calc' | 'non_prob' | 'survey_errors';

const POPULATION_60: PopulationUnit[] = Array.from({ length: 60 }, (_, idx) => {
  const row = Math.floor(idx / 10);
  const col = idx % 10;
  const stratum = row < 2 ? 0 : row < 4 ? 1 : 2;
  const cluster = Math.floor(row / 2) * 2 + (col < 5 ? 0 : 1); // 6 clusters of 10 units each
  const baseVal = stratum === 0 ? 58 : stratum === 1 ? 74 : 88;
  const val = baseVal + ((idx * 7) % 11) - 5;
  return {
    id: idx + 1,
    stratum,
    cluster,
    value: val,
    inFrame: stratum !== 2, // Simulate coverage frame exclusion of stratum 3 when enabled
  };
});

const NON_PROB_ITEMS = [
  {
    name: 'Quota Sampling',
    rule: 'Mengisi kuota ciri tertentu (misal 5 peneliti × 20 pegawai golongan II)',
    when: 'Butuh komposisi ciri cepat tanpa daftar populasi lengkap',
    risk: 'Peneliti bebas memilih dalam kuota sehingga rentan bias subjektif.',
  },
  {
    name: 'Convenience / Accidental',
    rule: 'Mengambil siapa saja yang kebetulan ditemui dan dipandang cocok',
    when: 'Pra-survei eksploratif atau uji instrumen kuesioner awal',
    risk: 'Tidak mewakili populasi secara umum (misal hanya mahasiswa di kantin).',
  },
  {
    name: 'Purposive / Judgement',
    rule: 'Memilih informan berdasarkan kepakaran atau kriteria spesifik peneliti',
    when: 'Studi mendalam yang butuh narasumber ahli (misal ahli kepegawaian)',
    risk: 'Bergantung penuh pada ketepatan kriteria pakar.',
  },
  {
    name: 'Saturation (Sampling Jenuh)',
    rule: 'Menjadikan seluruh anggota populasi kecil sebagai sampel (sensus mikro)',
    when: 'Populasi sangat kecil dan terjangkau (misal seluruh 40 karyawan UMKM)',
    risk: 'Tidak cocok jika ukuran populasi besar atau biaya sensus tinggi.',
  },
  {
    name: 'Snowball Sampling',
    rule: 'Responden awal merekrut/mengajak kenalan yang relevan hingga jumlah cukup',
    when: 'Populasi tersembunyi atau sulit dijangkau (komunitas khusus)',
    risk: 'Sampel cenderung mengelompok pada jejaring sosial yang sama.',
  },
];

export function SamplingLab({ initialMode }: { initialMode?: string }) {
  const [mode, setMode] = useState<Mode>(
    initialMode === 'stratified_calc' ||
      initialMode === 'non_prob' ||
      initialMode === 'survey_errors'
      ? initialMode
      : 'probability'
  );
  const [method, setMethod] = useState<ProbabilitySamplingMethod>('srs');
  const [sampleSize, setSampleSize] = useState(12);
  const [clustersToPick, setClustersToPick] = useState(2);
  const [seed, setSeed] = useState(2026);
  const [coverageBiasOn, setCoverageBiasOn] = useState(false);

  // Stratified calculator (guidebook default 180 L + 120 P, n=50)
  const [nS1, setNS1] = useState(180);
  const [nS2, setNS2] = useState(120);
  const [nS3, setNS3] = useState(0);
  const [stratSampleN, setStratSampleN] = useState(50);

  const [selectedNonProbIdx, setSelectedNonProbIdx] = useState(0);

  const sim = useMemo(
    () =>
      simulateProbabilitySampling({
        population: POPULATION_60,
        method,
        sampleSize,
        clustersToPick,
        seed,
        respectCoverageFrame: coverageBiasOn || mode === 'survey_errors',
      }),
    [method, sampleSize, clustersToPick, seed, coverageBiasOn, mode]
  );

  const selectedSet = useMemo(() => new Set(sim.selectedIds), [sim.selectedIds]);

  const strataInputs = useMemo(() => {
    const arr = [
      { name: 'Strata A', populationSize: nS1 },
      { name: 'Strata B', populationSize: nS2 },
    ];
    if (nS3 > 0) arr.push({ name: 'Strata C', populationSize: nS3 });
    return arr;
  }, [nS1, nS2, nS3]);

  const stratAlloc = useMemo(
    () => proportionalStrataAllocation(strataInputs, stratSampleN),
    [strataInputs, stratSampleN]
  );

  const stratumColors = ['#3B6FD4', '#38A39B', '#D49A4F'];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-200 pb-3">
        {[
          { id: 'probability' as const, label: 'Simulator 4 Probability Sampling' },
          { id: 'stratified_calc' as const, label: 'Kalkulator Alokasi n_h' },
          { id: 'non_prob' as const, label: '5 Non-Probability' },
          { id: 'survey_errors' as const, label: 'Bias Frame & 4 Survey Errors' },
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

      {(mode === 'probability' || mode === 'survey_errors') && (
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="font-semibold text-slate-900">
                Populasi N = 60 Unit (3 Strata Warna · 6 Cluster 2×5)
              </div>
              <button
                type="button"
                onClick={() => setSeed((s) => s + 17)}
                className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-[#6D28D9] hover:bg-slate-100"
              >
                Acak Sampel Baru (Seed #{seed})
              </button>
            </div>

            <div className="grid grid-cols-10 gap-1.5">
              {POPULATION_60.map((u) => {
                const picked = selectedSet.has(u.id);
                const excluded = (coverageBiasOn || mode === 'survey_errors') && !u.inFrame;
                return (
                  <div
                    key={u.id}
                    title={`ID ${u.id} · Strata ${u.stratum + 1} · Cluster ${u.cluster + 1} · Nilai ${u.value}`}
                    className={`flex h-7 items-center justify-center rounded border font-mono text-[10px] tabular-nums transition-all ${
                      excluded
                        ? 'border-rose-200 bg-[#FEF2F2] text-rose-500 line-through'
                        : picked
                        ? 'border-violet-700 bg-[#7C3AED] font-bold text-white'
                        : 'border-slate-200 bg-white text-slate-600'
                    }`}
                    style={{
                      boxShadow:
                        !picked && !excluded
                          ? `inset 0 -2px 0 ${stratumColors[u.stratum]}`
                          : undefined,
                    }}
                  >
                    {u.id}
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-4 text-[11px] text-slate-500 pt-1">
              <span>Garis bawah Biru: Strata 1 (μ≈58)</span>
              <span>Teal: Strata 2 (μ≈74)</span>
              <span>Amber: Strata 3 (μ≈88)</span>
              <span className="text-[#6D28D9]">Sorot Ungu: Terpilih Jadi Sampel ({sim.selectedIds.length} unit)</span>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3 text-xs">
            <div className="space-y-1.5">
              <div className="font-semibold text-slate-900">Metode Penarikan</div>
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { id: 'srs' as const, label: 'Simple Random' },
                  { id: 'systematic' as const, label: 'Systematic' },
                  { id: 'stratified' as const, label: 'Stratified' },
                  { id: 'cluster' as const, label: 'Cluster' },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMethod(m.id)}
                    className={`rounded-md border px-2 py-1.5 font-medium transition-colors ${
                      method === m.id
                        ? 'border-[#9A80E8] bg-[#F5F3FF] text-slate-900'
                        : 'border-slate-200 bg-white text-slate-600'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            {method === 'cluster' ? (
              <label className="block space-y-1">
                <span className="text-slate-600">Jumlah Cluster Dipilih: <strong className="font-mono text-slate-900">{clustersToPick} dari 6</strong></span>
                <input type="range" min={1} max={4} value={clustersToPick} onChange={(e) => setClustersToPick(Number(e.target.value))} className="w-full accent-[#9A80E8]" />
              </label>
            ) : (
              <label className="block space-y-1">
                <span className="text-slate-600">Ukuran Sampel (n): <strong className="font-mono text-slate-900">{sampleSize} unit</strong></span>
                <input type="range" min={6} max={24} step={3} value={sampleSize} onChange={(e) => setSampleSize(Number(e.target.value))} className="w-full accent-[#9A80E8]" />
              </label>
            )}

            <label className="flex items-center gap-2 cursor-pointer text-slate-700">
              <input
                type="checkbox"
                checked={coverageBiasOn || mode === 'survey_errors'}
                onChange={(e) => setCoverageBiasOn(e.target.checked)}
                className="accent-[#D49A4F]"
              />
              <span>Aktifkan Coverage Bias (Strata 3 di luar frame)</span>
            </label>

            <div className="border-t border-slate-200 pt-3 space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-500">Mean Populasi Sejati (μ):</span>
                <span className="font-mono text-slate-900">{sim.populationMean.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Mean Sampel (x̄):</span>
                <span className="font-mono font-semibold text-[#6D28D9]">{sim.sampleMean.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Simpangan |x̄ − μ|:</span>
                <span className="font-mono text-[#B45309]">{sim.samplingError.toFixed(2)}</span>
              </div>
              {method === 'systematic' && sim.systematicStepK && (
                <div className="text-[11px] text-slate-500">
                  Interval k = {sim.systematicStepK}, awal acak = #{sim.systematicStart}
                </div>
              )}
              {method === 'cluster' && sim.selectedClusters && (
                <div className="text-[11px] text-slate-500">
                  Cluster terpilih: {sim.selectedClusters.map((c) => `#${c + 1}`).join(', ')}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {mode === 'stratified_calc' && (
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-900">Input Populasi per Strata (N_h)</span>
              <button
                type="button"
                onClick={() => {
                  setNS1(180);
                  setNS2(120);
                  setNS3(0);
                  setStratSampleN(50);
                }}
                className="text-[11px] text-[#1D4ED8] hover:underline"
              >
                Preset Guidebook (180 / 120, n=50)
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <label className="space-y-1">
                <span className="text-slate-500">Strata A (N₁)</span>
                <input type="number" min={0} value={nS1} onChange={(e) => setNS1(Math.max(0, Number(e.target.value)))} className="w-full rounded border border-slate-200 bg-[#F8FAFC] px-2.5 py-1.5 font-mono text-slate-900" />
              </label>
              <label className="space-y-1">
                <span className="text-slate-500">Strata B (N₂)</span>
                <input type="number" min={0} value={nS2} onChange={(e) => setNS2(Math.max(0, Number(e.target.value)))} className="w-full rounded border border-slate-200 bg-[#F8FAFC] px-2.5 py-1.5 font-mono text-slate-900" />
              </label>
              <label className="space-y-1">
                <span className="text-slate-500">Strata C (N₃)</span>
                <input type="number" min={0} value={nS3} onChange={(e) => setNS3(Math.max(0, Number(e.target.value)))} className="w-full rounded border border-slate-200 bg-[#F8FAFC] px-2.5 py-1.5 font-mono text-slate-900" />
              </label>
            </div>
            <label className="block space-y-1">
              <span className="text-slate-600">Total Sampel Target (n): <strong className="font-mono text-slate-900">{stratAlloc.totalSample} dari N={stratAlloc.totalPopulation}</strong></span>
              <input type="range" min={5} max={Math.max(10, stratAlloc.totalPopulation)} value={stratSampleN} onChange={(e) => setStratSampleN(Number(e.target.value))} className="w-full accent-[#9A80E8]" />
            </label>
          </div>

          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2.5 text-xs">
            <div className="font-semibold text-slate-900">Alokasi Proporsional: n_h = (N_h / N) × n</div>
            {stratAlloc.allocations.map((a) => (
              <div key={a.name} className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
                <div>
                  <div className="font-medium text-slate-900">{a.name} (N_h = {a.populationSize})</div>
                  <div className="text-[11px] font-mono text-slate-500">
                    ({a.populationSize} / {stratAlloc.totalPopulation}) × {stratAlloc.totalSample} = {a.exactQuota.toFixed(2)}
                  </div>
                </div>
                <div className="font-mono text-base font-semibold text-[#6D28D9]">
                  {a.allocatedSample} sampel
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {mode === 'non_prob' && (
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="space-y-1.5">
            {NON_PROB_ITEMS.map((item, idx) => (
              <button
                key={item.name}
                type="button"
                onClick={() => setSelectedNonProbIdx(idx)}
                className={`w-full rounded-lg border px-3.5 py-2.5 text-left text-xs transition-colors ${
                  selectedNonProbIdx === idx
                    ? 'border-[#9A80E8] bg-[#F5F3FF] text-slate-900'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2.5 text-xs">
            <div className="font-semibold text-slate-900">{NON_PROB_ITEMS[selectedNonProbIdx].name}</div>
            <p className="text-slate-700"><strong>Mekanisme:</strong> {NON_PROB_ITEMS[selectedNonProbIdx].rule}</p>
            <p className="text-[#15803D]"><strong>Kapan Tepat:</strong> {NON_PROB_ITEMS[selectedNonProbIdx].when}</p>
            <p className="text-[#B45309]"><strong>Risiko Bias:</strong> {NON_PROB_ITEMS[selectedNonProbIdx].risk}</p>
          </div>
        </div>
      )}
    </div>
  );
}
