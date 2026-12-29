import { useState } from 'react';
import {
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';

interface Props {
  initialMode?: string;
}

const DIMENSIONS = [
  { id: 'perf', label: 'Performance', econ: 6, prem: 9, desc: 'Kemampuan utama produk atau layanan dalam menjalankan fungsi yang dijanjikan.' },
  { id: 'feat', label: 'Features', econ: 4, prem: 9, desc: 'Karakteristik tambahan yang melengkapi fungsi dasar produk atau layanan.' },
  { id: 'rel', label: 'Reliability', econ: 7, prem: 9, desc: 'Konsistensi kinerja dalam jangka waktu tertentu tanpa kerusakan.' },
  { id: 'conf', label: 'Conformance', econ: 8, prem: 9, desc: 'Tingkat kesesuaian produk terhadap spesifikasi atau standar desain.' },
  { id: 'dur', label: 'Durability', econ: 6, prem: 9, desc: 'Masa pakai produk sebelum memerlukan penggantian.' },
  { id: 'serv', label: 'Serviceability', econ: 9, prem: 7, desc: 'Kemudahan produk diperbaiki atau dirawat jika terjadi kerusakan.' },
  { id: 'aes', label: 'Aesthetics', econ: 5, prem: 9, desc: 'Daya tarik visual, desain, warna, atau rasa yang ditawarkan produk.' },
  { id: 'perc', label: 'Perceived Quality', econ: 5, prem: 10, desc: 'Persepsi pelanggan terhadap kualitas berdasarkan citra merek atau pengalaman sebelumnya.' },
];

export function QualityDimensionsLab({ initialMode }: Props) {
  const [mode, setMode] = useState<'explore' | 'radar'>(
    initialMode === 'explore' ? 'explore' : 'radar'
  );
  const [selectedId, setSelectedId] = useState('rel');
  const [premBoost, setPremBoost] = useState(0);

  const data = DIMENSIONS.map((d) => ({
    dim: d.label,
    Ekonomis: d.econ,
    Premium: Math.min(10, Math.max(3, d.prem + premBoost)),
  }));
  const active = DIMENSIONS.find((d) => d.id === selectedId) ?? DIMENSIONS[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'radar' as const, label: 'Radar 8 Dimensi (Ilustratif)' },
          { id: 'explore' as const, label: 'Definisi Guidebook (hlm. 46)' },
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

      {mode === 'radar' ? (
        <div className="grid gap-5 lg:grid-cols-[1.25fr_1fr] items-center">
          <div className="h-[270px] rounded-lg border border-slate-200 bg-[#F8FAFC] p-2">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={data}>
                <PolarGrid stroke="#CBD5E1" />
                <PolarAngleAxis dataKey="dim" tick={{ fill: '#475569', fontSize: 10 }} />
                <Radar name="Produk Ekonomis" dataKey="Ekonomis" stroke="#16A34A" fill="#16A34A" fillOpacity={0.22} />
                <Radar name="Produk Premium" dataKey="Premium" stroke="#D97706" fill="#D97706" fillOpacity={0.24} />
                <Tooltip contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#CBD5E1', color: '#0F172A', fontSize: 12 }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-4 text-xs">
            <label className="block space-y-1.5 text-slate-600">
              <div className="flex justify-between"><span>Penyesuaian Target Premium (ilustratif)</span><span className="font-mono text-[#B45309]">{premBoost >= 0 ? `+${premBoost}` : premBoost}</span></div>
              <input type="range" min={-3} max={1} step={1} value={premBoost} onChange={(e) => setPremBoost(Number(e.target.value))} className="w-full accent-[#E5B567]" />
            </label>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-slate-700 space-y-1.5">
              <div className="font-semibold text-slate-900">Catatan Strategis</div>
              <p className="leading-relaxed">Produk ekonomis dapat tetap unggul pada <strong className="text-[#15803D]">Conformance</strong> &amp; <strong className="text-[#15803D]">Serviceability</strong> sambil mengorbankan fitur tambahan agar harga terjangkau.</p>
              <p className="text-[11px] text-slate-500">Nilai radar bersifat ilustratif; ke-8 dimensi sesuai Guidebook hlm. 46.</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-[1fr_1fr] text-xs">
          <div className="grid grid-cols-2 gap-2">
            {DIMENSIONS.map((d, idx) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setSelectedId(d.id)}
                className={`rounded-lg border p-2.5 text-left ${
                  selectedId === d.id ? 'border-[#E5B567] bg-[#FFFBEB] text-slate-900' : 'border-slate-200 bg-[#F8FAFC] text-slate-700'
                }`}
              >
                <span className="font-mono text-[10px] text-slate-500 mr-1">{idx + 1}.</span>{d.label}
              </button>
            ))}
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-2">
            <div className="text-sm font-semibold text-[#B45309]">{active.label}</div>
            <p className="text-slate-800 leading-relaxed">{active.desc}</p>
          </div>
        </div>
      )}
    </div>
  );
}
