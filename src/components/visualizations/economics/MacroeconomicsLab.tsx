import { useState } from 'react';

interface Props {
  initialMode?: string;
}

const PHASES = [
  { id: 'expansion', name: 'Expansion', output: 'Tumbuh', unemployment: 'Turun', inflation: 'Naik bertahap', desc: 'Produksi, investasi pabrik, dan belanja rumah tangga meningkat.' },
  { id: 'peak', name: 'Peak', output: 'Maksimum', unemployment: 'Sangat rendah', inflation: 'Tinggi / overheat', desc: 'Kapasitas pabrik hampir penuh; risiko tekanan upah dan inflasi memuncak.' },
  { id: 'recession', name: 'Recession', output: 'Menurun', unemployment: 'Meningkat', inflation: 'Melambat', desc: 'Penjualan turun, perusahaan menunda ekspansi dan memangkas jam kerja.' },
  { id: 'trough', name: 'Trough', output: 'Minimum', unemployment: 'Tinggi', inflation: 'Rendah / stabil', desc: 'Titik terendah kontraksi sebelum pemulihan dan stimulus mulai bekerja.' },
];

export function MacroeconomicsLab({ initialMode }: Props) {
  const [mode, setMode] = useState<'adas' | 'cycle'>(initialMode === 'cycle' ? 'cycle' : 'adas');
  const [adShift, setAdShift] = useState(0);
  const [srasShift, setSrasShift] = useState(0);
  const [phaseId, setPhaseId] = useState('expansion');

  const w = 440;
  const h = 250;
  const pad = { l: 46, r: 22, t: 20, b: 36 };
  const pw = w - pad.l - pad.r;
  const ph = h - pad.t - pad.b;

  // Normalized coordinates in [0, 100]
  const eqY = 50 + adShift * 0.6 + srasShift * 0.6;
  const eqP = 50 + adShift * 0.6 - srasShift * 0.6;
  const sx = (y: number) => pad.l + (y / 100) * pw;
  const sy = (p: number) => pad.t + ph - (p / 100) * ph;

  const isStagflation = srasShift < -8 && adShift <= 0;
  const activePhase = PHASES.find((p) => p.id === phaseId) ?? PHASES[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'adas' as const, label: 'Kurva AD–SRAS–LRAS (Enrichment)' },
          { id: 'cycle' as const, label: '4 Fase Siklus Bisnis (Core)' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setMode(t.id)}
            className={`rounded-md border px-3 py-1.5 text-xs font-medium ${
              mode === t.id
                ? 'border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8]'
                : 'border-slate-200 bg-slate-50 text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {mode === 'adas' ? (
        <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
          <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3">
            <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto">
              <line x1={pad.l} y1={pad.t} x2={pad.l} y2={pad.t + ph} stroke="#64748B" strokeWidth="1.5" />
              <line x1={pad.l} y1={pad.t + ph} x2={pad.l + pw} y2={pad.t + ph} stroke="#64748B" strokeWidth="1.5" />

              {/* LRAS */}
              <line x1={sx(50)} y1={pad.t} x2={sx(50)} y2={pad.t + ph} stroke="#6E7E94" strokeWidth="1.5" strokeDasharray="4 4" />
              <text x={sx(50)} y={pad.t + 10} textAnchor="middle" fill="#64748B" fontSize="9.5">LRAS</text>

              {/* Base AD & SRAS faint */}
              <line x1={sx(15)} y1={sy(85)} x2={sx(85)} y2={sy(15)} stroke="#2B394F" strokeWidth="1.2" strokeDasharray="3 3" />
              <line x1={sx(15)} y1={sy(15)} x2={sx(85)} y2={sy(85)} stroke="#2B394F" strokeWidth="1.2" strokeDasharray="3 3" />

              {/* Shifted AD */}
              <line x1={sx(15 + adShift)} y1={sy(85)} x2={sx(85 + adShift)} y2={sy(15)} stroke="#5B8DEF" strokeWidth="2.4" />
              <text x={sx(Math.min(96, 84 + adShift))} y={sy(15)} fill="#5B8DEF" fontSize="10" fontWeight="600">AD</text>

              {/* Shifted SRAS */}
              <line x1={sx(15 + srasShift)} y1={sy(15)} x2={sx(85 + srasShift)} y2={sy(85)} stroke="#D97706" strokeWidth="2.4" />
              <text x={sx(Math.min(96, 84 + srasShift))} y={sy(87)} fill="#B45309" fontSize="10" fontWeight="600">SRAS</text>

              {/* Equilibrium */}
              <circle cx={sx(eqY)} cy={sy(eqP)} r="5.5" fill="#15803D" stroke="#FFFFFF" strokeWidth="2" />
              <text x={sx(eqY) + 8} y={sy(eqP) - 6} fill="#15803D" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">E*</text>

              <text x={pad.l + pw / 2} y={h - 8} textAnchor="middle" fill="#475569" fontSize="10.5">Output Riil (Y / GDP)</text>
              <text x={15} y={pad.t + ph / 2} textAnchor="middle" fill="#475569" fontSize="10.5" transform={`rotate(-90 15 ${pad.t + ph / 2})`}>Tingkat Harga (P)</text>
            </svg>
          </div>
          <div className="space-y-4 text-xs">
            <label className="block space-y-1.5 text-slate-600">
              <div className="flex justify-between">
                <span>Pergeseran AD</span>
                <span className="font-mono text-[#2563EB]">{adShift > 0 ? `+${adShift}` : adShift}</span>
              </div>
              <input type="range" min={-20} max={20} step={2} value={adShift} onChange={(e) => setAdShift(Number(e.target.value))} className="w-full accent-[#5B8DEF]" />
            </label>
            <label className="block space-y-1.5 text-slate-600">
              <div className="flex justify-between">
                <span>Pergeseran SRAS</span>
                <span className="font-mono text-[#B45309]">{srasShift > 0 ? `+${srasShift}` : srasShift}</span>
              </div>
              <input type="range" min={-20} max={20} step={2} value={srasShift} onChange={(e) => setSrasShift(Number(e.target.value))} className="w-full accent-[#E5B567]" />
            </label>
            <div className="grid grid-cols-2 gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3">
              <div>
                <div className="text-[11px] text-slate-500">Indeks Output Y</div>
                <div className="font-mono text-sm font-semibold text-slate-900">{eqY.toFixed(1)}</div>
              </div>
              <div>
                <div className="text-[11px] text-slate-500">Indeks Harga P</div>
                <div className="font-mono text-sm font-semibold text-slate-900">{eqP.toFixed(1)}</div>
              </div>
            </div>
            {isStagflation && (
              <div className="rounded-lg border border-rose-200 bg-[#FEF2F2] p-3 text-[#BE123C] font-medium">
                Terdeteksi Stagflasi: Harga (P) naik sementara output riil (Y) turun akibat guncangan penawaran!
              </div>
            )}
            <button type="button" onClick={() => { setAdShift(0); setSrasShift(-16); }} className="rounded border border-slate-200 bg-slate-50 px-3 py-1.5 text-[11px] text-[#B45309] hover:border-[#E5B567]">
              Simulasikan Guncangan Energi (Stagflasi)
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {PHASES.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPhaseId(p.id)}
                className={`rounded-lg border p-3 text-left text-xs transition-colors ${
                  phaseId === p.id ? 'border-[#E5B567] bg-[#FFFBEB] text-slate-900' : 'border-slate-200 bg-[#F8FAFC] text-slate-600'
                }`}
              >
                <div className="font-semibold">{p.name}</div>
                <div className="text-[11px] text-slate-500 mt-0.5">Output: {p.output}</div>
              </button>
            ))}
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-2 text-xs">
            <div className="text-sm font-semibold text-slate-900">{activePhase.name}</div>
            <p className="text-slate-700 leading-relaxed">{activePhase.desc}</p>
            <div className="grid sm:grid-cols-3 gap-2 pt-2 border-t border-slate-200">
              <div><span className="text-slate-500">Output Riil:</span> <strong className="text-slate-900 ml-1">{activePhase.output}</strong></div>
              <div><span className="text-slate-500">Pengangguran:</span> <strong className="text-slate-900 ml-1">{activePhase.unemployment}</strong></div>
              <div><span className="text-slate-500">Inflasi:</span> <strong className="text-slate-900 ml-1">{activePhase.inflation}</strong></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
