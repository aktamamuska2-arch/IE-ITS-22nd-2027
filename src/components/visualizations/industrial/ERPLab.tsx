import { useState } from 'react';

interface Props {
  initialMode?: string;
}

const CORE_MODULES = [
  { name: 'Accounting & Finance', desc: 'Buku besar, piutang/utang, biaya produksi, dan laporan keuangan.' },
  { name: 'Production & Materials Mgmt', desc: 'Jadwal produksi, MRP, kebutuhan bahan, dan stok gudang.' },
  { name: 'Human Resource', desc: 'Data karyawan, penggajian, absensi, dan pelatihan.' },
];

const EXT_MODULES = [
  { name: 'Business Intelligence (BI)', desc: 'Pengolahan data ERP menjadi analitik dan dasbor keputusan.' },
  { name: 'CRM', desc: 'Pengelolaan prospek, layanan, dan retensi pelanggan.' },
  { name: 'SCM', desc: 'Integrasi aliran barang dan informasi dengan pemasok.' },
  { name: 'E-Business', desc: 'Transaksi dan kolaborasi digital berbasis elektronik.' },
];

const FLOWS = {
  o2c: {
    label: 'Order-to-Cash (O2C)',
    steps: [
      { mod: 'CRM / E-Business', act: 'Pelanggan membuat pesanan (Sales Order).' },
      { mod: 'Production & Materials Mgmt', act: 'Cek stok gudang & jadwalkan produksi.' },
      { mod: 'SCM', act: 'Atur pengiriman produk jadi ke pelanggan.' },
      { mod: 'Accounting & Finance', act: 'Terbitkan faktur & catat penerimaan kas.' },
    ],
  },
  p2p: {
    label: 'Procure-to-Pay (P2P)',
    steps: [
      { mod: 'Production & Materials Mgmt', act: 'MRP mendeteksi kekurangan bahan baku.' },
      { mod: 'SCM', act: 'Terbitkan Purchase Order ke pemasok.' },
      { mod: 'Production & Materials Mgmt', act: 'Catat penerimaan barang & QC gudang.' },
      { mod: 'Accounting & Finance', act: 'Cocokkan faktur & bayar pemasok.' },
    ],
  },
};

export function ERPLab({ initialMode }: Props) {
  const [mode, setMode] = useState<'modules' | 'flow'>(initialMode === 'flow' ? 'flow' : 'modules');
  const [flowKey, setFlowKey] = useState<'o2c' | 'p2p'>('o2c');
  const [stepIdx, setStepIdx] = useState(0);

  const flow = FLOWS[flowKey];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'modules' as const, label: 'Core & Extended ERP (hlm. 73)' },
          { id: 'flow' as const, label: 'Simulasi Transaksi O2C / P2P' },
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

      {mode === 'modules' ? (
        <div className="grid gap-4 md:grid-cols-2 text-xs">
          <div className="space-y-2.5">
            <div className="font-semibold text-[#B45309]">Core ERP Components (Internal)</div>
            {CORE_MODULES.map((m) => (
              <div key={m.name} className="rounded-lg border border-amber-200 bg-[#F8FAFC] p-3">
                <div className="font-semibold text-slate-900">{m.name}</div>
                <div className="text-slate-600 mt-0.5">{m.desc}</div>
              </div>
            ))}
          </div>
          <div className="space-y-2.5">
            <div className="font-semibold text-[#1D4ED8]">Extended ERP Components (Eksternal &amp; BI)</div>
            {EXT_MODULES.map((m) => (
              <div key={m.name} className="rounded-lg border border-blue-200 bg-[#F8FAFC] p-3">
                <div className="font-semibold text-slate-900">{m.name}</div>
                <div className="text-slate-600 mt-0.5">{m.desc}</div>
              </div>
            ))}
          </div>
          <div className="md:col-span-2 rounded-lg border border-emerald-200 bg-[#ECFDF5] p-3 text-center text-[#15803D]">
            <strong>Basis Data Terpusat (Single Source of Truth)</strong> — menghubungkan internal pabrik hingga pemasok &amp; pelanggan (Extended Enterprise).
          </div>
        </div>
      ) : (
        <div className="space-y-4 text-xs">
          <div className="flex flex-wrap gap-2">
            {(['o2c', 'p2p'] as const).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => { setFlowKey(k); setStepIdx(0); }}
                className={`rounded border px-3 py-1.5 font-medium ${
                  flowKey === k ? 'border-[#E5B567] bg-[#FFFBEB] text-[#B45309]' : 'border-slate-200 bg-slate-50 text-slate-600'
                }`}
              >
                {FLOWS[k].label}
              </button>
            ))}
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {flow.steps.map((s, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setStepIdx(idx)}
                className={`rounded-lg border p-3 text-left transition-all ${
                  stepIdx === idx ? 'border-[#7BC89B] bg-[#ECFDF5] text-slate-900' : 'border-slate-200 bg-[#F8FAFC] text-slate-600'
                }`}
              >
                <div className="font-mono text-[10px] text-[#15803D]">LANGKAH 0{idx + 1}</div>
                <div className="font-semibold mt-0.5">{s.mod}</div>
                <div className="text-[11px] mt-1">{s.act}</div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
