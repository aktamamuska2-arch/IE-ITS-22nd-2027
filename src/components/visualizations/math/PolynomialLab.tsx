import { useState } from 'react';
import { evalPoly, syntheticDivideCubic } from '../../../lib/mathEval';
import { CoordinatePlane, FormulaStrip, MathSlider, Readout, fmtNum } from './MathVizPrimitives';

export function PolynomialLab() {
  const [a, setA] = useState(1);
  const [b, setB] = useState(-3);
  const [c, setC] = useState(0);
  const [d, setD] = useState(4);
  const [testK, setTestK] = useState(2);

  const f = (x: number) => evalPoly({ a, b, c, d }, x);
  const horner = syntheticDivideCubic({ a, b, c, d }, testK);
  const isFactor = Math.abs(horner.remainder) < 1e-4;

  const samples = Array.from({ length: 121 }, (_, i) => -3 + i * 0.06);
  const pts = samples.map((x) => ({ x, y: f(x) })).filter((p) => p.y >= -12 && p.y <= 14);

  const endBehavior =
    Math.abs(a) < 1e-6
      ? 'Derajat ≤ 2 (bukan kubik)'
      : a > 0
      ? 'x → −∞: −∞ | x → +∞: +∞'
      : 'x → −∞: +∞ | x → +∞: −∞';

  return (
    <div className="space-y-4">
      <FormulaStrip>
        <span>
          P(x) = {fmtNum(a, 1)}x³ {b >= 0 ? '+' : '-'} {fmtNum(Math.abs(b), 1)}x² {c >= 0 ? '+' : '-'} {fmtNum(Math.abs(c), 1)}x {d >= 0 ? '+' : '-'} {fmtNum(Math.abs(d), 1)}
        </span>
        <span className="text-slate-500">{endBehavior}</span>
      </FormulaStrip>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <MathSlider label="a (x³)" value={a} min={-2} max={2} step={0.5} onChange={setA} />
        <MathSlider label="b (x²)" value={b} min={-5} max={5} step={0.5} onChange={setB} />
        <MathSlider label="c (x)" value={c} min={-6} max={6} step={0.5} onChange={setC} />
        <MathSlider label="d (konst)" value={d} min={-6} max={6} step={0.5} onChange={setD} />
        <MathSlider label="Uji faktor k" value={testK} min={-3} max={4} step={0.5} onChange={setTestK} />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_240px]">
        <CoordinatePlane
          xMin={-3}
          xMax={4.2}
          yMin={-10}
          yMax={12}
          xStep={1}
          yStep={4}
          height={230}
          ariaLabel="Grafik polinomial kubik dan uji teorema sisa"
        >
          {({ tx, ty }) => (
            <>
              <path
                d={pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${tx(p.x)} ${ty(p.y)}`).join(' ')}
                fill="none"
                stroke="#5B8DEF"
                strokeWidth={2.5}
              />
              {testK >= -3 && testK <= 4.2 && horner.remainder >= -10 && horner.remainder <= 12 && (
                <>
                  <line x1={tx(testK)} y1={ty(0)} x2={tx(testK)} y2={ty(horner.remainder)} stroke={isFactor ? '#059669' : '#D97706'} strokeDasharray="3 3" />
                  <circle cx={tx(testK)} cy={ty(horner.remainder)} r={5} fill={isFactor ? '#059669' : '#D97706'} />
                </>
              )}
            </>
          )}
        </CoordinatePlane>

        <div className="space-y-2.5">
          <Readout
            label={`Teorema Sisa P(${fmtNum(testK, 1)})`}
            value={`Sisa = ${fmtNum(horner.remainder)}`}
            sub={
              isFactor
                ? `(x ${testK >= 0 ? '-' : '+'} ${fmtNum(Math.abs(testK), 1)}) adalah FAKTOR!`
                : 'Bukan faktor karena sisa ≠ 0'
            }
            tone={isFactor ? 'emerald' : 'amber'}
          />
          <Readout
            label="Hasil Bagi (Horner)"
            value={`${fmtNum(horner.quotient[0], 1)}x² ${horner.quotient[1] >= 0 ? '+' : '-'} ${fmtNum(Math.abs(horner.quotient[1]), 1)}x ${horner.quotient[2] >= 0 ? '+' : '-'} ${fmtNum(Math.abs(horner.quotient[2]), 1)}`}
            sub="P(x) = (x − k)·H(x) + S"
          />
          <Readout
            label="Perilaku Ujung (End Behavior)"
            value={Math.abs(a) < 1e-6 ? 'Bukan kubik' : a > 0 ? 'Turun-Naik' : 'Naik-Turun'}
            sub="Ditentukan tanda koefisien utama a"
          />
        </div>
      </div>
    </div>
  );
}
