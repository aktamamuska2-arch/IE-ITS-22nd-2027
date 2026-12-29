import { useState } from 'react';
import { evalPoly, evalPolyDeriv, findCubicCriticalPoints } from '../../../lib/mathEval';
import { CoordinatePlane, FormulaStrip, MathSlider, Readout, fmtNum } from './MathVizPrimitives';

export function DerivativeLab() {
  const [x0, setX0] = useState(1);
  const [h, setH] = useState(1.2);
  const [showDerivCurve, setShowDerivCurve] = useState(true);

  // f(x) = 0.25x^3 - 0.75x^2 - 0.5x + 3  (has clear max and min inside view)
  const coeffs = { a: 0.25, b: -0.75, c: -0.5, d: 3 };
  const f = (x: number) => evalPoly(coeffs, x);
  const fp = (x: number) => evalPolyDeriv(coeffs, x);
  const critical = findCubicCriticalPoints(coeffs.a, coeffs.b, coeffs.c);

  const y0 = f(x0);
  const slopeTan = fp(x0);
  const yH = f(x0 + h);
  const slopeSec = h > 0.01 ? (yH - y0) / h : slopeTan;

  const xs = Array.from({ length: 121 }, (_, i) => -2.2 + i * 0.06);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <FormulaStrip>
          <span>f(x) = 0.25x³ − 0.75x² − 0.5x + 3</span>
          <span className="text-slate-500">f′(x) = 0.75x² − 1.5x − 0.5</span>
        </FormulaStrip>
        <label className="inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
          <input
            type="checkbox"
            checked={showDerivCurve}
            onChange={(e) => setShowDerivCurve(e.target.checked)}
            className="accent-emerald-600"
          />
          Tampilkan kurva f′(x)
        </label>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <MathSlider label="Titik singgung x₀" value={x0} min={-1.8} max={4} step={0.1} onChange={setX0} />
        <MathSlider label="Jarak h (tali busur → singgung)" value={h} min={0.05} max={2} step={0.05} onChange={setH} />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_230px]">
        <CoordinatePlane
          xMin={-2.2}
          xMax={4.8}
          yMin={-3}
          yMax={6}
          xStep={1}
          yStep={2}
          height={230}
          ariaLabel="Grafik fungsi, garis sekan, garis singgung, dan turunan pertama"
        >
          {({ tx, ty }) => {
            const fPts = xs.map((x) => ({ x, y: f(x) })).filter((p) => p.y >= -3.5 && p.y <= 6.5);
            const dPts = xs.map((x) => ({ x, y: fp(x) })).filter((p) => p.y >= -3.5 && p.y <= 6.5);
            const tanL = { x: x0 - 1.6, y: y0 - 1.6 * slopeTan };
            const tanR = { x: x0 + 1.6, y: y0 + 1.6 * slopeTan };
            return (
              <>
                {/* f'(x) curve */}
                {showDerivCurve && dPts.length > 1 && (
                  <path
                    d={dPts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${tx(p.x)} ${ty(p.y)}`).join(' ')}
                    fill="none"
                    stroke="#4EA875"
                    strokeWidth={1.8}
                    strokeDasharray="5 3"
                  />
                )}
                {/* Main curve f(x) */}
                <path
                  d={fPts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${tx(p.x)} ${ty(p.y)}`).join(' ')}
                  fill="none"
                  stroke="#5B8DEF"
                  strokeWidth={2.5}
                />
                {/* Secant line */}
                {h >= 0.05 && (
                  <>
                    <line x1={tx(x0)} y1={ty(y0)} x2={tx(x0 + h)} y2={ty(yH)} stroke="#D97706" strokeWidth={1.8} strokeDasharray="3 2" />
                    <circle cx={tx(x0 + h)} cy={ty(yH)} r={3.8} fill="#B45309" />
                  </>
                )}
                {/* Tangent line */}
                <line x1={tx(tanL.x)} y1={ty(tanL.y)} x2={tx(tanR.x)} y2={ty(tanR.y)} stroke="#EF7676" strokeWidth={2} />
                <circle cx={tx(x0)} cy={ty(y0)} r={4.5} fill="#EF7676" />

                {/* Critical points */}
                {critical.map((cp) => (
                  <circle key={cp.x} cx={tx(cp.x)} cy={ty(f(cp.x))} r={3.5} fill="#FFFFFF" stroke="#4EA875" strokeWidth={2} />
                ))}
              </>
            );
          }}
        </CoordinatePlane>

        <div className="space-y-2.5">
          <Readout
            label="Gradien Sekan (Δy / h)"
            value={fmtNum(slopeSec, 2)}
            sub={`Antara x = ${fmtNum(x0, 1)} & ${fmtNum(x0 + h, 1)}`}
            tone="amber"
          />
          <Readout
            label="Gradien Singgung f′(x₀)"
            value={fmtNum(slopeTan, 2)}
            sub={
              Math.abs(slopeTan) < 0.08
                ? 'Titik stasioner (datar)'
                : slopeTan > 0
                ? 'Kurva sedang NAIK'
                : 'Kurva sedang TURUN'
            }
            tone="red"
          />
          <Readout
            label="Titik Stasioner f′(x) = 0"
            value={critical.map((c) => `${c.kind === 'max' ? 'Max' : 'Min'} ${fmtNum(c.x, 2)}`).join(' · ')}
            sub="Uji f″(x): <0 maks, >0 min"
            tone="emerald"
          />
        </div>
      </div>
    </div>
  );
}
