import { useState } from 'react';

interface Props {
  initialMode?: string;
}

const BLOCKS = [
  { id: 'kp', side: 'left', title: 'Key Partnerships', q: 'Siapa mitra & pemasok penting?', ex: 'Pemasok bahan baku, distributor, rekanan teknologi.' },
  { id: 'ka', side: 'left', title: 'Key Activities', q: 'Apa proses kunci yang wajib dijalankan?', ex: 'Produksi, kontrol kualitas, pengembangan produk.' },
  { id: 'kr', side: 'left', title: 'Key Resources', q: 'Aset apa yang paling dibutuhkan?', ex: 'Mesin pabrik, paten, SDM terampil, sistem IT.' },
  { id: 'vp', side: 'center', title: 'Value Propositions', q: 'Nilai unik & masalah apa yang dipecahkan?', ex: 'Harga terjangkau, daya tahan tinggi, fitur inovatif.' },
  { id: 'cr', side: 'right', title: 'Customer Relationships', q: 'Bagaimana membangun & menjaga hubungan?', ex: 'Layanan pelanggan, program loyalitas, personalisasi.' },
  { id: 'ch', side: 'right', title: 'Channels', q: 'Bagaimana nilai sampai ke pelanggan?', ex: 'Toko fisik, aplikasi, e-commerce, media sosial.' },
  { id: 'cs', side: 'right', title: 'Customer Segments', q: 'Siapa target pasar utama kita?', ex: 'Anak muda, UMKM, perusahaan manufaktur besar.' },
  { id: 'cost', side: 'left', title: 'Cost Structure', q: 'Apa saja struktur biaya terbesar?', ex: 'Bahan baku, gaji operator, listrik, pemasaran.' },
  { id: 'rs', side: 'right', title: 'Revenue Streams', q: 'Bagaimana bisnis menghasilkan uang?', ex: 'Penjualan unit, langganan bulanan, biaya layanan.' },
];

export function BusinessModelCanvasLab({ initialMode }: Props) {
  const [selectedId, setSelectedId] = useState(initialMode === 'left' ? 'ka' : 'vp');
  const active = BLOCKS.find((b) => b.id === selectedId) ?? BLOCKS[3];

  const cardCls = (id: string, side: string) => {
    const dim =
      (initialMode === 'left' && side === 'right') || (initialMode === 'right' && side === 'left');
    if (selectedId === id) return 'border-[#E5B567] bg-[#FFFBEB] text-slate-900';
    if (dim) return 'border-slate-200 bg-[#F8FAFC]/50 text-slate-500';
    return 'border-slate-200 bg-[#F8FAFC] text-slate-700 hover:border-slate-300';
  };

  return (
    <div className="space-y-4 text-xs">
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-2">
        <button type="button" onClick={() => setSelectedId('kp')} className={`rounded-lg border p-3 text-left lg:row-span-2 ${cardCls('kp', 'left')}`}>
          <div className="font-semibold">Key Partnerships</div>
        </button>
        <button type="button" onClick={() => setSelectedId('ka')} className={`rounded-lg border p-3 text-left ${cardCls('ka', 'left')}`}>
          <div className="font-semibold">Key Activities</div>
        </button>
        <button type="button" onClick={() => setSelectedId('vp')} className={`rounded-lg border p-3 text-left lg:row-span-2 ${cardCls('vp', 'center')}`}>
          <div className="font-semibold text-[#B45309]">Value Propositions</div>
        </button>
        <button type="button" onClick={() => setSelectedId('cr')} className={`rounded-lg border p-3 text-left ${cardCls('cr', 'right')}`}>
          <div className="font-semibold">Customer Relationships</div>
        </button>
        <button type="button" onClick={() => setSelectedId('cs')} className={`rounded-lg border p-3 text-left lg:row-span-2 ${cardCls('cs', 'right')}`}>
          <div className="font-semibold">Customer Segments</div>
        </button>
        <button type="button" onClick={() => setSelectedId('kr')} className={`rounded-lg border p-3 text-left ${cardCls('kr', 'left')}`}>
          <div className="font-semibold">Key Resources</div>
        </button>
        <button type="button" onClick={() => setSelectedId('ch')} className={`rounded-lg border p-3 text-left ${cardCls('ch', 'right')}`}>
          <div className="font-semibold">Channels</div>
        </button>
        <button type="button" onClick={() => setSelectedId('cost')} className={`rounded-lg border p-3 text-left lg:col-span-2 ${cardCls('cost', 'left')}`}>
          <div className="font-semibold">Cost Structure</div>
        </button>
        <button type="button" onClick={() => setSelectedId('rs')} className={`rounded-lg border p-3 text-left lg:col-span-3 ${cardCls('rs', 'right')}`}>
          <div className="font-semibold">Revenue Streams</div>
        </button>
      </div>

      <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-1.5">
        <div className="text-sm font-semibold text-slate-900">{active.title}</div>
        <div className="text-[#B45309]">Key Question: {active.q}</div>
        <div className="text-slate-700"><strong>Contoh:</strong> {active.ex}</div>
      </div>
    </div>
  );
}
