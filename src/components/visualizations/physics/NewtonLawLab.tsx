import { useEffect, useState } from 'react';
import {
  gravitationalForce,
  horizontalFrictionSolver,
  inclinePlaneSolver,
} from '../../../lib/statsPhysicsEval';

type Mode = 'fbd' | 'incline' | 'gravity';

export function NewtonLawLab({ initialMode }: { initialMode?: string }) {
  const resolveMode = (m?: string): Mode =>
    m === 'incline' || m === 'gravity' ? m : 'fbd';

  const [mode, setMode] = useState<Mode>(() => resolveMode(initialMode));
  useEffect(() => {
    setMode(resolveMode(initialMode));
  }, [initialMode]);

  const [massKg, setMassKg] = useState(5);
  const [forceN, setForceN] = useState(15);
  const [muS, setMuS] = useState(0.4);
  const [muK, setMuK] = useState(0.25);
  const [g, setG] = useState(10);

  // Incline angle
  const [angleDeg, setAngleDeg] = useState(37);

  // Gravitation ratio explorer
  const [planetMassMult, setPlanetMassMult] = useState(1);
  const [heightInR, setHeightInR] = useState(1);

  const safeMuK = Math.min(muS, muK);
  const horiz = horizontalFrictionSolver(massKg, forceN, muS, safeMuK, g);
  const incline = inclinePlaneSolver(massKg, angleDeg, muS, safeMuK, g);

  // Earth reference values M=5.97e24 kg, R=6.37e6 m
  const earthSurface = gravitationalForce(5.972e24, massKg, 6.371e6);
  const gravAtHeight = gravitationalForce(
    5.972e24 * planetMassMult,
    massKg,
    6.371e6 * (1 + heightInR)
  );
  const gRatio =
    earthSurface.fieldAtRFromM1 > 0
      ? gravAtHeight.fieldAtRFromM1 / earthSurface.fieldAtRFromM1
      : 0;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-200 pb-3">
        {[
          { id: 'fbd' as const, label: 'FBD Lantai: Gesekan Statis vs Kinetis' },
          { id: 'incline' as const, label: 'Bidang Miring (θ, μ_s, μ_k)' },
          { id: 'gravity' as const, label: 'Gravitasi Universal (1/r²)' },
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

      {mode === 'fbd' && (
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3">
            <svg viewBox="0 0 400 185" className="w-full h-auto" role="img" aria-label="Diagram benda bebas balok dengan gesekan statis dan kinetis">
              <line x1="20" y1="138" x2="380" y2="138" stroke="#64748B" strokeWidth="2" />
              <rect x="160" y="84" width="80" height="54" rx="5" fill="#F0FDFA" stroke="#0D9488" strokeWidth="2" />
              <text x="200" y="115" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0F766E">
                {massKg} kg
              </text>
              {/* Normal & Weight */}
              <line x1="200" y1="84" x2="200" y2="34" stroke="#16A34A" strokeWidth="2.5" />
              <text x="208" y="42" fontSize="10" fill="#15803D">N = {horiz.normalForce.toFixed(0)} N</text>
              <line x1="200" y1="138" x2="200" y2="174" stroke="#475569" strokeWidth="2.5" />
              <text x="208" y="170" fontSize="10" fill="#475569">W = {horiz.normalForce.toFixed(0)} N</text>
              {/* Applied Force */}
              <line x1="240" y1="110" x2={240 + Math.min(115, forceN * 2.1)} y2="110" stroke="#5B8DEF" strokeWidth="3.5" />
              <text x={244 + Math.min(115, forceN * 2.1)} y="114" fontSize="10.5" fill="#1D4ED8">F={forceN}N</text>
              {/* Friction Force */}
              <line x1="160" y1="126" x2={160 - Math.min(115, horiz.actualFriction * 2.1)} y2="126" stroke="#E06C75" strokeWidth="3.5" />
              <text x={154 - Math.min(115, horiz.actualFriction * 2.1)} y="130" textAnchor="end" fontSize="10.5" fill="#BE123C">
                {horiz.regime === 'static' ? 'f_s' : 'f_k'}={horiz.actualFriction.toFixed(1)}N
              </text>
            </svg>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="rounded bg-slate-50 p-2.5">
                <div className="text-slate-500">Batas Statis (μ_s N)</div>
                <div className="font-mono font-semibold text-slate-900">{horiz.maxStaticFriction.toFixed(1)} N</div>
              </div>
              <div className="rounded bg-slate-50 p-2.5">
                <div className="text-slate-500">Gesekan Bekerja</div>
                <div className="font-mono font-semibold text-[#BE123C]">
                  {horiz.actualFriction.toFixed(1)} N ({horiz.regime === 'static' ? 'f_s' : 'f_k'})
                </div>
              </div>
              <div className="rounded bg-slate-50 p-2.5">
                <div className="text-slate-500">Rezim Gerak</div>
                <div className={`font-semibold ${horiz.regime === 'static' ? 'text-[#B45309]' : 'text-[#0F766E]'}`}>
                  {horiz.regime === 'static' ? 'STATIS (Diam)' : 'KINETIS (Meluncur)'}
                </div>
              </div>
              <div className="rounded bg-slate-50 p-2.5">
                <div className="text-slate-500">Percepatan a</div>
                <div className="font-mono font-semibold text-[#0F766E]">{horiz.acceleration.toFixed(2)} m/s²</div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3 text-xs">
            <div className="font-semibold text-slate-900">Uji Ambang Statis → Kinetis</div>
            <label className="block space-y-1">
              <span className="text-slate-600">Massa m: <strong className="font-mono text-slate-900">{massKg} kg</strong></span>
              <input type="range" min={1} max={12} step={1} value={massKg} onChange={(e) => setMassKg(Number(e.target.value))} className="w-full accent-[#38A39B]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Gaya Dorong F: <strong className="font-mono text-slate-900">{forceN} N</strong></span>
              <input type="range" min={0} max={50} step={1} value={forceN} onChange={(e) => setForceN(Number(e.target.value))} className="w-full accent-[#5B8DEF]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">μ_s (Statis): <strong className="font-mono text-slate-900">{muS.toFixed(2)}</strong></span>
              <input type="range" min={0.1} max={0.8} step={0.05} value={muS} onChange={(e) => setMuS(Number(e.target.value))} className="w-full accent-[#D49A4F]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">μ_k (Kinetis ≤ μ_s): <strong className="font-mono text-slate-900">{safeMuK.toFixed(2)}</strong></span>
              <input type="range" min={0.05} max={muS} step={0.05} value={safeMuK} onChange={(e) => setMuK(Number(e.target.value))} className="w-full accent-[#E06C75]" />
            </label>
            <div className="flex items-center gap-2">
              <span className="text-slate-600">g:</span>
              {[9.8, 10].map((gv) => (
                <button key={gv} type="button" onClick={() => setG(gv)} className={`rounded px-2 py-1 font-mono ${g === gv ? 'bg-[#0D9488] text-white font-semibold' : 'bg-white text-slate-600 border border-slate-200'}`}>
                  {gv}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {mode === 'incline' && (
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-slate-500">Normal (mg cosθ)</div>
                <div className="mt-1 font-mono text-sm font-semibold text-[#15803D]">{incline.normalForce.toFixed(1)} N</div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-slate-500">Dorong (mg sinθ)</div>
                <div className="mt-1 font-mono text-sm font-semibold text-[#1D4ED8]">{incline.gravityParallel.toFixed(1)} N</div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-slate-500">Batas Statis f_s,max</div>
                <div className="mt-1 font-mono text-sm font-semibold text-[#B45309]">{incline.maxStaticFriction.toFixed(1)} N</div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-slate-500">Percepatan a</div>
                <div className="mt-1 font-mono text-sm font-semibold text-[#0F766E]">{incline.acceleration.toFixed(2)} m/s²</div>
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs text-slate-700">
              Status bidang miring θ = {angleDeg}°: <strong className={incline.regime === 'static' ? 'text-[#B45309]' : 'text-[#0F766E]'}>
                {incline.regime === 'static'
                  ? `TERTAHAN STATIS (mg sinθ ≤ μ_s N, f_s = ${incline.actualFriction.toFixed(1)} N)`
                  : `MELUNCUR TURUN (f_k = ${incline.kineticFriction.toFixed(1)} N, a = ${incline.acceleration.toFixed(2)} m/s²)`}
              </strong>. Sudut kritis mulai meluncur adalah arctan(μ_s) = {((Math.atan(muS) * 180) / Math.PI).toFixed(1)}°.
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3 text-xs">
            <div className="font-semibold text-slate-900">Kontrol Bidang Miring</div>
            <label className="block space-y-1">
              <span className="text-slate-600">Sudut θ: <strong className="font-mono text-slate-900">{angleDeg}°</strong></span>
              <input type="range" min={5} max={60} step={1} value={angleDeg} onChange={(e) => setAngleDeg(Number(e.target.value))} className="w-full accent-[#38A39B]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Massa m: <strong className="font-mono text-slate-900">{massKg} kg</strong></span>
              <input type="range" min={1} max={12} step={1} value={massKg} onChange={(e) => setMassKg(Number(e.target.value))} className="w-full accent-[#38A39B]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">μ_s = <strong className="font-mono text-slate-900">{muS.toFixed(2)}</strong> · μ_k = <strong className="font-mono text-slate-900">{safeMuK.toFixed(2)}</strong></span>
              <input type="range" min={0.1} max={0.8} step={0.05} value={muS} onChange={(e) => setMuS(Number(e.target.value))} className="w-full accent-[#D49A4F]" />
            </label>
          </div>
        </div>
      )}

      {mode === 'gravity' && (
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3 text-xs">
            <div className="font-semibold text-slate-900">Hukum Gravitasi Universal & Perbandingan Medan g(h)</div>
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-slate-500">Jarak Pusat r = R + h</div>
                <div className="mt-1 font-mono text-sm font-semibold text-slate-900">{(1 + heightInR).toFixed(1)} R_Bumi</div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-slate-500">Rasio Medan g / g₀</div>
                <div className="mt-1 font-mono text-sm font-semibold text-[#0F766E]">{gRatio.toFixed(3)}×</div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-slate-500">g(h) Akurat</div>
                <div className="mt-1 font-mono text-sm font-semibold text-[#B45309]">{gravAtHeight.fieldAtRFromM1.toFixed(2)} m/s²</div>
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-3 font-mono text-slate-600">
              F_tarik pada massa {massKg} kg = {gravAtHeight.forceN.toFixed(2)} N (saat permukaan Bumi standar = {earthSurface.forceN.toFixed(2)} N)
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3 text-xs">
            <div className="font-semibold text-slate-900">Parameter Orbit / Planet</div>
            <label className="block space-y-1">
              <span className="text-slate-600">Massa Planet (×M_Bumi): <strong className="font-mono text-slate-900">{planetMassMult}×</strong></span>
              <input type="range" min={0.5} max={4} step={0.5} value={planetMassMult} onChange={(e) => setPlanetMassMult(Number(e.target.value))} className="w-full accent-[#38A39B]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Ketinggian h (×R): <strong className="font-mono text-slate-900">{heightInR} R</strong></span>
              <input type="range" min={0} max={3} step={0.5} value={heightInR} onChange={(e) => setHeightInR(Number(e.target.value))} className="w-full accent-[#5B8DEF]" />
            </label>
          </div>
        </div>
      )}
    </div>
  );
}
