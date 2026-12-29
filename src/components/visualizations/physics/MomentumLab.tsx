import { useEffect, useState } from 'react';
import { collision1D, impulseTriangle } from '../../../lib/statsPhysicsEval';

type Mode = 'impulse' | 'collision' | 'restitution';

export function MomentumLab({ initialMode }: { initialMode?: string }) {
  const resolveMode = (m?: string): Mode =>
    m === 'impulse' || m === 'restitution' ? m : 'collision';

  const [mode, setMode] = useState<Mode>(() => resolveMode(initialMode));
  useEffect(() => {
    setMode(resolveMode(initialMode));
  }, [initialMode]);

  // Impulse curve F(t)
  const [fPeak, setFPeak] = useState(400);
  const [durationS, setDurationS] = useState(0.2);
  const [ballMass, setBallMass] = useState(0.4);
  const [vInitial, setVInitial] = useState(-10);

  // General 1D Collision (v1 and v2 both free!)
  const [m1, setM1] = useState(2);
  const [v1, setV1] = useState(6);
  const [m2, setM2] = useState(4);
  const [v2, setV2] = useState(-3);
  const [restitution, setRestitution] = useState(0.5);

  const imp = impulseTriangle(fPeak, durationS);
  const vFinalBounce = vInitial + imp.impulseNs / ballMass;

  const col = collision1D({
    m1Kg: m1,
    v1Ms: v1,
    m2Kg: m2,
    v2Ms: v2,
    restitutionE: restitution,
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-200 pb-3">
        {[
          { id: 'impulse' as const, label: 'Kurva Impuls F(t) & Airbag' },
          { id: 'collision' as const, label: 'Tumbukan 1D Umum (v₁, v₂ bebas)' },
          { id: 'restitution' as const, label: 'Restitusi (e) & Energi Kinetik' },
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

      {mode === 'impulse' && (
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3">
            <svg viewBox="0 0 380 160" className="w-full h-auto" role="img" aria-label="Grafik Gaya terhadap Waktu membentuk segitiga impuls">
              <line x1="40" y1="135" x2="355" y2="135" stroke="#64748B" strokeWidth="1.5" />
              <line x1="40" y1="20" x2="40" y2="140" stroke="#64748B" strokeWidth="1.5" />
              <polygon
                points={`70,135 ${70 + durationS * 240},${135 - Math.min(100, fPeak / 8)} ${70 + durationS * 480},135`}
                fill="#38A39B"
                fillOpacity="0.25"
                stroke="#38A39B"
                strokeWidth="2.5"
              />
              <text x="50" y="26" fontSize="11" fill="#0F766E">
                Luas Segitiga = Impuls J = ½ F_puncak · Δt = {imp.impulseNs.toFixed(1)} N·s
              </text>
              <text x="340" y="150" fontSize="10" fill="#64748B" textAnchor="end">t [s]</text>
            </svg>
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="rounded bg-slate-50 p-2.5">
                <div className="text-slate-500">Impuls J = Δp</div>
                <div className="font-mono font-semibold text-[#0F766E]">{imp.impulseNs.toFixed(1)} N·s</div>
              </div>
              <div className="rounded bg-slate-50 p-2.5">
                <div className="text-slate-500">Gaya Rata-rata</div>
                <div className="font-mono font-semibold text-[#B45309]">{imp.avgForceN.toFixed(1)} N</div>
              </div>
              <div className="rounded bg-slate-50 p-2.5">
                <div className="text-slate-500">v_akhir (m={ballMass}kg)</div>
                <div className="font-mono font-semibold text-[#1D4ED8]">
                  {vFinalBounce >= 0 ? '+' : ''}{vFinalBounce.toFixed(1)} m/s
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3 text-xs">
            <label className="block space-y-1">
              <span className="text-slate-600">Gaya Puncak F_max: <strong className="font-mono text-slate-900">{fPeak} N</strong></span>
              <input type="range" min={100} max={800} step={50} value={fPeak} onChange={(e) => setFPeak(Number(e.target.value))} className="w-full accent-[#38A39B]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Durasi Kontak Δt: <strong className="font-mono text-slate-900">{durationS.toFixed(2)} s</strong></span>
              <input type="range" min={0.05} max={0.5} step={0.05} value={durationS} onChange={(e) => setDurationS(Number(e.target.value))} className="w-full accent-[#D49A4F]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Massa Benda: <strong className="font-mono text-slate-900">{ballMass.toFixed(1)} kg</strong> (v₀={vInitial} m/s)</span>
              <input type="range" min={0.2} max={2} step={0.2} value={ballMass} onChange={(e) => setBallMass(Number(e.target.value))} className="w-full accent-[#5B8DEF]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Kecepatan Awal v₀: <strong className="font-mono text-slate-900">{vInitial} m/s</strong></span>
              <input type="range" min={-20} max={10} step={2} value={vInitial} onChange={(e) => setVInitial(Number(e.target.value))} className="w-full accent-[#5B8DEF]" />
            </label>
          </div>
        </div>
      )}

      {(mode === 'collision' || mode === 'restitution') && (
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3 text-xs">
            <div className="grid sm:grid-cols-2 gap-3">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 space-y-1.5">
                <div className="font-semibold text-slate-900">Sebelum Tumbukan</div>
                <div className="font-mono text-[#1D4ED8]">Benda 1 ({m1} kg): v₁ = {v1 >= 0 ? '+' : ''}{v1} m/s</div>
                <div className="font-mono text-[#B45309]">Benda 2 ({m2} kg): v₂ = {v2 >= 0 ? '+' : ''}{v2} m/s</div>
                <div className="pt-1 border-t border-slate-200 font-mono font-semibold text-slate-900">
                  ∑p_awal = {col.pBeforeKgMs.toFixed(2)} kg·m/s · Ek = {col.keBeforeJ.toFixed(1)} J
                </div>
              </div>
              <div className="rounded-lg border border-teal-200 bg-[#F0FDFA] p-3.5 space-y-1.5">
                <div className="font-semibold text-[#0F766E]">Sesudah Tumbukan (e = {restitution.toFixed(1)})</div>
                <div className="font-mono text-[#1D4ED8]">Benda 1: v₁′ = {col.v1AfterMs >= 0 ? '+' : ''}{col.v1AfterMs.toFixed(2)} m/s</div>
                <div className="font-mono text-[#0F766E]">Benda 2: v₂′ = {col.v2AfterMs >= 0 ? '+' : ''}{col.v2AfterMs.toFixed(2)} m/s</div>
                <div className="pt-1 border-t border-teal-200 font-mono font-semibold text-[#0F766E]">
                  ∑p_akhir = {col.pAfterKgMs.toFixed(2)} kg·m/s · Ek′ = {col.keAfterJ.toFixed(1)} J
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-3 flex flex-wrap items-center justify-between gap-2 text-slate-700">
              <span>
                Jenis Tumbukan: <strong className="text-[#0F766E]">
                  {col.collisionType === 'elastic'
                    ? 'Lenting Sempurna (e = 1, ΔEk = 0)'
                    : col.collisionType === 'perfectly_inelastic'
                    ? 'Tidak Lenting Sama Sekali (e = 0, menyatu)'
                    : 'Lenting Sebagian (0 < e < 1)'}
                </strong>
              </span>
              <span className="font-mono text-[#BE123C]">Energi Hilang = {col.keLostJ.toFixed(1)} J</span>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5 text-xs">
            <label className="block space-y-1">
              <span className="text-slate-600">Massa m₁: <strong className="font-mono text-slate-900">{m1} kg</strong></span>
              <input type="range" min={1} max={8} step={1} value={m1} onChange={(e) => setM1(Number(e.target.value))} className="w-full accent-[#5B8DEF]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">v₁ awal: <strong className="font-mono text-slate-900">{v1 >= 0 ? '+' : ''}{v1} m/s</strong></span>
              <input type="range" min={-8} max={12} step={1} value={v1} onChange={(e) => setV1(Number(e.target.value))} className="w-full accent-[#5B8DEF]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Massa m₂: <strong className="font-mono text-slate-900">{m2} kg</strong></span>
              <input type="range" min={1} max={8} step={1} value={m2} onChange={(e) => setM2(Number(e.target.value))} className="w-full accent-[#D49A4F]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">v₂ awal: <strong className="font-mono text-slate-900">{v2 >= 0 ? '+' : ''}{v2} m/s</strong></span>
              <input type="range" min={-10} max={8} step={1} value={v2} onChange={(e) => setV2(Number(e.target.value))} className="w-full accent-[#D49A4F]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Koefisien Restitusi e: <strong className="font-mono text-slate-900">{restitution.toFixed(1)}</strong></span>
              <input type="range" min={0} max={1} step={0.1} value={restitution} onChange={(e) => setRestitution(Number(e.target.value))} className="w-full accent-[#38A39B]" />
            </label>
          </div>
        </div>
      )}
    </div>
  );
}
