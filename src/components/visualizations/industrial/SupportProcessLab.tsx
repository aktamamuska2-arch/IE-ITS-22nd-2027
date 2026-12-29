import { useState } from 'react';

interface Props {
  initialMode?: string;
}

const SUPPORTS = [
  { id: 'hrm', name: 'Human Resources (HRM)', role: 'Rekrutmen, pelatihan keterampilan, evaluasi kinerja, K3.', risk: 'Operator kurang terampil → cacat meningkat, kecelakaan kerja, dan turnover tinggi.' },
  { id: 'it', name: 'Information Technology (IT)', role: 'Jaringan pabrik, ERP, keamanan siber, dan integrasi data.', risk: 'Server ERP padam → produksi tidak melihat jadwal & pengiriman terhambat.' },
  { id: 'fin', name: 'Finance & Accounting', role: 'Arus kas, anggaran, penggajian, dan pembayaran pemasok.', risk: 'Likuiditas macet → pemasok menghentikan bahan baku & gaji tertunda.' },
  { id: 'mnt', name: 'Maintenance', role: 'Menjaga keandalan, keselamatan, dan ketersediaan mesin produksi.', risk: 'Mesin utama rusak mendadak → lini berhenti total (high downtime cost).' },
];

const MAINTENANCE_TYPES = [
  { id: 'tbm', cat: 'Preventif', name: 'Time-Based Maintenance (TBM)', desc: 'Perbaikan/penggantian terjadwal berdasarkan interval waktu tetap (fixed time).' },
  { id: 'ffm', cat: 'Preventif', name: 'Failure Finding Maintenance (FFM)', desc: 'Mendeteksi kerusakan tersembunyi pada fungsi pelindung (mis. katup pengaman tekanan).' },
  { id: 'cbm', cat: 'Preventif', name: 'Condition-Based Maintenance (CBM)', desc: 'Tindakan berdasarkan kondisi fisik aktual mesin (getaran, suhu, oli).' },
  { id: 'pm', cat: 'Proaktif', name: 'Predictive Maintenance (PM)', desc: 'Pemantauan berkelanjutan untuk mencegah kerusakan sebelum gagal fungsional.' },
  { id: 'rbm', cat: 'Proaktif', name: 'Risk-Based Maintenance (RBM)', desc: 'Prioritas perawatan tinggi pada mesin berisiko dan berkonsekuensi kerusakan terbesar.' },
  { id: 'def', cat: 'Korektif', name: 'Deferred Corrective Maintenance', desc: 'Menunda perbaikan berprioritas rendah saat permintaan perbaikan meningkat.' },
  { id: 'emg', cat: 'Korektif', name: 'Emergency Maintenance', desc: 'Perbaikan darurat mendesak dengan biaya sangat besar dan urgensi tinggi.' },
];

export function SupportProcessLab({ initialMode }: Props) {
  const [mode, setMode] = useState<'dependencies' | 'maintenance'>(
    initialMode === 'maintenance' ? 'maintenance' : 'dependencies'
  );
  const [selectedId, setSelectedId] = useState('mnt');
  const active = SUPPORTS.find((s) => s.id === selectedId) ?? SUPPORTS[3];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'dependencies' as const, label: '4 Support Processes & Risiko' },
          { id: 'maintenance' as const, label: '7 Jenis Maintenance (hlm. 66–67)' },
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

      {mode === 'dependencies' ? (
        <div className="grid gap-4 lg:grid-cols-[1fr_1.1fr] text-xs">
          <div className="grid grid-cols-2 gap-2.5">
            {SUPPORTS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSelectedId(s.id)}
                className={`rounded-lg border p-3 text-left transition-colors ${
                  selectedId === s.id ? 'border-[#E5B567] bg-[#FFFBEB] text-slate-900' : 'border-slate-200 bg-[#F8FAFC] text-slate-700'
                }`}
              >
                <div className="font-semibold">{s.name}</div>
              </button>
            ))}
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-2.5">
            <div className="text-sm font-semibold text-slate-900">{active.name}</div>
            <p className="text-slate-800 leading-relaxed"><strong className="text-[#15803D]">Peran Utama:</strong> {active.role}</p>
            <div className="rounded border border-rose-200 bg-[#FEF2F2] p-3 text-[#BE123C]">
              <strong>Dampak jika terganggu:</strong> {active.risk}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid gap-2.5 sm:grid-cols-2 text-xs">
          {MAINTENANCE_TYPES.map((m) => (
            <div key={m.id} className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-slate-900">{m.name}</span>
                <span className={`font-mono text-[10px] ${m.cat === 'Korektif' ? 'text-[#BE123C]' : 'text-[#15803D]'}`}>{m.cat}</span>
              </div>
              <p className="text-slate-600 leading-relaxed">{m.desc}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
