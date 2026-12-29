import { useState } from 'react';
import { CoordinatePlane, MathSlider, Readout, SegmentedToggle, fmtNum } from './MathVizPrimitives';

type LimitMode = 'hole' | 'jump' | 'continuous';

export function LimitLab() {
  const [mode, setMode] = useState<LimitMode>('hole');
  const [xProbe, setXProbe] = useState(1.7);

  const c = 2;
  const evalFn = (x: number): number | null => {
    if (mode === 'hole') {
      if (Math.abs(x - c) < 1e-4) return null;
      return (x * x - 4) / (x - 2);
    }
    if (mode === 'jump') {
      return x < c ? x + 1 : x + 3;
    }
    return x + 2;
  };

  const yAtProbe = evalFn(xProbe);
  const leftLim = mode === 'jump' ? 3 : 4;
  const rightLim = mode === 'jump' ? 5 : 4;
  const exists = leftLim === rightLim;
  const fnValAtC = mode === 'hole' ? null : mode === 'jump' ? 5 : 4;

  const deltas = [0.5, 0.1, 0.01];

  return (
    <div className="space-y-4">
      <SegmentedToggle
        options={[
          { id: 'hole', label: 'Lubang (0/0)' },
          { id: 'jump', label: 'Lompatan (Limit ≠)' },
          { id: 'continuous', label: 'Kontinu' },
        ]}
        value={mode}
        onChange={setMode}
      />

      <MathSlider label="Geser titik pendekatan (x)" value={xProbe} min={0.4} max={3.6} step={0.1} onChange={setXProbe} />

      <div className="grid gap-4 lg:grid-cols-[1fr_240px]">
        <CoordinatePlane
          xMin={0}
          xMax={4.5}
          yMin={0}
          yMax={8}
          xStep={1}
          yStep={2}
          height={225}
          ariaLabel="Grafik pendekatan limit kiri dan kanan"
        >
          {({ tx, ty }) => (
            <>
              <line x1={tx(c)} y1={ty(0)} x2={tx(c)} y2={ty(8)} stroke="#64748B" strokeDasharray="3 3" />

              {mode === 'jump' ? (
                <>
                  <line x1={tx(0)} y1={ty(1)} x2={tx(c)} y2={ty(3)} stroke="#5B8DEF" strokeWidth={2.5} />
                  <line x1={tx(c)} y1={ty(5)} x2={tx(4.5)} y2={ty(7.5)} stroke="#5B8DEF" strokeWidth={2.5} />
                  <circle cx={tx(c)} cy={ty(3)} r={4.5} fill="#FFFFFF" stroke="#5B8DEF" strokeWidth={2} />
                  <circle cx={tx(c)} cy={ty(5)} r={4.5} fill="#5B8DEF" />
                </>
              ) : (
                <>
                  <line x1={tx(0)} y1={ty(2)} x2={tx(4.5)} y2={ty(6.5)} stroke="#5B8DEF" strokeWidth={2.5} />
                  {mode === 'hole' ? (
                    <circle cx={tx(c)} cy={ty(4)} r={5} fill="#FFFFFF" stroke="#EF7676" strokeWidth={2} />
                  ) : (
                    <circle cx={tx(c)} cy={ty(4)} r={4.5} fill="#4EA875" />
                  )}
                </>
              )}

              {/* Probe point */}
              {yAtProbe !== null && (
                <>
                  <line x1={tx(xProbe)} y1={ty(0)} x2={tx(xProbe)} y2={ty(yAtProbe)} stroke="#D97706" strokeDasharray="3 3" />
                  <line x1={tx(0)} y1={ty(yAtProbe)} x2={tx(xProbe)} y2={ty(yAtProbe)} stroke="#D97706" strokeDasharray="3 3" />
                  <circle cx={tx(xProbe)} cy={ty(yAtProbe)} r={4.5} fill="#B45309" />
                </>
              )}
            </>
          )}
        </CoordinatePlane>

        <div className="space-y-2.5">
          <Readout
            label="Limit Kiri vs Kanan"
            value={`${leftLim} vs ${rightLim}`}
            sub={exists ? 'Limit ada karena kiri = kanan' : 'Limit tidak ada (lompatan)'}
            tone={exists ? 'emerald' : 'amber'}
          />
          <Readout
            label="Nilai Fungsi f(2)"
            value={fnValAtC === null ? 'Tidak terdefinisi (0/0)' : fmtNum(fnValAtC, 0)}
            sub={
              mode === 'hole'
                ? 'Limit tetap 4 walau f(2) kosong!'
                : mode === 'jump'
                ? 'f(2) ada, namun limit tidak ada'
                : 'Kontinu: limit = f(2) = 4'
            }
          />
          <Readout
            label={`Pada x = ${fmtNum(xProbe, 1)}`}
            value={yAtProbe === null ? 'Lubang (0/0)' : `f(x) = ${fmtNum(yAtProbe)}`}
          />
        </div>
      </div>

      {/* Numeric Approach Table */}
      <div className="overflow-x-auto rounded-lg border border-slate-200">
        <table className="w-full text-xs text-left font-mono">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="px-3 py-2 font-sans font-semibold">Pendekatan</th>
              {deltas.map((d) => (
                <th key={`l-${d}`} className="px-3 py-2">x = {(c - d).toFixed(2)}</th>
              ))}
              <th className="px-3 py-2 text-[#1D4ED8]">x → 2</th>
              {[...deltas].reverse().map((d) => (
                <th key={`r-${d}`} className="px-3 py-2">x = {(c + d).toFixed(2)}</th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-200">
            <tr>
              <td className="px-3 py-2 font-sans text-slate-600">f(x)</td>
              {deltas.map((d) => (
                <td key={`vl-${d}`} className="px-3 py-2">{fmtNum(evalFn(c - d) ?? 0)}</td>
              ))}
              <td className="px-3 py-2 font-semibold text-[#1D4ED8]">{exists ? '4' : '—'}</td>
              {[...deltas].reverse().map((d) => (
                <td key={`vr-${d}`} className="px-3 py-2">{fmtNum(evalFn(c + d) ?? 0)}</td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
