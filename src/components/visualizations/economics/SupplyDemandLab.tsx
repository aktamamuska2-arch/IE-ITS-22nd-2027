import { useState } from 'react';
import { supplyDemandMetrics } from '../../../lib/econIndEval';

interface Props {
  initialMode?: string;
}

export function SupplyDemandLab({ initialMode }: Props) {
  const [dShift, setDShift] = useState(0);
  const [sShift, setSShift] = useState(0);
  const [testPrice, setTestPrice] = useState(60);
  const [showWelfare, setShowWelfare] = useState(initialMode !== 'shifters');

  const dIntercept = 100 + dShift;
  const sIntercept = 20 - sShift;
  const m = supplyDemandMetrics(dIntercept, 2, sIntercept, 2, testPrice);

  const w = 440;
  const h = 280;
  const pad = { l: 48, r: 22, t: 20, b: 38 };
  const pw = w - pad.l - pad.r;
  const ph = h - pad.t - pad.b;
  const maxQ = 55;
  const maxP = 130;
  const sx = (q: number) => pad.l + (Math.max(0, Math.min(maxQ, q)) / maxQ) * pw;
  const sy = (p: number) => pad.t + ph - (Math.max(0, Math.min(maxP, p)) / maxP) * ph;

  const dEndQ = Math.min(maxQ, dIntercept / 2);
  const sEndQ = Math.min(maxQ, (maxP - sIntercept) / 2);

  const stateBadge =
    m.marketState === 'equilibrium'
      ? { text: 'Keseimbangan (Qd = Qs)', cls: 'border-emerald-200 bg-[#ECFDF5] text-[#15803D]' }
      : m.marketState === 'surplus'
      ? { text: `Surplus / Excess Supply (+${m.gap} unit)`, cls: 'border-amber-200 bg-[#FFFBEB] text-[#B45309]' }
      : { text: `Shortage / Excess Demand (${m.gap} unit)`, cls: 'border-rose-200 bg-[#FEF2F2] text-[#BE123C]' };

  return (
    <div className="grid gap-5 lg:grid-cols-[1.25fr_1fr] items-start">
      <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3">
        <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto">
          {[0, 10, 20, 30, 40, 50].map((q) => (
            <g key={`q${q}`}>
              <line x1={sx(q)} y1={pad.t} x2={sx(q)} y2={pad.t + ph} stroke="#E2E8F0" />
              <text x={sx(q)} y={pad.t + ph + 15} textAnchor="middle" fill="#64748B" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">{q}</text>
            </g>
          ))}
          {[0, 25, 50, 75, 100, 125].map((p) => (
            <g key={`p${p}`}>
              <line x1={pad.l} y1={sy(p)} x2={pad.l + pw} y2={sy(p)} stroke="#E2E8F0" />
              <text x={pad.l - 8} y={sy(p) + 3} textAnchor="end" fill="#64748B" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">{p}</text>
            </g>
          ))}

          {showWelfare && m.eqQ > 0 && (
            <>
              <polygon
                points={`${sx(0)},${sy(dIntercept)} ${sx(m.eqQ)},${sy(m.eqP)} ${sx(0)},${sy(m.eqP)}`}
                fill="#5B8DEF"
                fillOpacity="0.18"
              />
              <polygon
                points={`${sx(0)},${sy(sIntercept)} ${sx(m.eqQ)},${sy(m.eqP)} ${sx(0)},${sy(m.eqP)}`}
                fill="#67C587"
                fillOpacity="0.18"
              />
            </>
          )}

          <line x1={pad.l} y1={pad.t} x2={pad.l} y2={pad.t + ph} stroke="#64748B" strokeWidth="1.5" />
          <line x1={pad.l} y1={pad.t + ph} x2={pad.l + pw} y2={pad.t + ph} stroke="#64748B" strokeWidth="1.5" />

          {/* Demand & Supply lines */}
          <line x1={sx(0)} y1={sy(dIntercept)} x2={sx(dEndQ)} y2={sy(Math.max(0, dIntercept - 2 * dEndQ))} stroke="#5B8DEF" strokeWidth="2.5" />
          <text x={sx(dEndQ) - 18} y={sy(Math.max(6, dIntercept - 2 * dEndQ)) - 6} fill="#5B8DEF" fontSize="10" fontWeight="600">D</text>

          <line x1={sx(0)} y1={sy(sIntercept)} x2={sx(sEndQ)} y2={sy(sIntercept + 2 * sEndQ)} stroke="#67C587" strokeWidth="2.5" />
          <text x={sx(sEndQ) - 6} y={sy(sIntercept + 2 * sEndQ) + 18} textAnchor="end" fill="#67C587" fontSize="10" fontWeight="600">S</text>

          {/* Test price line */}
          <line x1={pad.l} y1={sy(testPrice)} x2={pad.l + pw} y2={sy(testPrice)} stroke="#D97706" strokeWidth="1.5" strokeDasharray="5 4" />
          <circle cx={sx(m.eqQ)} cy={sy(m.eqP)} r="5.5" fill="#0F172A" stroke="#FFFFFF" strokeWidth="2" />
          <g transform={`translate(${Math.min(sx(m.eqQ) + 10, pad.l + pw - 82)}, ${Math.max(pad.t + 6, sy(m.eqP) - 24)})`}>
            <rect x="0" y="0" width="76" height="17" rx="4" fill="#FFFFFF" fillOpacity="0.92" stroke="#CBD5E1" strokeWidth="1" />
            <text x="38" y="12" textAnchor="middle" fill="#0F172A" fontSize="9.2" fontFamily="IBM Plex Mono, monospace">W ({m.eqQ}, {m.eqP})</text>
          </g>

          <text x={pad.l + pw / 2} y={h - 6} textAnchor="middle" fill="#475569" fontSize="10.5">Kuantitas (Q)</text>
          <text x={14} y={pad.t + ph / 2} textAnchor="middle" fill="#475569" fontSize="10.5" transform={`rotate(-90 14 ${pad.t + ph / 2})`}>Harga (P)</text>
        </svg>
      </div>

      <div className="space-y-4 text-xs">
        <div className={`rounded-lg border px-3.5 py-2 font-semibold ${stateBadge.cls}`}>{stateBadge.text}</div>

        <div className="space-y-3">
          <label className="block space-y-1.5 text-slate-600">
            <div className="flex justify-between"><span>Pergeseran Demand (pendapatan/selera)</span><span className="font-mono text-[#2563EB]">{dShift >= 0 ? `+${dShift}` : dShift}</span></div>
            <input type="range" min={-20} max={20} step={4} value={dShift} onChange={(e) => setDShift(Number(e.target.value))} className="w-full accent-[#5B8DEF]" />
          </label>
          <label className="block space-y-1.5 text-slate-600">
            <div className="flex justify-between"><span>Pergeseran Supply (biaya input/pajak)</span><span className="font-mono text-[#15803D]">{sShift >= 0 ? `+${sShift}` : sShift}</span></div>
            <input type="range" min={-20} max={20} step={4} value={sShift} onChange={(e) => setSShift(Number(e.target.value))} className="w-full accent-[#67C587]" />
          </label>
          <label className="block space-y-1.5 text-slate-600">
            <div className="flex justify-between"><span>Harga Uji Pasar (P)</span><span className="font-mono text-[#B45309]">{testPrice}</span></div>
            <input type="range" min={20} max={100} step={2} value={testPrice} onChange={(e) => setTestPrice(Number(e.target.value))} className="w-full accent-[#E5B567]" />
          </label>
        </div>

        <label className="inline-flex items-center gap-2 text-slate-700 cursor-pointer">
          <input type="checkbox" checked={showWelfare} onChange={(e) => setShowWelfare(e.target.checked)} className="accent-[#5B8DEF]" />
          Tampilkan area Consumer &amp; Producer Surplus
        </label>

        <div className="grid grid-cols-2 gap-2.5 rounded-lg border border-slate-200 bg-slate-50 p-3">
          <div><div className="text-[11px] text-slate-500">Qd vs Qs di P={testPrice}</div><div className="font-mono text-sm font-semibold text-slate-900">{m.qdAtPrice} / {m.qsAtPrice}</div></div>
          <div><div className="text-[11px] text-slate-500">Total Welfare (CS+PS)</div><div className="font-mono text-sm font-semibold text-[#15803D]">{m.totalWelfare}</div></div>
          <div><div className="text-[11px] text-slate-500">Consumer Surplus</div><div className="font-mono text-xs text-[#1D4ED8]">{m.consumerSurplus}</div></div>
          <div><div className="text-[11px] text-slate-500">Producer Surplus</div><div className="font-mono text-xs text-[#15803D]">{m.producerSurplus}</div></div>
        </div>
      </div>
    </div>
  );
}
