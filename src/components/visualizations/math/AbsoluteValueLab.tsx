import { useState } from 'react';
import { solveAbsoluteLinear, type AbsOperator } from '../../../lib/mathEval';
import {
  CoordinatePlane,
  FormulaStrip,
  MathSlider,
  Readout,
  SegmentedToggle,
  fmtNum,
} from './MathVizPrimitives';

const OPS: { id: AbsOperator; label: string }[] = [
  { id: '=', label: '=' },
  { id: '<', label: '<' },
  { id: '<=', label: '≤' },
  { id: '>', label: '>' },
  { id: '>=', label: '≥' },
];

export function AbsoluteValueLab() {
  const [a, setA] = useState(1);
  const [b, setB] = useState(-2);
  const [k, setK] = useState(3);
  const [op, setOp] = useState<AbsOperator>('<=');

  const sol = solveAbsoluteLinear(a, b, k, op);
  const opSym = OPS.find((o) => o.id === op)?.label ?? op;
  const expr = `${a === 1 ? '' : a === -1 ? '-' : fmtNum(a, 0)}x ${b >= 0 ? '+' : '-'} ${Math.abs(b)}`;

  const samples = Array.from({ length: 121 }, (_, i) => -6 + i * 0.1);
  const vPath = samples
    .map((x) => ({ x, y: Math.abs(a * x + b) }))
    .filter((p) => p.y <= 10);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <SegmentedToggle options={OPS} value={op} onChange={setOp} />
        <FormulaStrip>
          <span>
            |{expr}| {opSym} {fmtNum(k, 1)}
          </span>
          <span className="text-[#1D4ED8] font-semibold">{sol.label}</span>
        </FormulaStrip>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <MathSlider label="Koefisien a" value={a} min={-3} max={3} step={0.5} onChange={setA} />
        <MathSlider label="Konstanta b" value={b} min={-5} max={5} step={0.5} onChange={setB} />
        <MathSlider label="Batas kanan k" value={k} min={-2} max={8} step={0.5} onChange={setK} />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_220px]">
        <div className="space-y-3">
          {/* Graph of y = |ax + b| vs y = k */}
          <CoordinatePlane
            xMin={-6}
            xMax={6}
            yMin={-2}
            yMax={9}
            xStep={2}
            yStep={2}
            height={210}
            ariaLabel="Grafik nilai mutlak terhadap garis batas y = k"
          >
            {({ tx, ty }) => {
              const pathD = vPath
                .map((p, i) => `${i === 0 ? 'M' : 'L'} ${tx(p.x)} ${ty(p.y)}`)
                .join(' ');
              const clampedK = Math.max(-2, Math.min(9, k));
              return (
                <>
                  {/* Highlighted solution region on x-axis */}
                  {sol.kind === 'interval' && sol.left !== undefined && sol.right !== undefined && (
                    <line
                      x1={tx(Math.max(-6, sol.left))}
                      y1={ty(0)}
                      x2={tx(Math.min(6, sol.right))}
                      y2={ty(0)}
                      stroke="#5B8DEF"
                      strokeWidth={6}
                      strokeOpacity={0.35}
                    />
                  )}
                  {sol.kind === 'union' && sol.left !== undefined && sol.right !== undefined && (
                    <>
                      <line x1={tx(-6)} y1={ty(0)} x2={tx(Math.max(-6, sol.left))} y2={ty(0)} stroke="#5B8DEF" strokeWidth={6} strokeOpacity={0.35} />
                      <line x1={tx(Math.min(6, sol.right))} y1={ty(0)} x2={tx(6)} y2={ty(0)} stroke="#5B8DEF" strokeWidth={6} strokeOpacity={0.35} />
                    </>
                  )}
                  {sol.kind === 'all' && (
                    <line x1={tx(-6)} y1={ty(0)} x2={tx(6)} y2={ty(0)} stroke="#4EA875" strokeWidth={6} strokeOpacity={0.35} />
                  )}

                  {/* Line y = k */}
                  <line
                    x1={tx(-6)}
                    y1={ty(clampedK)}
                    x2={tx(6)}
                    y2={ty(clampedK)}
                    stroke="#EF7676"
                    strokeDasharray="5 3"
                    strokeWidth={1.6}
                  />
                  <text x={tx(5.8)} y={ty(clampedK) - 5} textAnchor="end" fontSize={10} fill="#EF7676" fontWeight={600}>
                    y = {fmtNum(k, 1)}
                  </text>

                  {/* V curve y = |ax+b| */}
                  {pathD && <path d={pathD} fill="none" stroke="#5B8DEF" strokeWidth={2.5} />}

                  {/* Intersection markers & vertical projections */}
                  {sol.left !== undefined && sol.right !== undefined && k >= 0 && Math.abs(a) > 1e-6 && (
                    <>
                      {[sol.left, sol.right]
                        .filter((val, idx, arr) => idx === 0 || Math.abs(val - arr[0]) > 1e-4)
                        .map((xv) =>
                          xv >= -6 && xv <= 6 ? (
                            <g key={xv}>
                              <line
                                x1={tx(xv)}
                                y1={ty(0)}
                                x2={tx(xv)}
                                y2={ty(clampedK)}
                                stroke="#64748B"
                                strokeDasharray="3 3"
                              />
                              <circle
                                cx={tx(xv)}
                                cy={ty(0)}
                                r={4.5}
                                fill={sol.inclusive ? '#1D4ED8' : '#FFFFFF'}
                                stroke="#5B8DEF"
                                strokeWidth={2}
                              />
                              <circle
                                cx={tx(xv)}
                                cy={ty(clampedK)}
                                r={3.5}
                                fill="#EF7676"
                              />
                            </g>
                          ) : null
                        )}
                    </>
                  )}
                </>
              );
            }}
          </CoordinatePlane>
          <p className="text-[11px] text-slate-500">
            Titik penuh (●) menandakan batas ikut dalam himpunan penyelesaian (<code>≤, ≥, =</code>); titik berlubang (○) menandakan batas tidak termasuk (<code>&lt;, &gt;</code>).
          </p>
        </div>

        <div className="space-y-2.5">
          <Readout label="Himpunan Penyelesaian" value={sol.label} tone={sol.kind === 'empty' ? 'amber' : 'blue'} />
          <Readout
            label="Pusat Simetri (ax + b = 0)"
            value={sol.center !== undefined ? `x = ${fmtNum(sol.center)}` : 'Tidak ada'}
            sub={a === 0 ? 'Kasus konstan (a = 0)' : `Jarak diukur dari x = ${fmtNum(sol.center ?? 0)}`}
          />
          <Readout
            label="Bentuk Ekuivalen"
            value={
              k < 0
                ? op === '>' || op === '>='
                  ? 'Selalu benar'
                  : 'Tidak ada x'
                : op === '<=' || op === '<'
                ? `${fmtNum(-k)} ${opSym} ${expr} ${opSym} ${fmtNum(k)}`
                : op === '='
                ? `${expr} = ±${fmtNum(k)}`
                : `${expr} ${op === '>' ? '<' : '≤'} ${fmtNum(-k)} atau ${opSym} ${fmtNum(k)}`
            }
          />
        </div>
      </div>
    </div>
  );
}
