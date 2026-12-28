import { useState } from 'react';
import { PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer, Tooltip } from 'recharts';
import { standardTimeIE } from '../../lib/mathEval';

function ISlider({
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (v: number) => void;
}) {
  return (
    <label className="flex flex-col gap-1 text-xs text-slate-600">
      <div className="flex items-center justify-between font-medium">
        <span>{label}</span>
        <span className="font-mono tabular-nums text-slate-800">
          {value}
          {unit ? ` ${unit}` : ''}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full cursor-pointer accent-slate-700"
      />
    </label>
  );
}

const PIONEERS = [
  { year: '1911', name: 'Frederick W. Taylor', role: 'Scientific Management & Time Study', detail: 'Menetapkan metode kerja standar berbasis pengukuran waktu ilmiah.' },
  { year: '1912', name: 'Frank & Lillian Gilbreth', role: 'Motion Study & Therbligs', detail: 'Merumuskan 18 elemen gerakan dasar untuk menghilangkan gerakan boros dan kelelahan.' },
  { year: '1913', name: 'Henry Ford', role: 'Moving Assembly Line', detail: 'Memperkenalkan lini perakitan bergerak yang memangkas waktu produksi secara drastis.' },
  { year: '1950', name: 'W. Edwards Deming', role: 'PDCA & Total Quality', detail: 'Mendorong perbaikan kualitas berkelanjutan dan pengendalian proses statistik di industri.' },
];

const BMC_BLOCKS = [
  { id: 'KP', title: 'Key Partners', desc: 'Pemasok, mitra logistik, dan aliansi strategis untuk menekan risiko & biaya.' },
  { id: 'KA', title: 'Key Activities', desc: 'Aktivitas inti (produksi, kontrol kualitas, distribusi) untuk menghasilkan nilai.' },
  { id: 'KR', title: 'Key Resources', desc: 'Aset utama: mesin, SDM terampil, sistem IT, serta hak kekayaan intelektual.' },
  { id: 'VP', title: 'Value Propositions', desc: 'Keunggulan produk/jasa yang memecahkan masalah pelanggan secara nyata.' },
  { id: 'CR', title: 'Customer Relationships', desc: 'Cara membangun kepercayaan, layanan purna jual, dan retensi pelanggan.' },
  { id: 'CH', title: 'Channels', desc: 'Jalur komunikasi, penjualan, dan pengiriman nilai ke segmen pasar.' },
  { id: 'CS', title: 'Customer Segments', desc: 'Kelompok pelanggan spesifik yang menjadi sasaran utama.' },
  { id: 'Cost', title: 'Cost Structure', desc: 'Struktur biaya tetap dan variabel dari seluruh operasi model bisnis.' },
  { id: 'RS', title: 'Revenue Streams', desc: 'Sumber pemasukan: penjualan unit, langganan, lisensi, atau layanan.' },
];

export function IndustrialVisualizer({ vizType }: { vizType: string }) {
  const [cimosaLayer, setCimosaLayer] = useState<'manage' | 'operate' | 'support'>('operate');
  const [pioneerIdx, setPioneerIdx] = useState(0);
  const [tows, setTows] = useState<'SO' | 'WO' | 'ST' | 'WT'>('SO');
  const [scopeElem, setScopeElem] = useState('Man');
  const [cldType, setCldType] = useState<'R' | 'B'>('B');
  const [ws, setWs] = useState(20);
  const [rating, setRating] = useState(110);
  const [allow, setAllow] = useState(15);
  const [bmcId, setBmcId] = useState('VP');
  const [qualProfile, setQualProfile] = useState<'premium' | 'economy'>('premium');
  const [gateIdx, setGateIdx] = useState(1);
  const [pdcaKey, setPdcaKey] = useState<'P' | 'D' | 'C' | 'A'>('P');
  const [clusterNode, setClusterNode] = useState('Produsen Inti');
  const [erpFlow, setErpFlow] = useState<'SD' | 'PP' | 'MM' | 'FI'>('SD');
  const [supKey, setSupKey] = useState('Maintenance');

  if (vizType === 'ind_cimosa') {
    const info = {
      manage: { title: 'Manage Processes', items: ['Perencanaan Strategis', 'Pengelolaan KPI & Kinerja', 'Kebijakan Kualitas & Risiko'] },
      operate: { title: 'Operate Processes (Core Value Chain)', items: ['Pengolahan Pesanan', 'Desain & Perencanaan Produksi', 'Manufaktur & Pengiriman'] },
      support: { title: 'Support Processes', items: ['Pemeliharaan Mesin', 'Sumber Daya Manusia & K3', 'Infrastruktur IT & Keuangan'] },
    }[cimosaLayer];
    return (
      <div className="space-y-3">
        {(['manage', 'operate', 'support'] as const).map((layer) => (
          <button
            key={layer}
            onClick={() => setCimosaLayer(layer)}
            className={`w-full rounded-lg border p-4 text-left transition-colors ${cimosaLayer === layer ? 'border-slate-800 bg-slate-800 text-white' : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'}`}
          >
            <div className="text-sm font-semibold capitalize">{layer} Processes</div>
            {cimosaLayer === layer && (
              <div className="mt-2 flex flex-wrap gap-2 text-xs text-slate-200">
                {info.items.map((it) => (
                  <span key={it} className="rounded bg-white/10 px-2.5 py-1">{it}</span>
                ))}
              </div>
            )}
          </button>
        ))}
      </div>
    );
  }

  if (vizType === 'ind_pioneers') {
    const p = PIONEERS[pioneerIdx];
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {PIONEERS.map((item, i) => (
            <button key={item.name} onClick={() => setPioneerIdx(i)} className={`rounded-lg border p-3 text-left text-xs ${pioneerIdx === i ? 'border-slate-800 bg-slate-800 text-white' : 'border-slate-200 bg-white text-slate-700'}`}>
              <div className="font-mono font-semibold">{item.year}</div>
              <div className="mt-0.5 truncate font-medium">{item.name}</div>
            </button>
          ))}
        </div>
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs space-y-1">
          <div className="text-sm font-semibold text-slate-900">{p.name} ({p.year}) — {p.role}</div>
          <p className="text-slate-700">{p.detail}</p>
        </div>
      </div>
    );
  }

  if (vizType === 'ind_swot') {
    const strategies = {
      SO: { title: 'Strategi SO (Agresif)', desc: 'Gunakan kekuatan internal (Strengths) untuk menangkap peluang eksternal (Opportunities).' },
      WO: { title: 'Strategi WO (Putar Balik)', desc: 'Perbaiki kelemahan internal (Weaknesses) dengan memanfaatkan peluang eksternal (Opportunities).' },
      ST: { title: 'Strategi ST (Diversifikasi)', desc: 'Gunakan kekuatan internal (Strengths) untuk meredam ancaman eksternal (Threats).' },
      WT: { title: 'Strategi WT (Defensif)', desc: 'Minimalkan kelemahan internal (Weaknesses) sekaligus hindari ancaman eksternal (Threats).' },
    };
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-2.5">
          {(['SO', 'WO', 'ST', 'WT'] as const).map((k) => (
            <button key={k} onClick={() => setTows(k)} className={`rounded-lg border p-4 text-left text-xs ${tows === k ? 'border-slate-800 bg-slate-800 text-white' : 'border-slate-200 bg-white text-slate-800'}`}>
              <div className="font-semibold text-sm">{strategies[k].title}</div>
            </button>
          ))}
        </div>
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700">{strategies[tows].desc}</div>
      </div>
    );
  }

  if (vizType === 'ind_scope') {
    const elems: Record<string, string> = {
      Man: 'Operator, insinyur, dan manajer sebagai perancang serta pengambil keputusan dalam sistem.',
      Machine: 'Peralatan, mesin produksi, robotika, dan otomasi yang mengubah bentuk/nilai material.',
      Material: 'Bahan baku, komponen setengah jadi, hingga barang jadi dalam aliran rantai pasok.',
      Method: 'Prosedur kerja (SOP), tata letak fasilitas, dan metode penjadwalan.',
      Money: 'Alokasi anggaran, investasi modal, serta pengendalian biaya operasional.',
      Information: 'Data pesanan, jadwal produksi, sensor real-time, dan umpan balik (feedback).',
    };
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {Object.keys(elems).map((e) => (
            <button key={e} onClick={() => setScopeElem(e)} className={`rounded-md px-3 py-1.5 text-xs font-medium ${scopeElem === e ? 'bg-slate-800 text-white' : 'bg-white border border-slate-200 text-slate-700'}`}>{e}</button>
          ))}
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-4 text-xs text-slate-700">
          <div className="font-semibold text-slate-900 mb-1">Elemen Sistem: {scopeElem}</div>
          {elems[scopeElem]}
        </div>
      </div>
    );
  }

  if (vizType === 'ind_cld') {
    return (
      <div className="space-y-4">
        <div className="inline-flex gap-1 rounded-md bg-slate-200/70 p-1">
          <button onClick={() => setCldType('B')} className={`rounded px-3 py-1.5 text-xs font-medium ${cldType === 'B' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}`}>Balancing Loop (B)</button>
          <button onClick={() => setCldType('R')} className={`rounded px-3 py-1.5 text-xs font-medium ${cldType === 'R' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}`}>Reinforcing Loop (R)</button>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-5 text-xs space-y-2">
          {cldType === 'B' ? (
            <>
              <div className="font-semibold text-teal-800">Balancing Loop (1 tanda negatif = ganjil → Stabilisasi)</div>
              <div className="flex flex-wrap items-center gap-2 text-slate-800">
                <span>Stok Persediaan</span><span>—(+)→</span><span>Kecukupan</span><span>—(−)→</span><span>Kekurangan Barang</span><span>—(+)→</span><span>Pesanan Produksi</span><span>—(+)→</span><span>Stok Persediaan</span>
              </div>
              <p className="text-slate-600 pt-1">Sistem secara otomatis mengerem ketika stok melampaui target dan mempercepat pesanan saat stok menipis.</p>
            </>
          ) : (
            <>
              <div className="font-semibold text-amber-800">Reinforcing Loop (0 tanda negatif = genap → Pertumbuhan/Spiral)</div>
              <div className="flex flex-wrap items-center gap-2 text-slate-800">
                <span>Kualitas Produk</span><span>—(+)→</span><span>Kepuasan Pelanggan</span><span>—(+)→</span><span>Rekomendasi Pasar</span><span>—(+)→</span><span>Pendapatan</span><span>—(+)→</span><span>Investasi Kualitas</span>
              </div>
              <p className="text-slate-600 pt-1">Setiap putaran memperkuat variabel sebelumnya, menciptakan pertumbuhan majemuk (virtuous atau vicious cycle).</p>
            </>
          )}
        </div>
      </div>
    );
  }

  if (vizType === 'ind_timestudy') {
    const { normalTime, standardTime } = standardTimeIE(ws, rating, allow);
    const totalW = Math.max(standardTime, 1);
    return (
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="flex flex-col justify-center gap-3 rounded-lg border border-slate-200 bg-white p-5 text-xs">
          <div>
            <div className="mb-1 flex justify-between font-medium"><span>Waktu Siklus (Ws)</span><span className="font-mono tabular-nums">{ws.toFixed(1)} dtk</span></div>
            <div className="h-5 rounded bg-slate-500" style={{ width: `${(ws / totalW) * 100}%` }} />
          </div>
          <div>
            <div className="mb-1 flex justify-between font-medium"><span>Waktu Normal (Wn = Ws × {rating}%)</span><span className="font-mono tabular-nums">{normalTime.toFixed(2)} dtk</span></div>
            <div className="h-5 rounded bg-blue-600" style={{ width: `${(normalTime / totalW) * 100}%` }} />
          </div>
          <div>
            <div className="mb-1 flex justify-between font-medium"><span>Waktu Baku (Wb = Wn × (1 + {allow}%))</span><span className="font-mono tabular-nums text-emerald-700">{standardTime.toFixed(2)} dtk</span></div>
            <div className="h-5 rounded bg-emerald-600" style={{ width: '100%' }} />
          </div>
          <div className="border-t border-slate-200 pt-2 font-mono tabular-nums text-slate-700">
            Kapasitas standar = {((3600 / standardTime)).toFixed(1)} unit / jam
          </div>
        </div>
        <div className="flex flex-col justify-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <ISlider label="Waktu siklus rata-rata (Ws)" value={ws} min={8} max={60} step={2} unit="dtk" onChange={setWs} />
          <ISlider label="Performance Rating" value={rating} min={80} max={130} step={5} unit="%" onChange={setRating} />
          <ISlider label="Allowance" value={allow} min={5} max={30} step={1} unit="%" onChange={setAllow} />
        </div>
      </div>
    );
  }

  if (vizType === 'ind_bmc') {
    const active = BMC_BLOCKS.find((b) => b.id === bmcId) ?? BMC_BLOCKS[3];
    return (
      <div className="space-y-3">
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
          {BMC_BLOCKS.map((b) => (
            <button key={b.id} onClick={() => setBmcId(b.id)} className={`rounded-lg border p-2.5 text-left text-[11px] font-medium ${bmcId === b.id ? 'border-slate-800 bg-slate-800 text-white' : 'border-slate-200 bg-white text-slate-700'}`}>
              <div className="font-mono text-[10px] opacity-75">{b.id}</div>
              <div>{b.title}</div>
            </button>
          ))}
        </div>
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs">
          <strong className="text-slate-900">{active.title}:</strong> {active.desc}
        </div>
      </div>
    );
  }

  if (vizType === 'ind_quality') {
    const data = [
      { dim: 'Performance', a: qualProfile === 'premium' ? 9 : 6 },
      { dim: 'Features', a: qualProfile === 'premium' ? 8 : 5 },
      { dim: 'Reliability', a: qualProfile === 'premium' ? 9 : 7 },
      { dim: 'Conformance', a: qualProfile === 'premium' ? 9 : 8 },
      { dim: 'Durability', a: qualProfile === 'premium' ? 9 : 6 },
      { dim: 'Serviceability', a: qualProfile === 'premium' ? 8 : 7 },
      { dim: 'Aesthetics', a: qualProfile === 'premium' ? 9 : 5 },
      { dim: 'Perceived', a: qualProfile === 'premium' ? 9 : 6 },
    ];
    return (
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="rounded-lg border border-slate-200 bg-white p-3 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={data}>
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis dataKey="dim" tick={{ fontSize: 10 }} />
              <Radar dataKey="a" stroke="#334155" fill="#334155" fillOpacity={0.25} />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </div>
        <div className="flex flex-col justify-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <button onClick={() => setQualProfile('premium')} className={`rounded-md py-2 text-xs font-medium ${qualProfile === 'premium' ? 'bg-slate-800 text-white' : 'bg-white border border-slate-200 text-slate-700'}`}>Profil Produk Premium (Ilustratif)</button>
          <button onClick={() => setQualProfile('economy')} className={`rounded-md py-2 text-xs font-medium ${qualProfile === 'economy' ? 'bg-slate-800 text-white' : 'bg-white border border-slate-200 text-slate-700'}`}>Profil Produk Ekonomis (Ilustratif)</button>
          <p className="text-xs text-slate-600">Radar 8 dimensi Garvin memudahkan perusahaan memilih trade-off posisi kualitas produknya.</p>
        </div>
      </div>
    );
  }

  if (vizType === 'ind_qfd') {
    const stages = [
      { name: '1. Discovery / Idea', gate: 'Screening peluang & keselarasan strategi.' },
      { name: '2. Concept & QFD', gate: 'Penerjemahan Voice of Customer (WHATs) ke Engineering Specs (HOWs).' },
      { name: '3. Design & Prototype', gate: 'Verifikasi teknis dan uji kelayakan produksi.' },
      { name: '4. Testing & Launch', gate: 'Validasi pasar pilot sebelum peluncuran penuh.' },
    ];
    return (
      <div className="space-y-4">
        <div className="grid sm:grid-cols-4 gap-2">
          {stages.map((s, i) => (
            <button key={s.name} onClick={() => setGateIdx(i)} className={`rounded-lg border p-3 text-left text-xs ${gateIdx === i ? 'border-slate-800 bg-slate-800 text-white' : 'border-slate-200 bg-white text-slate-700'}`}>{s.name}</button>
          ))}
        </div>
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700">
          <strong>Kriteria Gate Review:</strong> {stages[gateIdx].gate}
        </div>
      </div>
    );
  }

  if (vizType === 'ind_manage') {
    const pdca = {
      P: 'Plan: Analisis akar masalah, tetapkan target terukur (KPI), dan rancang rencana aksi.',
      D: 'Do: Jalankan uji coba perbaikan pada skala terkendali sesuai rencana.',
      C: 'Check: Bandingkan data hasil aktual dengan target untuk memvalidasi efektivitas.',
      A: 'Act: Standardisasi perubahan yang berhasil ke dalam SOP, lalu mulai siklus baru.',
    };
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-4 gap-2">
          {(['P', 'D', 'C', 'A'] as const).map((k) => (
            <button key={k} onClick={() => setPdcaKey(k)} className={`rounded-lg border py-3 text-center text-sm font-bold ${pdcaKey === k ? 'border-slate-800 bg-slate-800 text-white' : 'border-slate-200 bg-white text-slate-700'}`}>
              {k === 'P' ? 'Plan' : k === 'D' ? 'Do' : k === 'C' ? 'Check' : 'Act'}
            </button>
          ))}
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-4 text-xs text-slate-700">{pdca[pdcaKey]}</div>
      </div>
    );
  }

  if (vizType === 'ind_cluster') {
    const nodes: Record<string, string> = {
      Pemasok: 'Menyediakan komponen & bahan baku dengan lead time singkat (mendukung Just-In-Time).',
      'Produsen Inti': 'Pusat perakitan/pengolahan utama yang mengoordinasikan permintaan pasar.',
      'Riset / Kampus': 'Menyuplai talenta insinyur, riset terapan, dan pengujian material.',
      Logistik: 'Mengelola infrastruktur pergudangan bersama, distribusi, dan akses ekspor.',
    };
    return (
      <div className="space-y-3">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {Object.keys(nodes).map((n) => (
            <button key={n} onClick={() => setClusterNode(n)} className={`rounded-lg border p-3 text-xs font-semibold ${clusterNode === n ? 'border-slate-800 bg-slate-800 text-white' : 'border-slate-200 bg-white text-slate-700'}`}>{n}</button>
          ))}
        </div>
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700"><strong>{clusterNode}:</strong> {nodes[clusterNode]}</div>
      </div>
    );
  }

  if (vizType === 'ind_erp') {
    const flows = {
      SD: 'Sales & Distribution (SD): Menerima pesanan pelanggan → otomatis mengirim kebutuhan unit ke PP dan tagihan ke FI.',
      PP: 'Production Planning (PP): Mengecek jadwal kapasitas mesin & BOM → memicu permintaan bahan baku ke MM.',
      MM: 'Materials Management (MM): Memeriksa stok gudang & menerbitkan Purchase Order (PO) ke pemasok.',
      FI: 'Financial Accounting (FI): Mencatat transaksi pendapatan, persediaan, dan hutang/piutang secara real-time.',
    };
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {(['SD', 'PP', 'MM', 'FI'] as const).map((k) => (
            <button key={k} onClick={() => setErpFlow(k)} className={`rounded-lg border p-3 text-center text-xs font-semibold ${erpFlow === k ? 'border-slate-800 bg-slate-800 text-white' : 'border-slate-200 bg-white text-slate-700'}`}>Modul {k}</button>
          ))}
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-4 text-xs text-slate-700">
          <div className="font-mono text-[10px] text-slate-500 mb-1">Terhubung ke Basis Data Terpusat (Single Source of Truth)</div>
          {flows[erpFlow]}
        </div>
      </div>
    );
  }

  // ind_support
  const supports: Record<string, string> = {
    Maintenance: 'Preventive & corrective maintenance menjaga ketersediaan mesin agar lini Operate bebas unplanned downtime.',
    'IT / OT': 'Menjamin keandalan server ERP, jaringan pabrik, serta keamanan data operasional.',
    'HR & K3': 'Pelatihan kompetensi operator dan pengendalian keselamatan & kesehatan kerja.',
    Pengadaan: 'Menjamin ketersediaan suku cadang, utilitas listrik/air, dan jasa pendukung pabrik.',
  };
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {Object.keys(supports).map((k) => (
          <button key={k} onClick={() => setSupKey(k)} className={`rounded-lg border p-3 text-xs font-semibold ${supKey === k ? 'border-slate-800 bg-slate-800 text-white' : 'border-slate-200 bg-white text-slate-700'}`}>{k}</button>
        ))}
      </div>
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700"><strong>{supKey}:</strong> {supports[supKey]}</div>
    </div>
  );
}
