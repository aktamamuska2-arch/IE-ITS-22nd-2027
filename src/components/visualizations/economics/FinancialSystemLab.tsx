import { useState } from 'react';

interface Props {
  initialMode?: string;
}

const INSTITUTIONS = [
  { id: 'bi', group: 'Bank & Regulator', name: 'Bank Indonesia (BI)', role: '3 tugas utama: menjaga stabilitas moneter, mengatur sistem pembayaran, dan menjaga stabilitas sistem keuangan (makroprudensial).' },
  { id: 'bank_umum', group: 'Bank', name: 'Bank Umum', role: 'Menghimpun simpanan masyarakat (giro/tabungan/deposito) dan menyalurkan kredit modal kerja serta investasi pabrik.' },
  { id: 'bpr', group: 'Bank', name: 'BPR', role: 'Melayani penghimpunan dana & kredit lokal/UMKM tanpa layanan lalu lintas pembayaran giro penuh.' },
  { id: 'ojk', group: 'Regulator', name: 'OJK', role: 'Mengatur dan mengawasi kesehatan serta perilaku industri perbankan, pasar modal, dan lembaga keuangan nonbank.' },
  { id: 'lps', group: 'Regulator', name: 'LPS (Guidebook hlm. 109)', role: 'Menjamin simpanan nasabah sesuai ketentuan serta menangani bank yang dicabut izin usahanya.' },
  { id: 'nonbank', group: 'Nonbank (6 Jenis)', name: 'LKBB / Nonbank', role: 'Asuransi (proteksi aset pabrik), Dana Pensiun, Pembiayaan/Leasing (mesin/armada), Pegadaian, Pasar Modal (saham/obligasi), Koperasi Simpan Pinjam.' },
];

export function FinancialSystemLab({ initialMode }: Props) {
  const [mode, setMode] = useState<'structure' | 'regulators'>(
    initialMode === 'regulators' ? 'regulators' : 'structure'
  );
  const [selectedId, setSelectedId] = useState('bi');
  const [gwmPct, setGwmPct] = useState(10);

  const active = INSTITUTIONS.find((i) => i.id === selectedId) ?? INSTITUTIONS[0];
  const multiplier = (100 / Math.max(1, gwmPct)).toFixed(2);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'structure' as const, label: 'Struktur Bank vs Nonbank' },
          { id: 'regulators' as const, label: 'Mandat BI / OJK / LPS & Multiplier' },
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

      <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {INSTITUTIONS.filter((i) => (mode === 'regulators' ? ['bi', 'ojk', 'lps', 'bank_umum'].includes(i.id) : true)).map((inst) => (
            <button
              key={inst.id}
              type="button"
              onClick={() => setSelectedId(inst.id)}
              className={`rounded-lg border p-3 text-left transition-colors ${
                selectedId === inst.id
                  ? 'border-[#E5B567] bg-[#FFFBEB] text-slate-900'
                  : 'border-slate-200 bg-[#F8FAFC] text-slate-700 hover:border-slate-300'
              }`}
            >
              <div className="text-[10px] text-slate-500">{inst.group}</div>
              <div className="text-xs font-semibold mt-1">{inst.name}</div>
            </button>
          ))}
        </div>

        <div className="space-y-4 text-xs">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-2">
            <div className="text-sm font-semibold text-slate-900">{active.name}</div>
            <p className="text-slate-700 leading-relaxed">{active.role}</p>
            <div className="border-t border-slate-200 pt-2 text-[11px] text-slate-600">
              <strong className="text-[#15803D]">Contoh industri (hlm. 109):</strong> Pabrik butuh mesin otomatis Rp2 miliar → kredit investasi bank/leasing, sementara asuransi melindungi aset dari kebakaran/kerusakan.
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3.5 space-y-2">
            <div className="flex justify-between text-slate-600">
              <span>Money Multiplier sederhana (Enrichment)</span>
              <span className="font-mono text-[#B45309]">GWM = {gwmPct}% → m = {multiplier}×</span>
            </div>
            <input type="range" min={5} max={25} step={1} value={gwmPct} onChange={(e) => setGwmPct(Number(e.target.value))} className="w-full accent-[#E5B567]" />
          </div>
        </div>
      </div>
    </div>
  );
}
