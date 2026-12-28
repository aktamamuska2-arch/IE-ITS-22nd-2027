import { useState, useMemo } from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { binomialPMF, descriptiveStats, normalPDF } from '../../lib/mathEval';

function SSlider({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
}) {
  return (
    <label className="flex flex-col gap-1 text-xs text-slate-600">
      <div className="flex items-center justify-between font-medium">
        <span>{label}</span>
        <span className="font-mono tabular-nums text-violet-700">
          {Number.isInteger(step) ? value : value.toFixed(2)}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full cursor-pointer accent-violet-700"
      />
    </label>
  );
}

const NOIR_DATA = [
  {
    key: 'nominal',
    title: 'Nominal',
    rule: 'Kategori / label tanpa urutan',
    example: 'Kode mesin (M-01, M-02), Jenis kelamin, Wilayah pabrik',
    ops: 'Frekuensi, Modus, Chi-Square',
  },
  {
    key: 'ordinal',
    title: 'Ordinal',
    rule: 'Berurutan, jarak antar level tidak pasti sama',
    example: 'Tingkat kepuasan (1–5), Peringkat juara, Level prioritas',
    ops: 'Modus, Median, Korelasi Spearman',
  },
  {
    key: 'interval',
    title: 'Interval',
    rule: 'Jarak sama, TIDAK punya titik nol mutlak',
    example: 'Suhu °C / °F, Tahun kalender, Skor IQ',
    ops: 'Mean, Simpangan Baku, Korelasi Pearson',
  },
  {
    key: 'ratio',
    title: 'Rasio',
    rule: 'Jarak sama + titik nol mutlak (kelipatan valid)',
    example: 'Waktu siklus (dtk), Berat (kg), Biaya (Rp), Suhu Kelvin',
    ops: 'Semua operasi termasuk rasio & geometric mean',
  },
];

export function StatsVisualizer({ vizType }: { vizType: string }) {
  const [outlier, setOutlier] = useState(30);
  const [noir, setNoir] = useState('ratio');
  const [sampleMode, setSampleMode] = useState<'random' | 'stratified' | 'systematic' | 'cluster'>('stratified');
  const [distProfile, setDistProfile] = useState<'normal' | 'skew'>('normal');
  const [pA, setPA] = useState(0.5);
  const [pB, setPB] = useState(0.4);
  const [pAB, setPAB] = useState(0.2);
  const [distMode, setDistMode] = useState<'binomial' | 'normal'>('binomial');
  const [bn, setBn] = useState(10);
  const [bp, setBp] = useState(0.4);
  const [mu, setMu] = useState(0);
  const [sigma, setSigma] = useState(1);

  const sampleData = useMemo(() => [4, 5, 5, 6, outlier], [outlier]);
  const introStats = useMemo(() => descriptiveStats(sampleData), [sampleData]);

  const binData = useMemo(() => {
    return Array.from({ length: bn + 1 }, (_, k) => ({
      label: String(k),
      value: Number(binomialPMF(bn, k, bp).toFixed(4)),
    }));
  }, [bn, bp]);

  const normData = useMemo(() => {
    const pts: { label: string; value: number }[] = [];
    for (let x = -4; x <= 4.001; x += 0.4) {
      const cleanX = Math.abs(x) < 1e-6 ? 0 : x;
      pts.push({ label: cleanX.toFixed(1), value: Number(normalPDF(cleanX, mu, sigma).toFixed(4)) });
    }
    return pts;
  }, [mu, sigma]);

  if (vizType === 'stat_intro') {
    return (
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="flex flex-col justify-center gap-4 rounded-lg border border-slate-200 bg-white p-5">
          <div className="text-xs text-slate-500">Data ilustratif waktu antrean (menit): [4, 5, 5, 6, {outlier}]</div>
          <div className="space-y-3 text-xs">
            <div>
              <div className="mb-1 flex justify-between font-medium"><span>Mean (Rata-rata)</span><span className="font-mono tabular-nums text-violet-700">{introStats.mean.toFixed(2)} mnt</span></div>
              <div className="h-6 rounded bg-violet-600" style={{ width: `${Math.min(100, introStats.mean * 3.5)}%` }} />
            </div>
            <div>
              <div className="mb-1 flex justify-between font-medium"><span>Median (Nilai Tengah)</span><span className="font-mono tabular-nums text-emerald-700">{introStats.median.toFixed(2)} mnt</span></div>
              <div className="h-6 rounded bg-emerald-600" style={{ width: `${Math.min(100, introStats.median * 3.5)}%` }} />
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-center gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <SSlider label="Nilai ekstrem (outlier)" value={outlier} min={6} max={60} step={2} onChange={setOutlier} />
          <p className="text-xs text-slate-600">
            Perhatikan bagaimana <strong>Mean</strong> melonjak saat outlier digeser naik, sementara <strong>Median</strong> tetap stabil di 5 menit.
          </p>
        </div>
      </div>
    );
  }

  if (vizType === 'stat_scales') {
    const active = NOIR_DATA.find((n) => n.key === noir) ?? NOIR_DATA[0];
    return (
      <div className="grid gap-4 lg:grid-cols-[1fr_1.4fr]">
        <div className="flex flex-col gap-2">
          {NOIR_DATA.map((item) => (
            <button
              key={item.key}
              onClick={() => setNoir(item.key)}
              className={`rounded-lg border px-4 py-3 text-left transition-colors ${noir === item.key ? 'border-violet-600 bg-violet-50 text-violet-900' : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'}`}
            >
              <div className="text-sm font-semibold">{item.title}</div>
              <div className="text-xs text-slate-500">{item.rule}</div>
            </button>
          ))}
        </div>
        <div className="flex flex-col justify-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-5 text-sm">
          <div className="text-xs font-medium text-violet-700">Skala Terpilih</div>
          <h4 className="text-lg font-bold text-slate-900">{active.title}</h4>
          <p className="text-xs text-slate-700"><span className="font-semibold">Ciri Utama:</span> {active.rule}</p>
          <p className="text-xs text-slate-700"><span className="font-semibold">Contoh Industri:</span> {active.example}</p>
          <p className="text-xs text-slate-700"><span className="font-semibold">Statistik yang Valid:</span> {active.ops}</p>
        </div>
      </div>
    );
  }

  if (vizType === 'stat_sampling') {
    // 24 units in 3 strata (rows of 8)
    const isSelected = (idx: number) => {
      if (sampleMode === 'random') return [1, 5, 9, 13, 18, 22].includes(idx);
      if (sampleMode === 'stratified') return [2, 6, 10, 14, 17, 21].includes(idx);
      if (sampleMode === 'systematic') return idx % 4 === 1;
      return idx < 8; // cluster 1
    };
    return (
      <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <div className="mb-3 text-xs text-slate-500">Populasi 24 unit (3 baris = 3 shift/strata, data ilustratif)</div>
          <div className="grid grid-cols-8 gap-2">
            {Array.from({ length: 24 }, (_, idx) => {
              const sel = isSelected(idx);
              return (
                <div
                  key={idx}
                  className={`flex h-9 items-center justify-center rounded text-xs font-mono font-medium transition-colors ${sel ? 'bg-violet-700 text-white' : 'bg-slate-100 text-slate-500'}`}
                >
                  {idx + 1}
                </div>
              );
            })}
          </div>
        </div>
        <div className="flex flex-col gap-2 rounded-lg border border-slate-200 bg-slate-50 p-4">
          {([
            ['random', 'Simple Random'],
            ['stratified', 'Stratified (Proporsional)'],
            ['systematic', 'Systematic (k = 4)'],
            ['cluster', 'Cluster (Kelompok Utuh)'],
          ] as const).map(([key, label]) => (
            <button key={key} onClick={() => setSampleMode(key)} className={`rounded-md px-3 py-2 text-left text-xs font-medium ${sampleMode === key ? 'bg-violet-700 text-white' : 'bg-white border border-slate-200 text-slate-700'}`}>
              {label}
            </button>
          ))}
          <p className="mt-2 text-xs text-slate-600">
            {sampleMode === 'stratified' && 'Setiap baris/shift menyumbang tepat 2 unit agar keterwakilan adil.'}
            {sampleMode === 'cluster' && 'Satu shift/lokasi dipilih utuh untuk menekan biaya perjalanan survei.'}
            {sampleMode === 'systematic' && 'Dimulai dari indeks ke-2, lalu diambil setiap kelipatan k = 4.'}
            {sampleMode === 'random' && 'Contoh 6 unit dipilih acak merata tanpa pembagian strata.'}
          </p>
        </div>
      </div>
    );
  }

  if (vizType === 'stat_dispersion') {
    const dataset =
      distProfile === 'normal'
        ? [10, 12, 13, 14, 15, 15, 16, 17, 18, 20]
        : [10, 10, 11, 11, 12, 12, 13, 15, 22, 30];
    const st = descriptiveStats(dataset);
    const toX = (v: number) => 20 + ((v - 8) / 24) * 320;
    return (
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-4">
          <div className="text-xs text-slate-500">Visualisasi Box Plot (data ilustratif: {dataset.join(', ')})</div>
          <svg viewBox="0 0 360 95" className="w-full h-auto" role="img" aria-label="Diagram box plot">
            <line x1="20" y1="68" x2="340" y2="68" stroke="#cbd5e1" />
            <line x1={toX(st.min)} y1="38" x2={toX(st.max)} y2="38" stroke="#334155" strokeWidth="2" />
            <line x1={toX(st.min)} y1="28" x2={toX(st.min)} y2="48" stroke="#334155" strokeWidth="2" />
            <line x1={toX(st.max)} y1="28" x2={toX(st.max)} y2="48" stroke="#334155" strokeWidth="2" />
            <rect x={toX(st.q1)} y="20" width={Math.max(4, toX(st.q3) - toX(st.q1))} height="36" fill="#ede9fe" stroke="#6d28d9" strokeWidth="2" rx="3" />
            <line x1={toX(st.median)} y1="20" x2={toX(st.median)} y2="56" stroke="#4c1d95" strokeWidth="3" />
            {[10, 15, 20, 25, 30].map((t) => (
              <text key={t} x={toX(t)} y="84" fontSize="10" textAnchor="middle" fill="#64748b">{t}</text>
            ))}
          </svg>
          <div className="grid grid-cols-4 gap-2 text-center text-xs font-mono tabular-nums">
            <div className="rounded bg-slate-50 p-2"><div className="text-[10px] text-slate-500">Mean</div>{st.mean.toFixed(1)}</div>
            <div className="rounded bg-slate-50 p-2"><div className="text-[10px] text-slate-500">Median</div>{st.median.toFixed(1)}</div>
            <div className="rounded bg-slate-50 p-2"><div className="text-[10px] text-slate-500">IQR</div>{(st.q3 - st.q1).toFixed(1)}</div>
            <div className="rounded bg-slate-50 p-2"><div className="text-[10px] text-slate-500">Std Dev</div>{st.stdDev.toFixed(2)}</div>
          </div>
        </div>
        <div className="flex flex-col justify-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <button onClick={() => setDistProfile('normal')} className={`rounded-md py-2 text-xs font-medium ${distProfile === 'normal' ? 'bg-violet-700 text-white' : 'bg-white border border-slate-200 text-slate-700'}`}>Distribusi Simetris</button>
          <button onClick={() => setDistProfile('skew')} className={`rounded-md py-2 text-xs font-medium ${distProfile === 'skew' ? 'bg-violet-700 text-white' : 'bg-white border border-slate-200 text-slate-700'}`}>Miring Kanan (Skewed)</button>
          <p className="text-xs text-slate-600">
            Pada distribusi miring kanan, whisker kanan jauh lebih panjang dan mean tertarik menjauhi median.
          </p>
        </div>
      </div>
    );
  }

  if (vizType === 'stat_probability') {
    const safeAB = Math.min(pA, pB, pAB);
    const pUnion = Math.min(1, pA + pB - safeAB);
    const pAgivenB = pB > 0 ? safeAB / pB : 0;
    const isIndep = Math.abs(safeAB - pA * pB) < 0.015;
    return (
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="flex flex-col items-center justify-center rounded-lg border border-slate-200 bg-white p-4">
          <svg viewBox="0 0 360 190" className="w-full max-w-sm h-auto" role="img" aria-label="Diagram Venn kejadian A dan B">
            <rect x="10" y="10" width="340" height="170" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
            <circle cx="145" cy="95" r="58" fill="#6d28d9" fillOpacity="0.2" stroke="#6d28d9" strokeWidth="2" />
            <circle cx="215" cy="95" r="58" fill="#0f766e" fillOpacity="0.2" stroke="#0f766e" strokeWidth="2" />
            <text x="115" y="98" textAnchor="middle" fontSize="11" fontWeight="600" fill="#4c1d95">A: {pA.toFixed(2)}</text>
            <text x="245" y="98" textAnchor="middle" fontSize="11" fontWeight="600" fill="#134e4a">B: {pB.toFixed(2)}</text>
            <text x="180" y="98" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e293b">{safeAB.toFixed(2)}</text>
          </svg>
        </div>
        <div className="flex flex-col justify-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <SSlider label="P(A)" value={pA} min={0.1} max={0.8} step={0.05} onChange={setPA} />
          <SSlider label="P(B)" value={pB} min={0.1} max={0.8} step={0.05} onChange={setPB} />
          <SSlider label="P(A ∩ B)" value={safeAB} min={0} max={Math.min(pA, pB)} step={0.05} onChange={setPAB} />
          <div className="border-t border-slate-200 pt-2 text-xs font-mono tabular-nums space-y-1">
            <div>P(A ∪ B) = {pUnion.toFixed(2)}</div>
            <div>P(A | B) = {pAgivenB.toFixed(2)}</div>
            <div className="font-sans text-slate-700 font-medium">{isIndep ? 'Independen (A·B = A∩B)' : 'Tidak independen'}</div>
          </div>
        </div>
      </div>
    );
  }

  // stat_distribution (Binomial & Normal via Recharts)
  return (
    <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
      <div className="rounded-lg border border-slate-200 bg-white p-4 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={distMode === 'binomial' ? binData : normData} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="label" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip />
            <Bar dataKey="value" fill="#6d28d9" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="flex flex-col justify-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
        <div className="flex gap-1 rounded-md bg-slate-200/70 p-1">
          <button onClick={() => setDistMode('binomial')} className={`flex-1 rounded py-1.5 text-xs font-medium ${distMode === 'binomial' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}`}>Binomial</button>
          <button onClick={() => setDistMode('normal')} className={`flex-1 rounded py-1.5 text-xs font-medium ${distMode === 'normal' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}`}>Normal</button>
        </div>
        {distMode === 'binomial' ? (
          <>
            <SSlider label="Jumlah percobaan (n)" value={bn} min={4} max={16} step={1} onChange={setBn} />
            <SSlider label="Peluang sukses (p)" value={bp} min={0.1} max={0.9} step={0.1} onChange={setBp} />
            <div className="border-t border-slate-200 pt-2 text-xs font-mono tabular-nums">
              E(X) = {(bn * bp).toFixed(2)} · σ = {Math.sqrt(bn * bp * (1 - bp)).toFixed(2)}
            </div>
          </>
        ) : (
          <>
            <SSlider label="Rata-rata (μ)" value={mu} min={-2} max={2} step={0.5} onChange={setMu} />
            <SSlider label="Simpangan baku (σ)" value={sigma} min={0.5} max={2} step={0.25} onChange={setSigma} />
            <div className="border-t border-slate-200 pt-2 text-xs text-slate-600">
              Puncak kurva tepat di x = {mu}; ~68% luas berada pada [{(mu - sigma).toFixed(2)}, {(mu + sigma).toFixed(2)}].
            </div>
          </>
        )}
      </div>
    </div>
  );
}
