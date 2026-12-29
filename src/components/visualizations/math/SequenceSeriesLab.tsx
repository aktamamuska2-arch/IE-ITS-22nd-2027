import { useState } from 'react';
import {
  arithmeticSum,
  arithmeticTerm,
  geometricInfiniteSum,
  geometricSum,
  geometricTerm,
} from '../../../lib/mathEval';
import { MathSlider, Readout, SegmentedToggle, fmtNum } from './MathVizPrimitives';

export function SequenceSeriesLab() {
  const [kind, setKind] = useState<'arithmetic' | 'geometric'>('arithmetic');
  const [firstTerm, setFirstTerm] = useState(2);
  const [stepOrRatio, setStepOrRatio] = useState(3);
  const [n, setN] = useState(6);

  const terms = Array.from({ length: n }, (_, i) => {
    const idx = i + 1;
    return kind === 'arithmetic'
      ? arithmeticTerm(firstTerm, stepOrRatio, idx)
      : geometricTerm(firstTerm, stepOrRatio, idx);
  });

  const partialSum =
    kind === 'arithmetic'
      ? arithmeticSum(firstTerm, stepOrRatio, n)
      : geometricSum(firstTerm, stepOrRatio, n);
  const infSum = kind === 'geometric' ? geometricInfiniteSum(firstTerm, stepOrRatio) : null;
  const maxAbs = Math.max(1, ...terms.map((t) => Math.abs(t)));

  return (
    <div className="space-y-4">
      <SegmentedToggle
        options={[
          { id: 'arithmetic', label: 'Aritmetika (beda d)' },
          { id: 'geometric', label: 'Geometri (rasio r)' },
        ]}
        value={kind}
        onChange={(next) => {
          setKind(next);
          if (next === 'geometric' && Math.abs(stepOrRatio) > 2) setStepOrRatio(0.5);
          if (next === 'arithmetic' && Math.abs(stepOrRatio) < 1) setStepOrRatio(3);
        }}
      />

      <div className="grid gap-3 sm:grid-cols-3">
        <MathSlider
          label="Suku pertama (a)"
          value={firstTerm}
          min={-6}
          max={20}
          step={1}
          onChange={setFirstTerm}
        />
        {kind === 'arithmetic' ? (
          <MathSlider label="Beda (d)" value={stepOrRatio} min={-5} max={8} step={0.5} onChange={setStepOrRatio} />
        ) : (
          <MathSlider label="Rasio (r)" value={stepOrRatio} min={-1.5} max={1.8} step={0.1} onChange={setStepOrRatio} />
        )}
        <MathSlider label="Jumlah suku (n)" value={n} min={2} max={10} step={1} onChange={setN} />
      </div>

      {/* Bar chart with negative value support */}
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex items-center justify-between text-[11px] text-slate-500 mb-3">
          <span>Visualisasi suku U₁ hingga U{n}</span>
          <span className="font-mono">Skala maks: ±{fmtNum(maxAbs, 1)}</span>
        </div>
        <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
          {terms.map((val, idx) => {
            const pct = Math.min(100, (Math.abs(val) / maxAbs) * 100);
            const neg = val < 0;
            return (
              <div key={idx} className="flex flex-col items-center gap-1">
                <span className="font-mono text-[10px] text-slate-700 tabular-nums">{fmtNum(val, 1)}</span>
                <div className="h-28 w-full flex flex-col justify-center bg-slate-50 rounded px-1">
                  <div className="h-1/2 flex items-end justify-center">
                    {!neg && (
                      <div
                        className="w-full max-w-[32px] rounded-t bg-blue-600 transition-all"
                        style={{ height: `${Math.max(pct, 4)}%` }}
                      />
                    )}
                  </div>
                  <div className="h-px w-full bg-[#2C3748]" />
                  <div className="h-1/2 flex items-start justify-center">
                    {neg && (
                      <div
                        className="w-full max-w-[32px] rounded-b bg-amber-600 transition-all"
                        style={{ height: `${Math.max(pct, 4)}%` }}
                      />
                    )}
                  </div>
                </div>
                <span className="text-[10px] font-mono text-slate-500">U{idx + 1}</span>
              </div>
            );
          })}
        </div>
      </div>

      {kind === 'geometric' && Math.abs(stepOrRatio) >= 1 && (
        <div className="rounded-lg border border-amber-300 bg-[#FFFBEB] px-3.5 py-2 text-xs text-[#B45309]">
          Karena <strong>|r| = {fmtNum(Math.abs(stepOrRatio), 1)} ≥ 1</strong>, deret geometri ini <strong>divergen</strong> sehingga jumlah tak hingga S∞ tidak konvergen ke satu bilangan.
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-3">
        <Readout
          label={`Suku ke-${n} (U${n})`}
          value={fmtNum(terms[terms.length - 1])}
          sub={kind === 'arithmetic' ? 'Uₙ = a + (n − 1)d' : 'Uₙ = a · rⁿ⁻¹'}
        />
        <Readout
          label={`Jumlah ${n} suku (S${n})`}
          value={fmtNum(partialSum)}
          sub={kind === 'arithmetic' ? 'Sₙ = (n/2)(2a + (n−1)d)' : 'Sₙ = a(1−rⁿ)/(1−r)'}
          tone="blue"
        />
        <Readout
          label="Konvergensi Tak Hingga (S∞)"
          value={
            kind === 'arithmetic'
              ? 'Tidak ada (linear)'
              : infSum !== null
              ? fmtNum(infSum)
              : 'Divergen (|r| ≥ 1)'
          }
          sub={kind === 'geometric' && infSum !== null ? 'S∞ = a / (1 − r)' : 'Syarat konvergen: |r| < 1'}
          tone={infSum !== null ? 'emerald' : 'neutral'}
        />
      </div>
    </div>
  );
}
