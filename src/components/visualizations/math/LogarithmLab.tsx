import { useState } from 'react';
import { evalLogBase } from '../../../lib/mathEval';
import { CoordinatePlane, FormulaStrip, MathSlider, Readout, fmtNum } from './MathVizPrimitives';

export function LogarithmLab() {
  const [base, setBase] = useState(2);
  const [argX, setArgX] = useState(4);

  const isInvalidBase = Math.abs(base - 1) < 0.05;
  const logVal = isInvalidBase ? null : evalLogBase(argX, base);
  const expPoints = !isInvalidBase
    ? Array.from({ length: 81 }, (_, i) => -3 + i * 0.1)
        .map((x) => ({ x, y: Math.pow(base, x) }))
        .filter((p) => p.y <= 9 && p.y >= -3)
    : [];
  const logPoints = !isInvalidBase
    ? Array.from({ length: 85 }, (_, i) => 0.12 + i * 0.1)
        .map((x) => ({ x, y: evalLogBase(x, base) ?? 0 }))
        .filter((p) => p.y <= 9 && p.y >= -4)
    : [];

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <MathSlider label="Basis (b)" value={base} min={0.4} max={4} step={0.1} onChange={setBase} />
        <MathSlider label="Numerus (x > 0)" value={argX} min={0.25} max={8} step={0.25} onChange={setArgX} />
      </div>

      {isInvalidBase && (
        <div className="rounded-lg border border-amber-300 bg-[#FFFBEB] px-3.5 py-2 text-xs text-[#B45309]">
          Basis <strong>b = 1</strong> tidak diizinkan dalam logaritma karena 1ʸ selalu bernilai 1 sehingga tidak membentuk fungsi invers.
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-[1fr_230px]">
        <CoordinatePlane
          xMin={-3}
          xMax={8}
          yMin={-3}
          yMax={8}
          xStep={1}
          yStep={1}
          height={230}
          ariaLabel="Grafik fungsi eksponen dan logaritma sebagai pencerminan terhadap y = x"
        >
          {({ tx, ty }) => (
            <>
              {/* Mirror line y = x */}
              <line x1={tx(-3)} y1={ty(-3)} x2={tx(8)} y2={ty(8)} stroke="#64748B" strokeDasharray="4 4" strokeWidth={1.2} />
              <text x={tx(6.9)} y={ty(7.3)} fontSize={9} fill="#64748B">y = x</text>

              {/* Asymptote x = 0 highlighted */}
              <line x1={tx(0)} y1={ty(-3)} x2={tx(0)} y2={ty(8)} stroke="#38A39B" strokeWidth={1} strokeDasharray="2 3" />

              {expPoints.length > 1 && (
                <path
                  d={expPoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${tx(p.x)} ${ty(p.y)}`).join(' ')}
                  fill="none"
                  stroke="#D97706"
                  strokeWidth={2}
                />
              )}
              {logPoints.length > 1 && (
                <path
                  d={logPoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${tx(p.x)} ${ty(p.y)}`).join(' ')}
                  fill="none"
                  stroke="#5B8DEF"
                  strokeWidth={2.5}
                />
              )}

              {/* Current point and reflection */}
              {logVal !== null && logVal >= -3 && logVal <= 8 && (
                <>
                  <line x1={tx(argX)} y1={ty(logVal)} x2={tx(logVal)} y2={ty(argX)} stroke="#6B7A90" strokeDasharray="2 2" strokeWidth={1} />
                  <circle cx={tx(argX)} cy={ty(logVal)} r={4.5} fill="#5B8DEF" />
                  <circle cx={tx(logVal)} cy={ty(argX)} r={4} fill="#B45309" />
                </>
              )}
            </>
          )}
        </CoordinatePlane>

        <div className="space-y-2.5">
          <Readout
            label={`Nilai logaritma`}
            value={logVal !== null ? `${fmtNum(base, 1)}log(${fmtNum(argX)}) = ${fmtNum(logVal)}` : 'Tidak terdefinisi'}
            sub={logVal !== null ? `Artinya ${fmtNum(base, 1)}^(${fmtNum(logVal)}) = ${fmtNum(argX)}` : 'Basis tidak boleh = 1'}
            tone={isInvalidBase ? 'amber' : 'blue'}
          />
          <Readout
            label="Ubah Basis (Change of Base)"
            value={logVal !== null ? `ln(${fmtNum(argX)}) / ln(${fmtNum(base, 1)}) = ${fmtNum(logVal)}` : '—'}
            sub={`ln(${fmtNum(argX)}) ≈ ${fmtNum(Math.log(argX))}`}
          />
          <Readout
            label="Domain & Asimtot"
            value="x > 0 · Asimtot x = 0"
            sub={base < 1 ? '0 < b < 1 → kurva menurun' : 'b > 1 → kurva menanjak'}
          />
        </div>
      </div>

      <FormulaStrip>
        <span>
          <span className="inline-block w-2.5 h-0.5 bg-blue-700 mr-1.5 align-middle" />
          y = ᵇlog(x)
        </span>
        <span>
          <span className="inline-block w-2.5 h-0.5 bg-amber-600 mr-1.5 align-middle" />
          y = bˣ (invers)
        </span>
        <span className="text-slate-500">Domain numerus: x &gt; 0 · Basis: b &gt; 0, b ≠ 1</span>
      </FormulaStrip>
    </div>
  );
}
