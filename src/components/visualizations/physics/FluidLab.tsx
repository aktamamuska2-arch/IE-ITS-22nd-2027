import { useEffect, useState } from 'react';
import {
  archimedesBuoyancy,
  bernoulliContinuity,
  hydrostaticPressure,
  pascalHydraulic,
} from '../../../lib/statsPhysicsEval';

type Mode = 'pascal' | 'archimedes' | 'bernoulli';

export function FluidLab({ initialMode }: { initialMode?: string }) {
  const resolveMode = (m?: string): Mode =>
    m === 'archimedes' || m === 'bernoulli' ? m : 'pascal';

  const [mode, setMode] = useState<Mode>(() => resolveMode(initialMode));
  useEffect(() => {
    setMode(resolveMode(initialMode));
  }, [initialMode]);

  // Hydrostatic & Pascal
  const [depthM, setDepthM] = useState(10);
  const [f1N, setF1N] = useState(100);
  const [diamRatio, setDiamRatio] = useState(3);

  // Archimedes
  const [rhoObj, setRhoObj] = useState(750);
  const [rhoFluid, setRhoFluid] = useState(1000);
  const [volM3, setVolM3] = useState(0.02);

  // Bernoulli & Continuity
  const [d1M, setD1M] = useState(0.2);
  const [d2M, setD2M] = useState(0.1);
  const [v1Ms, setV1Ms] = useState(2);
  const [p1KPa, setP1KPa] = useState(150);
  const [deltaH, setDeltaH] = useState(0);

  const hydro = hydrostaticPressure(100000, 1000, depthM, 10);
  const pascal = pascalHydraulic(f1N, 1, diamRatio * diamRatio);
  const arch = archimedesBuoyancy(rhoObj, volM3, rhoFluid, 10);
  const bern = bernoulliContinuity({
    d1M,
    d2M,
    v1Ms,
    p1Pa: p1KPa * 1000,
    h1M: 0,
    h2M: deltaH,
    rhoKgM3: 1000,
    g: 10,
  });

  const deltaP = bern.p2Pa - p1KPa * 1000;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-200 pb-3">
        {[
          { id: 'pascal' as const, label: 'Hidrostatis & Hukum Pascal' },
          { id: 'archimedes' as const, label: 'Archimedes (Fraksi Terendam)' },
          { id: 'bernoulli' as const, label: 'Kontinuitas & Bernoulli (ΔP)' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setMode(t.id)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              mode === t.id
                ? 'bg-[#0D9488] text-white'
                : 'bg-slate-50 text-slate-600 hover:text-slate-900 border border-slate-200'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {mode === 'pascal' && (
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3 text-xs">
            <div className="font-semibold text-slate-900">Tekanan Hidrostatis & Penguatan Hidrolik</div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-slate-500">Tekanan Gauge (ρgh)</div>
                <div className="mt-1 font-mono text-sm font-semibold text-[#0F766E]">
                  {(hydro.gaugePressurePa / 1000).toFixed(1)} kPa
                </div>
                <div className="mt-1 text-[11px] text-slate-500">Mutlak: {(hydro.absolutePressurePa / 1000).toFixed(1)} kPa</div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-slate-500">Gaya Keluaran F₂</div>
                <div className="mt-1 font-mono text-sm font-semibold text-[#B45309]">
                  {pascal.force2N.toFixed(0)} N
                </div>
                <div className="mt-1 text-[11px] text-slate-500">Penguatan (d₂/d₁)² = {pascal.mechanicalAdvantage.toFixed(1)}×</div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3 text-xs">
            <label className="block space-y-1">
              <span className="text-slate-600">Kedalaman Air h: <strong className="font-mono text-slate-900">{depthM} m</strong></span>
              <input type="range" min={1} max={25} step={1} value={depthM} onChange={(e) => setDepthM(Number(e.target.value))} className="w-full accent-[#38A39B]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Gaya Tekan F₁: <strong className="font-mono text-slate-900">{f1N} N</strong></span>
              <input type="range" min={20} max={300} step={20} value={f1N} onChange={(e) => setF1N(Number(e.target.value))} className="w-full accent-[#D49A4F]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Rasio Diameter d₂ / d₁: <strong className="font-mono text-slate-900">{diamRatio}×</strong></span>
              <input type="range" min={1} max={5} step={0.5} value={diamRatio} onChange={(e) => setDiamRatio(Number(e.target.value))} className="w-full accent-[#D49A4F]" />
            </label>
          </div>
        </div>
      )}

      {mode === 'archimedes' && (
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 flex flex-col sm:flex-row items-center gap-6">
            <div className="relative w-36 h-40 rounded-lg border-2 border-slate-300 bg-[#F8FAFC] overflow-hidden shrink-0">
              <div className="absolute bottom-0 inset-x-0 h-28 bg-teal-700/50 border-t border-[#38A39B]" />
              {/* Block positioned based on submergedFraction */}
              <div
                className="absolute left-1/2 -translate-x-1/2 w-16 h-16 rounded border-2 border-[#E5B567] bg-[#8A5A24]/60 flex items-center justify-center font-mono text-[11px] font-semibold text-[#B45309] transition-all"
                style={{
                  bottom:
                    arch.state === 'sink'
                      ? '4px'
                      : `${112 - arch.submergedFraction * 64}px`,
                }}
              >
                {(arch.submergedFraction * 100).toFixed(0)}%
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 w-full text-xs">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-slate-500">Status Benda</div>
                <div className={`mt-1 font-semibold ${arch.state === 'float' ? 'text-[#0F766E]' : arch.state === 'neutral' ? 'text-[#B45309]' : 'text-[#BE123C]'}`}>
                  {arch.state === 'float' ? 'Terapung' : arch.state === 'neutral' ? 'Melayang' : 'Tenggelam'}
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-slate-500">Fraksi Tercelup</div>
                <div className="mt-1 font-mono font-semibold text-slate-900">{(arch.submergedFraction * 100).toFixed(1)}%</div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-slate-500">Gaya Apung F_B</div>
                <div className="mt-1 font-mono font-semibold text-[#0F766E]">{arch.actualBuoyantN.toFixed(1)} N</div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-slate-500">Berat Semu (W − F_B)</div>
                <div className="mt-1 font-mono font-semibold text-[#B45309]">{arch.apparentWeightN.toFixed(1)} N</div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3 text-xs">
            <label className="block space-y-1">
              <span className="text-slate-600">ρ Benda: <strong className="font-mono text-slate-900">{rhoObj} kg/m³</strong></span>
              <input type="range" min={300} max={2000} step={50} value={rhoObj} onChange={(e) => setRhoObj(Number(e.target.value))} className="w-full accent-[#D49A4F]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">ρ Fluida: <strong className="font-mono text-slate-900">{rhoFluid} kg/m³</strong></span>
              <input type="range" min={700} max={1400} step={50} value={rhoFluid} onChange={(e) => setRhoFluid(Number(e.target.value))} className="w-full accent-[#38A39B]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Volume Benda V: <strong className="font-mono text-slate-900">{volM3.toFixed(3)} m³</strong></span>
              <input type="range" min={0.01} max={0.1} step={0.01} value={volM3} onChange={(e) => setVolM3(Number(e.target.value))} className="w-full accent-[#38A39B]" />
            </label>
          </div>
        </div>
      )}

      {mode === 'bernoulli' && (
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3">
            <svg viewBox="0 0 380 120" className="w-full h-auto" role="img" aria-label="Pipa Venturi Kontinuitas dan Bernoulli">
              <rect x="20" y="25" width="150" height="70" fill="#112A3E" stroke="#5B8DEF" strokeWidth="2" />
              <rect
                x="170"
                y={60 - Math.max(12, (d2M / d1M) * 35)}
                width="190"
                height={Math.max(24, (d2M / d1M) * 70)}
                fill="#113B38"
                stroke="#38A39B"
                strokeWidth="2"
              />
              <text x="95" y="58" textAnchor="middle" fontSize="11" fill="#B8D4FA">v₁ = {v1Ms.toFixed(1)} m/s</text>
              <text x="95" y="73" textAnchor="middle" fontSize="10" fill="#1D4ED8">P₁ = {p1KPa} kPa</text>
              <text x="265" y="58" textAnchor="middle" fontSize="11" fill="#0F766E">v₂ = {bern.v2Ms.toFixed(1)} m/s</text>
              <text x="265" y="73" textAnchor="middle" fontSize="10" fill="#0F766E">P₂ = {(bern.p2Pa / 1000).toFixed(1)} kPa</text>
            </svg>
            <div className="grid grid-cols-3 gap-2.5 text-xs">
              <div className="rounded bg-slate-50 p-2.5">
                <div className="text-slate-500">Debit Q = A₁v₁</div>
                <div className="font-mono font-semibold text-slate-900">{(bern.flowRateQ * 1000).toFixed(1)} L/s</div>
              </div>
              <div className="rounded bg-slate-50 p-2.5">
                <div className="text-slate-500">Beda Tekanan ΔP</div>
                <div className="font-mono font-semibold text-[#B45309]">{(deltaP / 1000).toFixed(1)} kPa</div>
              </div>
              <div className="rounded bg-slate-50 p-2.5">
                <div className="text-slate-500">Konstanta Bernoulli</div>
                <div className="font-mono font-semibold text-[#0F766E]">{(bern.bernoulliConst1 / 1000).toFixed(1)} kPa</div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3 text-xs">
            <label className="block space-y-1">
              <span className="text-slate-600">Diameter d₁: <strong className="font-mono text-slate-900">{d1M.toFixed(2)} m</strong></span>
              <input type="range" min={0.12} max={0.3} step={0.02} value={d1M} onChange={(e) => setD1M(Number(e.target.value))} className="w-full accent-[#5B8DEF]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Diameter d₂: <strong className="font-mono text-slate-900">{d2M.toFixed(2)} m</strong></span>
              <input type="range" min={0.06} max={0.2} step={0.02} value={d2M} onChange={(e) => setD2M(Number(e.target.value))} className="w-full accent-[#38A39B]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Kecepatan v₁: <strong className="font-mono text-slate-900">{v1Ms} m/s</strong></span>
              <input type="range" min={1} max={5} step={0.5} value={v1Ms} onChange={(e) => setV1Ms(Number(e.target.value))} className="w-full accent-[#5B8DEF]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Tekanan P₁: <strong className="font-mono text-slate-900">{p1KPa} kPa</strong></span>
              <input type="range" min={100} max={300} step={10} value={p1KPa} onChange={(e) => setP1KPa(Number(e.target.value))} className="w-full accent-[#D49A4F]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Kenaikan Δh (h₂−h₁): <strong className="font-mono text-slate-900">{deltaH} m</strong></span>
              <input type="range" min={-2} max={4} step={0.5} value={deltaH} onChange={(e) => setDeltaH(Number(e.target.value))} className="w-full accent-[#38A39B]" />
            </label>
          </div>
        </div>
      )}
    </div>
  );
}
