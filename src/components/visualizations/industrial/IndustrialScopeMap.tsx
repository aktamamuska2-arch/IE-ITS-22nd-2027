import { useState } from 'react';

interface Props {
  initialMode?: string;
}

const BOK_AREAS = [
  'Rekayasa Produk',
  'Keuangan & Ekonomi Teknik',
  'Transportasi & Logistik',
  'Manajemen Proyek',
  'Pengaturan Produksi & Tata Letak',
  'Manajemen Inventori & Rantai Pasok',
  'Operasi Perusahaan & Lean',
  'Pelatihan & Pengembangan SDM',
  'Peralatan & Fabrikasi',
  'Metode TI & Ergonomi',
  'Aspek Kualitas (SPC/SQC/Six Sigma)',
  'Analisis & Desain Sistem Kerja',
  'Riset Operasi & Optimasi',
  'Sistem Informasi Industri / ERP',
];

const ROLES = [
  { name: 'Engineering Role', desc: 'Desain sistem produksi/jasa, metode kerja, tata letak fasilitas, kualitas, keandalan, dan pemeliharaan.' },
  { name: 'Business Role', desc: 'Sistem organisasi, budaya kerja, kewirausahaan, R&D, serta analisis risiko usaha.' },
  { name: 'Financial Role', desc: 'Penataan keuangan, analisis buat atau beli (make or buy), perbandingan alternatif, dan estimasi biaya.' },
  { name: 'Strategic Role', desc: 'Diversifikasi produk, strategi pemasaran, aliansi/kemitraan, dan pengembangan manusia.' },
];

export function IndustrialScopeMap({ initialMode }: Props) {
  const [mode, setMode] = useState<'system' | 'bok'>(initialMode === 'bok' ? 'bok' : 'system');
  const [selectedBok, setSelectedBok] = useState(BOK_AREAS[10]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'system' as const, label: 'Sistem Input–Output & 4 Peran' },
          { id: 'bok' as const, label: '14 Area Kerja Fungsional (BoK)' },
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

      {mode === 'system' ? (
        <div className="space-y-4 text-xs">
          <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 grid sm:grid-cols-3 gap-3 items-center">
            <div className="rounded border border-blue-200 bg-[#EFF6FF] p-3 space-y-1">
              <div className="font-semibold text-[#1D4ED8]">Input</div>
              <div className="text-slate-700">• Controllable (bahan, tenaga, metode, modal)</div>
              <div className="text-slate-600">• Uncontrollable (cuaca, regulasi, pasar)</div>
            </div>
            <div className="rounded border border-[#E5B567] bg-[#FFFBEB] p-3 text-center space-y-1">
              <div className="font-semibold text-[#B45309]">Process / Observed System</div>
              <div className="text-slate-700">Manusia + Mesin + Material + Metode + Informasi + Energi</div>
              <div className="text-[10px] text-[#B45309] pt-1">← Control Management &amp; Feedback Loop →</div>
            </div>
            <div className="rounded border border-emerald-200 bg-[#ECFDF5] p-3 space-y-1">
              <div className="font-semibold text-[#15803D]">Output</div>
              <div className="text-slate-700">• Desirable (produk berkualitas, nilai tambah)</div>
              <div className="text-[#BE123C]">• Undesirable (cacat, scrap, limbah, emisi)</div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {ROLES.map((r) => (
              <div key={r.name} className="rounded-lg border border-slate-200 bg-slate-50 p-3 space-y-1">
                <div className="font-semibold text-slate-900">{r.name}</div>
                <p className="text-slate-600 leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-3 text-xs">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
            {BOK_AREAS.map((area, i) => (
              <button
                key={area}
                type="button"
                onClick={() => setSelectedBok(area)}
                className={`rounded-md border px-2.5 py-2 text-left transition-colors ${
                  selectedBok === area
                    ? 'border-[#E5B567] bg-[#FFFBEB] text-slate-900'
                    : 'border-slate-200 bg-[#F8FAFC] text-slate-700 hover:border-slate-300'
                }`}
              >
                <span className="font-mono text-[10px] text-slate-500 mr-1.5">{String(i + 1).padStart(2, '0')}</span>
                {area}
              </button>
            ))}
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-slate-700">
            <strong className="text-[#B45309]">Area Aktif: {selectedBok}.</strong> Menunjukkan keluasan keilmuan TSI dalam merancang, mengevaluasi, dan mengoptimalkan sistem terintegrasi (disusun dari Guidebook hlm. 26–27 &amp; pemetaan BoK pengayaan).
          </div>
        </div>
      )}
    </div>
  );
}
