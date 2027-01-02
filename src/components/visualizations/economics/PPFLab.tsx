import { useState } from 'react';
import { ppfPointStatus } from '../../../lib/econIndEval';

interface Props {
  initialMode?: string;
}

export function PPFLab({ initialMode }: Props) {
  const [mode, setMode] = useState<'basics' | 'shift'>(initialMode === 'shift' ? 'shift' : 'basics');
  const [techFactor, setTechFactor] = useState(initialMode === 'shift' ? 1.15 : 1.0);
  const [xVal, setXVal] = useState(60);
  const [yVal, setYVal] = useState(60);

  const baseX = 100;
  const baseY = 100;
  const xMax = Math.round(baseX * techFactor);
  const yMax = Math.round(baseY * techFactor);
  const res = ppfPointStatus(xVal, yVal, xMax, yMax, 2, 0.06);

  const scaleMax = 140;
  const pad = { l: 48, r: 22, t: 22, b: 40 };
  const w = 440;
  const h = 290;
  const pw = w - pad.l - pad.r;
  const ph = h - pad.t - pad.b;
  const sx = (v: number) => pad.l + (v / scaleMax) * pw;
  const sy = (v: number) => pad.t + ph - (v / scaleMax) * ph;

  const buildCurve = (xm: number, ym: number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 50; i++) {
      const t = (i / 50) * (Math.PI / 2);
      pts.push(`${sx(xm * Math.cos(t)).toFixed(1)},${sy(ym * Math.sin(t)).toFixed(1)}`);
    }
    return pts.join(' ');
  };

  // Classic Guidebook points H, G, F relative to active curve
  const ptH = { x: Math.round(xMax * 0.42), y: Math.round(yMax * 0.42) };
  const ptG = { x: Math.round(xMax * 0.707), y: Math.round(yMax * 0.707) };
  const ptF = { x: Math.round(xMax * 0.9), y: Math.round(yMax * 0.85) };

  const statusMeta =
    res.status === 'efficient'
      ? { label: 'Efisien (Titik G — pada kurva)', cls: 'border-emerald-200 bg-[#ECFDF5] text-[#15803D]' }
      : res.status === 'inefficient'
      ? { label: 'Inefisien (Titik H — di dalam kurva)', cls: 'border-amber-200 bg-[#FFFBEB] text-[#B45309]' }
      : { label: 'Belum Terjangkau (Titik F — di luar kurva)', cls: 'border-rose-200 bg-[#FEF2F2] text-[#BE123C]' };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'basics' as const, label: 'Titik H / G / F & Trade-off' },
          { id: 'shift' as const, label: 'Pergeseran Pertumbuhan Ekonomi' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              setMode(t.id);
              if (t.id === 'basics') setTechFactor(1.0);
              else setTechFactor(1.2);
            }}
            className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
              mode === t.id
                ? 'border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8]'
                : 'border-slate-200 bg-slate-50 text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr] items-start">
        <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3">
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto">
            {[0, 20, 40, 60, 80, 100, 120, 140].map((v) => (
              <g key={v}>
                <line x1={sx(v)} y1={pad.t} x2={sx(v)} y2={pad.t + ph} stroke="#E2E8F0" strokeWidth="1" />
                <line x1={pad.l} y1={sy(v)} x2={pad.l + pw} y2={sy(v)} stroke="#E2E8F0" strokeWidth="1" />
                <text x={sx(v)} y={pad.t + ph + 15} textAnchor="middle" fill="#64748B" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">{v}</text>
                <text x={pad.l - 8} y={sy(v) + 3} textAnchor="end" fill="#64748B" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">{v}</text>
              </g>
            ))}
            <line x1={pad.l} y1={pad.t} x2={pad.l} y2={pad.t + ph} stroke="#64748B" strokeWidth="1.5" />
            <line x1={pad.l} y1={pad.t + ph} x2={pad.l + pw} y2={pad.t + ph} stroke="#64748B" strokeWidth="1.5" />

            {/* Base curve when shifted */}
            {Math.abs(techFactor - 1) > 0.01 && (
              <polyline points={buildCurve(baseX, baseY)} fill="none" stroke="#4D5D75" strokeWidth="1.75" strokeDasharray="5 4" />
            )}
            {/* Active PPF curve */}
            <polyline points={buildCurve(xMax, yMax)} fill="none" stroke="#D97706" strokeWidth="2.5" />

            {/* Reference points H, G, F */}
            <circle cx={sx(ptH.x)} cy={sy(ptH.y)} r="4" fill="#64748B" />
            <text x={sx(ptH.x) + 7} y={sy(ptH.y) + 3} fill="#475569" fontSize="10" fontWeight="600">H</text>

            <circle cx={sx(ptG.x)} cy={sy(ptG.y)} r="4" fill="#15803D" />
            <text x={sx(ptG.x) + 7} y={sy(ptG.y) - 4} fill="#15803D" fontSize="10" fontWeight="600">G</text>

            {ptF.x <= scaleMax && ptF.y <= scaleMax && (
              <>
                <circle cx={sx(ptF.x)} cy={sy(ptF.y)} r="4" fill="#BE123C" />
                <text x={sx(ptF.x) + 7} y={sy(ptF.y) + 3} fill="#BE123C" fontSize="10" fontWeight="600">F</text>
              </>
            )}

            {/* User test point */}
            <line x1={sx(xVal)} y1={sy(yVal)} x2={sx(xVal)} y2={pad.t + ph} stroke="#2563EB" strokeWidth="1" strokeDasharray="3 3" />
            <line x1={pad.l} y1={sy(yVal)} x2={sx(xVal)} y2={sy(yVal)} stroke="#2563EB" strokeWidth="1" strokeDasharray="3 3" />
            <circle cx={sx(xVal)} cy={sy(yVal)} r="6" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2" />
            <text
              x={xVal > 50 ? sx(xVal) - 10 : sx(xVal) + 10}
              y={yVal < 25 ? sy(yVal) - 10 : sy(yVal) + 16}
              textAnchor={xVal > 50 ? 'end' : 'start'}
              fill="#1D4ED8"
              stroke="#F8FAFC"
              strokeWidth="4"
              strokeLinejoin="round"
              paintOrder="stroke"
              fontSize="10"
              fontWeight="600"
              fontFamily="IBM Plex Mono, monospace"
            >
              ({xVal}, {yVal})
            </text>

            <text x={pad.l + pw / 2} y={h - 6} textAnchor="middle" fill="#475569" fontSize="10.5">Barang Industri (X)</text>
            <text x={14} y={pad.t + ph / 2} textAnchor="middle" fill="#475569" fontSize="10.5" transform={`rotate(-90 14 ${pad.t + ph / 2})`}>Barang Konsumsi (Y)</text>
          </svg>
        </div>

        <div className="space-y-4">
          <div className={`rounded-lg border px-3.5 py-2.5 text-xs font-semibold ${statusMeta.cls}`}>
            {statusMeta.label}
          </div>

          <div className="space-y-3 text-xs">
            <label className="block space-y-1.5 text-slate-600">
              <div className="flex justify-between">
                <span>Produksi Barang Industri (X)</span>
                <span className="font-mono text-slate-900">{xVal} unit</span>
              </div>
              <input type="range" min={0} max={135} value={xVal} onChange={(e) => setXVal(Number(e.target.value))} className="w-full accent-[#5B8DEF]" />
            </label>
            <label className="block space-y-1.5 text-slate-600">
              <div className="flex justify-between">
                <span>Produksi Barang Konsumsi (Y)</span>
                <span className="font-mono text-slate-900">{yVal} unit</span>
              </div>
              <input type="range" min={0} max={135} value={yVal} onChange={(e) => setYVal(Number(e.target.value))} className="w-full accent-[#5B8DEF]" />
            </label>
            <label className="block space-y-1.5 text-slate-600">
              <div className="flex justify-between">
                <span>Faktor Teknologi / Kapasitas</span>
                <span className="font-mono text-[#B45309]">{techFactor.toFixed(2)}×</span>
              </div>
              <input type="range" min={0.8} max={1.35} step={0.05} value={techFactor} onChange={(e) => setTechFactor(Number(e.target.value))} className="w-full accent-[#E5B567]" />
            </label>
          </div>

          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => { setXVal(ptH.x); setYVal(ptH.y); }} className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] text-slate-700 hover:border-[#E5B567]">Coba Titik H</button>
            <button type="button" onClick={() => { setXVal(ptG.x); setYVal(ptG.y); }} className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] text-[#15803D] hover:border-[#7BC89B]">Coba Titik G</button>
            <button type="button" onClick={() => { setXVal(Math.min(135, ptF.x)); setYVal(Math.min(135, ptF.y)); }} className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] text-[#BE123C] hover:border-[#E88C95]">Coba Titik F</button>
          </div>

          <div className="grid grid-cols-2 gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs">
            <div>
              <div className="text-[11px] text-slate-500">Batas Y pada X={xVal}</div>
              <div className="font-mono text-sm font-semibold text-slate-900 tabular-nums">{res.yMaxAtX} unit</div>
            </div>
            <div>
              <div className="text-[11px] text-slate-500">Opportunity Cost (+1 X)</div>
              <div className="font-mono text-sm font-semibold text-[#B45309] tabular-nums">{res.opportunityCostNextUnitY} Y</div>
            </div>
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Sumber: Guidebook IE 101 hlm. 84 (titik H inefisien, G efisien, F tidak terjangkau). Bentuk kurva cekung menunjukkan biaya peluang yang meningkat.
          </p>
        </div>
      </div>
    </div>
  );
}
