import { useState } from 'react';
import { trigMetrics } from '../../../lib/mathEval';
import { CoordinatePlane, MathSlider, Readout, SegmentedToggle, fmtNum } from './MathVizPrimitives';

export function TrigonometryLab() {
  const [angleDeg, setAngleDeg] = useState(45);
  const [amp, setAmp] = useState(1.5);
  const [freq, setFreq] = useState(1);
  const [phaseDeg, setPhaseDeg] = useState(0);
  const [waveFn, setWaveFn] = useState<'sin' | 'cos'>('sin');

  const tm = trigMetrics(angleDeg);
  const phaseRad = (phaseDeg * Math.PI) / 180;
  const evalWave = (deg: number) => {
    const rad = (deg * Math.PI) / 180;
    return amp * (waveFn === 'sin' ? Math.sin(freq * rad + phaseRad) : Math.cos(freq * rad + phaseRad));
  };

  const waveXs = Array.from({ length: 73 }, (_, i) => i * 5);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <SegmentedToggle
          options={[
            { id: 'sin', label: 'y = A sin(Bx + C)' },
            { id: 'cos', label: 'y = A cos(Bx + C)' },
          ]}
          value={waveFn}
          onChange={setWaveFn}
        />
        <div className="font-mono text-xs text-slate-600">
          Periode T = {fmtNum(360 / freq, 0)}° ({fmtNum((2 * Math.PI) / freq, 2)} rad)
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <MathSlider label="Sudut θ" value={angleDeg} min={0} max={360} step={5} unit="°" onChange={setAngleDeg} />
        <MathSlider label="Amplitudo (A)" value={amp} min={0.5} max={2.5} step={0.5} onChange={setAmp} />
        <MathSlider label="Frekuensi (B)" value={freq} min={0.5} max={3} step={0.5} onChange={setFreq} />
        <MathSlider label="Geser fase (C)" value={phaseDeg} min={-90} max={90} step={15} unit="°" onChange={setPhaseDeg} />
      </div>

      <div className="grid gap-4 lg:grid-cols-[200px_1fr]">
        {/* Unit Circle */}
        <svg viewBox="0 0 180 180" className="w-full max-w-[200px] mx-auto rounded-lg border border-slate-200 bg-white" role="img" aria-label="Lingkaran satuan trigonometri">
          <line x1={15} y1={90} x2={165} y2={90} stroke="#CBD5E1" />
          <line x1={90} y1={15} x2={90} y2={165} stroke="#CBD5E1" />
          <circle cx={90} cy={90} r={62} fill="none" stroke="#64748B" strokeWidth={1.5} />
          {/* sin vertical, cos horizontal */}
          <line x1={90} y1={90} x2={90 + tm.cos * 62} y2={90} stroke="#4EA875" strokeWidth={2.5} />
          <line x1={90 + tm.cos * 62} y1={90} x2={90 + tm.cos * 62} y2={90 - tm.sin * 62} stroke="#EF7676" strokeWidth={2.5} />
          <line x1={90} y1={90} x2={90 + tm.cos * 62} y2={90 - tm.sin * 62} stroke="#5B8DEF" strokeWidth={2} />
          <circle cx={90 + tm.cos * 62} cy={90 - tm.sin * 62} r={4.5} fill="#5B8DEF" />
          <text x={90} y={14} textAnchor="middle" fontSize={9} fill="#64748B">90°</text>
          <text x={170} y={93} textAnchor="end" fontSize={9} fill="#64748B">0°</text>
          <text x={90} y={175} textAnchor="middle" fontSize={9} fill="#64748B">270°</text>
          <text x={10} y={93} fontSize={9} fill="#64748B">180°</text>
        </svg>

        {/* Wave Plot */}
        <CoordinatePlane
          xMin={0}
          xMax={360}
          yMin={-3}
          yMax={3}
          xStep={90}
          yStep={1}
          xLabel="θ°"
          yLabel="y"
          height={185}
          ariaLabel="Grafik gelombang sinus dan kosinus"
        >
          {({ tx, ty }) => (
            <>
              <path
                d={waveXs.map((d, i) => `${i === 0 ? 'M' : 'L'} ${tx(d)} ${ty(evalWave(d))}`).join(' ')}
                fill="none"
                stroke="#5B8DEF"
                strokeWidth={2.5}
              />
              <line x1={tx(angleDeg)} y1={ty(-3)} x2={tx(angleDeg)} y2={ty(3)} stroke="#EF7676" strokeDasharray="3 3" />
              <circle cx={tx(angleDeg)} cy={ty(evalWave(angleDeg))} r={4.5} fill="#EF7676" />
            </>
          )}
        </CoordinatePlane>
      </div>

      <div className="grid gap-3 sm:grid-cols-4">
        <Readout label="Sudut Radian" value={`${fmtNum(tm.rad, 2)} rad`} sub={tm.quadrant} />
        <Readout label="sin(θ)" value={fmtNum(tm.sin, 3)} tone="red" />
        <Readout label="cos(θ)" value={fmtNum(tm.cos, 3)} tone="emerald" />
        <Readout label="tan(θ)" value={tm.tan === null ? 'Tak terdefinisi' : fmtNum(tm.tan, 3)} tone="blue" />
      </div>
    </div>
  );
}
