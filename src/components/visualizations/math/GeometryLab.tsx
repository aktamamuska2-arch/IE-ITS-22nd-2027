import { useState } from 'react';
import { solidGeometryMetrics } from '../../../lib/mathEval';
import { MathSlider, Readout, SegmentedToggle, fmtNum } from './MathVizPrimitives';

type ShapeKind = 'cylinder' | 'cone' | 'sphere' | 'box';

export function GeometryLab() {
  const [shape, setShape] = useState<ShapeKind>('cylinder');
  const [r, setR] = useState(3);
  const [h, setH] = useState(5);
  const [scaleK, setScaleK] = useState(1);

  const scaledR = r * scaleK;
  const scaledH = h * scaleK;
  const base = solidGeometryMetrics(shape, r, h, 4);
  const scaled = solidGeometryMetrics(shape, scaledR, scaledH, 4 * scaleK);

  return (
    <div className="space-y-4">
      <SegmentedToggle
        options={[
          { id: 'cylinder', label: 'Tabung' },
          { id: 'cone', label: 'Kerucut' },
          { id: 'sphere', label: 'Bola' },
          { id: 'box', label: 'Balok (p×l×4)' },
        ]}
        value={shape}
        onChange={setShape}
      />

      <div className="grid gap-3 sm:grid-cols-3">
        <MathSlider
          label={shape === 'box' ? 'Panjang (p)' : 'Jari-jari (r)'}
          value={r}
          min={1}
          max={8}
          step={0.5}
          unit=" cm"
          onChange={setR}
        />
        {shape !== 'sphere' && (
          <MathSlider
            label={shape === 'box' ? 'Lebar (l)' : 'Tinggi (t)'}
            value={h}
            min={1}
            max={10}
            step={0.5}
            unit=" cm"
            onChange={setH}
          />
        )}
        <MathSlider label="Faktor skala (k)" value={scaleK} min={1} max={3} step={0.5} unit="×" onChange={setScaleK} />
      </div>

      <div className="grid gap-4 sm:grid-cols-[200px_1fr] items-center">
        {/* Clean Schematic SVG */}
        <svg viewBox="0 0 180 150" className="w-full max-w-[200px] mx-auto rounded-lg border border-slate-200 bg-slate-50" role="img" aria-label="Skema bangun ruang geometri">
          {shape === 'cylinder' && (
            <>
              <ellipse cx={90} cy={35} rx={30 + r * 3} ry={10} fill="#bfdbfe" stroke="#5B8DEF" strokeWidth={1.8} />
              <path d={`M ${90 - (30 + r * 3)} 35 L ${90 - (30 + r * 3)} ${35 + h * 8} A ${30 + r * 3} 10 0 0 0 ${90 + (30 + r * 3)} ${35 + h * 8} L ${90 + (30 + r * 3)} 35`} fill="#152540" fillOpacity={0.6} stroke="#5B8DEF" strokeWidth={1.8} />
              <text x={90} y={20} textAnchor="middle" fontSize={10} fill="#B3CFFB" fontFamily="monospace">r = {fmtNum(r)} cm</text>
            </>
          )}
          {shape === 'cone' && (
            <>
              <ellipse cx={90} cy={120} rx={26 + r * 3.5} ry={9} fill="#bfdbfe" stroke="#5B8DEF" strokeWidth={1.8} />
              <polygon points={`90,${Math.max(20, 120 - h * 9)} ${90 - (26 + r * 3.5)},120 ${90 + (26 + r * 3.5)},120`} fill="#152540" fillOpacity={0.6} stroke="#5B8DEF" strokeWidth={1.8} />
              <line x1={90} y1={Math.max(20, 120 - h * 9)} x2={90} y2={120} stroke="#4EA875" strokeDasharray="3 3" strokeWidth={1.5} />
              <text x={90} y={142} textAnchor="middle" fontSize={10} fill="#B3CFFB" fontFamily="monospace">s = {fmtNum(base.slantHeight ?? 0)} cm</text>
            </>
          )}
          {shape === 'sphere' && (
            <>
              <circle cx={90} cy={75} r={22 + r * 4} fill="#152540" stroke="#5B8DEF" strokeWidth={2} />
              <ellipse cx={90} cy={75} rx={22 + r * 4} ry={10} fill="none" stroke="#5B8DEF" strokeDasharray="3 3" />
              <line x1={90} y1={75} x2={90 + 22 + r * 4} y2={75} stroke="#EF7676" strokeWidth={2} />
              <text x={90} y={140} textAnchor="middle" fontSize={10} fill="#B3CFFB" fontFamily="monospace">r = {fmtNum(r)} cm</text>
            </>
          )}
          {shape === 'box' && (
            <>
              <rect x={45} y={48} width={50 + r * 4} height={35 + h * 3} fill="#152540" stroke="#5B8DEF" strokeWidth={1.8} />
              <polygon points={`45,48 65,32 ${115 + r * 4},32 ${95 + r * 4},48`} fill="#bfdbfe" stroke="#5B8DEF" strokeWidth={1.5} />
              <polygon points={`${95 + r * 4},48 ${115 + r * 4},32 ${115 + r * 4},${67 + h * 3} ${95 + r * 4},${83 + h * 3}`} fill="#93c5fd" stroke="#5B8DEF" strokeWidth={1.5} />
            </>
          )}
        </svg>

        <div className="grid gap-2.5 sm:grid-cols-2">
          <Readout label="Luas Permukaan Awal" value={`${fmtNum(base.surfaceArea)} cm²`} sub={`Setelah ×${fmtNum(scaleK)}: ${fmtNum(scaled.surfaceArea)} cm² (×k² = ${fmtNum(scaleK * scaleK)}×)`} />
          <Readout label="Volume Awal" value={`${fmtNum(base.volume)} cm³`} sub={`Setelah ×${fmtNum(scaleK)}: ${fmtNum(scaled.volume)} cm³ (×k³ = ${fmtNum(Math.pow(scaleK, 3))}×)`} tone="blue" />
          <Readout
            label="Rumus Inti"
            value={
              shape === 'cylinder'
                ? 'V = πr²t'
                : shape === 'cone'
                ? 'V = ⅓πr²t'
                : shape === 'sphere'
                ? 'V = 4/3 πr³'
                : 'V = p × l × t'
            }
            sub={
              shape === 'cone'
                ? `Garis pelukis s = √(r²+t²) = ${fmtNum(base.slantHeight ?? 0)} cm`
                : shape === 'box'
                ? `Diagonal ruang = ${fmtNum(base.slantHeight ?? 0)} cm`
                : 'Panjang ×k · Luas ×k² · Volume ×k³'
            }
          />
          <Readout
            label="Rasio Skala"
            value={`k = ${fmtNum(scaleK)} · k² = ${fmtNum(scaleK * scaleK)} · k³ = ${fmtNum(Math.pow(scaleK, 3))}`}
            sub="Pola kesebangunan dimensi 1D / 2D / 3D"
            tone="emerald"
          />
        </div>
      </div>
    </div>
  );
}
