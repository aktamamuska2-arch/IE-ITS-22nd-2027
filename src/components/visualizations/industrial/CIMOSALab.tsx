import { useState } from 'react';

interface Props {
  initialMode?: string;
}

const LAYERS = [
  {
    id: 'manage',
    name: 'Manage Processes',
    subtitle: 'Set Direction · Set Strategy · Direct Business',
    color: '#B45309',
    bg: '#FFFBEB',
    border: '#FCD34D',
    items: ['Set Direction (Visi & Misi)', 'Set Strategy (Value Proposition)', 'Direct Business (Pengawasan KPI & Evaluasi)'],
    kpi: 'Pertumbuhan pendapatan, profitabilitas, keselarasan strategi.',
  },
  {
    id: 'core',
    name: 'Core / Operate Processes',
    subtitle: 'Develop Product · Get Order · Fulfill Order · Support Product',
    color: '#1D4ED8',
    bg: '#EFF6FF',
    border: '#93C5FD',
    items: ['Develop Product (R&D & Desain)', 'Get Order (Order Getters, Order Takers, Supporting Sales)', 'Fulfill Order (PPIC, Produksi, Pengiriman)', 'Support Product (Purnajual & Garansi)'],
    kpi: 'Lead time, on-time delivery, defect rate, kepuasan pelanggan.',
  },
  {
    id: 'support',
    name: 'Support Processes',
    subtitle: 'HRM · Information Technology · Finance & Accounting · Maintenance',
    color: '#15803D',
    bg: '#ECFDF5',
    border: '#86EFAC',
    items: ['Human Resources Management (rekrutmen, pelatihan, K3)', 'Information Technology (ERP, jaringan, keamanan data)', 'Finance & Accounting (arus kas, anggaran, pelaporan)', 'Maintenance (TBM, CBM, FFM, Predictive, RBM, Corrective)'],
    kpi: 'Uptime mesin, likuiditas kas, kesiapan kompetensi SDM, ketersediaan IT.',
  },
];

const CORE_FLOW = [
  { name: 'Develop Product', desc: 'Meriset kebutuhan pasar dan merancang spesifikasi produk/jasa baru.' },
  { name: 'Get Order', desc: 'Memasarkan, bernegosiasi, dan menerima pesanan pelanggan.' },
  { name: 'Fulfill Order', desc: 'Merencanakan bahan, memproduksi, menguji mutu, dan mengirim produk.' },
  { name: 'Support Product', desc: 'Memberi layanan purnajual, instalasi, perbaikan garansi, dan umpan balik.' },
];

export function CIMOSALab({ initialMode }: Props) {
  const [mode, setMode] = useState<'overview' | 'core_flow'>(
    initialMode === 'core_flow' ? 'core_flow' : 'overview'
  );
  const [activeLayer, setActiveLayer] = useState('core');
  const layer = LAYERS.find((l) => l.id === activeLayer) ?? LAYERS[1];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'overview' as const, label: '3 Lapisan CIMOSA' },
          { id: 'core_flow' as const, label: 'Alur 4 Core Processes' },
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

      {mode === 'overview' ? (
        <div className="grid gap-4 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-2.5">
            {LAYERS.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => setActiveLayer(l.id)}
                className="w-full rounded-lg border p-3.5 text-left transition-all"
                style={{
                  backgroundColor: activeLayer === l.id ? l.bg : '#FFFFFF',
                  borderColor: activeLayer === l.id ? l.color : '#E2E8F0',
                }}
              >
                <div className="text-xs font-semibold" style={{ color: l.color }}>{l.name}</div>
                <div className="text-[11px] text-slate-600 mt-0.5">{l.subtitle}</div>
              </button>
            ))}
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-3 text-xs">
            <div className="text-sm font-semibold" style={{ color: layer.color }}>{layer.name}</div>
            <ul className="space-y-1.5 text-slate-800 list-disc pl-4">
              {layer.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="border-t border-slate-200 pt-2.5 text-slate-600">
              <strong className="text-slate-900">Contoh KPI Utama:</strong> {layer.kpi}
            </div>
            <p className="text-[11px] text-[#B45309]">
              Catatan ujian: Support Product (layanan purnajual ke pelanggan) adalah CORE Process, bukan Support Process internal.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 text-xs">
          {CORE_FLOW.map((step, idx) => (
            <div key={step.name} className="rounded-lg border border-blue-200 bg-[#F8FAFC] p-4 space-y-1.5">
              <div className="font-mono text-[10px] text-[#1D4ED8]">CORE 0{idx + 1}</div>
              <div className="font-semibold text-slate-900">{step.name}</div>
              <p className="text-slate-600 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
