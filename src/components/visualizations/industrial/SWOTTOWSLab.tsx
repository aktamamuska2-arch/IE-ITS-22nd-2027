import { useState } from 'react';
import { towsQuadrantClassify } from '../../../lib/econIndEval';

interface Props {
  initialMode?: string;
}

const EXAMPLES: Record<'SO' | 'WO' | 'ST' | 'WT', { pair: string; example: string; color: string; bg: string }> = {
  SO: {
    pair: 'Strength + Opportunity',
    example: 'Tim R&D internal kuat (S) + insentif energi hijau pemerintah (O) → Luncurkan lini komponen panel surya baru.',
    color: '#15803D',
    bg: '#ECFDF5',
  },
  WO: {
    pair: 'Weakness + Opportunity',
    example: 'Kemasan produk kurang menarik (W) + tren marketplace tumbuh pesat (O) → Bermitra dengan desainer kemasan siap kirim.',
    color: '#1D4ED8',
    bg: '#EFF6FF',
  },
  ST: {
    pair: 'Strength + Threat',
    example: 'Jaringan distribusi sangat loyal (S) + pesaing perang harga (T) → Fokus layanan cepat & diferensiasi kualitas.',
    color: '#B45309',
    bg: '#FFFBEB',
  },
  WT: {
    pair: 'Weakness + Threat',
    example: 'Biaya produksi tinggi & mesin tua (W) + banjir produk impor murah (T) → Rasionalisasi SKU merugi dan efisiensi biaya.',
    color: '#BE123C',
    bg: '#FEF2F2',
  },
};

export function SWOTTOWSLab({ initialMode }: Props) {
  const [internal, setInternal] = useState<'S' | 'W'>('S');
  const [external, setExternal] = useState<'O' | 'T'>(initialMode === 'swot' ? 'O' : 'T');

  const res = towsQuadrantClassify(internal, external);
  const ex = EXAMPLES[res.code];

  return (
    <div className="grid gap-5 lg:grid-cols-[1.1fr_1fr]">
      <div className="grid grid-cols-[90px_1fr_1fr] gap-2 text-xs">
        <div />
        <button
          type="button"
          onClick={() => setInternal('S')}
          className={`rounded-md border p-2 font-semibold ${internal === 'S' ? 'border-[#7BC89B] bg-[#ECFDF5] text-[#15803D]' : 'border-slate-200 bg-slate-50 text-slate-600'}`}
        >
          Strengths (Internal)
        </button>
        <button
          type="button"
          onClick={() => setInternal('W')}
          className={`rounded-md border p-2 font-semibold ${internal === 'W' ? 'border-[#E88C95] bg-[#FEF2F2] text-[#BE123C]' : 'border-slate-200 bg-slate-50 text-slate-600'}`}
        >
          Weaknesses (Internal)
        </button>

        <button
          type="button"
          onClick={() => setExternal('O')}
          className={`rounded-md border p-2 font-semibold ${external === 'O' ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8]' : 'border-slate-200 bg-slate-50 text-slate-600'}`}
        >
          Opportunities
        </button>
        {(['SO', 'WO'] as const).map((code) => (
          <button
            key={code}
            type="button"
            onClick={() => { setInternal(code[0] as 'S' | 'W'); setExternal('O'); }}
            className="rounded-lg border p-3.5 text-left transition-all"
            style={{
              backgroundColor: res.code === code ? EXAMPLES[code].bg : '#FFFFFF',
              borderColor: res.code === code ? EXAMPLES[code].color : '#E2E8F0',
            }}
          >
            <div className="font-mono text-sm font-semibold" style={{ color: EXAMPLES[code].color }}>{code}</div>
            <div className="text-[11px] text-slate-600 mt-0.5">{code === 'SO' ? 'Agresif' : 'Turnaround'}</div>
          </button>
        ))}

        <button
          type="button"
          onClick={() => setExternal('T')}
          className={`rounded-md border p-2 font-semibold ${external === 'T' ? 'border-amber-300 bg-[#FFFBEB] text-[#B45309]' : 'border-slate-200 bg-slate-50 text-slate-600'}`}
        >
          Threats
        </button>
        {(['ST', 'WT'] as const).map((code) => (
          <button
            key={code}
            type="button"
            onClick={() => { setInternal(code[0] as 'S' | 'W'); setExternal('T'); }}
            className="rounded-lg border p-3.5 text-left transition-all"
            style={{
              backgroundColor: res.code === code ? EXAMPLES[code].bg : '#FFFFFF',
              borderColor: res.code === code ? EXAMPLES[code].color : '#E2E8F0',
            }}
          >
            <div className="font-mono text-sm font-semibold" style={{ color: EXAMPLES[code].color }}>{code}</div>
            <div className="text-[11px] text-slate-600 mt-0.5">{code === 'ST' ? 'Diversifikasi' : 'Defensif'}</div>
          </button>
        ))}
      </div>

      <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-2.5 text-xs">
        <div className="flex items-baseline justify-between border-b border-slate-200 pb-2">
          <span className="text-sm font-semibold" style={{ color: ex.color }}>{res.code} — {res.name}</span>
          <span className="text-[11px] text-slate-500">{ex.pair}</span>
        </div>
        <p className="text-slate-800 leading-relaxed">{res.focus}</p>
        <div className="rounded-md border border-slate-200 bg-[#F8FAFC] p-3 text-slate-700">
          <strong className="text-slate-900">Contoh Kasus:</strong> {ex.example}
        </div>
        <p className="text-[11px] text-slate-500">Sumber: Guidebook IE 101 hlm. 69–70 (SWOT &amp; TOWS Matrix).</p>
      </div>
    </div>
  );
}
