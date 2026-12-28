import { useState } from 'react';
import { supplyDemandEquilibrium } from '../../lib/mathEval';

function ESlider({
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
        <span className="font-mono tabular-nums text-amber-800">
          {Number.isInteger(step) ? value : value.toFixed(1)}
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
        className="w-full cursor-pointer accent-amber-700"
      />
    </label>
  );
}

const MARKETS = [
  { key: 'perfect', name: 'Persaingan Sempurna', firms: 'Sangat Banyak', barrier: 'Sangat Rendah', power: 'Price Taker', example: 'Hasil pertanian standar' },
  { key: 'monopolistic', name: 'Persaingan Monopolistik', firms: 'Banyak', barrier: 'Rendah', power: 'Sedikit (diferensiasi)', example: 'Kafe, pakaian ritel' },
  { key: 'oligopoly', name: 'Oligopoli', firms: 'Sedikit Dominan', barrier: 'Tinggi', power: 'Saling Bergantung', example: 'Otomotif, telekomunikasi' },
  { key: 'monopoly', name: 'Monopoli', firms: 'Satu Penjual', barrier: 'Sangat Tinggi', power: 'Price Maker', example: 'Utilitas jaringan tunggal' },
];

export function EconVisualizer({ vizType }: { vizType: string }) {
  const [ppfAlloc, setPpfAlloc] = useState(60);
  const [marketKey, setMarketKey] = useState('oligopoly');
  const [inflRate, setInflRate] = useState(5);
  const [policy, setPolicy] = useState<'mon_exp' | 'mon_con' | 'fis_exp' | 'fis_con'>('mon_con');
  const [adShift, setAdShift] = useState(0);
  const [srasShift, setSrasShift] = useState(0);
  const [dIntercept, setDIntercept] = useState(100);
  const [sIntercept, setSIntercept] = useState(20);
  const [marketP, setMarketP] = useState(60);
  const [circMode, setCircMode] = useState<'linear' | 'circular'>('circular');
  const [finNode, setFinNode] = useState('Bank Sentral');
  const [elasP, setElasP] = useState(50);
  const [fc, setFc] = useState(100);
  const [qOut, setQOut] = useState(10);
  const [gdpC, setGdpC] = useState(500);
  const [gdpI, setGdpI] = useState(150);
  const [gdpG, setGdpG] = useState(200);

  if (vizType === 'econ_ppf') {
    const x = ppfAlloc;
    const y = Math.round(100 * Math.sqrt(Math.max(0, 1 - Math.pow(x / 100, 2))));
    const sx = (v: number) => 45 + (v / 100) * 300;
    const sy = (v: number) => 190 - (v / 100) * 155;
    const curve = Array.from({ length: 21 }, (_, i) => {
      const xv = i * 5;
      const yv = 100 * Math.sqrt(Math.max(0, 1 - Math.pow(xv / 100, 2)));
      return `${sx(xv)},${sy(yv)}`;
    });
    return (
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <svg viewBox="0 0 380 215" className="w-full h-auto" role="img" aria-label="Kurva PPF">
            <line x1="45" y1="190" x2="355" y2="190" stroke="#94a3b8" />
            <line x1="45" y1="25" x2="45" y2="190" stroke="#94a3b8" />
            <polyline points={curve.join(' ')} fill="none" stroke="#b45309" strokeWidth="2.5" />
            <circle cx={sx(x)} cy={sy(y)} r="6" fill="#1d4ed8" />
            <text x={sx(x) + 8} y={sy(y) - 6} fontSize="10" fill="#1d4ed8">({x}, {y})</text>
            <text x="195" y="210" textAnchor="middle" fontSize="10" fill="#475569">Barang Industri (X)</text>
            <text x="20" y="105" fontSize="10" fill="#475569" transform="rotate(-90 20 105)">Barang Konsumsi (Y)</text>
          </svg>
        </div>
        <div className="flex flex-col justify-center gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <ESlider label="Alokasi Barang Industri (X)" value={ppfAlloc} min={0} max={100} step={5} onChange={setPpfAlloc} />
          <div className="text-xs font-mono tabular-nums space-y-1">
            <div>X = {x} unit · Y = {y} unit</div>
            <div className="font-sans text-slate-600">Titik berada tepat pada kurva → alokasi efisien (full employment).</div>
          </div>
        </div>
      </div>
    );
  }

  if (vizType === 'econ_market') {
    const active = MARKETS.find((m) => m.key === marketKey) ?? MARKETS[0];
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {MARKETS.map((m) => (
            <button key={m.key} onClick={() => setMarketKey(m.key)} className={`rounded-md px-3 py-1.5 text-xs font-medium ${marketKey === m.key ? 'bg-amber-700 text-white' : 'bg-white border border-slate-200 text-slate-700'}`}>{m.name}</button>
          ))}
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 text-xs">
          <div className="rounded-lg border border-slate-200 bg-white p-3"><div className="text-slate-500">Jumlah Pemain</div><div className="mt-1 font-semibold text-slate-900">{active.firms}</div></div>
          <div className="rounded-lg border border-slate-200 bg-white p-3"><div className="text-slate-500">Hambatan Masuk</div><div className="mt-1 font-semibold text-slate-900">{active.barrier}</div></div>
          <div className="rounded-lg border border-slate-200 bg-white p-3"><div className="text-slate-500">Kekuatan Harga</div><div className="mt-1 font-semibold text-slate-900">{active.power}</div></div>
          <div className="rounded-lg border border-slate-200 bg-white p-3"><div className="text-slate-500">Contoh</div><div className="mt-1 font-semibold text-slate-900">{active.example}</div></div>
        </div>
      </div>
    );
  }

  if (vizType === 'econ_inflation') {
    const yrs = Array.from({ length: 11 }, (_, t) => ({
      t,
      val: 100 / Math.pow(1 + inflRate / 100, t),
    }));
    return (
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <svg viewBox="0 0 380 190" className="w-full h-auto" role="img" aria-label="Erosi daya beli akibat inflasi">
            <line x1="40" y1="160" x2="355" y2="160" stroke="#94a3b8" />
            <polyline points={yrs.map((d) => `${45 + d.t * 30},${160 - d.val * 1.25}`).join(' ')} fill="none" stroke="#b45309" strokeWidth="2.5" />
            <text x="45" y="24" fontSize="11" fill="#475569">Daya beli riil dari uang nominal 100 (Data Ilustratif)</text>
          </svg>
        </div>
        <div className="flex flex-col justify-center gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <ESlider label="Laju inflasi tahunan" value={inflRate} min={1} max={15} step={1} unit="%" onChange={setInflRate} />
          <div className="text-xs font-mono tabular-nums">
            Setelah 10 tahun, daya beli 100 menyusut menjadi <strong>{yrs[10].val.toFixed(1)}</strong>.
          </div>
        </div>
      </div>
    );
  }

  if (vizType === 'econ_policy') {
    const info = {
      mon_exp: { title: 'Moneter Ekspansif', actor: 'Bank Sentral', action: 'Turunkan suku bunga / beli obligasi', flow: 'Uang beredar ↑ → Kredit murah → Investasi & C ↑ → AD geser kanan' },
      mon_con: { title: 'Moneter Kontraktif', actor: 'Bank Sentral', action: 'Naikkan suku bunga / jual obligasi', flow: 'Uang beredar ↓ → Biaya kredit ↑ → Permintaan mereda → Tekanan inflasi ↓' },
      fis_exp: { title: 'Fiskal Ekspansif', actor: 'Pemerintah', action: 'Naikkan belanja (G) / turunkan pajak (T)', flow: 'Pendapatan siap belanja ↑ → Konsumsi & proyek ↑ → AD geser kanan' },
      fis_con: { title: 'Fiskal Kontraktif', actor: 'Pemerintah', action: 'Kurangi belanja (G) / naikkan pajak (T)', flow: 'Daya beli agregat melambat → AD geser kiri → Redam inflasi' },
    }[policy];
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {([['mon_exp', 'Moneter Ekspansif'], ['mon_con', 'Moneter Kontraktif'], ['fis_exp', 'Fiskal Ekspansif'], ['fis_con', 'Fiskal Kontraktif']] as const).map(([k, l]) => (
            <button key={k} onClick={() => setPolicy(k)} className={`rounded-md px-2 py-2 text-xs font-medium ${policy === k ? 'bg-amber-700 text-white' : 'bg-white border border-slate-200 text-slate-700'}`}>{l}</button>
          ))}
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-4 text-xs space-y-2">
          <div className="text-sm font-semibold text-slate-900">{info.title} · {info.actor}</div>
          <p className="text-slate-700"><strong>Instrumen:</strong> {info.action}</p>
          <p className="rounded bg-amber-50 px-3 py-2 text-amber-950 font-medium">{info.flow}</p>
        </div>
      </div>
    );
  }

  if (vizType === 'econ_adas') {
    const eqY = 180 + (adShift - srasShift) * 0.5;
    const eqP = 110 - (adShift + srasShift) * 0.5;
    return (
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <svg viewBox="0 0 380 215" className="w-full h-auto" role="img" aria-label="Model AD-AS">
            <line x1="45" y1="185" x2="355" y2="185" stroke="#94a3b8" />
            <line x1="45" y1="20" x2="45" y2="185" stroke="#94a3b8" />
            <line x1="180" y1="25" x2="180" y2="185" stroke="#64748b" strokeDasharray="5 4" strokeWidth="1.5" />
            <line x1={80 + adShift} y1="35" x2={280 + adShift} y2="170" stroke="#1d4ed8" strokeWidth="2.5" />
            <line x1={80 + srasShift} y1="170" x2={280 + srasShift} y2="35" stroke="#b45309" strokeWidth="2.5" />
            <circle cx={eqY} cy={eqP} r="5.5" fill="#059669" />
            <text x="184" y="34" fontSize="10" fill="#475569">LRAS</text>
            <text x={285 + adShift} y="168" fontSize="10" fill="#1d4ed8">AD</text>
            <text x={282 + srasShift} y="38" fontSize="10" fill="#b45309">SRAS</text>
          </svg>
        </div>
        <div className="flex flex-col justify-center gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <ESlider label="Geser AD (Kiri ↔ Kanan)" value={adShift} min={-40} max={40} step={5} onChange={setAdShift} />
          <ESlider label="Geser SRAS (Kiri ↔ Kanan)" value={srasShift} min={-40} max={40} step={5} onChange={setSrasShift} />
          <p className="text-xs text-slate-600">
            {srasShift < -10 ? 'Guncangan penawaran negatif: harga naik & output turun (risiko stagflasi).' : 'Geser AD atau SRAS untuk mengamati arah inflasi dan output riil.'}
          </p>
        </div>
      </div>
    );
  }

  if (vizType === 'econ_sd') {
    const eq = supplyDemandEquilibrium(dIntercept, 2, sIntercept, 2);
    const sx = (q: number) => 45 + (q / 50) * 300;
    const sy = (p: number) => 190 - (p / 120) * 160;
    const qdAtP = Math.max(0, (dIntercept - marketP) / 2);
    const qsAtP = Math.max(0, (marketP - sIntercept) / 2);
    const gap = qsAtP - qdAtP;
    return (
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <svg viewBox="0 0 380 215" className="w-full h-auto" role="img" aria-label="Kurva permintaan dan penawaran">
            <line x1="45" y1="190" x2="355" y2="190" stroke="#94a3b8" />
            <line x1="45" y1="20" x2="45" y2="190" stroke="#94a3b8" />
            {/* Demand line */}
            <line x1={sx(0)} y1={sy(dIntercept)} x2={sx(dIntercept / 2)} y2={sy(0)} stroke="#1d4ed8" strokeWidth="2.5" />
            {/* Supply line */}
            <line x1={sx(0)} y1={sy(sIntercept)} x2={sx(Math.min(50, (120 - sIntercept) / 2))} y2={sy(Math.min(120, sIntercept + 100))} stroke="#b45309" strokeWidth="2.5" />
            {/* Price test line */}
            <line x1="45" y1={sy(marketP)} x2="350" y2={sy(marketP)} stroke="#64748b" strokeDasharray="4 4" />
            {/* Equilibrium dot */}
            <circle cx={sx(eq.q)} cy={sy(eq.p)} r="6" fill="#059669" />
            <text x={sx(eq.q) + 8} y={sy(eq.p) - 6} fontSize="10" fill="#065f46" fontWeight="600">E({eq.q.toFixed(0)}, {eq.p.toFixed(0)})</text>
          </svg>
        </div>
        <div className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <ESlider label="Intercept Demand" value={dIntercept} min={70} max={120} step={5} onChange={setDIntercept} />
          <ESlider label="Intercept Supply" value={sIntercept} min={0} max={50} step={5} onChange={setSIntercept} />
          <ESlider label="Uji Harga Pasar (P)" value={marketP} min={20} max={100} step={5} onChange={setMarketP} />
          <div className="border-t border-slate-200 pt-2 text-xs font-mono tabular-nums space-y-1">
            <div>Ekuilibrium: Q* = {eq.q.toFixed(1)}, P* = {eq.p.toFixed(1)}</div>
            <div className={Math.abs(gap) < 0.5 ? 'text-emerald-700 font-semibold' : 'text-amber-800'}>
              {Math.abs(gap) < 0.5 ? 'Pasar Seimbang' : gap > 0 ? `Surplus ${gap.toFixed(1)} unit` : `Shortage ${Math.abs(gap).toFixed(1)} unit`}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (vizType === 'econ_sustainability') {
    return (
      <div className="space-y-4">
        <div className="inline-flex gap-1 rounded-md bg-slate-200/70 p-1">
          <button onClick={() => setCircMode('linear')} className={`rounded px-3 py-1.5 text-xs font-medium ${circMode === 'linear' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}`}>Ekonomi Linier</button>
          <button onClick={() => setCircMode('circular')} className={`rounded px-3 py-1.5 text-xs font-medium ${circMode === 'circular' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}`}>Ekonomi Sirkular</button>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-5">
          {circMode === 'linear' ? (
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-medium">
              <div className="rounded border border-slate-300 bg-slate-50 px-3 py-2">Ambil Bahan Baru</div><span>→</span>
              <div className="rounded border border-amber-200 bg-amber-50 px-3 py-2">Produksi</div><span>→</span>
              <div className="rounded border border-blue-200 bg-blue-50 px-3 py-2">Konsumsi</div><span>→</span>
              <div className="rounded border border-red-200 bg-red-50 px-3 py-2 text-red-900">Limbah Akhir</div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-medium">
              <div className="rounded border border-emerald-200 bg-emerald-50 px-3 py-2">Desain Modular</div><span>→</span>
              <div className="rounded border border-amber-200 bg-amber-50 px-3 py-2">Produksi</div><span>→</span>
              <div className="rounded border border-blue-200 bg-blue-50 px-3 py-2">Pakai Ulang / Servis</div><span>→</span>
              <div className="rounded border border-emerald-300 bg-emerald-100 px-3 py-2 text-emerald-950">Daur Ulang → Kembali ke Hulu</div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (vizType === 'econ_finance') {
    const desc: Record<string, string> = {
      'Bank Sentral': 'Mengatur suku bunga acuan, menjaga stabilitas nilai uang, serta menjadi lender of the last resort.',
      'Bank Umum': 'Menghimpun simpanan rumah tangga/bisnis lalu menyalurkan kredit produktif ke industri.',
      'Pasar Modal': 'Menyediakan pendanaan jangka panjang melalui saham dan obligasi bagi ekspansi pabrik.',
      Industri: 'Memanfaatkan dana kredit atau modal untuk investasi mesin, inovasi, dan operasional.',
    };
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {Object.keys(desc).map((n) => (
            <button key={n} onClick={() => setFinNode(n)} className={`rounded-lg border px-3 py-3 text-xs font-semibold ${finNode === n ? 'border-amber-700 bg-amber-50 text-amber-950' : 'border-slate-200 bg-white text-slate-700'}`}>{n}</button>
          ))}
        </div>
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700">
          <strong className="text-slate-900">{finNode}:</strong> {desc[finNode]}
        </div>
      </div>
    );
  }

  if (vizType === 'econ_elasticity') {
    // P = 100 - Q => Q = 100 - P, TR = P * (100 - P)
    const q = 100 - elasP;
    const tr = elasP * q;
    const edAbs = q > 0 ? elasP / q : 99;
    const zone = Math.abs(edAbs - 1) < 0.15 ? 'Uniter (|Ed| ≈ 1 — TR Maksimum)' : edAbs > 1 ? 'Elastis (|Ed| > 1)' : 'Inelastis (|Ed| < 1)';
    return (
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <svg viewBox="0 0 380 190" className="w-full h-auto" role="img" aria-label="Kurva total revenue vs harga">
            <line x1="40" y1="160" x2="355" y2="160" stroke="#94a3b8" />
            <polyline
              points={Array.from({ length: 21 }, (_, i) => {
                const p = i * 5;
                const val = p * (100 - p);
                return `${45 + (p / 100) * 300},${160 - (val / 2500) * 130}`;
              }).join(' ')}
              fill="none"
              stroke="#b45309"
              strokeWidth="2.5"
            />
            <circle cx={45 + (elasP / 100) * 300} cy={160 - (tr / 2500) * 130} r="6" fill="#1d4ed8" />
            <text x="45" y="22" fontSize="11" fill="#475569">Total Revenue (TR = P × Q) terhadap Harga P</text>
          </svg>
        </div>
        <div className="flex flex-col justify-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <ESlider label="Harga (P)" value={elasP} min={10} max={90} step={5} onChange={setElasP} />
          <div className="border-t border-slate-200 pt-2 text-xs font-mono tabular-nums space-y-1">
            <div>Q = {q} · TR = {tr}</div>
            <div>|Ed| = {edAbs.toFixed(2)}</div>
            <div className="font-sans text-amber-900 font-semibold">{zone}</div>
          </div>
        </div>
      </div>
    );
  }

  if (vizType === 'econ_cost') {
    const vc = 10 * qOut + 0.5 * qOut * qOut;
    const tc = fc + vc;
    const ac = tc / qOut;
    const mc = 10 + qOut;
    return (
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 items-center rounded-lg border border-slate-200 bg-white p-4 text-center text-xs font-mono tabular-nums">
          <div className="rounded bg-slate-50 p-3"><div className="font-sans text-[10px] text-slate-500">FC</div><div className="text-base font-semibold">{fc}</div></div>
          <div className="rounded bg-amber-50 p-3"><div className="font-sans text-[10px] text-amber-800">TC</div><div className="text-base font-semibold">{tc.toFixed(0)}</div></div>
          <div className="rounded bg-blue-50 p-3"><div className="font-sans text-[10px] text-blue-800">AC</div><div className="text-base font-semibold">{ac.toFixed(1)}</div></div>
          <div className="rounded bg-emerald-50 p-3"><div className="font-sans text-[10px] text-emerald-800">MC</div><div className="text-base font-semibold">{mc.toFixed(1)}</div></div>
        </div>
        <div className="flex flex-col justify-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <ESlider label="Fixed Cost (FC)" value={fc} min={50} max={250} step={25} onChange={setFc} />
          <ESlider label="Output (Q)" value={qOut} min={2} max={30} step={2} onChange={setQOut} />
        </div>
      </div>
    );
  }

  // econ_gdp
  const totalGdp = gdpC + gdpI + gdpG + 20;
  return (
    <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
      <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-3 text-xs">
        <div className="text-slate-500">Komposisi GDP (data ilustratif, X−M = +20)</div>
        {[
          { label: 'Konsumsi (C)', val: gdpC, color: 'bg-amber-600' },
          { label: 'Investasi (I)', val: gdpI, color: 'bg-blue-600' },
          { label: 'Belanja Pemerintah (G)', val: gdpG, color: 'bg-emerald-600' },
        ].map((b) => (
          <div key={b.label}>
            <div className="mb-1 flex justify-between font-medium"><span>{b.label}</span><span className="font-mono tabular-nums">{b.val} ({((b.val / totalGdp) * 100).toFixed(1)}%)</span></div>
            <div className={`h-4 rounded ${b.color}`} style={{ width: `${(b.val / totalGdp) * 100}%` }} />
          </div>
        ))}
        <div className="border-t border-slate-200 pt-2 font-mono font-semibold text-sm tabular-nums">Total GDP = {totalGdp}</div>
      </div>
      <div className="flex flex-col justify-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
        <ESlider label="Konsumsi (C)" value={gdpC} min={300} max={700} step={25} onChange={setGdpC} />
        <ESlider label="Investasi (I)" value={gdpI} min={50} max={300} step={25} onChange={setGdpI} />
        <ESlider label="Pemerintah (G)" value={gdpG} min={100} max={350} step={25} onChange={setGdpG} />
      </div>
    </div>
  );
}
