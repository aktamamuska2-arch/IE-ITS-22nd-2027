import { useState } from 'react';
import { kinematicsPosition, kinematicsVelocity } from '../../lib/mathEval';

function PSlider({
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (v: number) => void;
}) {
  return (
    <label className="flex flex-col gap-1 text-xs text-slate-600">
      <div className="flex items-center justify-between font-medium">
        <span>{label}</span>
        <span className="font-mono tabular-nums text-teal-700">
          {Number.isInteger(step) ? value : value.toFixed(1)}
          {unit ? ` ${unit}` : ''}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full cursor-pointer accent-teal-700"
      />
    </label>
  );
}

export function PhysicsVisualizer({ vizType }: { vizType: string }) {
  const [v0, setV0] = useState(2);
  const [acc, setAcc] = useState(2);
  const [time, setTime] = useState(3);
  const [mass, setMass] = useState(4);
  const [force, setForce] = useState(20);
  const [mu, setMu] = useState(0.2);
  const [dropH, setDropH] = useState(6);
  const [maxH] = useState(10);
  const [depth, setDepth] = useState(5);
  const [areaRatio, setAreaRatio] = useState(2);
  const [mLeft, setMLeft] = useState(6);
  const [rLeft, setRLeft] = useState(2);
  const [mRight, setMRight] = useState(4);
  const [rRight, setRRight] = useState(3);
  const [waveFreq, setWaveFreq] = useState(2);
  const [wavePhase, setWavePhase] = useState(0);
  const [heatQ, setHeatQ] = useState(400);
  const [circuitMode, setCircuitMode] = useState<'series' | 'parallel'>('parallel');
  const [volt, setVolt] = useState(12);
  const [res1, setRes1] = useState(6);
  const [res2, setRes2] = useState(3);
  const [turns, setTurns] = useState(100);
  const [omega, setOmega] = useState(2);
  const [m1, setM1] = useState(2);
  const [v1, setV1] = useState(6);
  const [m2, setM2] = useState(4);
  const [restitusi, setRestitusi] = useState(0);

  if (vizType === 'phys_kinematics') {
    const tMax = 6;
    const xNow = kinematicsPosition(0, v0, acc, time);
    const vNow = kinematicsVelocity(v0, acc, time);
    const xPts: string[] = [];
    const vPts: string[] = [];
    for (let t = 0; t <= tMax; t += 0.2) {
      xPts.push(`${40 + (t / tMax) * 320},${105 - Math.min(85, Math.max(-10, kinematicsPosition(0, v0, acc, t) * 1.4))}`);
      vPts.push(`${40 + (t / tMax) * 320},${195 - Math.min(60, Math.max(-10, kinematicsVelocity(v0, acc, t) * 3.2))}`);
    }
    return (
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <svg viewBox="0 0 400 220" className="w-full h-auto" role="img" aria-label="Grafik posisi dan kecepatan GLBB">
            <line x1="40" y1="105" x2="365" y2="105" stroke="#cbd5e1" />
            <polyline points={xPts.join(' ')} fill="none" stroke="#0f766e" strokeWidth="2.5" />
            <circle cx={40 + (time / tMax) * 320} cy={105 - Math.min(85, Math.max(-10, xNow * 1.4))} r="4.5" fill="#0f766e" />
            <text x="45" y="22" fontSize="11" fill="#0f766e">Posisi x(t) [m]</text>
            <line x1="40" y1="195" x2="365" y2="195" stroke="#cbd5e1" />
            <polyline points={vPts.join(' ')} fill="none" stroke="#1d4ed8" strokeWidth="2.5" />
            <circle cx={40 + (time / tMax) * 320} cy={195 - Math.min(60, Math.max(-10, vNow * 3.2))} r="4.5" fill="#1d4ed8" />
            <text x="45" y="132" fontSize="11" fill="#1d4ed8">Kecepatan v(t) [m/s]</text>
          </svg>
        </div>
        <div className="flex flex-col justify-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <PSlider label="Kecepatan awal (v₀)" value={v0} min={0} max={8} step={1} unit="m/s" onChange={setV0} />
          <PSlider label="Percepatan (a)" value={acc} min={0} max={4} step={0.5} unit="m/s²" onChange={setAcc} />
          <PSlider label="Waktu pengamatan (t)" value={time} min={0} max={6} step={0.5} unit="s" onChange={setTime} />
          <div className="border-t border-slate-200 pt-2 text-xs font-mono tabular-nums space-y-1">
            <div>x({time}) = {xNow.toFixed(1)} m</div>
            <div>v({time}) = {vNow.toFixed(1)} m/s</div>
          </div>
        </div>
      </div>
    );
  }

  if (vizType === 'phys_newton') {
    const g = 10;
    const fFrictionMax = mu * mass * g;
    const netF = Math.max(0, force - fFrictionMax);
    const aRes = netF / mass;
    return (
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <svg viewBox="0 0 400 200" className="w-full h-auto" role="img" aria-label="Free body diagram balok">
            <line x1="20" y1="145" x2="380" y2="145" stroke="#64748b" strokeWidth="2" />
            <rect x="160" y="90" width="80" height="55" rx="6" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2.5" />
            <text x="200" y="122" textAnchor="middle" fontSize="13" fontWeight="600" fill="#134e4a">{mass} kg</text>
            {/* Applied force arrow */}
            <line x1="240" y1="118" x2={240 + Math.min(110, force * 2.5)} y2="118" stroke="#1d4ed8" strokeWidth="4" />
            <text x={245 + Math.min(110, force * 2.5)} y="122" fontSize="11" fill="#1d4ed8">F={force}N</text>
            {/* Friction arrow */}
            <line x1="160" y1="132" x2={160 - Math.min(100, Math.min(force, fFrictionMax) * 2.5)} y2="132" stroke="#dc2626" strokeWidth="3.5" />
            <text x={152 - Math.min(100, Math.min(force, fFrictionMax) * 2.5)} y="136" textAnchor="end" fontSize="11" fill="#dc2626">f={Math.min(force, fFrictionMax).toFixed(1)}N</text>
            {/* Normal & Weight */}
            <line x1="200" y1="90" x2="200" y2="42" stroke="#059669" strokeWidth="2.5" />
            <text x="208" y="48" fontSize="10" fill="#059669">N = {mass * g} N</text>
            <line x1="200" y1="145" x2="200" y2="185" stroke="#475569" strokeWidth="2.5" />
            <text x="208" y="182" fontSize="10" fill="#475569">W = {mass * g} N</text>
          </svg>
        </div>
        <div className="flex flex-col justify-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <PSlider label="Massa (m)" value={mass} min={1} max={10} step={1} unit="kg" onChange={setMass} />
          <PSlider label="Gaya dorong (F)" value={force} min={0} max={50} step={2} unit="N" onChange={setForce} />
          <PSlider label="Koefisien gesek (μ)" value={mu} min={0} max={0.8} step={0.1} onChange={setMu} />
          <div className="border-t border-slate-200 pt-2 text-xs font-mono tabular-nums space-y-1">
            <div>f_maks = {fFrictionMax.toFixed(1)} N</div>
            <div className="font-semibold text-teal-800">a = {aRes.toFixed(2)} m/s² ({aRes > 0 ? 'Bergerak' : 'Diam'})</div>
          </div>
        </div>
      </div>
    );
  }

  if (vizType === 'phys_energy') {
    const g = 10;
    const em = mass * g * maxH;
    const ep = mass * g * dropH;
    const ek = em - ep;
    const v = Math.sqrt((2 * ek) / mass);
    return (
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="flex flex-col justify-center gap-4 rounded-lg border border-slate-200 bg-white p-5">
          <div className="grid grid-cols-3 gap-4 items-end h-44 pt-4">
            {[
              { label: 'Ep (Potensial)', val: ep, color: 'bg-teal-600' },
              { label: 'Ek (Kinetik)', val: ek, color: 'bg-amber-600' },
              { label: 'Em (Total)', val: em, color: 'bg-slate-700' },
            ].map((bar) => (
              <div key={bar.label} className="flex flex-col items-center gap-1 h-full justify-end">
                <div className="font-mono text-xs tabular-nums text-slate-700">{bar.val.toFixed(0)} J</div>
                <div className={`w-full max-w-[72px] rounded-t ${bar.color}`} style={{ height: `${Math.max(4, (bar.val / em) * 100)}%` }} />
                <div className="text-[11px] text-center text-slate-600">{bar.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col justify-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <PSlider label="Massa benda (m)" value={mass} min={1} max={8} step={1} unit="kg" onChange={setMass} />
          <PSlider label="Ketinggian (h)" value={dropH} min={0} max={maxH} step={0.5} unit="m" onChange={setDropH} />
          <div className="border-t border-slate-200 pt-2 text-xs font-mono tabular-nums">
            Kecepatan saat h={dropH}m: <strong>{v.toFixed(2)} m/s</strong>
          </div>
        </div>
      </div>
    );
  }

  if (vizType === 'phys_fluid') {
    const pressureKPa = (1000 * 10 * depth) / 1000 + 101.3;
    const v2 = 2 * areaRatio;
    return (
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="grid grid-cols-2 gap-4 rounded-lg border border-slate-200 bg-white p-4 items-center">
          <div className="space-y-2 text-center">
            <div className="text-xs font-semibold text-slate-700">Tekanan Hidrostatis</div>
            <div className="mx-auto w-24 h-32 rounded border border-teal-300 bg-teal-50 relative overflow-hidden">
              <div className="absolute bottom-0 inset-x-0 bg-teal-500/30" style={{ height: `${(depth / 20) * 100}%` }} />
              <div className="absolute bottom-2 inset-x-0 font-mono text-[11px] font-semibold text-teal-900">{pressureKPa.toFixed(1)} kPa</div>
            </div>
          </div>
          <div className="space-y-2 text-center">
            <div className="text-xs font-semibold text-slate-700">Kontinuitas Pipa (v₁ = 2 m/s)</div>
            <svg viewBox="0 0 180 110" className="w-full h-auto" aria-label="Pipa menyempit">
              <rect x="10" y="25" width="75" height="60" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
              <rect x="85" y={55 - 30 / areaRatio} width="85" height={60 / areaRatio} fill="#38bdf8" fillOpacity="0.6" stroke="#0284c7" strokeWidth="2" />
              <text x="47" y="59" textAnchor="middle" fontSize="10" fill="#0c4a6e">2 m/s</text>
              <text x="128" y="59" textAnchor="middle" fontSize="10" fill="#0c4a6e">{v2.toFixed(1)} m/s</text>
            </svg>
          </div>
        </div>
        <div className="flex flex-col justify-center gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <PSlider label="Kedalaman air (h)" value={depth} min={1} max={20} step={1} unit="m" onChange={setDepth} />
          <PSlider label="Rasio luas A₁ / A₂" value={areaRatio} min={1} max={4} step={0.5} onChange={setAreaRatio} />
          <p className="text-xs text-slate-600">
            Saat pipa menyempit {areaRatio}×, kelajuan naik menjadi {v2.toFixed(1)} m/s dan tekanan statis turun.
          </p>
        </div>
      </div>
    );
  }

  if (vizType === 'phys_torque') {
    const tL = mLeft * rLeft * 10;
    const tR = mRight * rRight * 10;
    const tilt = Math.max(-18, Math.min(18, (tR - tL) * 0.15));
    return (
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <svg viewBox="0 0 400 180" className="w-full h-auto" role="img" aria-label="Simulasi jungkat-jungkit torsi">
            <polygon points="182,145 200,115 218,145" fill="#475569" />
            <g transform={`rotate(${tilt} 200 115)`}>
              <rect x="60" y="108" width="280" height="10" rx="3" fill="#0f766e" />
              <rect x={200 - rLeft * 30 - 16} y="76" width="32" height="32" rx="4" fill="#1d4ed8" />
              <text x={200 - rLeft * 30} y="96" textAnchor="middle" fontSize="11" fill="white">{mLeft}kg</text>
              <rect x={200 + rRight * 30 - 16} y="76" width="32" height="32" rx="4" fill="#b45309" />
              <text x={200 + rRight * 30} y="96" textAnchor="middle" fontSize="11" fill="white">{mRight}kg</text>
            </g>
            <text x="200" y="170" textAnchor="middle" fontSize="11" fill={Math.abs(tL - tR) < 1 ? '#059669' : '#b45309'} fontWeight="600">
              {Math.abs(tL - tR) < 1 ? 'SEIMBANG (Στ = 0)' : tL > tR ? 'Berat ke Kiri' : 'Berat ke Kanan'}
            </text>
          </svg>
        </div>
        <div className="flex flex-col gap-2.5 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <PSlider label="Massa kiri" value={mLeft} min={1} max={10} step={1} unit="kg" onChange={setMLeft} />
          <PSlider label="Lengan kiri" value={rLeft} min={1} max={4} step={0.5} unit="m" onChange={setRLeft} />
          <PSlider label="Massa kanan" value={mRight} min={1} max={10} step={1} unit="kg" onChange={setMRight} />
          <PSlider label="Lengan kanan" value={rRight} min={1} max={4} step={0.5} unit="m" onChange={setRRight} />
          <div className="border-t border-slate-200 pt-2 text-xs font-mono tabular-nums">
            τ kiri = {tL.toFixed(0)} N·m · τ kanan = {tR.toFixed(0)} N·m
          </div>
        </div>
      </div>
    );
  }

  if (vizType === 'phys_wave') {
    const pRad = (wavePhase * Math.PI) / 180;
    const pts1: string[] = [];
    const pts2: string[] = [];
    const ptsS: string[] = [];
    for (let i = 0; i <= 100; i++) {
      const x = (i / 100) * Math.PI * 2 * waveFreq;
      const y1 = Math.sin(x);
      const y2 = Math.sin(x + pRad);
      const sx = 20 + (i / 100) * 360;
      pts1.push(`${sx},${110 - y1 * 30}`);
      pts2.push(`${sx},${110 - y2 * 30}`);
      ptsS.push(`${sx},${110 - (y1 + y2) * 28}`);
    }
    return (
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <svg viewBox="0 0 400 220" className="w-full h-auto" role="img" aria-label="Superposisi dua gelombang">
            <line x1="20" y1="110" x2="380" y2="110" stroke="#cbd5e1" />
            <polyline points={pts1.join(' ')} fill="none" stroke="#1d4ed8" strokeWidth="1.5" strokeDasharray="4 3" />
            <polyline points={pts2.join(' ')} fill="none" stroke="#0f766e" strokeWidth="1.5" strokeDasharray="4 3" />
            <polyline points={ptsS.join(' ')} fill="none" stroke="#b45309" strokeWidth="2.8" />
            <text x="20" y="22" fontSize="11" fill="#b45309">Superposisi (y₁ + y₂)</text>
          </svg>
        </div>
        <div className="flex flex-col justify-center gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <PSlider label="Frekuensi relatif" value={waveFreq} min={1} max={5} step={1} onChange={setWaveFreq} />
          <PSlider label="Beda fase (φ)" value={wavePhase} min={0} max={180} step={15} unit="°" onChange={setWavePhase} />
          <p className="text-xs text-slate-600">
            {wavePhase === 0 ? 'Sefase (0°): interferensi konstruktif maksimum.' : wavePhase === 180 ? 'Berlawanan fase (180°): interferensi destruktif saling meniadakan.' : 'Superposisi parsial di antara konstruktif dan destruktif.'}
          </p>
        </div>
      </div>
    );
  }

  if (vizType === 'phys_heat') {
    // Heating curve for 1 kg ice from -20°C to 120°C (kJ illustrative milestones: 0-42 ice, 42-376 melt, 376-796 heat water, 796-1100 boil)
    const tempAt = (q: number) => {
      if (q <= 42) return -20 + (q / 42) * 20;
      if (q <= 376) return 0;
      if (q <= 796) return ((q - 376) / 420) * 100;
      return 100;
    };
    const phaseAt = (q: number) => {
      if (q <= 42) return 'Es (kalor sensibel)';
      if (q <= 376) return 'Mencair (kalor laten lebur)';
      if (q <= 796) return 'Air cair (kalor sensibel)';
      return 'Mendidih (kalor laten uap)';
    };
    const sx = (q: number) => 40 + (q / 1000) * 330;
    const sy = (t: number) => 170 - (t / 120) * 140;
    return (
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <svg viewBox="0 0 400 205" className="w-full h-auto" role="img" aria-label="Kurva pemanasan es menjadi uap">
            <line x1="40" y1="170" x2="375" y2="170" stroke="#94a3b8" />
            <line x1="40" y1="20" x2="40" y2="185" stroke="#94a3b8" />
            <polyline
              points={`${sx(0)},${sy(-20)} ${sx(42)},${sy(0)} ${sx(376)},${sy(0)} ${sx(796)},${sy(100)} ${sx(1000)},${sy(100)}`}
              fill="none"
              stroke="#dc2626"
              strokeWidth="2.5"
            />
            <circle cx={sx(heatQ)} cy={sy(tempAt(heatQ))} r="5.5" fill="#1d4ed8" />
            <text x="45" y="28" fontSize="11" fill="#475569">Suhu (°C) vs Kalor Q (kJ)</text>
          </svg>
        </div>
        <div className="flex flex-col justify-center gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <PSlider label="Kalor diberikan (Q)" value={heatQ} min={0} max={1000} step={20} unit="kJ" onChange={setHeatQ} />
          <div className="border-t border-slate-200 pt-2 text-xs font-mono tabular-nums space-y-1">
            <div>Suhu: <strong>{tempAt(heatQ).toFixed(1)} °C</strong></div>
            <div className="font-sans text-slate-700">Fase: {phaseAt(heatQ)}</div>
          </div>
        </div>
      </div>
    );
  }

  if (vizType === 'phys_circuit') {
    const rEq = circuitMode === 'series' ? res1 + res2 : (res1 * res2) / (res1 + res2);
    const current = volt / rEq;
    const power = volt * current;
    return (
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="flex flex-col items-center justify-center rounded-lg border border-slate-200 bg-white p-5">
          <svg viewBox="0 0 360 150" className="w-full max-w-md h-auto" role="img" aria-label="Diagram rangkaian listrik DC">
            <rect x="40" y="30" width="280" height="90" rx="8" fill="none" stroke="#334155" strokeWidth="2.5" />
            <rect x="28" y="60" width="24" height="30" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
            <text x="40" y="79" textAnchor="middle" fontSize="10" fill="#92400e">{volt}V</text>
            {circuitMode === 'series' ? (
              <>
                <rect x="120" y="18" width="52" height="24" rx="4" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2" />
                <text x="146" y="34" textAnchor="middle" fontSize="10" fill="#134e4a">R₁={res1}Ω</text>
                <rect x="210" y="18" width="52" height="24" rx="4" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="2" />
                <text x="236" y="34" textAnchor="middle" fontSize="10" fill="#1e3a8a">R₂={res2}Ω</text>
              </>
            ) : (
              <>
                <line x1="160" y1="30" x2="160" y2="120" stroke="#334155" strokeWidth="2.5" />
                <rect x="134" y="62" width="52" height="26" rx="4" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2" />
                <text x="160" y="79" textAnchor="middle" fontSize="10" fill="#134e4a">R₁={res1}Ω</text>
                <rect x="294" y="62" width="52" height="26" rx="4" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="2" />
                <text x="320" y="79" textAnchor="middle" fontSize="10" fill="#1e3a8a">R₂={res2}Ω</text>
              </>
            )}
          </svg>
        </div>
        <div className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <div className="flex gap-1 rounded-md bg-slate-200/70 p-1">
            <button onClick={() => setCircuitMode('series')} className={`flex-1 rounded py-1.5 text-xs font-medium ${circuitMode === 'series' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}`}>Seri</button>
            <button onClick={() => setCircuitMode('parallel')} className={`flex-1 rounded py-1.5 text-xs font-medium ${circuitMode === 'parallel' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}`}>Paralel</button>
          </div>
          <PSlider label="Tegangan (V)" value={volt} min={3} max={24} step={3} unit="V" onChange={setVolt} />
          <PSlider label="R₁" value={res1} min={2} max={12} step={1} unit="Ω" onChange={setRes1} />
          <PSlider label="R₂" value={res2} min={2} max={12} step={1} onChange={setRes2} />
          <div className="border-t border-slate-200 pt-2 text-xs font-mono tabular-nums space-y-1">
            <div>R_total = {rEq.toFixed(2)} Ω</div>
            <div>I_total = {current.toFixed(2)} A · Daya = {power.toFixed(1)} W</div>
          </div>
        </div>
      </div>
    );
  }

  if (vizType === 'phys_induction') {
    const fluxPts: string[] = [];
    const emfPts: string[] = [];
    for (let i = 0; i <= 100; i++) {
      const t = (i / 100) * Math.PI * 2;
      fluxPts.push(`${25 + i * 3.5},${100 - Math.cos(t * omega) * 40}`);
      emfPts.push(`${25 + i * 3.5},${100 - Math.sin(t * omega) * Math.min(68, (turns / 100) * omega * 18)}`);
    }
    const maxEmf = turns * 0.02 * omega;
    return (
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <svg viewBox="0 0 400 200" className="w-full h-auto" role="img" aria-label="Fluks magnetik dan GGL induksi">
            <line x1="25" y1="100" x2="375" y2="100" stroke="#cbd5e1" />
            <polyline points={fluxPts.join(' ')} fill="none" stroke="#1d4ed8" strokeWidth="2" />
            <polyline points={emfPts.join(' ')} fill="none" stroke="#b45309" strokeWidth="2.5" />
            <text x="25" y="22" fontSize="11" fill="#1d4ed8">Fluks Φ(t) = BA cos(ωt)</text>
            <text x="200" y="22" fontSize="11" fill="#b45309">GGL ε(t) = −N dΦ/dt</text>
          </svg>
        </div>
        <div className="flex flex-col justify-center gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <PSlider label="Jumlah lilitan (N)" value={turns} min={50} max={250} step={25} onChange={setTurns} />
          <PSlider label="Kecepatan sudut (ω)" value={omega} min={1} max={4} step={0.5} unit="rad/s" onChange={setOmega} />
          <div className="border-t border-slate-200 pt-2 text-xs font-mono tabular-nums">
            GGL puncak ≈ <strong>{maxEmf.toFixed(1)} V</strong> (dengan Φ₀ = 0.02 Wb)
          </div>
        </div>
      </div>
    );
  }

  // phys_momentum
  const pTotal = m1 * v1;
  const v1After = ((m1 - restitusi * m2) / (m1 + m2)) * v1;
  const v2After = ((m1 * (1 + restitusi)) / (m1 + m2)) * v1;
  return (
    <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
      <div className="flex flex-col justify-center gap-4 rounded-lg border border-slate-200 bg-white p-5">
        <div className="grid grid-cols-2 gap-4 text-xs">
          <div className="rounded-lg border border-slate-200 p-3 space-y-1">
            <div className="font-semibold text-slate-800">Sebelum Tumbukan</div>
            <div className="font-mono tabular-nums text-blue-700">A ({m1} kg): v₁ = {v1} m/s</div>
            <div className="font-mono tabular-nums text-slate-600">B ({m2} kg): v₂ = 0 m/s</div>
            <div className="pt-1 font-mono font-semibold">p_total = {pTotal.toFixed(1)} kg·m/s</div>
          </div>
          <div className="rounded-lg border border-teal-200 bg-teal-50/40 p-3 space-y-1">
            <div className="font-semibold text-teal-900">Sesudah Tumbukan (e = {restitusi})</div>
            <div className="font-mono tabular-nums text-blue-700">A: v₁′ = {v1After.toFixed(2)} m/s</div>
            <div className="font-mono tabular-nums text-teal-700">B: v₂′ = {v2After.toFixed(2)} m/s</div>
            <div className="pt-1 font-mono font-semibold">p_total′ = {(m1 * v1After + m2 * v2After).toFixed(1)} kg·m/s</div>
          </div>
        </div>
      </div>
      <div className="flex flex-col justify-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
        <PSlider label="Massa A (m₁)" value={m1} min={1} max={8} step={1} unit="kg" onChange={setM1} />
        <PSlider label="Kecepatan awal A" value={v1} min={2} max={12} step={1} unit="m/s" onChange={setV1} />
        <PSlider label="Massa B (m₂)" value={m2} min={1} max={8} step={1} unit="kg" onChange={setM2} />
        <PSlider label="Restitusi (e)" value={restitusi} min={0} max={1} step={0.5} onChange={setRestitusi} />
      </div>
    </div>
  );
}
