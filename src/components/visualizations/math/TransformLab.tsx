import { useState } from 'react';
import { transformPoint2D } from '../../../lib/mathEval';
import {
  CoordinatePlane,
  FormulaStrip,
  MathSlider,
  Readout,
  SegmentedToggle,
  fmtNum,
} from './MathVizPrimitives';

type TMode = 'translate' | 'reflect_x' | 'reflect_y' | 'reflect_yx' | 'rotate_angle' | 'dilate';

const BASE_TRIANGLE: [number, number][] = [
  [1, 1],
  [3, 1],
  [1.5, 3],
];

export function TransformLab() {
  const [mode, setMode] = useState<TMode>('translate');
  const [dx, setDx] = useState(-3);
  const [dy, setDy] = useState(1);
  const [angleDeg, setAngleDeg] = useState(90);
  const [k, setK] = useState(1.5);

  const mapped = BASE_TRIANGLE.map((p) =>
    transformPoint2D(p, mode, { dx, dy, angleDeg, k })
  );

  const ruleText = {
    translate: `(x, y) → (x ${dx >= 0 ? '+' : '−'} ${fmtNum(Math.abs(dx), 1)}, y ${dy >= 0 ? '+' : '−'} ${fmtNum(Math.abs(dy), 1)})`,
    reflect_x: '(x, y) → (x, −y)  |  Matriks [[1,0],[0,−1]]',
    reflect_y: '(x, y) → (−x, y)  |  Matriks [[−1,0],[0,1]]',
    reflect_yx: '(x, y) → (y, x)   |  Matriks [[0,1],[1,0]]',
    rotate_angle: `(x, y) → Rotasi ${angleDeg}° CCW pusat (0,0)`,
    dilate: `(x, y) → (${fmtNum(k, 1)}x, ${fmtNum(k, 1)}y)  |  Luas × ${fmtNum(k * k, 2)}`,
  }[mode];

  const areaScale = mode === 'dilate' ? k * k : 1;

  return (
    <div className="space-y-4">
      <SegmentedToggle
        options={[
          { id: 'translate', label: 'Translasi' },
          { id: 'reflect_x', label: 'Refleksi Sumbu-x' },
          { id: 'reflect_y', label: 'Refleksi Sumbu-y' },
          { id: 'reflect_yx', label: 'Refleksi y = x' },
          { id: 'rotate_angle', label: 'Rotasi θ°' },
          { id: 'dilate', label: 'Dilatasi (k)' },
        ]}
        value={mode}
        onChange={setMode}
      />

      {mode === 'translate' && (
        <div className="grid gap-3 sm:grid-cols-2">
          <MathSlider label="Geser horizontal (Δx)" value={dx} min={-5} max={2.5} step={0.5} onChange={setDx} />
          <MathSlider label="Geser vertikal (Δy)" value={dy} min={-5} max={2.5} step={0.5} onChange={setDy} />
        </div>
      )}
      {mode === 'rotate_angle' && (
        <MathSlider label="Sudut rotasi CCW (θ)" value={angleDeg} min={-180} max={270} step={15} unit="°" onChange={setAngleDeg} />
      )}
      {mode === 'dilate' && (
        <MathSlider label="Faktor skala (k)" value={k} min={-1.5} max={1.8} step={0.1} onChange={setK} />
      )}

      <div className="grid gap-4 lg:grid-cols-[1fr_230px]">
        <CoordinatePlane
          xMin={-5.5}
          xMax={5.5}
          yMin={-5.5}
          yMax={5.5}
          xStep={1}
          yStep={1}
          height={240}
          ariaLabel="Transformasi segitiga pada bidang Kartesius"
        >
          {({ tx, ty }) => (
            <>
              {mode === 'reflect_yx' && (
                <line x1={tx(-5.5)} y1={ty(-5.5)} x2={tx(5.5)} y2={ty(5.5)} stroke="#64748B" strokeDasharray="4 4" />
              )}
              <polygon
                points={BASE_TRIANGLE.map(([x, y]) => `${tx(x)},${ty(y)}`).join(' ')}
                fill="#94a3b8"
                fillOpacity={0.22}
                stroke="#6B7A90"
                strokeDasharray="4 3"
              />
              <polygon
                points={mapped.map(([x, y]) => `${tx(x)},${ty(y)}`).join(' ')}
                fill="#5B8DEF"
                fillOpacity={0.22}
                stroke="#5B8DEF"
                strokeWidth={2.2}
              />
              {BASE_TRIANGLE.map(([x, y], i) => (
                <circle key={`o-${i}`} cx={tx(x)} cy={ty(y)} r={3} fill="#64748B" />
              ))}
              {mapped.map(([x, y], i) => (
                <circle key={`m-${i}`} cx={tx(x)} cy={ty(y)} r={3.5} fill="#5B8DEF" />
              ))}
            </>
          )}
        </CoordinatePlane>

        <div className="space-y-2.5">
          <Readout label="Koordinat Titik A(1, 1)" value={`A′(${fmtNum(mapped[0][0])}, ${fmtNum(mapped[0][1])})`} tone="blue" />
          <Readout label="Koordinat Titik B(3, 1)" value={`B′(${fmtNum(mapped[1][0])}, ${fmtNum(mapped[1][1])})`} />
          <Readout
            label="Faktor Skala Luas"
            value={`×${fmtNum(areaScale, 2)}`}
            sub={mode === 'dilate' ? 'Luas bayangan = k² × luas awal' : 'Isometri: luas & bentuk tetap'}
            tone={mode === 'dilate' ? 'emerald' : 'neutral'}
          />
        </div>
      </div>

      <FormulaStrip>
        <span>{ruleText}</span>
      </FormulaStrip>
    </div>
  );
}
