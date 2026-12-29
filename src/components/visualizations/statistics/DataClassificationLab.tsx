import { useState } from 'react';
import { measurementScaleCapabilities, type MeasurementScale } from '../../../lib/statsPhysicsEval';

type Mode = 'matrix' | 'scale_rules' | 'diagnostic';

interface VariableExample {
  id: string;
  label: string;
  nature: 'Kualitatif' | 'Kuantitatif Diskrit' | 'Kuantitatif Kontinu';
  source: 'Primer' | 'Sekunder';
  time: 'Cross-Sectional' | 'Time-Series';
  scale: MeasurementScale;
  note: string;
}

const VARIABLES: VariableExample[] = [
  {
    id: 'suhu',
    label: 'Suhu Ruang Produksi (°C)',
    nature: 'Kuantitatif Kontinu',
    source: 'Primer',
    time: 'Cross-Sectional',
    scale: 'interval',
    note: 'Selisih 10 °C konsisten, namun 0 °C bukan ketiadaan panas (skala Interval).',
  },
  {
    id: 'berat',
    label: 'Berat Bersih Kemasan (gram)',
    nature: 'Kuantitatif Kontinu',
    source: 'Primer',
    time: 'Cross-Sectional',
    scale: 'ratio',
    note: '0 gram berarti benar-benar tidak ada massa; 400 g tepat 2× dari 200 g.',
  },
  {
    id: 'kepuasan',
    label: 'Tingkat Kepuasan Pelanggan (1–5)',
    nature: 'Kualitatif',
    source: 'Primer',
    time: 'Cross-Sectional',
    scale: 'ordinal',
    note: 'Memiliki urutan jenjang (5 > 3), tetapi jarak psikologis antarangka tidak dijamin sama.',
  },
  {
    id: 'jenis_cacat',
    label: 'Jenis Cacat Permukaan',
    nature: 'Kualitatif',
    source: 'Primer',
    time: 'Cross-Sectional',
    scale: 'nominal',
    note: 'Hanya membedakan label kategori (Goresan, Penyok, Pudar) tanpa tingkatan.',
  },
  {
    id: 'kurs',
    label: 'Kurs IDR/USD Bulanan 2025 (BPS/BI)',
    nature: 'Kuantitatif Kontinu',
    source: 'Sekunder',
    time: 'Time-Series',
    scale: 'ratio',
    note: 'Diambil dari publikasi resmi pihak lain dan dicatat berurutan lintas bulan.',
  },
  {
    id: 'penduduk',
    label: 'Jumlah Penduduk Surabaya (jiwa, BPS)',
    nature: 'Kuantitatif Diskrit',
    source: 'Sekunder',
    time: 'Cross-Sectional',
    scale: 'ratio',
    note: 'Hasil pencacahan bulat jiwa dari data BPS pada satu tahun pengamatan.',
  },
];

const AUDIT_CASES = [
  {
    id: 'shift_mean',
    claim: 'Menghitung rata-rata kode Shift (1=Pagi, 2=Siang, 3=Malam) menghasilkan x̄ = 2,15.',
    scale: 'Nominal',
    valid: false,
    verdict: 'Tidak Sah — angka 1, 2, 3 hanya label kategori tanpa urutan maupun jarak.',
    fix: 'Gunakan Modus dan distribusi persentase frekuensi per shift.',
  },
  {
    id: 'temp_ratio',
    claim: 'Menyatakan ruang 40 °C bersuhu "2 kali lebih panas" daripada ruang 20 °C.',
    scale: 'Interval',
    valid: false,
    verdict: 'Tidak Sah — °C tidak memiliki 0 mutlak (rasio Kelvin 313,15/293,15 = 1,07).',
    fix: 'Gunakan selisih (lebih hangat 20 °C) atau hitung Mean/Median °C.',
  },
  {
    id: 'likert_median',
    claim: 'Melaporkan Median skor kepuasan (Sangat Tidak Puas 1 s.d. Sangat Puas 5) = 4.',
    scale: 'Ordinal',
    valid: true,
    verdict: 'Sah — data ordinal boleh diurutkan sehingga Mode dan Median valid digunakan.',
    fix: 'Hindari memaksakan Mean bila selisih antarjenjang tidak terbukti seragam.',
  },
  {
    id: 'weight_ratio',
    claim: 'Menyimpulkan kemasan 500 g bermassa 2× lipat dibanding kemasan 250 g.',
    scale: 'Rasio',
    valid: true,
    verdict: 'Sah — massa memiliki 0 mutlak sehingga operasi perbandingan perkalian bermakna.',
    fix: 'Semua statistik (Mode, Median, Mean, Standar Deviasi, CV) valid digunakan.',
  },
];

export function DataClassificationLab({ initialMode }: { initialMode?: string }) {
  const [mode, setMode] = useState<Mode>(
    initialMode === 'scale_rules' || initialMode === 'diagnostic' ? initialMode : 'matrix'
  );
  const [selectedVarId, setSelectedVarId] = useState<string>(VARIABLES[0].id);
  const [selectedScale, setSelectedScale] = useState<MeasurementScale>('interval');
  const [auditId, setAuditId] = useState<string>(AUDIT_CASES[0].id);

  const activeVar = VARIABLES.find((v) => v.id === selectedVarId) ?? VARIABLES[0];
  const cap = measurementScaleCapabilities(selectedScale);
  const audit = AUDIT_CASES.find((a) => a.id === auditId) ?? AUDIT_CASES[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-200 pb-3">
        {[
          { id: 'matrix' as const, label: 'Matriks 3 Tinjauan Data' },
          { id: 'scale_rules' as const, label: 'Uji 4 Skala Pengukuran' },
          { id: 'diagnostic' as const, label: 'Audit Keabsahan Statistik' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setMode(t.id)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              mode === t.id
                ? 'bg-[#7C3AED] text-white'
                : 'bg-slate-50 text-slate-600 hover:text-slate-900 border border-slate-200'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {mode === 'matrix' && (
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="space-y-2">
            <div className="text-xs font-semibold text-slate-700">Pilih Variabel Pengamatan</div>
            <div className="space-y-1.5">
              {VARIABLES.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setSelectedVarId(v.id)}
                  className={`w-full rounded-lg border px-3.5 py-2.5 text-left text-xs transition-colors ${
                    selectedVarId === v.id
                      ? 'border-[#9A80E8] bg-[#F5F3FF] text-slate-900'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {v.label}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3 text-xs">
            <div className="font-semibold text-slate-900">Hasil Klasifikasi Lengkap</div>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-slate-500">1. Menurut Sifat</div>
                <div className="mt-1 font-semibold text-[#6D28D9]">{activeVar.nature}</div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-slate-500">2. Cara Perolehan</div>
                <div className="mt-1 font-semibold text-[#15803D]">{activeVar.source}</div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-slate-500">3. Waktu Pengumpulan</div>
                <div className="mt-1 font-semibold text-[#1D4ED8]">{activeVar.time}</div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-slate-500">4. Skala Pengukuran</div>
                <div className="mt-1 font-semibold uppercase text-[#B45309]">{activeVar.scale}</div>
              </div>
            </div>
            <p className="text-slate-600 leading-relaxed">{activeVar.note}</p>
          </div>
        </div>
      )}

      {mode === 'scale_rules' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {(['nominal', 'ordinal', 'interval', 'ratio'] as const).map((s, idx) => (
              <button
                key={s}
                type="button"
                onClick={() => setSelectedScale(s)}
                className={`rounded-lg border px-3 py-2.5 text-left text-xs transition-colors ${
                  selectedScale === s
                    ? 'border-[#9A80E8] bg-[#F5F3FF] text-slate-900'
                    : 'border-slate-200 bg-slate-50 text-slate-600'
                }`}
              >
                <div className="font-mono text-[10px] text-slate-500">Tingkat {idx + 1}</div>
                <div className="font-semibold capitalize">{s === 'ratio' ? 'Rasio' : s}</div>
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 grid gap-4 sm:grid-cols-3 text-xs">
            <div>
              <div className="text-slate-500 mb-1">Properti Matematis</div>
              <ul className="space-y-1 text-slate-800">
                <li>Klasifikasi Pembeda: Ya</li>
                <li>Urutan Jenjang: {cap.allowedOperations.includes('order') ? 'Ya' : 'Tidak'}</li>
                <li>Jarak Konstan: {cap.constantInterval ? 'Ya' : 'Tidak'}</li>
                <li>Titik 0 Mutlak: {cap.hasTrueZero ? 'Ya (ketiadaan fisik)' : 'Tidak'}</li>
              </ul>
            </div>
            <div>
              <div className="text-slate-500 mb-1">Statistik yang Sah</div>
              <ul className="space-y-1 text-[#15803D]">
                <li>Modus (Mode): Diizinkan</li>
                <li>Median: {cap.allowedStats.includes('median') ? 'Diizinkan' : 'Tidak Bermakna'}</li>
                <li>Mean (Rata-rata): {cap.allowedStats.includes('mean') ? 'Diizinkan' : 'Tidak Sah'}</li>
                <li>Perbandingan Kali (2×): {cap.allowedStats.includes('cv_ratio') ? 'Sah' : 'Keliru'}</li>
              </ul>
            </div>
            <div>
              <div className="text-slate-500 mb-1">Contoh Guidebook</div>
              <p className="text-slate-600 leading-relaxed">
                {selectedScale === 'nominal' && 'Status perkawinan, jenis kelamin, urutan nama bulan, kode wilayah.'}
                {selectedScale === 'ordinal' && 'Tingkat kepuasan, ranking lomba, ukuran baju (S/M/L/XL).'}
                {selectedScale === 'interval' && 'Suhu (°C / °F), skor IQ, skor TOEFL (ada jarak sama tanpa 0 mutlak).'}
                {selectedScale === 'ratio' && 'Berat badan, tinggi badan, nilai ujian, jumlah produk cacat, pendapatan.'}
              </p>
            </div>
          </div>
        </div>
      )}

      {mode === 'diagnostic' && (
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="space-y-2">
            <div className="text-xs font-semibold text-slate-700">Uji Pernyataan Analitik Berikut</div>
            {AUDIT_CASES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setAuditId(c.id)}
                className={`w-full rounded-lg border px-3.5 py-2.5 text-left text-xs transition-colors ${
                  auditId === c.id
                    ? 'border-[#9A80E8] bg-[#F5F3FF] text-slate-900'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:text-slate-900'
                }`}
              >
                {c.claim}
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Skala Variabel: <strong className="text-slate-900">{audit.scale}</strong></span>
              <span className={`font-semibold ${audit.valid ? 'text-[#15803D]' : 'text-[#B45309]'}`}>
                {audit.valid ? '✓ Valid Secara Skala' : '✕ Pelanggaran Skala'}
              </span>
            </div>
            <p className="text-slate-800 leading-relaxed">{audit.verdict}</p>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-slate-600">
              <strong className="text-slate-900">Rekomendasi Praktik:</strong> {audit.fix}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
