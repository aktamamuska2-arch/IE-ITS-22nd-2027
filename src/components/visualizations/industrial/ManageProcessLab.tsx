import { useState } from 'react';

interface Props {
  initialMode?: string;
}

const CORE_PILLARS = [
  { id: 'dir', step: '01', name: 'Set Direction', question: 'Where do we want to go?', desc: 'Merumuskan Visi dan Misi sebagai arah jangka panjang yang menyatukan seluruh organisasi.' },
  { id: 'strat', step: '02', name: 'Set Strategy', question: 'How do we get there?', desc: 'Memilih fokus Value Proposition (Guidebook hlm. 40): Product Leadership, Operational Excellence, atau Customer Intimacy.' },
  { id: 'direct', step: '03', name: 'Direct Business', question: 'Are we doing it right?', desc: 'Menerjemahkan strategi ke KPI, insentif, dan evaluasi eksekutif untuk mengatasi 3 hambatan eksekusi Kaplan & Norton (hlm. 42).' },
];

const VALUE_PROPS = [
  { name: 'Product Leadership', focus: 'Inovasi & kecepatan meluncurkan produk unggul ke pasar.' },
  { name: 'Operational Excellence', focus: 'Biaya rendah, kualitas tinggi, efisiensi & keandalan layanan.' },
  { name: 'Customer Intimacy', focus: 'Kustomisasi solusi dan hubungan jangka panjang dengan pelanggan.' },
];

const BARRIERS = [
  { name: 'Vision Barrier', stat: '5%', desc: 'Hanya 5% tenaga kerja yang benar-benar memahami strategi perusahaan.' },
  { name: 'People Barrier', stat: '25%', desc: 'Hanya 25% manajer memiliki insentif yang terhubung langsung ke strategi.' },
  { name: 'Management Barrier', stat: '85%', desc: '85% tim eksekutif membahas strategi kurang dari 1 jam per bulan.' },
];

const PDCA = [
  { k: 'P', title: 'Plan', desc: 'Tetapkan target, KPI, dan rencana perbaikan berbasis data akar masalah.' },
  { k: 'D', title: 'Do', desc: 'Jalankan rencana pada skala uji coba terkendali.' },
  { k: 'C', title: 'Check', desc: 'Bandingkan hasil aktual dengan target dan analisis penyimpangan.' },
  { k: 'A', title: 'Act', desc: 'Standarkan SOP yang berhasil atau mulai ulang siklus penyesuaian.' },
];

export function ManageProcessLab({ initialMode }: Props) {
  const [tab, setTab] = useState<'core' | 'barriers' | 'pdca'>(
    initialMode === 'pdca' ? 'pdca' : 'core'
  );
  const [selectedPillar, setSelectedPillar] = useState('strat');
  const active = CORE_PILLARS.find((p) => p.id === selectedPillar) ?? CORE_PILLARS[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'core' as const, label: 'Pilar Core (Guidebook hlm. 38–40)' },
          { id: 'barriers' as const, label: '3 Hambatan Eksekusi (hlm. 42)' },
          { id: 'pdca' as const, label: 'PDCA (ENRICHMENT)' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`rounded-md border px-3 py-1.5 text-xs font-medium ${
              tab === t.id ? 'border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8]' : 'border-slate-200 bg-slate-50 text-slate-600'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'core' && (
        <div className="space-y-4 text-xs">
          <div className="grid gap-3 md:grid-cols-3">
            {CORE_PILLARS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedPillar(p.id)}
                className={`rounded-lg border p-3.5 text-left transition-colors ${
                  selectedPillar === p.id ? 'border-[#E5B567] bg-[#FFFBEB] text-slate-900' : 'border-slate-200 bg-[#F8FAFC] text-slate-700'
                }`}
              >
                <div className="font-mono text-[10px] text-[#B45309]">PILAR {p.step}</div>
                <div className="text-sm font-semibold mt-0.5">{p.name}</div>
                <div className="text-[11px] text-slate-500 italic mt-0.5">"{p.question}"</div>
              </button>
            ))}
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-3">
            <p className="text-slate-800 leading-relaxed">{active.desc}</p>
            <div className="grid gap-2.5 sm:grid-cols-3 border-t border-slate-200 pt-3">
              {VALUE_PROPS.map((v) => (
                <div key={v.name} className="rounded border border-slate-200 bg-[#F8FAFC] p-2.5">
                  <div className="font-semibold text-[#1D4ED8]">{v.name}</div>
                  <div className="text-slate-600 mt-0.5">{v.focus}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'barriers' && (
        <div className="space-y-3 text-xs">
          <div className="grid gap-3 md:grid-cols-3">
            {BARRIERS.map((b) => (
              <div key={b.name} className="rounded-lg border border-amber-200 bg-[#F8FAFC] p-4 space-y-1.5">
                <div className="font-mono text-2xl font-semibold text-[#B45309]">{b.stat}</div>
                <div className="font-semibold text-slate-900">{b.name}</div>
                <p className="text-slate-700 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-[11px] text-slate-500">Sumber: Kaplan &amp; Norton (2004) dikutip dalam Guidebook IE 101 hlm. 42 — hanya ~10% organisasi mengeksekusi strateginya secara efektif.</p>
        </div>
      )}

      {tab === 'pdca' && (
        <div className="space-y-3 text-xs">
          <div className="rounded-md border border-blue-200 bg-[#EFF6FF] px-3 py-2 text-[#1D4ED8]">
            <strong>ENRICHMENT:</strong> PDCA adalah alat perbaikan berkelanjutan pendukung, bukan pengganti 3 pilar resmi Manage Process di Guidebook (Set Direction, Set Strategy, Direct Business).
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {PDCA.map((item) => (
              <div key={item.k} className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3.5 space-y-1">
                <div className="font-mono text-lg font-semibold text-[#15803D]">{item.k} — {item.title}</div>
                <p className="text-slate-700 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
