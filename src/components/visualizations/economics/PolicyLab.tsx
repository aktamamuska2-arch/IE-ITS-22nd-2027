import { useState } from 'react';

interface Props {
  initialMode?: string;
}

const POLICIES = [
  {
    id: 'mon_exp',
    group: 'Moneter (BI)',
    label: 'Moneter Ekspansif',
    tools: 'Turunkan BI-Rate, beli SBN (OPT), longgarkan rasio LTV.',
    chain: ['Likuiditas perbankan ↑', 'Suku bunga kredit ↓', 'Investasi & konsumsi ↑', 'Permintaan Agregat (AD) ↑'],
    output: 'Naik',
    inflation: 'Naik ringan–sedang',
    accent: '#67C587',
  },
  {
    id: 'mon_con',
    group: 'Moneter (BI)',
    label: 'Moneter Kontraktif',
    tools: 'Naikkan BI-Rate, jual SBN (OPT), perketat rasio LTV.',
    chain: ['Likuiditas perbankan ↓', 'Suku bunga kredit ↑', 'Kredit & belanja melambat', 'Tekanan AD & inflasi ↓'],
    output: 'Melambat',
    inflation: 'Turun / terkendali',
    accent: '#E88C95',
  },
  {
    id: 'fis_exp',
    group: 'Fiskal (Kemenkeu/DJP)',
    label: 'Fiskal Ekspansif',
    tools: 'Tambah belanja/subsidi BBM & gas, insentif pajak, PKH/BPNT/Dana Desa.',
    chain: ['Belanja pemerintah (G) ↑ / Pajak ↓', 'Pendapatan siap belanja ↑', 'Konsumsi & investasi ↑', 'AD bergeser kanan'],
    output: 'Naik',
    inflation: 'Cenderung naik',
    accent: '#5B8DEF',
  },
  {
    id: 'fis_con',
    group: 'Fiskal (Kemenkeu/DJP)',
    label: 'Fiskal Kontraktif',
    tools: 'Efisiensi belanja negara, perluasan basis pajak (mis. Tax Amnesty), penyesuaian subsidi.',
    chain: ['Belanja (G) ↓ / Penerimaan pajak ↑', 'Defisit APBN menyempit', 'Tekanan permintaan terkendali', 'Inflasi lebih stabil'],
    output: 'Melambat',
    inflation: 'Turun',
    accent: '#E5B567',
  },
];

export function PolicyLab({ initialMode }: Props) {
  const [mode, setMode] = useState<'transmission' | 'inflation_control'>(
    initialMode === 'inflation_control' ? 'inflation_control' : 'transmission'
  );
  const [selectedId, setSelectedId] = useState('mon_exp');
  const active = POLICIES.find((p) => p.id === selectedId) ?? POLICIES[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'transmission' as const, label: 'Transmisi Moneter & Fiskal' },
          { id: 'inflation_control' as const, label: 'TPIP/TPID: Demand vs Supply Side' },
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

      {mode === 'transmission' ? (
        <div className="space-y-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
            {POLICIES.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedId(p.id)}
                className={`rounded-lg border p-3 text-left transition-colors ${
                  selectedId === p.id ? 'bg-slate-50' : 'border-slate-200 bg-[#F8FAFC] hover:border-slate-300'
                }`}
                style={selectedId === p.id ? { borderColor: p.accent } : undefined}
              >
                <div className="text-[10px] text-slate-500">{p.group}</div>
                <div className="text-xs font-semibold text-slate-900 mt-0.5">{p.label}</div>
              </button>
            ))}
          </div>

          <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 space-y-4">
            <div className="text-xs text-slate-700">
              <span className="font-semibold" style={{ color: active.accent }}>Instrumen Guidebook:</span> {active.tools}
            </div>
            <div className="grid sm:grid-cols-4 gap-2.5">
              {active.chain.map((step, i) => (
                <div key={step} className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs">
                  <div className="font-mono text-[10px] text-slate-500">Langkah {i + 1}</div>
                  <div className="font-medium text-slate-900 mt-1">{step}</div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs border-t border-slate-200 pt-3">
              <div><span className="text-slate-500">Dampak Output (Y):</span> <strong className="text-slate-900 ml-1">{active.output}</strong></div>
              <div><span className="text-slate-500">Dampak Inflasi (P):</span> <strong className="text-slate-900 ml-1">{active.inflation}</strong></div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 text-xs">
          <div className="rounded-lg border border-blue-200 bg-[#F8FAFC] p-4 space-y-2.5">
            <div className="text-sm font-semibold text-[#1D4ED8]">Sisi Permintaan (Demand Side)</div>
            <p className="text-slate-700 leading-relaxed">
              Efektif ketika inflasi dipicu konsumsi dan kredit berlebih (demand-pull). Menurunkan kurva AD akan meredam harga.
            </p>
            <ul className="space-y-1 text-slate-600 list-disc pl-4">
              <li>Kenaikan suku bunga acuan BI</li>
              <li>Operasi Pasar Terbuka (jual SBN)</li>
              <li>Pengurangan belanja konsumtif / kenaikan pajak</li>
            </ul>
          </div>
          <div className="rounded-lg border border-amber-200 bg-[#F8FAFC] p-4 space-y-2.5">
            <div className="text-sm font-semibold text-[#B45309]">Sisi Pasokan Inelastis (TPIP &amp; TPID)</div>
            <p className="text-slate-700 leading-relaxed">
              Pada komoditas pangan pokok yang pasokannya kaku (inelastis sempurna) jangka pendek, bunga tinggi tidak menambah hasil panen.
            </p>
            <ul className="space-y-1 text-slate-600 list-disc pl-4">
              <li>Kelancaran distribusi &amp; operasi pasar daerah</li>
              <li>Penguatan cadangan stok / impor terukur</li>
              <li>Penetapan HET &amp; subsidi energi/pupuk terarah</li>
            </ul>
          </div>
          <div className="md:col-span-2 rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-slate-700">
            <strong className="text-[#15803D]">Pemerataan &amp; Perlindungan Sosial (Guidebook hlm. 112–113):</strong> Dana Desa, PKH (Program Keluarga Harapan), dan BPNT (Bantuan Pangan Non-Tunai) menjaga daya beli rumah tangga rentan sekaligus mendukung pembangunan daerah.
          </div>
        </div>
      )}
    </div>
  );
}
