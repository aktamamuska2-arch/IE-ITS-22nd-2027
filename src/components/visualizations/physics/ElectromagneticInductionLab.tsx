import { useEffect, useState } from 'react';
import {
  acGeneratorMetrics,
  faradayInducedEmf,
  idealTransformer,
  magneticFluxWb,
} from '../../../lib/statsPhysicsEval';

type Mode = 'flux' | 'faraday' | 'transformer';

export function ElectromagneticInductionLab({ initialMode }: { initialMode?: string }) {
  const resolveMode = (m?: string): Mode =>
    m === 'faraday' || m === 'transformer' ? m : 'flux';

  const [mode, setMode] = useState<Mode>(() => resolveMode(initialMode));
  useEffect(() => {
    setMode(resolveMode(initialMode));
  }, [initialMode]);

  // Flux
  const [bTesla, setBTesla] = useState(0.4);
  const [areaM2, setAreaM2] = useState(0.1);
  const [normalAngleDeg, setNormalAngleDeg] = useState(60);

  // Faraday vs constant flux
  const [turnsN, setTurnsN] = useState(200);
  const [bStart, setBStart] = useState(0.1);
  const [bEnd, setBEnd] = useState(0.5);
  const [deltaTS, setDeltaTS] = useState(0.4);
  const [omega, setOmega] = useState(4);

  // Transformer
  const [vp, setVp] = useState(220);
  const [npTurns, setNpTurns] = useState(1000);
  const [nsTurns, setNsTurns] = useState(200);
  const [ipAmp, setIpAmp] = useState(0.5);

  const fluxNow = magneticFluxWb(bTesla, areaM2, normalAngleDeg);
  const phi1 = magneticFluxWb(bStart, 0.02, 0);
  const phi2 = magneticFluxWb(bEnd, 0.02, 0);
  const emfFaraday = faradayInducedEmf(turnsN, phi1, phi2, deltaTS);
  const isZeroChange = Math.abs(bEnd - bStart) < 1e-6;
  const gen = acGeneratorMetrics(turnsN, bTesla, 0.02, omega, 0.25);
  const trafo = idealTransformer(vp, npTurns, nsTurns, ipAmp);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-200 pb-3">
        {[
          { id: 'flux' as const, label: 'Fluks Magnetik Φ = B A cosθ' },
          { id: 'faraday' as const, label: 'Faraday & Lenz (ΔΦ vs Konstan)' },
          { id: 'transformer' as const, label: 'Transformator Step-Up/Down' },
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

      {mode === 'flux' && (
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3 text-xs">
            <div className="font-semibold text-slate-900">Perhitungan Fluks Φ = B·A·cos(θ_normal)</div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-slate-500">Fluks Magnetik Φ</div>
                <div className="mt-1 font-mono text-base font-semibold text-[#0F766E]">{fluxNow.toFixed(4)} Wb</div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-slate-500">Sudut thd Bidang Kumparan</div>
                <div className="mt-1 font-mono text-base font-semibold text-[#B45309]">{90 - normalAngleDeg}°</div>
              </div>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Ingat: θ di dalam <span className="font-mono text-slate-900">cos θ</span> diukur terhadap <strong>garis NORMAL bidang</strong>. Jika medan sejajar bidang (sudut thd bidang 0°), maka θ_normal = 90° dan fluks = 0 Wb!
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3 text-xs">
            <label className="block space-y-1">
              <span className="text-slate-600">Medan Magnet B: <strong className="font-mono text-slate-900">{bTesla.toFixed(2)} T</strong></span>
              <input type="range" min={0.1} max={1.2} step={0.1} value={bTesla} onChange={(e) => setBTesla(Number(e.target.value))} className="w-full accent-[#5B8DEF]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Luas Penampang A: <strong className="font-mono text-slate-900">{areaM2.toFixed(2)} m²</strong></span>
              <input type="range" min={0.02} max={0.25} step={0.02} value={areaM2} onChange={(e) => setAreaM2(Number(e.target.value))} className="w-full accent-[#38A39B]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Sudut Normal θ: <strong className="font-mono text-slate-900">{normalAngleDeg}°</strong></span>
              <input type="range" min={0} max={90} step={15} value={normalAngleDeg} onChange={(e) => setNormalAngleDeg(Number(e.target.value))} className="w-full accent-[#D49A4F]" />
            </label>
          </div>
        </div>
      )}

      {mode === 'faraday' && (
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-semibold text-slate-900">Pengujian Perubahan Fluks vs Fluks Konstan</div>
              <button
                type="button"
                onClick={() => setBEnd(bStart)}
                className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] text-[#B45309] hover:border-[#E5B567]"
              >
                Set B_akhir = B_awal (Uji Fluks Konstan)
              </button>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-slate-500">Perubahan Fluks ΔΦ</div>
                <div className="mt-1 font-mono text-sm font-semibold text-[#1D4ED8]">{(phi2 - phi1).toFixed(4)} Wb</div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-slate-500">GGL Faraday (−N ΔΦ/Δt)</div>
                <div className={`mt-1 font-mono text-sm font-semibold ${isZeroChange ? 'text-[#BE123C]' : 'text-[#0F766E]'}`}>
                  {emfFaraday.toFixed(2)} V
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-slate-500">Generator AC (ε_max)</div>
                <div className="mt-1 font-mono text-sm font-semibold text-[#B45309]">{gen.maxEmfV.toFixed(2)} V</div>
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-3 text-slate-700">
              {isZeroChange
                ? 'Meskipun Φ ≠ 0 (' + phi1.toFixed(4) + ' Wb), karena ΔΦ = 0 tidak ada perubahan fluks sehingga GGL induksi = 0 V!'
                : emfFaraday < 0
                ? 'Fluks BERTAMBAH (+ΔΦ), sehingga arus induksi Hukum Lenz melawan pertambahan fluks (tanda negatif).'
                : 'Fluks BERKURANG (−ΔΦ), sehingga arus induksi Hukum Lenz memperkuat arah fluks semula untuk menahan penurunannya.'}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3 text-xs">
            <label className="block space-y-1">
              <span className="text-slate-600">Lilitan N: <strong className="font-mono text-slate-900">{turnsN}</strong></span>
              <input type="range" min={50} max={400} step={50} value={turnsN} onChange={(e) => setTurnsN(Number(e.target.value))} className="w-full accent-[#38A39B]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Medan Awal B₁: <strong className="font-mono text-slate-900">{bStart.toFixed(1)} T</strong></span>
              <input type="range" min={0} max={1} step={0.1} value={bStart} onChange={(e) => setBStart(Number(e.target.value))} className="w-full accent-[#5B8DEF]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Medan Akhir B₂: <strong className="font-mono text-slate-900">{bEnd.toFixed(1)} T</strong></span>
              <input type="range" min={0} max={1} step={0.1} value={bEnd} onChange={(e) => setBEnd(Number(e.target.value))} className="w-full accent-[#D49A4F]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Selang Waktu Δt: <strong className="font-mono text-slate-900">{deltaTS.toFixed(1)} s</strong> (ω={omega} rad/s)</span>
              <input type="range" min={0.1} max={1} step={0.1} value={deltaTS} onChange={(e) => setDeltaTS(Number(e.target.value))} className="w-full accent-[#38A39B]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Putar Generator ω: <strong className="font-mono text-slate-900">{omega} rad/s</strong></span>
              <input type="range" min={1} max={10} step={1} value={omega} onChange={(e) => setOmega(Number(e.target.value))} className="w-full accent-[#5B8DEF]" />
            </label>
          </div>
        </div>
      )}

      {mode === 'transformer' && (
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3 text-xs">
            <div className="font-semibold text-slate-900">Transformator Ideal (Arus AC)</div>
            <label className="block space-y-1">
              <span className="text-slate-600">Tegangan Primer V_p: <strong className="font-mono text-slate-900">{vp} V</strong></span>
              <input type="range" min={100} max={240} step={20} value={vp} onChange={(e) => setVp(Number(e.target.value))} className="w-full accent-[#5B8DEF]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Lilitan Primer N_p: <strong className="font-mono text-slate-900">{npTurns}</strong></span>
              <input type="range" min={200} max={2000} step={200} value={npTurns} onChange={(e) => setNpTurns(Number(e.target.value))} className="w-full accent-[#38A39B]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Lilitan Sekunder N_s: <strong className="font-mono text-slate-900">{nsTurns}</strong></span>
              <input type="range" min={100} max={3000} step={100} value={nsTurns} onChange={(e) => setNsTurns(Number(e.target.value))} className="w-full accent-[#D49A4F]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Arus Primer I_p: <strong className="font-mono text-slate-900">{ipAmp.toFixed(1)} A</strong></span>
              <input type="range" min={0.2} max={3} step={0.2} value={ipAmp} onChange={(e) => setIpAmp(Number(e.target.value))} className="w-full accent-[#38A39B]" />
            </label>
          </div>

          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3 text-xs">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-slate-500">Tegangan Sekunder V_s</div>
                <div className="mt-1 font-mono text-base font-semibold text-[#0F766E]">{trafo.vsV.toFixed(1)} V</div>
                <div className="mt-1 text-[11px] text-slate-500">
                  Jenis: {trafo.kind === 'step_up' ? 'Step-Up' : trafo.kind === 'step_down' ? 'Step-Down' : 'Isolasi (1:1)'}
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-slate-500">Arus Sekunder I_s</div>
                <div className="mt-1 font-mono text-base font-semibold text-[#B45309]">{trafo.isA.toFixed(2)} A</div>
                <div className="mt-1 text-[11px] text-slate-500">Daya Konstan: {trafo.powerW.toFixed(0)} W</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
