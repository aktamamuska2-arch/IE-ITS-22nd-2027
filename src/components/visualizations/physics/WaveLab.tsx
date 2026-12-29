import { useEffect, useState } from 'react';
import {
  dopplerFrequency,
  standingWaveString,
  waveBasicMetrics,
} from '../../../lib/statsPhysicsEval';

type Mode = 'wave' | 'standing' | 'doppler';

export function WaveLab({ initialMode }: { initialMode?: string }) {
  const resolveMode = (m?: string): Mode =>
    m === 'standing' || m === 'doppler' ? m : 'wave';

  const [mode, setMode] = useState<Mode>(() => resolveMode(initialMode));
  useEffect(() => {
    setMode(resolveMode(initialMode));
  }, [initialMode]);

  // Traveling wave & superposition
  const [wavelengthM, setWavelengthM] = useState(2);
  const [freqHz, setFreqHz] = useState(5);
  const [phaseDeg, setPhaseDeg] = useState(0);

  // Standing wave
  const [stringLen, setStringLen] = useState(1);
  const [tensionN, setTensionN] = useState(100);
  const [harmonicN, setHarmonicN] = useState(2);

  // Acoustics & Doppler
  const [fSource, setFSource] = useState(640);
  const [vSource, setVSource] = useState(20);
  const [vObs, setVObs] = useState(0);
  const [sourceToward, setSourceToward] = useState(true);
  const [nSourcesDb, setNSourcesDb] = useState(10);

  const basic = waveBasicMetrics(wavelengthM, freqHz);
  const standing = standingWaveString(stringLen, tensionN, 0.01, harmonicN);
  const fHeard = dopplerFrequency({
    fSourceHz: fSource,
    vSoundMs: 340,
    vObserverMs: vObs,
    vSourceMs: vSource,
    observerApproaching: true,
    sourceApproaching: sourceToward,
  });
  const dBTotal = 60 + 10 * Math.log10(Math.max(1, nSourcesDb));

  // Superposition polyline
  const phaseRad = (phaseDeg * Math.PI) / 180;
  const p1: string[] = [];
  const p2: string[] = [];
  const pSum: string[] = [];
  for (let i = 0; i <= 100; i++) {
    const theta = (i / 100) * Math.PI * 2 * (4 / wavelengthM);
    const y1 = Math.sin(theta);
    const y2 = Math.sin(theta + phaseRad);
    const sx = 20 + i * 3.6;
    p1.push(`${sx},${85 - y1 * 22}`);
    p2.push(`${sx},${85 - y2 * 22}`);
    pSum.push(`${sx},${85 - (y1 + y2) * 20}`);
  }

  // Standing wave envelope (+ and -)
  const swUpper: string[] = [];
  const swLower: string[] = [];
  for (let i = 0; i <= 100; i++) {
    const frac = i / 100;
    const amp = Math.sin(harmonicN * Math.PI * frac);
    const sx = 30 + frac * 340;
    swUpper.push(`${sx},${85 - amp * 42}`);
    swLower.push(`${sx},${85 + amp * 42}`);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-200 pb-3">
        {[
          { id: 'wave' as const, label: 'Gelombang Berjalan & Superposisi' },
          { id: 'standing' as const, label: 'Stasioner Dawai (Simpul & Perut)' },
          { id: 'doppler' as const, label: 'Efek Doppler & Desibel' },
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

      {mode === 'wave' && (
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3">
            <svg viewBox="0 0 400 170" className="w-full h-auto" role="img" aria-label="Superposisi dua gelombang sinusoidal">
              <line x1="20" y1="85" x2="380" y2="85" stroke="#CBD5E1" />
              <polyline points={p1.join(' ')} fill="none" stroke="#5B8DEF" strokeWidth="1.5" strokeDasharray="4 3" />
              <polyline points={p2.join(' ')} fill="none" stroke="#38A39B" strokeWidth="1.5" strokeDasharray="4 3" />
              <polyline points={pSum.join(' ')} fill="none" stroke="#D49A4F" strokeWidth="2.8" />
              <text x="20" y="20" fontSize="11" fill="#D49A4F">Resultan y₁ + y₂ (beda fase {phaseDeg}°)</text>
            </svg>
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="rounded bg-slate-50 p-2.5">
                <div className="text-slate-500">Cepat Rambat (v = λf)</div>
                <div className="font-mono font-semibold text-[#0F766E]">{basic.speedMs.toFixed(1)} m/s</div>
              </div>
              <div className="rounded bg-slate-50 p-2.5">
                <div className="text-slate-500">Periode (T = 1/f)</div>
                <div className="font-mono font-semibold text-slate-900">{basic.periodS.toFixed(3)} s</div>
              </div>
              <div className="rounded bg-slate-50 p-2.5">
                <div className="text-slate-500">Bilangan k = 2π/λ</div>
                <div className="font-mono font-semibold text-[#1D4ED8]">{basic.waveNumberK.toFixed(2)} rad/m</div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3 text-xs">
            <label className="block space-y-1">
              <span className="text-slate-600">Panjang Gelombang λ: <strong className="font-mono text-slate-900">{wavelengthM.toFixed(1)} m</strong></span>
              <input type="range" min={0.5} max={4} step={0.5} value={wavelengthM} onChange={(e) => setWavelengthM(Number(e.target.value))} className="w-full accent-[#38A39B]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Frekuensi f: <strong className="font-mono text-slate-900">{freqHz} Hz</strong></span>
              <input type="range" min={1} max={12} step={1} value={freqHz} onChange={(e) => setFreqHz(Number(e.target.value))} className="w-full accent-[#5B8DEF]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Beda Fase φ: <strong className="font-mono text-slate-900">{phaseDeg}°</strong></span>
              <input type="range" min={0} max={180} step={15} value={phaseDeg} onChange={(e) => setPhaseDeg(Number(e.target.value))} className="w-full accent-[#D49A4F]" />
            </label>
          </div>
        </div>
      )}

      {mode === 'standing' && (
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3">
            <svg viewBox="0 0 400 170" className="w-full h-auto" role="img" aria-label="Gelombang stasioner dawai pada harmonik ke-n">
              <line x1="30" y1="85" x2="370" y2="85" stroke="#CBD5E1" />
              <polyline points={swUpper.join(' ')} fill="none" stroke="#38A39B" strokeWidth="2.5" />
              <polyline points={swLower.join(' ')} fill="none" stroke="#38A39B" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.7" />
              {Array.from({ length: standing.nodes }, (_, idx) => {
                const nx = 30 + (idx / harmonicN) * 340;
                return <circle key={idx} cx={nx} cy="85" r="4.5" fill="#B45309" />;
              })}
              <text x="30" y="22" fontSize="11" fill="#0F766E">
                Harmonik n = {harmonicN} · {standing.nodes} Simpul · {standing.antinodes} Perut
              </text>
            </svg>
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="rounded bg-slate-50 p-2.5">
                <div className="text-slate-500">Cepat Rambat √(F/μ)</div>
                <div className="font-mono font-semibold text-slate-900">{standing.waveSpeedMs.toFixed(1)} m/s</div>
              </div>
              <div className="rounded bg-slate-50 p-2.5">
                <div className="text-slate-500">Panjang λ_n</div>
                <div className="font-mono font-semibold text-[#1D4ED8]">{standing.wavelengthM.toFixed(2)} m</div>
              </div>
              <div className="rounded bg-slate-50 p-2.5">
                <div className="text-slate-500">Frekuensi f_{harmonicN}</div>
                <div className="font-mono font-semibold text-[#0F766E]">{standing.frequencyHz.toFixed(1)} Hz</div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3 text-xs">
            <label className="block space-y-1">
              <span className="text-slate-600">Harmonik ke-n: <strong className="font-mono text-slate-900">{harmonicN}</strong></span>
              <input type="range" min={1} max={5} step={1} value={harmonicN} onChange={(e) => setHarmonicN(Number(e.target.value))} className="w-full accent-[#D49A4F]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Panjang Dawai L: <strong className="font-mono text-slate-900">{stringLen.toFixed(1)} m</strong></span>
              <input type="range" min={0.5} max={2} step={0.5} value={stringLen} onChange={(e) => setStringLen(Number(e.target.value))} className="w-full accent-[#38A39B]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Tegangan F (μ=0,01): <strong className="font-mono text-slate-900">{tensionN} N</strong></span>
              <input type="range" min={25} max={225} step={25} value={tensionN} onChange={(e) => setTensionN(Number(e.target.value))} className="w-full accent-[#38A39B]" />
            </label>
          </div>
        </div>
      )}

      {mode === 'doppler' && (
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3 text-xs">
            <div className="font-semibold text-slate-900">Efek Doppler (v_bunyi = 340 m/s) & Skala Desibel</div>
            <label className="block space-y-1">
              <span className="text-slate-600">Frekuensi Sumber f_s: <strong className="font-mono text-slate-900">{fSource} Hz</strong></span>
              <input type="range" min={300} max={1000} step={20} value={fSource} onChange={(e) => setFSource(Number(e.target.value))} className="w-full accent-[#38A39B]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Kelajuan Sumber v_s: <strong className="font-mono text-slate-900">{vSource} m/s</strong></span>
              <input type="range" min={0} max={60} step={5} value={vSource} onChange={(e) => setVSource(Number(e.target.value))} className="w-full accent-[#5B8DEF]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Kelajuan Pengamat (mendekat) v_p: <strong className="font-mono text-slate-900">{vObs} m/s</strong></span>
              <input type="range" min={0} max={40} step={5} value={vObs} onChange={(e) => setVObs(Number(e.target.value))} className="w-full accent-[#5B8DEF]" />
            </label>
            <div className="flex gap-2">
              <button type="button" onClick={() => setSourceToward(true)} className={`flex-1 rounded py-1.5 text-xs font-medium ${sourceToward ? 'bg-[#0D9488] text-white' : 'bg-white text-slate-600 border border-slate-200'}`}>Sumber Mendekat (−v_s)</button>
              <button type="button" onClick={() => setSourceToward(false)} className={`flex-1 rounded py-1.5 text-xs font-medium ${!sourceToward ? 'bg-[#D97706] text-white' : 'bg-white text-slate-600 border border-slate-200'}`}>Sumber Menjauh (+v_s)</button>
            </div>
            <label className="block space-y-1 pt-2 border-t border-slate-200">
              <span className="text-slate-600">Jumlah Mesin Identik (masing-masing 60 dB): <strong className="font-mono text-slate-900">{nSourcesDb}</strong></span>
              <input type="range" min={1} max={100} step={1} value={nSourcesDb} onChange={(e) => setNSourcesDb(Number(e.target.value))} className="w-full accent-[#D49A4F]" />
            </label>
          </div>

          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3 text-xs">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-slate-500">Frekuensi Terdengar f_p</div>
                <div className="mt-1 font-mono text-base font-semibold text-[#0F766E]">{fHeard.toFixed(1)} Hz</div>
                <div className="mt-1 text-[11px] text-slate-500">Δf = {(fHeard - fSource >= 0 ? '+' : '')}{(fHeard - fSource).toFixed(1)} Hz</div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-slate-500">Taraf Intensitas Total</div>
                <div className="mt-1 font-mono text-base font-semibold text-[#B45309]">{dBTotal.toFixed(1)} dB</div>
                <div className="mt-1 text-[11px] text-slate-500">60 + 10·log₁₀({nSourcesDb})</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
