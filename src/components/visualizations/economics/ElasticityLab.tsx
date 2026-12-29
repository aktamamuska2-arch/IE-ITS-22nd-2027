import { useState } from 'react';
import { elasticityCross, elasticityIncome } from '../../../lib/econIndEval';

interface Props {
  initialMode?: string;
}

export function ElasticityLab({ initialMode }: Props) {
  const [mode, setMode] = useState<'price' | 'cross_income'>(
    initialMode === 'cross_income' ? 'cross_income' : 'price'
  );
  // Linear demand: P = 100 - 2Q => Q = 50 - 0.5P
  const [price, setPrice] = useState(50);
  const [pctQa, setPctQa] = useState(-30);
  const [pctPb, setPctPb] = useState(15);
  const [pctQY, setPctQY] = useState(12);
  const [pctY, setPctY] = useState(10);

  const q = Math.max(0, 50 - 0.5 * price);
  const tr = price * q;
  // Point elasticity on Q = 50 - 0.5P: Ed = (dQ/dP)*(P/Q) = -0.5 * P / Q
  const absEd = q === 0 ? Infinity : Math.abs((-0.5 * price) / q);
  const zone =
    !Number.isFinite(absEd)
      ? 'Elastis Sempurna (∞)'
      : Math.abs(absEd - 1) < 0.08
      ? 'Uniter (|Ed| = 1 — TR Maksimum!)'
      : absEd > 1
      ? 'Elastis (|Ed| > 1)'
      : 'Inelastis (|Ed| < 1)';

  const cross = elasticityCross(pctQa, pctPb);
  const inc = elasticityIncome(pctQY, pctY);

  // TR curve plotting
  const w = 440;
  const h = 210;
  const pad = { l: 48, r: 18, t: 18, b: 30 };
  const pw = w - pad.l - pad.r;
  const ph = h - pad.t - pad.b;
  const sx = (p: number) => pad.l + (p / 100) * pw;
  const sy = (val: number) => pad.t + ph - (val / 1350) * ph;
  const trPts = Array.from({ length: 51 }, (_, i) => {
    const p = i * 2;
    const trVal = p * (50 - 0.5 * p);
    return `${sx(p).toFixed(1)},${sy(trVal).toFixed(1)}`;
  }).join(' ');

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'price' as const, label: 'Elastisitas Harga & Total Revenue' },
          { id: 'cross_income' as const, label: 'Elastisitas Silang & Pendapatan' },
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

      {mode === 'price' ? (
        <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
          <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3">
            <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto">
              <rect x={sx(0)} y={pad.t} width={sx(50) - sx(0)} height={ph} fill="#67C587" fillOpacity="0.06" />
              <rect x={sx(50)} y={pad.t} width={sx(100) - sx(50)} height={ph} fill="#5B8DEF" fillOpacity="0.06" />
              <line x1={pad.l} y1={pad.t + ph} x2={pad.l + pw} y2={pad.t + ph} stroke="#64748B" strokeWidth="1.5" />
              <line x1={pad.l} y1={pad.t} x2={pad.l} y2={pad.t + ph} stroke="#64748B" strokeWidth="1.5" />
              <line x1={sx(50)} y1={pad.t} x2={sx(50)} y2={pad.t + ph} stroke="#D97706" strokeDasharray="4 4" strokeWidth="1" />

              <polyline points={trPts} fill="none" stroke="#D97706" strokeWidth="2.5" />
              <circle cx={sx(price)} cy={sy(tr)} r="5.5" fill="#5B8DEF" stroke="#FFFFFF" strokeWidth="2" />

              <text x={sx(25)} y={pad.t + 14} textAnchor="middle" fill="#15803D" fontSize="9.5">Inelastis (|Ed|&lt;1)</text>
              <text x={sx(75)} y={pad.t + 14} textAnchor="middle" fill="#1D4ED8" fontSize="9.5">Elastis (|Ed|&gt;1)</text>
              <text x={pad.l + pw / 2} y={h - 8} textAnchor="middle" fill="#475569" fontSize="10">Harga (P)</text>
              <text x={14} y={pad.t + ph / 2} textAnchor="middle" fill="#475569" fontSize="10" transform={`rotate(-90 14 ${pad.t + ph / 2})`}>TR</text>
            </svg>
          </div>
          <div className="space-y-4 text-xs">
            <label className="block space-y-1.5 text-slate-600">
              <div className="flex justify-between"><span>Harga Jual (P) pada P = 100 − 2Q</span><span className="font-mono text-slate-900">P = {price}</span></div>
              <input type="range" min={10} max={96} step={2} value={price} onChange={(e) => setPrice(Number(e.target.value))} className="w-full accent-[#5B8DEF]" />
            </label>
            <div className="grid grid-cols-2 gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3">
              <div><div className="text-[11px] text-slate-500">|Ed| Titik</div><div className="font-mono text-base font-semibold text-[#B45309]">{Number.isFinite(absEd) ? absEd.toFixed(2) : '∞'}</div></div>
              <div><div className="text-[11px] text-slate-500">Total Revenue</div><div className="font-mono text-base font-semibold text-slate-900">{tr.toFixed(0)}</div></div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3 text-slate-700">
              <strong className="text-slate-900">Zona:</strong> {zone}. {absEd > 1.05 ? 'Menaikkan harga lagi akan MENURUNKAN TR.' : absEd < 0.95 ? 'Menaikkan harga akan MENAIKKAN TR.' : 'Posisi optimal memaksimalkan TR.'}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 text-xs">
          <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 space-y-3">
            <div className="font-semibold text-[#1D4ED8]">Elastisitas Silang (Exy = %ΔQx / %ΔPy)</div>
            <label className="block space-y-1 text-slate-600">
              <div className="flex justify-between"><span>%ΔQ Barang X</span><span className="font-mono text-slate-900">{pctQa}%</span></div>
              <input type="range" min={-50} max={50} step={5} value={pctQa} onChange={(e) => setPctQa(Number(e.target.value))} className="w-full accent-[#5B8DEF]" />
            </label>
            <label className="block space-y-1 text-slate-600">
              <div className="flex justify-between"><span>%ΔP Barang Y</span><span className="font-mono text-slate-900">{pctPb}%</span></div>
              <input type="range" min={-40} max={40} step={5} value={pctPb} onChange={(e) => setPctPb(Number(e.target.value))} className="w-full accent-[#5B8DEF]" />
            </label>
            <div className="rounded border border-slate-200 bg-slate-50 p-2.5 flex justify-between items-center">
              <span className="font-mono font-semibold text-[#B45309]">Exy = {cross.exy}</span>
              <span className="font-semibold text-slate-900">
                {cross.relation === 'substitute' ? 'Substitusi (>0)' : cross.relation === 'complement' ? 'Komplementer (<0)' : 'Netral (=0)'}
              </span>
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 space-y-3">
            <div className="font-semibold text-[#15803D]">Elastisitas Pendapatan (Ei = %ΔQ / %ΔY)</div>
            <label className="block space-y-1 text-slate-600">
              <div className="flex justify-between"><span>%ΔQ Diminta</span><span className="font-mono text-slate-900">{pctQY}%</span></div>
              <input type="range" min={-40} max={40} step={2} value={pctQY} onChange={(e) => setPctQY(Number(e.target.value))} className="w-full accent-[#67C587]" />
            </label>
            <label className="block space-y-1 text-slate-600">
              <div className="flex justify-between"><span>%Δ Pendapatan (Y)</span><span className="font-mono text-slate-900">{pctY}%</span></div>
              <input type="range" min={5} max={40} step={5} value={pctY} onChange={(e) => setPctY(Number(e.target.value))} className="w-full accent-[#67C587]" />
            </label>
            <div className="rounded border border-slate-200 bg-slate-50 p-2.5 flex justify-between items-center">
              <span className="font-mono font-semibold text-[#15803D]">Ei = {inc.ei}</span>
              <span className="font-semibold text-slate-900">
                {inc.standardClass === 'inferior' ? 'Inferior (Ei<0)' : inc.standardClass === 'normal_luxury' ? 'Normal Mewah (Ei>1)' : 'Normal Pokok (0≤Ei≤1)'}
              </span>
            </div>
            <p className="text-[11px] text-[#B45309] leading-relaxed">
              Catatan akademik (hlm. 94): Guidebook menulis Ei&gt;1 normal &amp; Ei&lt;1 inferior; klasifikasi standar di atas menggunakan batas Ei = 0.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
