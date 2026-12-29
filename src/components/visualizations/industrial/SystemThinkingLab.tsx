import { useState } from 'react';
import { cldLoopPolarity } from '../../../lib/econIndEval';

interface Props {
  initialMode?: string;
}

type ToolTab = 'mindmap' | 'richpicture' | 'cld' | 'influence' | 'fishbone';

const VALID_TABS: ToolTab[] = ['mindmap', 'richpicture', 'cld', 'influence', 'fishbone'];

export function SystemThinkingLab({ initialMode }: Props) {
  const startTab = VALID_TABS.includes(initialMode as ToolTab) ? (initialMode as ToolTab) : 'cld';
  const [tab, setTab] = useState<ToolTab>(startTab);
  const [links, setLinks] = useState<Array<'+' | '-'>>(['+', '-', '+']);

  const toggleLink = (idx: number) => {
    setLinks((prev) => prev.map((s, i) => (i === idx ? (s === '+' ? '-' : '+') : s)));
  };

  const loop = cldLoopPolarity(links);

  // Simple trajectory data for CLD
  const traj = Array.from({ length: 13 }, (_, t) => {
    if (loop.polarity === 'R') return Math.min(100, 12 * Math.exp(0.18 * t));
    return 65 + 32 * Math.exp(-0.28 * t) * Math.cos(0.75 * t);
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'mindmap' as const, label: 'Mind Map' },
          { id: 'richpicture' as const, label: 'Rich Picture' },
          { id: 'cld' as const, label: 'CLD (R vs B)' },
          { id: 'influence' as const, label: 'Influence Diagram' },
          { id: 'fishbone' as const, label: 'Fishbone' },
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

      {tab === 'cld' && (
        <div className="grid gap-5 lg:grid-cols-[1.15fr_1fr] text-xs">
          <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 space-y-4">
            <div className="text-slate-600">Klik tanda link (+ / −) untuk menguji aturan genap/ganjil polaritas siklus:</div>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="rounded border border-blue-200 bg-[#EFF6FF] px-3 py-1.5 font-semibold text-[#1D4ED8]">Stok</span>
              <button type="button" onClick={() => toggleLink(0)} className="rounded-full border border-[#E5B567] bg-[#FFFBEB] px-2.5 py-1 font-mono font-bold text-[#B45309]">→ ({links[0]})</button>
              <span className="rounded border border-blue-200 bg-[#EFF6FF] px-3 py-1.5 font-semibold text-[#1D4ED8]">Kekurangan</span>
              <button type="button" onClick={() => toggleLink(1)} className="rounded-full border border-[#E5B567] bg-[#FFFBEB] px-2.5 py-1 font-mono font-bold text-[#B45309]">→ ({links[1]})</button>
              <span className="rounded border border-blue-200 bg-[#EFF6FF] px-3 py-1.5 font-semibold text-[#1D4ED8]">Pesanan</span>
              <button type="button" onClick={() => toggleLink(2)} className="rounded-full border border-[#E5B567] bg-[#FFFBEB] px-2.5 py-1 font-mono font-bold text-[#B45309]">→ ({links[2]})</button>
              <span className="text-slate-500">↺ Stok</span>
            </div>

            <div className={`rounded-lg border p-3 text-center font-semibold ${
              loop.polarity === 'R' ? 'border-rose-200 bg-[#FEF2F2] text-[#BE123C]' : 'border-emerald-200 bg-[#ECFDF5] text-[#15803D]'
            }`}>
              {loop.label} · Jumlah tanda negatif (−): {loop.negativeCount} ({loop.negativeCount % 2 === 0 ? 'Genap' : 'Ganjil'})
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3">
            <svg viewBox="0 0 360 175" className="w-full h-auto">
              <line x1="38" y1="145" x2="340" y2="145" stroke="#64748B" strokeWidth="1.4" />
              <line x1="38" y1="18" x2="38" y2="145" stroke="#64748B" strokeWidth="1.4" />
              {loop.polarity === 'B' && (
                <line x1="38" y1={145 - 0.65 * 120} x2="340" y2={145 - 0.65 * 120} stroke="#6E7E94" strokeDasharray="4 4" />
              )}
              <polyline
                points={traj.map((v, i) => `${38 + (i / 12) * 295},${145 - (v / 105) * 120}`).join(' ')}
                fill="none"
                stroke={loop.polarity === 'R' ? '#E88C95' : '#7BC89B'}
                strokeWidth="2.5"
              />
              <text x="190" y="165" textAnchor="middle" fill="#475569" fontSize="10">Waktu (t)</text>
              <text x="48" y="28" fill={loop.polarity === 'R' ? '#E88C95' : '#7BC89B'} fontSize="10">
                {loop.polarity === 'R' ? 'Pertumbuhan / Spiral Tak Stabil (R)' : 'Menuju Target dengan Osilasi Delay (B)'}
              </text>
            </svg>
          </div>
        </div>
      )}

      {tab === 'mindmap' && (
        <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 grid sm:grid-cols-3 gap-3 text-xs">
          <div className="rounded border border-slate-200 bg-slate-50 p-3"><strong className="text-[#1D4ED8]">Cabang 1: Produksi</strong><div className="text-slate-600 mt-1">Waktu baku, antrian, cacat mesin</div></div>
          <div className="rounded border border-[#E5B567] bg-[#FFFBEB] p-3 text-center flex items-center justify-center font-semibold text-slate-900">Tema Pusat:<br />Keterlambatan Kirim</div>
          <div className="rounded border border-slate-200 bg-slate-50 p-3"><strong className="text-[#15803D]">Cabang 2: Logistik</strong><div className="text-slate-600 mt-1">Rute armada, stok pengaman, jadwal</div></div>
          <p className="sm:col-span-3 text-slate-500">Mind Map dipakai untuk brainstorming cabang masalah dari satu gagasan pusat secara bebas dan cepat (Guidebook hlm. 30).</p>
        </div>
      )}

      {tab === 'richpicture' && (
        <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 space-y-2 text-xs">
          <div className="grid sm:grid-cols-3 gap-3">
            <div className="rounded border border-blue-200 bg-[#EFF6FF] p-3"><strong className="text-[#1D4ED8]">Sales:</strong> "Pelanggan minta cepat!"</div>
            <div className="rounded border border-rose-200 bg-[#FEF2F2] p-3"><strong className="text-[#BE123C]">Konflik:</strong> Jadwal berubah mendadak tanpa koordinasi</div>
            <div className="rounded border border-emerald-200 bg-[#ECFDF5] p-3"><strong className="text-[#15803D]">Produksi:</strong> "Setup mesin butuh 2 jam!"</div>
          </div>
          <p className="text-slate-500">Rich Picture memvisualisasikan aktor, emosi, sudut pandang, dan konflik organisasi tanpa aturan simbol yang kaku.</p>
        </div>
      )}

      {tab === 'influence' && (
        <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 space-y-3 text-xs">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <div className="rounded border border-[#2563EB] bg-[#EFF6FF] px-3 py-2 text-[#1D4ED8]"><strong>Keputusan (Kotak):</strong> Jumlah Mesin</div>
            <span className="text-slate-500">→</span>
            <div className="rounded-full border border-[#E5B567] bg-[#FFFBEB] px-4 py-2 text-[#B45309]"><strong>Ketidakpastian (Oval):</strong> Permintaan</div>
            <span className="text-slate-500">→</span>
            <div className="rounded border border-[#7BC89B] bg-[#ECFDF5] px-3 py-2 text-[#15803D]"><strong>Output (Segi Enam):</strong> Laba Bersih</div>
          </div>
          <p className="text-slate-500 text-center">Influence Diagram memetakan variabel keputusan, ketidakpastian, dan ukuran kinerja sebelum dibangun menjadi model matematis.</p>
        </div>
      )}

      {tab === 'fishbone' && (
        <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          {[
            { cat: 'Man (Manusia)', items: 'Kurang pelatihan, kelelahan shift malam' },
            { cat: 'Machine (Mesin)', items: 'Kalibrasi meleset, bearing aus' },
            { cat: 'Method (Metode)', items: 'SOP inspeksi belum standar' },
            { cat: 'Material (Bahan)', items: 'Variasi ketebalan bahan baku pemasok' },
          ].map((b) => (
            <div key={b.cat} className="rounded border border-slate-200 bg-slate-50 p-3 space-y-1">
              <div className="font-semibold text-[#B45309]">{b.cat}</div>
              <div className="text-slate-700">{b.items}</div>
            </div>
          ))}
          <div className="sm:col-span-2 lg:col-span-4 rounded border border-rose-200 bg-[#FEF2F2] p-2.5 text-center font-semibold text-[#BE123C]">
            Efek / Masalah Utama: Tingkat Cacat Produk Meningkat (Fishbone / Ishikawa Diagram)
          </div>
        </div>
      )}
    </div>
  );
}
