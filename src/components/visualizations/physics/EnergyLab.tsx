import { useEffect, useState } from 'react';
import { workByForce, workEnergyConservation } from '../../../lib/statsPhysicsEval';

type Mode = 'work' | 'conservation' | 'power';

export function EnergyLab({ initialMode }: { initialMode?: string }) {
  const resolveMode = (m?: string): Mode =>
    m === 'work' || m === 'power' ? m : 'conservation';

  const [mode, setMode] = useState<Mode>(() => resolveMode(initialMode));
  useEffect(() => {
    setMode(resolveMode(initialMode));
  }, [initialMode]);

  // Work state
  const [forceN, setForceN] = useState(40);
  const [dispM, setDispM] = useState(5);
  const [angleDeg, setAngleDeg] = useState(60);

  // Conservation state
  const [massKg, setMassKg] = useState(2);
  const [h0, setH0] = useState(5);
  const [v0, setV0] = useState(0);
  const [h1, setH1] = useState(0);
  const [lossJ, setLossJ] = useState(36);

  // Spring & Power state
  const [springK, setSpringK] = useState(400);
  const [springX, setSpringX] = useState(0.1);
  const [timeSec, setTimeSec] = useState(5);

  const workJ = workByForce(forceN, dispM, angleDeg);
  const cons = workEnergyConservation({
    massKg,
    h0M: h0,
    v0Ms: v0,
    h1M: h1,
    frictionLossJ: lossJ,
    g: 10,
  });

  const maxBar = Math.max(1, cons.em0);
  const springE = 0.5 * springK * springX * springX;
  const springV = Math.sqrt((2 * springE) / massKg);
  const liftWork = massKg * 10 * Math.max(1, h0);
  const powerW = liftWork / Math.max(0.5, timeSec);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-200 pb-3">
        {[
          { id: 'work' as const, label: 'Usaha W = F d cosθ' },
          { id: 'conservation' as const, label: 'Kekekalan Energi & Rugi Gesek' },
          { id: 'power' as const, label: 'Pegas (½kx²) & Daya (P)' },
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

      {mode === 'work' && (
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 flex flex-col justify-between gap-4">
            <svg viewBox="0 0 380 140" className="w-full h-auto" role="img" aria-label="Vektor gaya dan perpindahan usaha">
              <line x1="30" y1="108" x2="350" y2="108" stroke="#64748B" strokeWidth="2" />
              <rect x="65" y="68" width="52" height="40" rx="4" fill="#F0FDFA" stroke="#0D9488" strokeWidth="2" />
              {/* Displacement vector */}
              <line x1="117" y1="102" x2={117 + dispM * 18} y2="102" stroke="#64748B" strokeWidth="3" strokeDasharray="5 3" />
              <text x={117 + dispM * 9} y="122" fontSize="10.5" textAnchor="middle" fill="#475569">d = {dispM} m</text>
              {/* Force vector */}
              <line
                x1="91"
                y1="68"
                x2={91 + Math.cos((angleDeg * Math.PI) / 180) * (forceN * 1.4)}
                y2={68 - Math.sin((angleDeg * Math.PI) / 180) * (forceN * 0.9)}
                stroke="#2563EB"
                strokeWidth="3.5"
              />
              <text x="15" y="24" fontSize="12" fontWeight="700" fill={workJ > 0 ? '#0F766E' : workJ < 0 ? '#BE123C' : '#B45309'}>
                W = {workJ.toFixed(1)} J ({workJ > 0 ? 'Positif' : workJ < 0 ? 'Negatif' : 'Nol, F ⊥ d'})
              </text>
            </svg>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700">
              Komponen gaya sejajar perpindahan = <strong className="font-mono text-slate-900">{(forceN * Math.cos((angleDeg * Math.PI) / 180)).toFixed(2)} N</strong>.
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3 text-xs">
            <div className="font-semibold text-slate-900">Variabel Usaha Gaya Konstan</div>
            <label className="block space-y-1">
              <span className="text-slate-600">Gaya F: <strong className="font-mono text-slate-900">{forceN} N</strong></span>
              <input type="range" min={10} max={80} step={5} value={forceN} onChange={(e) => setForceN(Number(e.target.value))} className="w-full accent-[#5B8DEF]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Perpindahan d: <strong className="font-mono text-slate-900">{dispM} m</strong></span>
              <input type="range" min={1} max={10} step={1} value={dispM} onChange={(e) => setDispM(Number(e.target.value))} className="w-full accent-[#38A39B]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Sudut θ: <strong className="font-mono text-slate-900">{angleDeg}°</strong></span>
              <input type="range" min={0} max={180} step={15} value={angleDeg} onChange={(e) => setAngleDeg(Number(e.target.value))} className="w-full accent-[#D49A4F]" />
            </label>
          </div>
        </div>
      )}

      {mode === 'conservation' && (
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-4">
            <div className="grid grid-cols-4 gap-3 items-end h-44 pt-4">
              {[
                { label: 'Em₀ (Awal)', val: cons.em0, color: 'bg-[#475569]' },
                { label: 'Ep₁ (Potensial)', val: cons.ep1, color: 'bg-[#38A39B]' },
                { label: 'Ek₁ (Kinetik)', val: cons.ek1, color: 'bg-[#5B8DEF]' },
                { label: 'Rugi Gesek', val: lossJ, color: 'bg-[#C96662]' },
              ].map((b) => (
                <div key={b.label} className="flex flex-col items-center justify-end h-full gap-1">
                  <span className="font-mono text-xs tabular-nums text-slate-900">{b.val.toFixed(0)} J</span>
                  <div
                    className={`w-full max-w-[68px] rounded-t ${b.color}`}
                    style={{ height: `${Math.min(100, Math.max(4, (b.val / maxBar) * 100))}%` }}
                  />
                  <span className="text-[11px] text-slate-600 text-center">{b.label}</span>
                </div>
              ))}
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs flex flex-wrap justify-between gap-2">
              <span className="text-slate-700">
                Kelajuan di h₁ = {h1} m: <strong className="font-mono text-[#0F766E]">{cons.v1.toFixed(2)} m/s</strong>
              </span>
              {!cons.canReachHeight && (
                <span className="text-[#BE123C] font-medium">Energi tidak cukup mencapai h₁ = {h1} m!</span>
              )}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3 text-xs">
            <div className="font-semibold text-slate-900">Neraca Energi (g = 10 m/s²)</div>
            <label className="block space-y-1">
              <span className="text-slate-600">Massa m: <strong className="font-mono text-slate-900">{massKg} kg</strong></span>
              <input type="range" min={1} max={6} step={1} value={massKg} onChange={(e) => setMassKg(Number(e.target.value))} className="w-full accent-[#38A39B]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Tinggi Awal h₀: <strong className="font-mono text-slate-900">{h0} m</strong> (v₀={v0} m/s)</span>
              <input type="range" min={1} max={10} step={1} value={h0} onChange={(e) => setH0(Number(e.target.value))} className="w-full accent-[#38A39B]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Laju Awal v₀: <strong className="font-mono text-slate-900">{v0} m/s</strong></span>
              <input type="range" min={0} max={10} step={2} value={v0} onChange={(e) => setV0(Number(e.target.value))} className="w-full accent-[#5B8DEF]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Tinggi Target h₁: <strong className="font-mono text-slate-900">{h1} m</strong></span>
              <input type="range" min={0} max={8} step={1} value={h1} onChange={(e) => setH1(Number(e.target.value))} className="w-full accent-[#38A39B]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Rugi Gesekan: <strong className="font-mono text-slate-900">{lossJ} J</strong></span>
              <input type="range" min={0} max={80} step={4} value={lossJ} onChange={(e) => setLossJ(Number(e.target.value))} className="w-full accent-[#C96662]" />
            </label>
          </div>
        </div>
      )}

      {mode === 'power' && (
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3 text-xs">
            <div className="font-semibold text-slate-900">Energi Potensial Pegas & Daya Angkat</div>
            <label className="block space-y-1">
              <span className="text-slate-600">Konstanta Pegas k: <strong className="font-mono text-slate-900">{springK} N/m</strong></span>
              <input type="range" min={100} max={800} step={50} value={springK} onChange={(e) => setSpringK(Number(e.target.value))} className="w-full accent-[#38A39B]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Simpangan Pegas x: <strong className="font-mono text-slate-900">{springX.toFixed(2)} m</strong></span>
              <input type="range" min={0.05} max={0.3} step={0.05} value={springX} onChange={(e) => setSpringX(Number(e.target.value))} className="w-full accent-[#38A39B]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Waktu Angkat Derek t: <strong className="font-mono text-slate-900">{timeSec} s</strong> (W={liftWork} J)</span>
              <input type="range" min={1} max={20} step={1} value={timeSec} onChange={(e) => setTimeSec(Number(e.target.value))} className="w-full accent-[#5B8DEF]" />
            </label>
          </div>

          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3 text-xs">
            <div className="font-semibold text-slate-900">Hasil Perhitungan SI</div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-slate-500">Ep Pegas (½kx²)</div>
                <div className="mt-1 font-mono text-sm font-semibold text-[#0F766E]">{springE.toFixed(2)} J</div>
                <div className="mt-1 text-[11px] text-slate-500">Laju lepas {massKg}kg: {springV.toFixed(2)} m/s</div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-slate-500">Daya Mekanik (W/t)</div>
                <div className="mt-1 font-mono text-sm font-semibold text-[#1D4ED8]">{powerW.toFixed(1)} W</div>
                <div className="mt-1 text-[11px] text-slate-500">Setara {(powerW / 1000).toFixed(3)} kW</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
