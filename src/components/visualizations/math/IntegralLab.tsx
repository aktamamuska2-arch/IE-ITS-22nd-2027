import { useState } from 'react';
import { exactIntegralQuadratic, riemannSum } from '../../../lib/mathEval';
import {
  CoordinatePlane,
  FormulaStrip,
  MathSlider,
  Readout,
  SegmentedToggle,
  fmtNum,
} from './MathVizPrimitives';

export function IntegralLab() {
  const [n, setN] = useState(8);
  const [upper, setUpper] = useState(3);
  const [rule, setRule] = useState<'left' | 'midpoint' | 'right'>('midpoint');

  // MATCHES the official caption exactly: f(x) = x^2 / 2 + 1
  const fn = (x: number) => 0.5 * x * x + 1;
  const lower = 0;
  const dx = (upper - lower) / n;

  const approx = riemannSum(fn, lower, upper, n, rule);
  const exact = exactIntegralQuadratic(0.5, 0, 1, lower, upper);
  const err = Math.abs(approx - exact);

  const curveXs = Array.from({ length: 81 }, (_, i) => i * 0.05);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <SegmentedToggle
          options={[
            { id: 'left', label: 'Riemann Kiri' },
            { id: 'midpoint', label: 'Riemann Tengah' },
            { id: 'right', label: 'Riemann Kanan' },
          ]}
          value={rule}
          onChange={setRule}
        />
        <FormulaStrip>
          <span>f(x) = ½x² + 1</span>
          <span className="text-[#1D4ED8]">F(x) = x³/6 + x</span>
        </FormulaStrip>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <MathSlider label="Jumlah pias (n)" value={n} min={2} max={40} step={1} onChange={setN} />
        <MathSlider label="Batas atas integral (b)" value={upper} min={1} max={4} step={0.5} onChange={setUpper} />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_230px]">
        <CoordinatePlane
          xMin={0}
          xMax={4.2}
          yMin={0}
          yMax={10}
          xStep={1}
          yStep={2}
          height={230}
          ariaLabel="Aproksimasi jumlah Riemann untuk integral tentu f(x) = x^2/2 + 1"
        >
          {({ tx, ty }) => (
            <>
              {Array.from({ length: n }, (_, i) => {
                const xl = lower + i * dx;
                const sampleX = rule === 'left' ? xl : rule === 'right' ? xl + dx : xl + dx / 2;
                const h = fn(sampleX);
                return (
                  <rect
                    key={i}
                    x={tx(xl)}
                    y={ty(h)}
                    width={Math.max(1, tx(xl + dx) - tx(xl))}
                    height={Math.max(0, ty(0) - ty(h))}
                    fill="#5B8DEF"
                    fillOpacity={0.22}
                    stroke="#5B8DEF"
                    strokeWidth={0.8}
                  />
                );
              })}

              <path
                d={curveXs.map((x, i) => `${i === 0 ? 'M' : 'L'} ${tx(x)} ${ty(fn(x))}`).join(' ')}
                fill="none"
                stroke="#0F172A"
                strokeWidth={2.5}
              />
            </>
          )}
        </CoordinatePlane>

        <div className="space-y-2.5">
          <Readout
            label={`Jumlah Riemann (${rule === 'left' ? 'Kiri' : rule === 'right' ? 'Kanan' : 'Tengah'})`}
            value={fmtNum(approx, 4)}
            sub={`Δx = ${fmtNum(dx, 3)}`}
            tone="blue"
          />
          <Readout
            label="Integral Eksak (FTC)"
            value={fmtNum(exact, 4)}
            sub={`F(${fmtNum(upper, 1)}) − F(0)`}
            tone="emerald"
          />
          <Readout
            label="Selisih (Galat)"
            value={fmtNum(err, 4)}
            sub={n >= 20 ? 'Konvergen sangat dekat!' : 'Perbesar n agar galat mengecil'}
          />
        </div>
      </div>
    </div>
  );
}
