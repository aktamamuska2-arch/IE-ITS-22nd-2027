import { useState } from 'react';

interface Props {
  initialMode?: string;
}

const PIONEERS = [
  { id: 'smith', era: '1776', name: 'Adam Smith', work: 'The Wealth of Nations', group: 'core', contribution: 'Pembagian kerja (division of labor) meningkatkan keterampilan dan efisiensi output secara drastis.' },
  { id: 'babbage', era: '1832', name: 'Charles Babbage', work: 'Difference / Analytical Engine', group: 'core', contribution: 'Pemikiran komputasi awal, analisis biaya kerja, dan penempatan pekerja sesuai tingkat keahlian.' },
  { id: 'whitney', era: '1798', name: 'Eli Whitney', work: 'Interchangeable Parts', group: 'core', contribution: 'Komponen standar yang saling dipertukarkan sebagai fondasi perakitan dan manufaktur massal.' },
  { id: 'towne', era: '1886', name: 'Henry Towne', work: 'The Engineer as Economist', group: 'core', contribution: 'Menegaskan insinyur harus menyatukan desain teknis dengan efisiensi biaya dan manajemen bisnis.' },
  { id: 'taylor', era: '1911', name: 'Frederick W. Taylor', work: 'Scientific Management', group: 'core', contribution: 'Bapak Manajemen Ilmiah: Time Study, standardisasi metode kerja, dan insentif berbasis performa.' },
  { id: 'frank', era: '1910s', name: 'Frank Gilbreth', work: 'Micro-motion Study & Therbligs', group: 'core', contribution: 'Memangkas gerakan tidak perlu hingga produktivitas naik hampir 3×; merumuskan elemen gerak dasar Therbligs.' },
  { id: 'lillian', era: '1914+', name: 'Lillian Gilbreth', work: 'Psychology of Management', group: 'core', contribution: 'Menggabungkan Motion & Time Study dengan psikologi kerja agar pekerja tidak dipandang seperti mesin.' },
  { id: 'ford', era: '1913', name: 'Henry Ford', work: 'Moving Assembly Line', group: 'enrichment', contribution: 'ENRICHMENT: Lini perakitan bergerak yang menurunkan biaya dan waktu produksi mobil secara massal.' },
  { id: 'deming', era: '1950s', name: 'W. Edwards Deming', work: 'Total Quality & PDCA', group: 'enrichment', contribution: 'ENRICHMENT: Transformasi kualitas statistik modern, perbaikan berkelanjutan (PDCA), dan kepemimpinan mutu.' },
];

export function PioneersTimeline({ initialMode }: Props) {
  const [filter, setFilter] = useState<'all' | 'core' | 'enrichment'>(
    initialMode === 'enrichment' ? 'enrichment' : initialMode === 'core' ? 'core' : 'all'
  );
  const [selectedId, setSelectedId] = useState(initialMode === 'enrichment' ? 'ford' : 'taylor');

  const visible = PIONEERS.filter((p) => (filter === 'all' ? true : p.group === filter));
  const active = PIONEERS.find((p) => p.id === selectedId) ?? visible[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'all' as const, label: 'Semua (7 Core + 2 Enrichment)' },
          { id: 'core' as const, label: '7 Tokoh Guidebook (hlm. 25–26)' },
          { id: 'enrichment' as const, label: 'Pengayaan Modern' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setFilter(t.id)}
            className={`rounded-md border px-3 py-1.5 text-xs font-medium ${
              filter === t.id ? 'border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8]' : 'border-slate-200 bg-slate-50 text-slate-600'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
        {visible.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setSelectedId(p.id)}
            className={`rounded-lg border p-2.5 text-left transition-colors ${
              selectedId === p.id
                ? 'border-[#E5B567] bg-[#FFFBEB] text-slate-900'
                : 'border-slate-200 bg-[#F8FAFC] text-slate-700 hover:border-slate-300'
            }`}
          >
            <div className="flex items-center justify-between text-[10px]">
              <span className="font-mono text-slate-500">{p.era}</span>
              <span className={p.group === 'core' ? 'text-[#15803D]' : 'text-[#0E7490]'}>
                {p.group === 'core' ? 'CORE' : 'ENRICH'}
              </span>
            </div>
            <div className="text-xs font-semibold mt-1">{p.name}</div>
          </button>
        ))}
      </div>

      <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-1.5 text-xs">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h5 className="text-sm font-semibold text-slate-900">{active.name} ({active.era})</h5>
          <span className="font-mono text-[11px] text-[#B45309]">{active.work}</span>
        </div>
        <p className="text-slate-700 leading-relaxed">{active.contribution}</p>
      </div>
    </div>
  );
}
