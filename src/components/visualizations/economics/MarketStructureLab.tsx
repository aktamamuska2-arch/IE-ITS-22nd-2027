import { useState } from 'react';

interface Props {
  initialMode?: string;
}

const STRUCTURES = [
  {
    id: 'perfect',
    name: 'Persaingan Sempurna',
    sellers: 'Sangat banyak',
    product: 'Homogen / identik',
    differentiation: 1,
    barrier: 1,
    marketPower: 1,
    info: 5,
    pricing: 'Price Taker (P = MR = MC)',
    conduct: 'Tidak ada perang iklan; fokus efisiensi biaya produksi agar bertahan pada harga pasar.',
    examples: 'Gabah/padi, hasil pertanian komoditas, pasar valuta tertentu.',
  },
  {
    id: 'monopolistic',
    name: 'Persaingan Monopolistik',
    sellers: 'Banyak penjual',
    product: 'Terdiferensiasi',
    differentiation: 4,
    barrier: 2,
    marketPower: 2,
    info: 4,
    pricing: 'Kekuatan harga terbatas',
    conduct: 'Kompetisi non-harga kuat: branding, kemasan, kualitas layanan, dan lokasi.',
    examples: 'Kedai kopi, restoran, pakaian lokal, jasa potong rambut.',
  },
  {
    id: 'oligopoly',
    name: 'Oligopoli (Homogen & Terdiferensiasi)',
    sellers: 'Sedikit pemain besar',
    product: 'Homogen (baja/kertas) atau terdiferensiasi (mobil/kamera/rokok)',
    differentiation: 3,
    barrier: 4,
    marketPower: 4,
    info: 3,
    pricing: 'Saling bergantung strategis',
    conduct: 'Keputusan harga satu pemain langsung direspons pesaing; risiko perang harga atau kolusi.',
    examples: 'Terdiferensiasi: mobil, kamera, rokok. Homogen: kertas, baja, semen.',
  },
  {
    id: 'monopoly',
    name: 'Monopoli (+ Duopoli)',
    sellers: '1 penjual dominan (Duopoli: 2 pemain, mis. Gojek/Grab)',
    product: 'Unik / tanpa substitusi dekat',
    differentiation: 5,
    barrier: 5,
    marketPower: 5,
    info: 2,
    pricing: 'Price Maker (MR = MC)',
    conduct: 'Hambatan masuk legal/modal/alamiah sangat tinggi; umumnya diawasi ketat regulator.',
    examples: 'Utilitas jaringan listrik negara (monopoli); platform ride-hailing tertentu (duopoli).',
  },
];

export function MarketStructureLab({ initialMode }: Props) {
  const [mode, setMode] = useState<'tree' | 'matrix'>(initialMode === 'matrix' ? 'matrix' : 'tree');
  const [selectedId, setSelectedId] = useState('oligopoly');
  const active = STRUCTURES.find((s) => s.id === selectedId) ?? STRUCTURES[0];

  const renderBar = (label: string, val: number, color: string) => (
    <div className="space-y-1">
      <div className="flex justify-between text-[11px] text-slate-600">
        <span>{label}</span>
        <span className="font-mono text-slate-900">{val}/5</span>
      </div>
      <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
        <div className="h-full rounded-full transition-all" style={{ width: `${val * 20}%`, backgroundColor: color }} />
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'tree' as const, label: 'Pohon Keputusan & Detail' },
          { id: 'matrix' as const, label: 'Matriks 4 Unsur Penentu' },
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

      {mode === 'tree' ? (
        <div className="grid gap-4 lg:grid-cols-[1.1fr_1fr]">
          <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 space-y-4">
            <div className="text-center text-xs font-semibold text-[#B45309]">
              Jumlah Perusahaan di Pasar?
            </div>
            <div className="grid grid-cols-3 gap-2 text-[11px]">
              <button
                type="button"
                onClick={() => setSelectedId('monopoly')}
                className={`rounded-lg border p-3 text-left transition-colors ${
                  selectedId === 'monopoly' ? 'border-[#E5B567] bg-[#FFFBEB]' : 'border-slate-200 bg-slate-50 hover:border-slate-300'
                }`}
              >
                <div className="text-slate-500">1 (atau 2)</div>
                <div className="font-semibold text-slate-900 mt-1">Monopoli / Duopoli</div>
              </button>
              <button
                type="button"
                onClick={() => setSelectedId('oligopoly')}
                className={`rounded-lg border p-3 text-left transition-colors ${
                  selectedId === 'oligopoly' ? 'border-[#2563EB] bg-[#EFF6FF]' : 'border-slate-200 bg-slate-50 hover:border-slate-300'
                }`}
              >
                <div className="text-slate-500">Sedikit</div>
                <div className="font-semibold text-slate-900 mt-1">Oligopoli</div>
              </button>
              <div className="space-y-2">
                <div className="text-[10px] text-center text-slate-500">Banyak → Jenis Produk?</div>
                <button
                  type="button"
                  onClick={() => setSelectedId('perfect')}
                  className={`w-full rounded-lg border px-2.5 py-2 text-left transition-colors ${
                    selectedId === 'perfect' ? 'border-[#67C587] bg-[#ECFDF5]' : 'border-slate-200 bg-slate-50 hover:border-slate-300'
                  }`}
                >
                  <div className="font-semibold text-slate-900">Homogen</div>
                  <div className="text-slate-500 text-[10px]">Persaingan Sempurna</div>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedId('monopolistic')}
                  className={`w-full rounded-lg border px-2.5 py-2 text-left transition-colors ${
                    selectedId === 'monopolistic' ? 'border-[#5EC6D8] bg-[#F0FDFA]' : 'border-slate-200 bg-slate-50 hover:border-slate-300'
                  }`}
                >
                  <div className="font-semibold text-slate-900">Terdiferensiasi</div>
                  <div className="text-slate-500 text-[10px]">Monopolistik</div>
                </button>
              </div>
            </div>
            <p className="text-[11px] text-slate-500">
              Pohon keputusan berdasarkan Guidebook IE 101 hlm. 95–97. Klik salah satu struktur untuk meninjau 4 unsur penentu.
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-3 text-xs">
            <div className="flex items-baseline justify-between gap-2 border-b border-slate-200 pb-2">
              <h5 className="text-sm font-semibold text-slate-900">{active.name}</h5>
              <span className="font-mono text-[11px] text-[#B45309]">{active.pricing}</span>
            </div>
            <div className="space-y-2.5">
              {renderBar('Diferensiasi Produk', active.differentiation, '#5EC6D8')}
              {renderBar('Barrier to Entry', active.barrier, '#E88C95')}
              {renderBar('Market Power', active.marketPower, '#E5B567')}
              {renderBar('Transparansi Informasi', active.info, '#67C587')}
            </div>
            <div className="border-t border-slate-200 pt-2.5 space-y-1 text-slate-700">
              <div><span className="text-slate-500">Penjual:</span> {active.sellers}</div>
              <div><span className="text-slate-500">Market Conduct:</span> {active.conduct}</div>
              <div><span className="text-slate-500">Contoh:</span> {active.examples}</div>
            </div>
          </div>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-[#F8FAFC]">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 text-slate-500">
              <tr>
                <th className="p-3">Struktur Pasar</th>
                <th className="p-3">Diferensiasi</th>
                <th className="p-3">Barrier</th>
                <th className="p-3">Market Power</th>
                <th className="p-3">Contoh Industri</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700">
              {STRUCTURES.map((s) => (
                <tr key={s.id} onClick={() => { setSelectedId(s.id); setMode('tree'); }} className="hover:bg-slate-100 cursor-pointer">
                  <td className="p-3 font-semibold text-slate-900">{s.name}</td>
                  <td className="p-3 font-mono">{s.differentiation}/5</td>
                  <td className="p-3 font-mono">{s.barrier}/5</td>
                  <td className="p-3 font-mono">{s.marketPower}/5</td>
                  <td className="p-3 text-slate-600">{s.examples}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
