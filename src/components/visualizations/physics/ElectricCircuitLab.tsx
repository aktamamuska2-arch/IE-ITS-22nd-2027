import { useEffect, useState } from 'react';
import { CircuitTopology, dcCircuitSolver } from '../../../lib/statsPhysicsEval';

type Mode = 'ohm' | 'series_parallel' | 'mixed';

export function ElectricCircuitLab({ initialMode }: { initialMode?: string }) {
  const resolveTopology = (m?: string): CircuitTopology => {
    if (m === 'ohm') return 'single';
    if (m === 'series_parallel') return 'parallel';
    if (m === 'mixed') return 'mixed';
    return 'mixed';
  };

  const [topology, setTopology] = useState<CircuitTopology>(() => resolveTopology(initialMode));
  useEffect(() => {
    setTopology(resolveTopology(initialMode));
  }, [initialMode]);

  const [volt, setVolt] = useState(12);
  const [r1, setR1] = useState(2);
  const [r2, setR2] = useState(6);
  const [r3, setR3] = useState(3);

  const res = dcCircuitSolver(topology, volt, r1, r2, r3);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-200 pb-3">
        {[
          { id: 'single' as const, label: 'Tunggal (Hukum Ohm)' },
          { id: 'series' as const, label: 'Seri (R₁ + R₂)' },
          { id: 'parallel' as const, label: 'Paralel (R₁ ∥ R₂)' },
          { id: 'mixed' as const, label: 'Kombinasi (R₁ + R₂∥R₃)' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTopology(t.id)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              topology === t.id
                ? 'bg-[#0D9488] text-white'
                : 'bg-slate-50 text-slate-600 hover:text-slate-900 border border-slate-200'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3">
          <svg viewBox="0 0 380 155" className="w-full h-auto" role="img" aria-label="Diagram rangkaian listrik DC">
            <rect x="40" y="30" width="300" height="95" rx="8" fill="none" stroke="#64748B" strokeWidth="2.5" />
            <rect x="26" y="62" width="28" height="32" rx="3" fill="#FFFBEB" stroke="#D97706" strokeWidth="2" />
            <text x="40" y="82" textAnchor="middle" fontSize="10" fontWeight="600" fill="#B45309">{volt}V</text>

            {topology === 'single' && (
              <>
                <rect x="160" y="18" width="60" height="24" rx="4" fill="#F0FDFA" stroke="#0D9488" strokeWidth="2" />
                <text x="190" y="34" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#0F766E">R₁={r1}Ω</text>
              </>
            )}

            {topology === 'series' && (
              <>
                <rect x="115" y="18" width="56" height="24" rx="4" fill="#F0FDFA" stroke="#0D9488" strokeWidth="2" />
                <text x="143" y="34" textAnchor="middle" fontSize="10" fontWeight="600" fill="#0F766E">R₁={r1}Ω</text>
                <rect x="220" y="18" width="56" height="24" rx="4" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
                <text x="248" y="34" textAnchor="middle" fontSize="10" fontWeight="600" fill="#1D4ED8">R₂={r2}Ω</text>
              </>
            )}

            {topology === 'parallel' && (
              <>
                <line x1="185" y1="30" x2="185" y2="125" stroke="#64748B" strokeWidth="2.5" />
                <rect x="157" y="64" width="56" height="26" rx="4" fill="#F0FDFA" stroke="#0D9488" strokeWidth="2" />
                <text x="185" y="81" textAnchor="middle" fontSize="10" fontWeight="600" fill="#0F766E">R₁={r1}Ω</text>
                <rect x="312" y="64" width="56" height="26" rx="4" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
                <text x="340" y="81" textAnchor="middle" fontSize="10" fontWeight="600" fill="#1D4ED8">R₂={r2}Ω</text>
              </>
            )}

            {topology === 'mixed' && (
              <>
                <rect x="92" y="18" width="56" height="24" rx="4" fill="#F0FDFA" stroke="#0D9488" strokeWidth="2" />
                <text x="120" y="34" textAnchor="middle" fontSize="10" fontWeight="600" fill="#0F766E">R₁={r1}Ω</text>
                <line x1="215" y1="30" x2="215" y2="125" stroke="#64748B" strokeWidth="2.5" />
                <rect x="187" y="64" width="56" height="26" rx="4" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
                <text x="215" y="81" textAnchor="middle" fontSize="10" fontWeight="600" fill="#1D4ED8">R₂={r2}Ω</text>
                <rect x="312" y="64" width="56" height="26" rx="4" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="2" />
                <text x="340" y="81" textAnchor="middle" fontSize="10" fontWeight="600" fill="#6D28D9">R₃={r3}Ω</text>
              </>
            )}
          </svg>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
            <div className="rounded bg-slate-50 p-2.5">
              <div className="text-slate-500">R_ekivalen</div>
              <div className="font-mono font-semibold text-slate-900">{res.rEqOhm.toFixed(2)} Ω</div>
            </div>
            <div className="rounded bg-slate-50 p-2.5">
              <div className="text-slate-500">Arus Total I</div>
              <div className="font-mono font-semibold text-[#0F766E]">{res.totalCurrentA.toFixed(2)} A</div>
            </div>
            <div className="rounded bg-slate-50 p-2.5">
              <div className="text-slate-500">Daya Sumber (V·I)</div>
              <div className="font-mono font-semibold text-[#B45309]">{res.totalPowerW.toFixed(1)} W</div>
            </div>
            <div className="rounded bg-slate-50 p-2.5">
              <div className="text-slate-500">Jumlah Daya Resistor</div>
              <div className="font-mono font-semibold text-[#15803D]">{res.powerCheckSumW.toFixed(1)} W</div>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs font-mono text-slate-700 flex flex-wrap gap-4">
            <span>I₁={res.i1A.toFixed(2)}A (V₁={res.v1V.toFixed(1)}V)</span>
            {topology !== 'single' && <span>I₂={res.i2A.toFixed(2)}A (V₂={res.v2V.toFixed(1)}V)</span>}
            {topology === 'mixed' && <span>I₃={res.i3A.toFixed(2)}A (V₃={res.v3V.toFixed(1)}V)</span>}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3 text-xs">
          <div className="font-semibold text-slate-900">Pengaturan Komponen DC</div>
          <label className="block space-y-1">
            <span className="text-slate-600">Tegangan Sumber V: <strong className="font-mono text-slate-900">{volt} V</strong></span>
            <input type="range" min={6} max={24} step={3} value={volt} onChange={(e) => setVolt(Number(e.target.value))} className="w-full accent-[#D49A4F]" />
          </label>
          <label className="block space-y-1">
            <span className="text-slate-600">Resistor R₁: <strong className="font-mono text-slate-900">{r1} Ω</strong></span>
            <input type="range" min={1} max={12} step={1} value={r1} onChange={(e) => setR1(Number(e.target.value))} className="w-full accent-[#38A39B]" />
          </label>
          {topology !== 'single' && (
            <label className="block space-y-1">
              <span className="text-slate-600">Resistor R₂: <strong className="font-mono text-slate-900">{r2} Ω</strong></span>
              <input type="range" min={1} max={12} step={1} value={r2} onChange={(e) => setR2(Number(e.target.value))} className="w-full accent-[#5B8DEF]" />
            </label>
          )}
          {topology === 'mixed' && (
            <label className="block space-y-1">
              <span className="text-slate-600">Resistor R₃: <strong className="font-mono text-slate-900">{r3} Ω</strong></span>
              <input type="range" min={1} max={12} step={1} value={r3} onChange={(e) => setR3(Number(e.target.value))} className="w-full accent-[#9A80E8]" />
            </label>
          )}
        </div>
      </div>
    </div>
  );
}
