import { useState } from 'react';
import { vectorMetrics } from '../../../lib/mathEval';
import { CoordinatePlane, FormulaStrip, MathSlider, Readout, fmtNum } from './MathVizPrimitives';

export function VectorLab() {
  const [ux, setUx] = useState(4);
  const [uy, setUy] = useState(1);
  const [vx, setVx] = useState(1);
  const [vy, setVy] = useState(3.5);
  const [showProj, setShowProj] = useState(true);

  const m = vectorMetrics([ux, uy], [vx, vy]);

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <MathSlider label="uₓ" value={ux} min={-4} max={5} step={0.5} onChange={setUx} />
        <MathSlider label="uᵧ" value={uy} min={-4} max={5} step={0.5} onChange={setUy} />
        <MathSlider label="vₓ" value={vx} min={-4} max={5} step={0.5} onChange={setVx} />
        <MathSlider label="vᵧ" value={vy} min={-4} max={5} step={0.5} onChange={setVy} />
      </div>

      <label className="inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
        <input
          type="checkbox"
          checked={showProj}
          onChange={(e) => setShowProj(e.target.checked)}
          className="accent-blue-700"
        />
        Tampilkan proyeksi ortogonal u pada v
      </label>

      <div className="grid gap-4 lg:grid-cols-[1fr_230px]">
        <CoordinatePlane
          xMin={-5}
          xMax={6}
          yMin={-5}
          yMax={6}
          xStep={1}
          yStep={1}
          height={235}
          ariaLabel="Diagram penjumlahan vektor u+v, sudut, dan proyeksi ortogonal"
        >
          {({ tx, ty }) => (
            <>
              <defs>
                <marker id="arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#5B8DEF" />
                </marker>
                <marker id="arr-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#4EA875" />
                </marker>
                <marker id="arr-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#B45309" />
                </marker>
              </defs>

              {/* Parallelogram guides for u+v */}
              <line x1={tx(ux)} y1={ty(uy)} x2={tx(m.sum[0])} y2={ty(m.sum[1])} stroke="#CBD5E1" strokeDasharray="3 3" />
              <line x1={tx(vx)} y1={ty(vy)} x2={tx(m.sum[0])} y2={ty(m.sum[1])} stroke="#CBD5E1" strokeDasharray="3 3" />

              {/* Projection guide */}
              {showProj && m.magV > 0.1 && (
                <>
                  <line
                    x1={tx(ux)}
                    y1={ty(uy)}
                    x2={tx(m.projVector[0])}
                    y2={ty(m.projVector[1])}
                    stroke="#7c3aed"
                    strokeDasharray="3 2"
                    strokeWidth={1.5}
                  />
                  <circle cx={tx(m.projVector[0])} cy={ty(m.projVector[1])} r={3.5} fill="#7c3aed" />
                </>
              )}

              {/* Vectors */}
              <line x1={tx(0)} y1={ty(0)} x2={tx(ux)} y2={ty(uy)} stroke="#5B8DEF" strokeWidth={2.5} markerEnd="url(#arr-blue)" />
              <line x1={tx(0)} y1={ty(0)} x2={tx(vx)} y2={ty(vy)} stroke="#4EA875" strokeWidth={2.5} markerEnd="url(#arr-emerald)" />
              <line x1={tx(0)} y1={ty(0)} x2={tx(m.sum[0])} y2={ty(m.sum[1])} stroke="#D97706" strokeWidth={2} strokeDasharray="5 3" markerEnd="url(#arr-amber)" />

              <text x={tx(ux) + 5} y={ty(uy) - 5} fontSize={10} fill="#5B8DEF" fontWeight={700}>u</text>
              <text x={tx(vx) + 5} y={ty(vy) - 5} fontSize={10} fill="#4EA875" fontWeight={700}>v</text>
              <text x={tx(m.sum[0]) + 5} y={ty(m.sum[1]) - 5} fontSize={10} fill="#B45309" fontWeight={700}>u+v</text>
            </>
          )}
        </CoordinatePlane>

        <div className="space-y-2.5">
          <Readout
            label="Dot Product (u · v)"
            value={fmtNum(m.dot)}
            sub={Math.abs(m.dot) < 0.05 ? 'Tegak lurus (ortogonal)!' : m.dot > 0 ? 'Sudut lancip' : 'Sudut tumpul'}
            tone={Math.abs(m.dot) < 0.05 ? 'emerald' : 'blue'}
          />
          <Readout label="Sudut Antar Vektor (θ)" value={`${fmtNum(m.angleDeg, 1)}°`} sub={`${fmtNum(m.angleRad, 2)} radian`} />
          <Readout
            label="Proyeksi Skalar u pada v"
            value={fmtNum(m.projScalar)}
            sub={`|u| = ${fmtNum(m.magU)} · |v| = ${fmtNum(m.magV)}`}
          />
        </div>
      </div>

      <FormulaStrip>
        <span>u + v = ({fmtNum(m.sum[0])}, {fmtNum(m.sum[1])})</span>
        <span>u − v = ({fmtNum(m.diff[0])}, {fmtNum(m.diff[1])})</span>
        <span className="text-purple-700">proj_v(u) = ({fmtNum(m.projVector[0])}, {fmtNum(m.projVector[1])})</span>
      </FormulaStrip>
    </div>
  );
}
