import { useEffect, useState } from 'react';
import {
  InertiaShape,
  leverEquilibriumCheck,
  momentOfInertia,
  torqueAndRotation,
} from '../../../lib/statsPhysicsEval';

type Mode = 'inertia' | 'equilibrium';

const SHAPES: { id: InertiaShape; label: string; formula: string; sizeLabel: string }[] = [
  { id: 'solid_cylinder', label: 'Silinder Pejal', formula: 'I = ½ M R²', sizeLabel: 'Jari-jari R' },
  { id: 'hollow_cylinder', label: 'Silinder Berongga / Cincin', formula: 'I = M R²', sizeLabel: 'Jari-jari R' },
  { id: 'solid_sphere', label: 'Bola Pejal', formula: 'I = ⅖ M R²', sizeLabel: 'Jari-jari R' },
  { id: 'rod_center', label: 'Batang (Poros Tengah)', formula: 'I = 1/12 M L²', sizeLabel: 'Panjang L' },
  { id: 'rod_end', label: 'Batang (Poros Ujung)', formula: 'I = ⅓ M L²', sizeLabel: 'Panjang L' },
  { id: 'point', label: 'Partikel Titik', formula: 'I = M R²', sizeLabel: 'Jarak R' },
];

export function RotationLab({ initialMode }: { initialMode?: string }) {
  const resolveMode = (m?: string): Mode =>
    m === 'inertia' ? 'inertia' : 'equilibrium';

  const [mode, setMode] = useState<Mode>(() => resolveMode(initialMode));
  useEffect(() => {
    setMode(resolveMode(initialMode));
  }, [initialMode]);

  // Inertia & rotation state
  const [shape, setShape] = useState<InertiaShape>('solid_cylinder');
  const [massRot, setMassRot] = useState(4);
  const [sizeM, setSizeM] = useState(0.5);
  const [forceTan, setForceTan] = useState(10);
  const [angleDeg, setAngleDeg] = useState(90);

  // Equilibrium state
  const [mLeft, setMLeft] = useState(6);
  const [rLeft, setRLeft] = useState(2);
  const [mRight, setMRight] = useState(4);
  const [rRight, setRRight] = useState(3);
  const [supportCustom, setSupportCustom] = useState<number | null>(null);

  const I = momentOfInertia(shape, massRot, sizeM);
  const rot = torqueAndRotation({
    radiusM: sizeM,
    forceN: forceTan,
    angleDeg,
    inertiaKgM2: I,
    omegaRadS: 6,
  });

  const eq = leverEquilibriumCheck(
    mLeft,
    rLeft,
    mRight,
    rRight,
    supportCustom ?? undefined,
    10
  );
  const tilt = Math.max(-18, Math.min(18, eq.netTorque * -0.15));
  const activeShape = SHAPES.find((s) => s.id === shape) ?? SHAPES[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-200 pb-3">
        {[
          { id: 'inertia' as const, label: 'Momen Inersia I & Torsi τ = Iα' },
          { id: 'equilibrium' as const, label: 'Kesetimbangan Statis (Στ = 0 & ΣF = 0)' },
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

      {mode === 'inertia' ? (
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-4 text-xs">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {SHAPES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setShape(s.id)}
                  className={`rounded-lg border px-3 py-2 text-left transition-colors ${
                    shape === s.id
                      ? 'border-[#38A39B] bg-[#F0FDFA] text-slate-900'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <div className="font-semibold">{s.label}</div>
                  <div className="font-mono text-[11px] text-[#0F766E] mt-0.5">{s.formula}</div>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-slate-500">Momen Inersia I</div>
                <div className="mt-1 font-mono text-sm font-semibold text-[#0F766E]">{I.toFixed(3)} kg·m²</div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-slate-500">Torsi τ = rF sinθ</div>
                <div className="mt-1 font-mono text-sm font-semibold text-slate-900">{rot.torqueNm.toFixed(2)} N·m</div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-slate-500">Percepatan Sudut α</div>
                <div className="mt-1 font-mono text-sm font-semibold text-[#B45309]">{rot.angularAccelRadS2.toFixed(2)} rad/s²</div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-slate-500">Ek Rotasi (ω=6)</div>
                <div className="mt-1 font-mono text-sm font-semibold text-[#1D4ED8]">{rot.rotationalKE.toFixed(1)} J</div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3 text-xs">
            <label className="block space-y-1">
              <span className="text-slate-600">Massa M: <strong className="font-mono text-slate-900">{massRot} kg</strong></span>
              <input type="range" min={1} max={10} step={1} value={massRot} onChange={(e) => setMassRot(Number(e.target.value))} className="w-full accent-[#38A39B]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">{activeShape.sizeLabel}: <strong className="font-mono text-slate-900">{sizeM.toFixed(2)} m</strong></span>
              <input type="range" min={0.2} max={1.6} step={0.1} value={sizeM} onChange={(e) => setSizeM(Number(e.target.value))} className="w-full accent-[#38A39B]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Gaya Torsi F: <strong className="font-mono text-slate-900">{forceTan} N</strong></span>
              <input type="range" min={2} max={30} step={2} value={forceTan} onChange={(e) => setForceTan(Number(e.target.value))} className="w-full accent-[#D49A4F]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Sudut Gaya θ: <strong className="font-mono text-slate-900">{angleDeg}°</strong></span>
              <input type="range" min={30} max={90} step={15} value={angleDeg} onChange={(e) => setAngleDeg(Number(e.target.value))} className="w-full accent-[#5B8DEF]" />
            </label>
          </div>
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3">
            <svg viewBox="0 0 400 175" className="w-full h-auto" role="img" aria-label="Simulasi jungkat-jungkit kesetimbangan torsi dan gaya">
              <polygon points="182,145 200,115 218,145" fill="#475569" />
              <line x1="200" y1="145" x2="200" y2="118" stroke="#7BC89B" strokeWidth="2.5" />
              <text x="200" y="162" textAnchor="middle" fontSize="10" fill="#15803D">
                N_tumpu = {(supportCustom ?? eq.requiredSupportN).toFixed(0)} N (perlu {eq.requiredSupportN.toFixed(0)} N)
              </text>
              <g transform={`rotate(${tilt} 200 115)`}>
                <rect x="60" y="108" width="280" height="10" rx="3" fill="#38A39B" />
                <rect x={200 - rLeft * 30 - 16} y="76" width="32" height="32" rx="4" fill="#5B8DEF" />
                <text x={200 - rLeft * 30} y="96" textAnchor="middle" fontSize="11" fill="white">{mLeft}kg</text>
                <rect x={200 + rRight * 30 - 16} y="76" width="32" height="32" rx="4" fill="#D49A4F" />
                <text x={200 + rRight * 30} y="96" textAnchor="middle" fontSize="11" fill="white">{mRight}kg</text>
              </g>
            </svg>

            <div className="grid grid-cols-3 gap-2.5 text-xs">
              <div className="rounded bg-slate-50 p-2.5">
                <div className="text-slate-500">Στ Rotasi</div>
                <div className={`font-mono font-semibold ${eq.isRotationalEq ? 'text-[#15803D]' : 'text-[#B45309]'}`}>
                  {eq.isRotationalEq ? 'Στ = 0 (Setimbang)' : `Δτ = ${eq.netTorque.toFixed(1)} N·m`}
                </div>
              </div>
              <div className="rounded bg-slate-50 p-2.5">
                <div className="text-slate-500">ΣF_y Translasi</div>
                <div className={`font-mono font-semibold ${eq.isTranslationalEq ? 'text-[#15803D]' : 'text-[#BE123C]'}`}>
                  {eq.isTranslationalEq ? 'ΣF_y = 0 (Stabil)' : `ΔF_y = ${eq.netForceY.toFixed(0)} N`}
                </div>
              </div>
              <div className="rounded bg-slate-50 p-2.5">
                <div className="text-slate-500">Status Kesetimbangan</div>
                <div className={`font-semibold ${eq.isFullEq ? 'text-[#0F766E]' : 'text-[#BE123C]'}`}>
                  {eq.isFullEq ? 'SETIMBANG PENUH' : 'TIDAK SETIMBANG'}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5 text-xs">
            <label className="block space-y-1">
              <span className="text-slate-600">Massa Kiri: <strong className="font-mono text-slate-900">{mLeft} kg</strong> (r={rLeft}m)</span>
              <input type="range" min={1} max={10} step={1} value={mLeft} onChange={(e) => setMLeft(Number(e.target.value))} className="w-full accent-[#5B8DEF]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Lengan Kiri r₁: <strong className="font-mono text-slate-900">{rLeft} m</strong></span>
              <input type="range" min={1} max={4} step={0.5} value={rLeft} onChange={(e) => setRLeft(Number(e.target.value))} className="w-full accent-[#5B8DEF]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Massa Kanan: <strong className="font-mono text-slate-900">{mRight} kg</strong> (r={rRight}m)</span>
              <input type="range" min={1} max={10} step={1} value={mRight} onChange={(e) => setMRight(Number(e.target.value))} className="w-full accent-[#D49A4F]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Lengan Kanan r₂: <strong className="font-mono text-slate-900">{rRight} m</strong></span>
              <input type="range" min={1} max={4} step={0.5} value={rRight} onChange={(e) => setRRight(Number(e.target.value))} className="w-full accent-[#D49A4F]" />
            </label>
            <div className="pt-1 flex items-center justify-between">
              <span className="text-slate-600">Uji ΣF_y ≠ 0:</span>
              <button
                type="button"
                onClick={() => setSupportCustom((prev) => (prev === null ? 60 : null))}
                className="rounded border border-slate-200 bg-white px-2.5 py-1 text-[11px] text-slate-900 hover:border-[#38A39B]"
              >
                {supportCustom === null ? 'Simulasi Tumpu Lemah (60N)' : 'Pulihkan Tumpu Ideal'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
