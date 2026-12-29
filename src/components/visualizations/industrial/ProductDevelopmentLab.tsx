import { useState } from 'react';

interface Props {
  initialMode?: string;
}

const STAGES = [
  { num: 1, title: 'Idea Generation', gate: 'Kumpulkan kandidat ide dari VoC, R&D, dan kompetitor.' },
  { num: 2, title: 'Idea Screening', gate: 'Gate: Saring ide lemah sebelum menghabiskan anggaran studi.' },
  { num: 3, title: 'Concept Development & Testing', gate: 'Uji deskripsi/sketsa konsep ke segmen pelanggan awal.' },
  { num: 4, title: 'Marketing & Business Analysis', gate: 'Proyeksi permintaan, harga, biaya, dan titik impas (BEP).' },
  { num: 5, title: 'Product Development', gate: 'Prototipe fisik, uji teknis, toleransi, dan kesiapan manufaktur.' },
  { num: 6, title: 'Test Marketing', gate: 'Peluncuran terbatas di kota/kanal sampel untuk validasi pasar.' },
  { num: 7, title: 'Commercialization', gate: 'Produksi massal, rantai pasok penuh, dan kampanye peluncuran.' },
];

const WHATS = [
  { id: 'light', label: 'Ringan dibawa', weight: 5 },
  { id: 'durable', label: 'Tahan benturan', weight: 4 },
  { id: 'battery', label: 'Baterai tahan lama', weight: 5 },
];

const HOWS = ['Bobot material', 'Ketebalan rangka', 'Kapasitas baterai'];

export function ProductDevelopmentLab({ initialMode }: Props) {
  const [mode, setMode] = useState<'stages' | 'hoq'>(initialMode === 'hoq' ? 'hoq' : 'stages');
  const [selectedStage, setSelectedStage] = useState(0);
  const [matrix, setMatrix] = useState<number[][]>([
    [9, 3, 1],
    [1, 9, 0],
    [0, 1, 9],
  ]);

  const cycleCell = (r: number, c: number) => {
    const nextMap: Record<number, number> = { 0: 1, 1: 3, 3: 9, 9: 0 };
    setMatrix((prev) =>
      prev.map((row, ri) => (ri === r ? row.map((v, ci) => (ci === c ? nextMap[v] ?? 0 : v)) : row))
    );
  };

  const scores = HOWS.map((_, ci) =>
    WHATS.reduce((acc, w, ri) => acc + w.weight * matrix[ri][ci], 0)
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'stages' as const, label: '7 Tahap Pengembangan Produk' },
          { id: 'hoq' as const, label: 'House of Quality (QFD) Interaktif' },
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

      {mode === 'stages' ? (
        <div className="space-y-3 text-xs">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
            {STAGES.map((s, idx) => (
              <button
                key={s.num}
                type="button"
                onClick={() => setSelectedStage(idx)}
                className={`rounded-lg border p-2.5 text-left transition-colors ${
                  selectedStage === idx
                    ? 'border-[#E5B567] bg-[#FFFBEB] text-slate-900'
                    : 'border-slate-200 bg-[#F8FAFC] text-slate-700 hover:border-slate-300'
                }`}
              >
                <div className="font-mono text-[10px] text-slate-500">0{s.num}</div>
                <div className="font-semibold mt-0.5 leading-snug">{s.title}</div>
              </button>
            ))}
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-1.5">
            <div className="text-sm font-semibold text-[#B45309]">Tahap {STAGES[selectedStage].num}: {STAGES[selectedStage].title}</div>
            <p className="text-slate-800 leading-relaxed">{STAGES[selectedStage].gate}</p>
            <p className="text-[11px] text-slate-500">Pengayaan terstruktur: perubahan desain pada tahap awal jauh lebih murah daripada sesudah produksi massal.</p>
          </div>
        </div>
      ) : (
        <div className="space-y-3 text-xs">
          <div className="overflow-x-auto rounded-lg border border-slate-200 bg-[#F8FAFC]">
            <table className="w-full text-center">
              <thead className="border-b border-slate-200 text-slate-600">
                <tr>
                  <th className="p-2.5 text-left">WHATs (Voice of Customer)</th>
                  <th className="p-2.5">Bobot</th>
                  {HOWS.map((h) => (
                    <th key={h} className="p-2.5">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {WHATS.map((w, ri) => (
                  <tr key={w.id}>
                    <td className="p-2.5 text-left font-medium text-slate-900">{w.label}</td>
                    <td className="p-2.5 font-mono text-[#B45309]">{w.weight}</td>
                    {HOWS.map((_, ci) => {
                      const val = matrix[ri][ci];
                      const sym = val === 9 ? '● 9' : val === 3 ? '○ 3' : val === 1 ? '△ 1' : '— 0';
                      return (
                        <td key={ci} className="p-2">
                          <button
                            type="button"
                            onClick={() => cycleCell(ri, ci)}
                            className={`w-full rounded border px-2 py-1 font-mono text-[11px] ${
                              val === 9
                                ? 'border-[#E5B567] bg-[#FFFBEB] text-[#B45309]'
                                : val === 3
                                ? 'border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8]'
                                : 'border-slate-200 bg-slate-50 text-slate-500'
                            }`}
                          >
                            {sym}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
                <tr className="bg-slate-50 font-semibold">
                  <td colSpan={2} className="p-2.5 text-left text-[#15803D]">Skor Prioritas HOWs (Σ w×r)</td>
                  {scores.map((sc, idx) => (
                    <td key={idx} className="p-2.5 font-mono text-[#15803D]">{sc}</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-slate-500">Klik sel matriks untuk mengubah kekuatan korelasi (● Kuat 9, ○ Sedang 3, △ Lemah 1, — 0). Konten pengayaan QFD.</p>
        </div>
      )}
    </div>
  );
}
