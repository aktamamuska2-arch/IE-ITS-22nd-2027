import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  CoordinatePlane,
  FormulaStrip,
  MathSlider,
  Readout,
  SegmentedToggle,
  fmtNum,
} from './MathVizPrimitives';

export function FunctionLab() {
  const [mode, setMode] = useState<'compose' | 'inverse'>('compose');
  const [xVal, setXVal] = useState(2);
  const [m, setM] = useState(2);
  const [b, setB] = useState(1);

  // f(x) = m*x + b, g(x) = x^2 - 1 (for composition)
  const f = (x: number) => m * x + b;
  const g = (x: number) => x * x - 1;
  const fInv = (y: number) => (Math.abs(m) < 1e-6 ? null : (y - b) / m);

  const gx = g(xVal);
  const fogx = f(gx);
  const fx = f(xVal);
  const gofx = g(fx);

  const xs = Array.from({ length: 121 }, (_, i) => -5 + i * 0.1);
  const invExists = Math.abs(m) > 1e-6;

  return (
    <div className="space-y-4">
      <SegmentedToggle
        options={[
          { id: 'compose', label: 'Komposisi (f∘g vs g∘f)' },
          { id: 'inverse', label: 'Fungsi Invers & Cermin y = x' },
        ]}
        value={mode}
        onChange={setMode}
      />

      <div className="grid gap-3 sm:grid-cols-3">
        <MathSlider label="Input x" value={xVal} min={-4} max={4} step={0.5} onChange={setXVal} />
        <MathSlider label="Gradien f (m)" value={m} min={-3} max={3} step={0.5} onChange={setM} />
        <MathSlider label="Intersep f (b)" value={b} min={-4} max={4} step={0.5} onChange={setB} />
      </div>

      {mode === 'compose' ? (
        <div className="space-y-3">
          {/* Pipeline diagram */}
          <div className="grid gap-2 sm:grid-cols-[1fr_auto_1fr_auto_1fr] items-center rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-center">
            <div className="rounded-lg border border-slate-200 bg-white p-2.5">
              <div className="text-[11px] text-slate-500">Input Awal</div>
              <div className="font-mono text-base font-bold text-slate-900">x = {fmtNum(xVal)}</div>
            </div>
            <ArrowRight className="h-4 w-4 text-slate-500 mx-auto" />
            <div className="rounded-lg border border-blue-200 bg-[#EFF6FF] p-2.5">
              <div className="text-[11px] text-[#1D4ED8]">g(x) = x² − 1</div>
              <div className="font-mono text-base font-bold text-[#1D4ED8]">{fmtNum(gx)}</div>
            </div>
            <ArrowRight className="h-4 w-4 text-slate-500 mx-auto" />
            <div className="rounded-lg border border-emerald-200 bg-[#ECFDF5] p-2.5">
              <div className="text-[11px] text-[#15803D]">f(g(x)) = (f∘g)(x)</div>
              <div className="font-mono text-base font-bold text-[#15803D]">{fmtNum(fogx)}</div>
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-[1fr_230px]">
            <CoordinatePlane
              xMin={-4}
              xMax={4}
              yMin={-6}
              yMax={14}
              xStep={1}
              yStep={4}
              height={220}
              ariaLabel="Perbandingan grafik f bundaran g dan g bundaran f"
            >
              {({ tx, ty }) => {
                const fogPts = xs.filter((x) => x >= -4 && x <= 4 && f(g(x)) >= -6 && f(g(x)) <= 14);
                const gofPts = xs.filter((x) => x >= -4 && x <= 4 && g(f(x)) >= -6 && g(f(x)) <= 14);
                return (
                  <>
                    <path
                      d={fogPts.map((x, i) => `${i === 0 ? 'M' : 'L'} ${tx(x)} ${ty(f(g(x)))}`).join(' ')}
                      fill="none"
                      stroke="#5B8DEF"
                      strokeWidth={2.5}
                    />
                    <path
                      d={gofPts.map((x, i) => `${i === 0 ? 'M' : 'L'} ${tx(x)} ${ty(g(f(x)))}`).join(' ')}
                      fill="none"
                      stroke="#D97706"
                      strokeWidth={2}
                      strokeDasharray="5 3"
                    />
                    {fogx >= -6 && fogx <= 14 && <circle cx={tx(xVal)} cy={ty(fogx)} r={4.5} fill="#5B8DEF" />}
                    {gofx >= -6 && gofx <= 14 && <circle cx={tx(xVal)} cy={ty(gofx)} r={4.5} fill="#B45309" />}
                  </>
                );
              }}
            </CoordinatePlane>

            <div className="space-y-2.5">
              <Readout label="(f ∘ g)(x)" value={fmtNum(fogx)} sub="Kerjakan g dahulu, lalu f" tone="blue" />
              <Readout label="(g ∘ f)(x)" value={fmtNum(gofx)} sub="Kerjakan f dahulu, lalu g" tone="amber" />
              <Readout
                label="Uji Komutatif"
                value={Math.abs(fogx - gofx) < 1e-6 ? 'Sama di x ini' : 'Berbeda (≠)'}
                sub="Umumnya f∘g ≠ g∘f"
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {!invExists && (
            <div className="rounded-lg border border-amber-300 bg-[#FFFBEB] px-3.5 py-2 text-xs text-[#B45309]">
              Saat <strong>m = 0</strong>, fungsi f(x) = {fmtNum(b)} bersifat konstan (bukan bijektif) sehingga <strong>f⁻¹(x) tidak ada</strong>.
            </div>
          )}
          <div className="grid gap-4 lg:grid-cols-[1fr_230px]">
            <CoordinatePlane
              xMin={-5}
              xMax={6}
              yMin={-5}
              yMax={6}
              xStep={1}
              yStep={1}
              height={230}
              ariaLabel="Grafik fungsi linear dan inversnya dicerminkan terhadap garis y = x"
            >
              {({ tx, ty }) => {
                const fPts = xs.map((x) => ({ x, y: f(x) })).filter((p) => p.y >= -5 && p.y <= 6);
                const invPts = invExists
                  ? xs.map((x) => ({ x, y: fInv(x) as number })).filter((p) => p.y >= -5 && p.y <= 6)
                  : [];
                const invVal = fInv(fx);
                return (
                  <>
                    <line x1={tx(-5)} y1={ty(-5)} x2={tx(6)} y2={ty(6)} stroke="#64748B" strokeDasharray="4 4" />
                    <text x={tx(5.2)} y={ty(5.4)} fontSize={9} fill="#64748B">y = x</text>

                    {fPts.length > 1 && (
                      <path
                        d={fPts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${tx(p.x)} ${ty(p.y)}`).join(' ')}
                        fill="none"
                        stroke="#5B8DEF"
                        strokeWidth={2.5}
                      />
                    )}
                    {invPts.length > 1 && (
                      <path
                        d={invPts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${tx(p.x)} ${ty(p.y)}`).join(' ')}
                        fill="none"
                        stroke="#4EA875"
                        strokeWidth={2.5}
                      />
                    )}
                    {invExists && fx >= -5 && fx <= 6 && invVal !== null && invVal >= -5 && invVal <= 6 && (
                      <>
                        <line x1={tx(xVal)} y1={ty(fx)} x2={tx(fx)} y2={ty(invVal)} stroke="#6B7A90" strokeDasharray="2 2" />
                        <circle cx={tx(xVal)} cy={ty(fx)} r={4.5} fill="#5B8DEF" />
                        <circle cx={tx(fx)} cy={ty(invVal)} r={4.5} fill="#4EA875" />
                      </>
                    )}
                  </>
                );
              }}
            </CoordinatePlane>

            <div className="space-y-2.5">
              <Readout label="Fungsi Asal" value={`f(x) = ${fmtNum(m)}x ${b >= 0 ? '+' : '-'} ${fmtNum(Math.abs(b))}`} sub={`f(${fmtNum(xVal)}) = ${fmtNum(fx)}`} tone="blue" />
              <Readout
                label="Fungsi Invers"
                value={invExists ? `f⁻¹(x) = (x ${b >= 0 ? '-' : '+'} ${fmtNum(Math.abs(b))}) / ${fmtNum(m)}` : 'Tidak ada (bukan bijektif)'}
                sub={invExists ? `f⁻¹(${fmtNum(fx)}) = ${fmtNum(fInv(fx) ?? 0)}` : 'Naikkan |m| > 0'}
                tone={invExists ? 'emerald' : 'amber'}
              />
            </div>
          </div>
        </div>
      )}

      <FormulaStrip>
        <span>
          <span className="inline-block w-2.5 h-0.5 bg-blue-700 mr-1.5 align-middle" />
          {mode === 'compose' ? '(f ∘ g)(x)' : 'f(x)'}
        </span>
        <span>
          <span className={`inline-block w-2.5 h-0.5 mr-1.5 align-middle ${mode === 'compose' ? 'bg-amber-600' : 'bg-emerald-600'}`} />
          {mode === 'compose' ? '(g ∘ f)(x)' : 'f⁻¹(x)'}
        </span>
        <span className="text-slate-500">Titik (a, b) pada f ↔ (b, a) pada f⁻¹</span>
      </FormulaStrip>
    </div>
  );
}
