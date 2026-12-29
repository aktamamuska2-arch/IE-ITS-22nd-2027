import { useState } from 'react';
import { solveLinearProgram2D } from '../../../lib/mathEval';
import { CoordinatePlane, FormulaStrip, MathSlider, Readout, fmtNum } from './MathVizPrimitives';

export function LinearProgrammingLab() {
  const [c1, setC1] = useState(3);
  const [c2, setC2] = useState(2);
  const [cap1, setCap1] = useState(6);
  const [cap2, setCap2] = useState(8);

  const constraints = [
    { a: 1, b: 1, rhs: cap1, label: `x + y ≤ ${fmtNum(cap1, 1)}` },
    { a: 2, b: 1, rhs: cap2, label: `2x + y ≤ ${fmtNum(cap2, 1)}` },
  ];

  const { vertices, optimal } = solveLinearProgram2D(constraints, c1, c2, 'max');
  const maxAxis = Math.max(7, cap1 + 1, cap2 + 1);

  // Compute iso-profit contour line endpoints for Z = optimal.z
  const isoLine = (() => {
    if (!optimal || (c1 === 0 && c2 === 0)) return null;
    const zVal = optimal.z;
    const pts: [number, number][] = [];
    if (c2 > 0) pts.push([0, zVal / c2]);
    if (c1 > 0) pts.push([zVal / c1, 0]);
    if (pts.length === 2) return pts;
    return null;
  })();

  return (
    <div className="space-y-4">
      <FormulaStrip>
        <span>
          max Z = {fmtNum(c1, 1)}x + {fmtNum(c2, 1)}y
        </span>
        <span className="text-slate-600">
          Kendala: x + y ≤ {fmtNum(cap1, 1)} · 2x + y ≤ {fmtNum(cap2, 1)} · x, y ≥ 0
        </span>
      </FormulaStrip>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <MathSlider label="Laba produk X (c₁)" value={c1} min={0} max={6} step={0.5} onChange={setC1} />
        <MathSlider label="Laba produk Y (c₂)" value={c2} min={0} max={6} step={0.5} onChange={setC2} />
        <MathSlider label="Kapasitas kendala 1" value={cap1} min={3} max={9} step={0.5} onChange={setCap1} />
        <MathSlider label="Kapasitas kendala 2" value={cap2} min={3} max={10} step={0.5} onChange={setCap2} />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_240px]">
        <CoordinatePlane
          xMin={0}
          xMax={maxAxis}
          yMin={0}
          yMax={maxAxis}
          xStep={2}
          yStep={2}
          height={240}
          ariaLabel="Daerah layak (feasible region) program linier dan garis selidik optimum"
        >
          {({ tx, ty }) => (
            <>
              {/* Feasible polygon */}
              {vertices.length >= 3 && (
                <polygon
                  points={vertices.map((p) => `${tx(p.x)},${ty(p.y)}`).join(' ')}
                  fill="#5B8DEF"
                  fillOpacity={0.18}
                  stroke="#5B8DEF"
                  strokeWidth={2}
                />
              )}

              {/* Constraint lines */}
              <line x1={tx(0)} y1={ty(cap1)} x2={tx(cap1)} y2={ty(0)} stroke="#7C8A9E" strokeWidth={1.5} />
              <line x1={tx(0)} y1={ty(cap2)} x2={tx(cap2 / 2)} y2={ty(0)} stroke="#38A39B" strokeWidth={1.5} />

              {/* Optimal iso-profit contour line */}
              {isoLine && (
                <line
                  x1={tx(Math.max(0, Math.min(maxAxis, isoLine[0][0])))}
                  y1={ty(Math.max(0, Math.min(maxAxis, isoLine[0][1])))}
                  x2={tx(Math.max(0, Math.min(maxAxis, isoLine[1][0])))}
                  y2={ty(Math.max(0, Math.min(maxAxis, isoLine[1][1])))}
                  stroke="#EF7676"
                  strokeDasharray="5 3"
                  strokeWidth={1.8}
                />
              )}

              {/* Corner vertices */}
              {vertices.map((p, idx) => {
                const isOpt = optimal && Math.abs(p.x - optimal.x) < 1e-4 && Math.abs(p.y - optimal.y) < 1e-4;
                return (
                  <g key={idx}>
                    <circle
                      cx={tx(p.x)}
                      cy={ty(p.y)}
                      r={isOpt ? 6 : 3.5}
                      fill={isOpt ? '#059669' : '#1D4ED8'}
                      stroke="#FFFFFF"
                      strokeWidth={1.5}
                    />
                  </g>
                );
              })}
            </>
          )}
        </CoordinatePlane>

        <div className="space-y-3">
          <Readout
            label="Titik Optimum"
            value={optimal ? `(${fmtNum(optimal.x)}, ${fmtNum(optimal.y)})` : 'Tidak ada'}
            sub={optimal ? `Z maksimum = ${fmtNum(optimal.z)}` : 'Periksa kendala'}
            tone="emerald"
          />

          <div className="rounded-lg border border-slate-200 overflow-hidden">
            <div className="bg-slate-50 px-3 py-1.5 text-[11px] font-semibold text-slate-700 border-b border-slate-200">
              Evaluasi Titik Pojok
            </div>
            <table className="w-full text-[11px] font-mono">
              <tbody className="divide-y divide-slate-200 bg-white">
                {vertices.map((p, idx) => {
                  const isOpt = optimal && Math.abs(p.x - optimal.x) < 1e-4 && Math.abs(p.y - optimal.y) < 1e-4;
                  return (
                    <tr key={idx} className={isOpt ? 'bg-[#ECFDF5] font-semibold text-[#15803D]' : 'text-slate-700'}>
                      <td className="px-3 py-1.5">
                        ({fmtNum(p.x)}, {fmtNum(p.y)})
                      </td>
                      <td className="px-3 py-1.5 text-right tabular-nums">
                        Z = {fmtNum(p.z)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
