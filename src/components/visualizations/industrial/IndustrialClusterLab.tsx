import { useState } from 'react';

interface Props {
  initialMode?: string;
}

const ACTORS = [
  { id: 'core', name: 'Industri Inti', desc: 'Perusahaan utama pusat kegiatan klaster yang menghasilkan produk/jasa inti.' },
  { id: 'raw', name: 'Pemasok Bahan Baku', desc: 'Menyediakan bahan baku penunjang kegiatan produksi.' },
  { id: 'mach', name: 'Pemasok Mesin', desc: 'Menyediakan mesin dan peralatan pendukung produksi.' },
  { id: 'log', name: 'Perusahaan Ekspedisi', desc: 'Mendukung pengiriman dan distribusi produk (JIT).' },
  { id: 'rnd', name: 'Lembaga Penelitian', desc: 'Mendorong teknologi, inovasi, dan peningkatan mutu produk.' },
  { id: 'train', name: 'Lembaga Pelatihan', desc: 'Meningkatkan keterampilan dan kompetensi tenaga kerja.' },
  { id: 'fin', name: 'Lembaga Pembiayaan', desc: 'Menyediakan modal kerja dan kredit investasi.' },
  { id: 'gov', name: 'Lembaga Pemerintah', desc: 'Menunjang melalui regulasi, insentif, dan infrastruktur.' },
  { id: 'expo', name: 'Organizer Pameran', desc: 'Memfasilitasi promosi, pertukaran info, dan jejaring bisnis.' },
];

const ASPECTS = [
  { name: 'Ekonomi', desc: 'Produktivitas, nilai tambah, efisiensi biaya, dan daya saing ekspor.' },
  { name: 'Sosial', desc: 'Penyerapan tenaga kerja, peningkatan kompetensi, dan kesejahteraan lokal.' },
  { name: 'Lingkungan', desc: 'Pengelolaan limbah bersama, efisiensi energi, dan kepatuhan ekologis.' },
  { name: 'Proses Bisnis Internal', desc: 'Koordinasi rantai pasok, kualitas standar, dan inovasi proses bersama.' },
];

const FAILURES = [
  'Minimnya kepercayaan & kolaborasi nyata antar pelaku (sekadar berdekatan fisik).',
  'Infrastruktur logistik, energi, atau utilitas kawasan tidak memadai.',
  'Kurangnya dukungan riset, pelatihan SDM, dan akses pembiayaan.',
  'Ketimpangan kebijakan/insentif yang tidak berkelanjutan.',
  'Lemahnya orientasi pasar dan adaptasi terhadap perubahan permintaan.',
];

export function IndustrialClusterLab({ initialMode }: Props) {
  const [mode, setMode] = useState<'actors' | 'performance'>(
    initialMode === 'performance' ? 'performance' : 'actors'
  );
  const [selectedId, setSelectedId] = useState('core');
  const active = ACTORS.find((a) => a.id === selectedId) ?? ACTORS[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'actors' as const, label: '9 Aktor Klaster (Guidebook hlm. 77)' },
          { id: 'performance' as const, label: '4 Aspek Kinerja & Faktor Kegagalan' },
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

      {mode === 'actors' ? (
        <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr] text-xs">
          <div className="grid grid-cols-3 gap-2">
            {ACTORS.map((a) => (
              <button
                key={a.id}
                type="button"
                onClick={() => setSelectedId(a.id)}
                className={`rounded-lg border p-2.5 text-left transition-colors ${
                  selectedId === a.id
                    ? 'border-[#E5B567] bg-[#FFFBEB] text-slate-900'
                    : a.id === 'core'
                    ? 'border-blue-200 bg-[#EFF6FF] text-[#1D4ED8]'
                    : 'border-slate-200 bg-[#F8FAFC] text-slate-700'
                }`}
              >
                <div className="font-semibold leading-snug">{a.name}</div>
              </button>
            ))}
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-2">
            <div className="text-sm font-semibold text-[#B45309]">{active.name}</div>
            <p className="text-slate-800 leading-relaxed">{active.desc}</p>
            <p className="text-[11px] text-slate-500">Sumber: Guidebook IE 101 hlm. 75–77 (9 aktor ekosistem klaster industri).</p>
          </div>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 text-xs">
          <div className="space-y-2">
            <div className="font-semibold text-[#15803D]">4 Aspek Kinerja Klaster</div>
            {ASPECTS.map((as) => (
              <div key={as.name} className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3">
                <div className="font-semibold text-slate-900">{as.name}</div>
                <div className="text-slate-600 mt-0.5">{as.desc}</div>
              </div>
            ))}
          </div>
          <div className="space-y-2">
            <div className="font-semibold text-[#BE123C]">5 Faktor Risiko Kegagalan (hlm. 81)</div>
            <ul className="space-y-2">
              {FAILURES.map((f, i) => (
                <li key={f} className="rounded-lg border border-rose-200 bg-[#FEF2F2] p-3 text-slate-800">
                  <span className="font-mono text-[#BE123C] mr-1.5">0{i + 1}.</span>{f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
