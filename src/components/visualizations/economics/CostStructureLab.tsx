import { useState } from 'react';
import { costMetrics } from '../../../lib/econIndEval';

interface Props {
  initialMode?: string;
}

export function CostStructureLab({ initialMode }: Props) {
  const [mode, setMode] = useState<'total' | 'unit'>(initialMode === 'unit' ? 'unit' : 'total');
  const [fc, setFc] = useState(400);
  const [varRate, setVarRate] = useState(20);
  const [price, setPrice] = useState(40);
  const [q, setQ] = useState(25);

  const linear = costMetrics(fc, varRate, q, price, 0);
  // Unit curve mode uses TC = fc + 10*Q + 0.5*Q^2 so MC intersects ATC at its minimum
  const quad = costMetrics(fc, 10, q, price, 0.5);

  const w = 440;
  const h = 240;
  const pad = { l: 48, r: 18, t: 18, b: 32 };
  const pw = w - pad.l - pad.r;
  const ph = h - pad.t - pad.b;
  const maxQ = 50;

  const sx = (val: number) => pad.l + (val / maxQ) * pw;

  const buildTotalPoly = (fn: (qq: number) => number, maxY: number) =>
    Array.from({ length: 26 }, (_, i) => {
      const qq = i * 2;
      const y = pad.t + ph - (Math.min(maxY, fn(qq)) / maxY) * ph;
      return `${sx(qq).toFixed(1)},${y.toFixed(1)}`;
    }).join(' ');

  const maxTotalY = Math.max(1800, price * maxQ, fc + varRate * maxQ);
  const maxUnitY = 80;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'total' as const, label: 'FC / VC / TC / TR & BEP' },
          { id: 'unit' as const, label: 'AFC / AVC / ATC / MC (Enrichment)' },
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

      <div className="grid gap-5 lg:grid-cols-[1.25fr_1fr]">
        <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3">
          {mode === 'total' ? (
            <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto">
              <line x1={pad.l} y1={pad.t} x2={pad.l} y2={pad.t + ph} stroke="#64748B" strokeWidth="1.5" />
              <line x1={pad.l} y1={pad.t + ph} x2={pad.l + pw} y2={pad.t + ph} stroke="#64748B" strokeWidth="1.5" />
              <polyline points={buildTotalPoly(() => fc, maxTotalY)} fill="none" stroke="#6E7E94" strokeWidth="1.8" strokeDasharray="4 4" />
              <polyline points={buildTotalPoly((qq) => varRate * qq, maxTotalY)} fill="none" stroke="#5EC6D8" strokeWidth="1.8" />
              <polyline points={buildTotalPoly((qq) => fc + varRate * qq, maxTotalY)} fill="none" stroke="#E88C95" strokeWidth="2.4" />
              <polyline points={buildTotalPoly((qq) => price * qq, maxTotalY)} fill="none" stroke="#67C587" strokeWidth="2.4" />
              {linear.bepUnits !== null && linear.bepUnits <= maxQ && (
                <circle
                  cx={sx(linear.bepUnits)}
                  cy={pad.t + ph - (Math.min(maxTotalY, price * linear.bepUnits) / maxTotalY) * ph}
                  r="5.5"
                  fill="#B45309"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
              )}
              <text x={pad.l + pw / 2} y={h - 8} textAnchor="middle" fill="#475569" fontSize="10">Kuantitas (Q)</text>
              <text x={pad.l + 8} y={pad.t + 12} fill="#67C587" fontSize="9.5">TR</text>
              <text x={pad.l + 32} y={pad.t + 12} fill="#BE123C" fontSize="9.5">TC</text>
              <text x={pad.l + 56} y={pad.t + 12} fill="#5EC6D8" fontSize="9.5">VC</text>
              <text x={pad.l + 80} y={pad.t + 12} fill="#64748B" fontSize="9.5">FC</text>
            </svg>
          ) : (
            <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto">
              <line x1={pad.l} y1={pad.t} x2={pad.l} y2={pad.t + ph} stroke="#64748B" strokeWidth="1.5" />
              <line x1={pad.l} y1={pad.t + ph} x2={pad.l + pw} y2={pad.t + ph} stroke="#64748B" strokeWidth="1.5" />
              <polyline points={buildTotalPoly((qq) => (qq > 0 ? fc / qq : maxUnitY), maxUnitY)} fill="none" stroke="#6E7E94" strokeWidth="1.6" strokeDasharray="4 4" />
              <polyline points={buildTotalPoly((qq) => 10 + 0.5 * qq, maxUnitY)} fill="none" stroke="#5EC6D8" strokeWidth="1.8" />
              <polyline points={buildTotalPoly((qq) => (qq > 0 ? fc / qq + 10 + 0.5 * qq : maxUnitY), maxUnitY)} fill="none" stroke="#5B8DEF" strokeWidth="2.4" />
              <polyline points={buildTotalPoly((qq) => 10 + qq, maxUnitY)} fill="none" stroke="#D97706" strokeWidth="2.4" />
              <text x={pad.l + pw / 2} y={h - 8} textAnchor="middle" fill="#475569" fontSize="10">Kuantitas (Q)</text>
              <text x={pad.l + 8} y={pad.t + 12} fill="#5B8DEF" fontSize="9.5">ATC</text>
              <text x={pad.l + 38} y={pad.t + 12} fill="#B45309" fontSize="9.5">MC</text>
              <text x={pad.l + 64} y={pad.t + 12} fill="#5EC6D8" fontSize="9.5">AVC</text>
              <text x={pad.l + 94} y={pad.t + 12} fill="#64748B" fontSize="9.5">AFC</text>
            </svg>
          )}
        </div>

        <div className="space-y-3 text-xs">
          <label className="block space-y-1 text-slate-600">
            <div className="flex justify-between"><span>Fixed Cost (FC)</span><span className="font-mono text-slate-900">{fc}</span></div>
            <input type="range" min={100} max={800} step={50} value={fc} onChange={(e) => setFc(Number(e.target.value))} className="w-full accent-[#5B8DEF]" />
          </label>
          <label className="block space-y-1 text-slate-600">
            <div className="flex justify-between"><span>Kuantitas Evaluasi (Q)</span><span className="font-mono text-slate-900">{q} unit</span></div>
            <input type="range" min={5} max={50} step={1} value={q} onChange={(e) => setQ(Number(e.target.value))} className="w-full accent-[#5B8DEF]" />
          </label>
          {mode === 'total' && (
            <>
              <label className="block space-y-1 text-slate-600">
                <div className="flex justify-between"><span>VC/unit &amp; Harga (P)</span><span className="font-mono text-[#B45309]">{varRate} / {price}</span></div>
                <div className="grid grid-cols-2 gap-2">
                  <input type="range" min={5} max={35} step={5} value={varRate} onChange={(e) => setVarRate(Number(e.target.value))} className="accent-[#5EC6D8]" />
                  <input type="range" min={20} max={60} step={5} value={price} onChange={(e) => setPrice(Number(e.target.value))} className="accent-[#67C587]" />
                </div>
              </label>
              <div className="grid grid-cols-2 gap-2.5 rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div><div className="text-[11px] text-slate-500">BEP (unit)</div><div className="font-mono text-sm font-semibold text-[#B45309]">{linear.bepUnits ?? '—'}</div></div>
                <div><div className="text-[11px] text-slate-500">Laba di Q={q}</div><div className={`font-mono text-sm font-semibold ${linear.profit >= 0 ? 'text-[#15803D]' : 'text-[#BE123C]'}`}>{linear.profit}</div></div>
              </div>
            </>
          )}
          {mode === 'unit' && (
            <div className="grid grid-cols-2 gap-2.5 rounded-lg border border-slate-200 bg-slate-50 p-3">
              <div><div className="text-[11px] text-slate-500">ATC pada Q={q}</div><div className="font-mono text-sm font-semibold text-[#2563EB]">{quad.atc}</div></div>
              <div><div className="text-[11px] text-slate-500">MC pada Q={q}</div><div className="font-mono text-sm font-semibold text-[#B45309]">{quad.mc}</div></div>
              <div className="col-span-2 text-[11px] text-slate-500">MC = dTC/dQ memotong kurva ATC tepat di titik minimum ATC.</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
