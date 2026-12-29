import { useState } from 'react';
import { solveQuadratic } from '../../../lib/mathEval';
import {
  CoordinatePlane,
  FormulaStrip,
  MathSlider,
  Readout,
  SegmentedToggle,
  fmtNum,
} from './MathVizPrimitives';

type IneqMode = 'none' | '<' | '<=' | '>' | '>=';

export function QuadraticLab() {
  const [a, setA] = useState(1);
  const [b, setB] = useState(-4);
  const [c, setC] = useState(3);
  const [ineq, setIneq] = useState<IneqMode>('<');

  const q = solveQuadratic(a, b, c);
  const samples = Array.from({ length: 141 }, (_, i) => -5 + i * 0.1);
  const points = samples.map((x) => ({ x, y: a * x * x + b * x + c }));

  const satisfies = (y: number) => {
    if (ineq === '<') return y < 0;
    if (ineq === '<=') return y <= 1e-6;
    if (ineq === '>') return y > 0;
    if (ineq === '>=') return y >= -1e-6;
    return false;
  };

  const describeInterval = () => {
    if (ineq === 'none') return 'Mode persamaan / fungsi';
    const strict = ineq === '<' || ineq === '>';
    const symL = strict ? '<' : '≤';
    const symG = strict ? '>' : '≥';
    if (q.isLinear) {
      if (q.roots.length === 0) {
        return satisfies(c) ? 'Semua bilangan real (x ∈ ℝ)' : 'Himpunan kosong (∅)';
      }
      const r = q.roots[0];
      const testRight = b * (r + 1) + c;
      return satisfies(testRight) ? `x ${symG} ${fmtNum(r)}` : `x ${symL} ${fmtNum(r)}`;
    }
    if (q.roots.length === 0) {
      return satisfies(c) ? 'Semua bilangan real (definit)' : 'Himpunan kosong (∅)';
    }
    if (q.roots.length === 1) {
      const r = q.roots[0];
      const testSide = a * (r + 1) * (r + 1) + b * (r + 1) + c;
      if (satisfies(testSide)) return strict ? `x ≠ ${fmtNum(r)}` : 'Semua bilangan real (x ∈ ℝ)';
      return strict ? 'Himpunan kosong (∅)' : `x = ${fmtNum(r)}`;
    }
    const [r1, r2] = q.roots;
    const testMid = a * Math.pow((r1 + r2) / 2, 2) + b * ((r1 + r2) / 2) + c;
    if (satisfies(testMid)) return `${fmtNum(r1)} ${symL} x ${symL} ${fmtNum(r2)}`;
    return `x ${symL} ${fmtNum(r1)} atau x ${symG} ${fmtNum(r2)}`;
  };

  const fnText =
    Math.abs(a) < 1e-6
      ? `f(x) = ${fmtNum(b)}x ${c >= 0 ? '+' : '-'} ${fmtNum(Math.abs(c))}`
      : `f(x) = ${fmtNum(a)}x² ${b >= 0 ? '+' : '-'} ${fmtNum(Math.abs(b))}x ${c >= 0 ? '+' : '-'} ${fmtNum(Math.abs(c))}`;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <SegmentedToggle
          options={[
            { id: 'none', label: 'Grafik saja' },
            { id: '<', label: 'f(x) < 0' },
            { id: '<=', label: 'f(x) ≤ 0' },
            { id: '>', label: 'f(x) > 0' },
            { id: '>=', label: 'f(x) ≥ 0' },
          ]}
          value={ineq}
          onChange={setIneq}
        />
        <FormulaStrip>
          <span>{fnText}</span>
          {q.isLinear && <span className="text-[#B45309] font-semibold">Kasus Linear (a = 0)</span>}
        </FormulaStrip>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <MathSlider label="Koefisien a" value={a} min={-2} max={2} step={0.5} onChange={setA} />
        <MathSlider label="Koefisien b" value={b} min={-8} max={8} step={0.5} onChange={setB} />
        <MathSlider label="Konstanta c" value={c} min={-6} max={6} step={0.5} onChange={setC} />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_230px]">
        <CoordinatePlane
          xMin={-5}
          xMax={9}
          yMin={-6}
          yMax={10}
          xStep={2}
          yStep={2}
          height={230}
          ariaLabel="Grafik parabola dan himpunan penyelesaian pertidaksamaan kuadrat"
        >
          {({ tx, ty }) => {
            const path = points
              .filter((p) => p.y >= -7 && p.y <= 11)
              .map((p, i) => `${i === 0 ? 'M' : 'L'} ${tx(p.x)} ${ty(Math.max(-6, Math.min(10, p.y)))}`)
              .join(' ');
            const isStrict = ineq === '<' || ineq === '>';
            return (
              <>
                {/* Shade solution intervals on x-axis */}
                {ineq !== 'none' &&
                  samples.slice(0, -1).map((x, idx) => {
                    const y = a * (x + 0.05) * (x + 0.05) + b * (x + 0.05) + c;
                    if (!satisfies(y)) return null;
                    return (
                      <line
                        key={idx}
                        x1={tx(x)}
                        y1={ty(0)}
                        x2={tx(x + 0.12)}
                        y2={ty(0)}
                        stroke="#4EA875"
                        strokeWidth={7}
                        strokeOpacity={0.35}
                      />
                    );
                  })}

                {/* Axis of symmetry */}
                {q.axisOfSymmetry !== null && q.axisOfSymmetry >= -5 && q.axisOfSymmetry <= 9 && (
                  <line
                    x1={tx(q.axisOfSymmetry)}
                    y1={ty(-6)}
                    x2={tx(q.axisOfSymmetry)}
                    y2={ty(10)}
                    stroke="#64748B"
                    strokeDasharray="4 4"
                  />
                )}

                {path && <path d={path} fill="none" stroke="#5B8DEF" strokeWidth={2.5} />}

                {/* Vertex */}
                {q.vertexX !== null && q.vertexY !== null && q.vertexX >= -5 && q.vertexX <= 9 && q.vertexY >= -6 && q.vertexY <= 10 && (
                  <circle cx={tx(q.vertexX)} cy={ty(q.vertexY)} r={4.5} fill="#B45309" />
                )}

                {/* Roots */}
                {q.roots.map((r) =>
                  r >= -5 && r <= 9 ? (
                    <circle
                      key={r}
                      cx={tx(r)}
                      cy={ty(0)}
                      r={4.5}
                      fill={isStrict ? '#FFFFFF' : '#059669'}
                      stroke="#4EA875"
                      strokeWidth={2}
                    />
                  ) : null
                )}
              </>
            );
          }}
        </CoordinatePlane>

        <div className="space-y-2.5">
          <Readout
            label="Diskriminan D = b² − 4ac"
            value={q.discriminant !== null ? fmtNum(q.discriminant) : '— (Linear)'}
            sub={
              q.isLinear
                ? 'a = 0 → garis lurus, bukan parabola'
                : (q.discriminant ?? 0) > 0
                ? '2 akar real berbeda'
                : (q.discriminant ?? 0) === 0
                ? '1 akar kembar (menyinggung sumbu x)'
                : 'Akar imajiner (tidak memotong sumbu x)'
            }
            tone={q.isLinear ? 'amber' : 'blue'}
          />
          <Readout
            label="Akar Real & Puncak"
            value={q.roots.length > 0 ? q.roots.map((r) => fmtNum(r)).join(', ') : 'Tidak ada akar real'}
            sub={
              q.vertexX !== null && q.vertexY !== null
                ? `Puncak (${fmtNum(q.vertexX)}, ${fmtNum(q.vertexY)})`
                : 'Tidak memiliki titik puncak'
            }
          />
          <Readout label="Himpunan Pertidaksamaan" value={describeInterval()} tone="emerald" />
        </div>
      </div>
    </div>
  );
}
