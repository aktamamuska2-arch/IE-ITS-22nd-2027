import { useEffect, useState } from 'react';
import {
  blackCalorimetryEquilibrium,
  conductionRateW,
  convectionRateW,
  radiationNetRateW,
  waterHeatingCurve,
} from '../../../lib/statsPhysicsEval';

type Mode = 'heating' | 'calorimetry' | 'transfer';

export function HeatLab({ initialMode }: { initialMode?: string }) {
  const resolveMode = (m?: string): Mode =>
    m === 'calorimetry' || m === 'transfer' ? m : 'heating';

  const [mode, setMode] = useState<Mode>(() => resolveMode(initialMode));
  useEffect(() => {
    setMode(resolveMode(initialMode));
  }, [initialMode]);

  // Heating curve state (1 kg ice -20°C -> steam)
  const [heatKJ, setHeatKJ] = useState(400);

  // Calorimetry (Black's principle)
  const [mHot, setMHot] = useState(2);
  const [tHotC, setTHotC] = useState(100);
  const [mWater, setMWater] = useState(1);
  const [tColdC, setTColdC] = useState(25);

  // Heat transfer (Conduction, Convection, Radiation)
  const [hotTempC, setHotTempC] = useState(127); // 400.15 K
  const [envTempC, setEnvTempC] = useState(27); // 300.15 K
  const [areaM2, setAreaM2] = useState(1);
  const [thicknessM, setThicknessM] = useState(0.02);

  const curvePt = waterHeatingCurve(1, heatKJ);
  // Key plateaus for 1 kg: Q1=42 (0°C), Q2=376 (0°C), Q3=794.6 (100°C), Q4=3054.6
  const sx = (q: number) => 35 + Math.min(340, (q / 1000) * 330);
  const sy = (t: number) => 155 - ((t + 20) / 140) * 125;

  const cal = blackCalorimetryEquilibrium({
    m1Kg: mHot,
    c1JPerKgK: 450, // iron
    t1C: tHotC,
    m2Kg: mWater,
    c2JPerKgK: 4200, // water
    t2C: tColdC,
  });

  const deltaT = Math.max(0, hotTempC - envTempC);
  const hCond = conductionRateW(0.8, areaM2, deltaT, thicknessM);
  const hConv = convectionRateW(25, areaM2, deltaT);
  const hRad = radiationNetRateW(0.9, areaM2, hotTempC + 273.15, envTempC + 273.15);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-200 pb-3">
        {[
          { id: 'heating' as const, label: 'Kurva Pemanasan (Sensibel & Laten)' },
          { id: 'calorimetry' as const, label: 'Kalorimetri Asas Black' },
          { id: 'transfer' as const, label: 'Konduksi, Konveksi & Radiasi (K⁴)' },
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

      {mode === 'heating' && (
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3">
            <svg viewBox="0 0 400 185" className="w-full h-auto" role="img" aria-label="Kurva pemanasan es menjadi air dan uap">
              <line x1="35" y1="155" x2="375" y2="155" stroke="#64748B" />
              <line x1="35" y1="20" x2="35" y2="165" stroke="#64748B" />
              <polyline
                points={`${sx(0)},${sy(-20)} ${sx(42)},${sy(0)} ${sx(376)},${sy(0)} ${sx(795)},${sy(100)} ${sx(1000)},${sy(100)}`}
                fill="none"
                stroke="#E06C75"
                strokeWidth="2.8"
              />
              <circle cx={sx(heatKJ)} cy={sy(curvePt.tempC)} r="5.5" fill="#38A39B" />
              <text x="42" y="26" fontSize="11" fill="#475569">T(°C) vs Kalor Q (kJ) — 1 kg Es dari −20 °C</text>
              <text x="15" y={sy(0) + 3} fontSize="9.5" fill="#64748B">0°</text>
              <text x="15" y={sy(100) + 3} fontSize="9.5" fill="#64748B">100°</text>
            </svg>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded bg-slate-50 p-2.5">
                <div className="text-slate-500">Suhu Sistem</div>
                <div className="font-mono text-sm font-semibold text-[#0F766E]">{curvePt.tempC.toFixed(1)} °C</div>
              </div>
              <div className="rounded bg-slate-50 p-2.5">
                <div className="text-slate-500">Fase & Mekanisme Kalor</div>
                <div className="font-semibold text-[#B45309]">{curvePt.phase}</div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3 text-xs">
            <label className="block space-y-1">
              <span className="text-slate-600">Kalor Diberikan Q: <strong className="font-mono text-slate-900">{heatKJ} kJ</strong></span>
              <input type="range" min={0} max={1000} step={20} value={heatKJ} onChange={(e) => setHeatKJ(Number(e.target.value))} className="w-full accent-[#E06C75]" />
            </label>
            <p className="text-slate-600 leading-relaxed">
              Dataran mendatar pada 0 °C (Q = 42–376 kJ) menunjukkan seluruh kalor terserap sebagai kalor laten lebur es (L = 334 kJ/kg) tanpa menaikkan suhu.
            </p>
          </div>
        </div>
      )}

      {mode === 'calorimetry' && (
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3 text-xs">
            <div className="font-semibold text-slate-900">Campuran Besi Panas (c=450) + Air Dingin (c=4.200)</div>
            <label className="block space-y-1">
              <span className="text-slate-600">Massa Besi m₁: <strong className="font-mono text-slate-900">{mHot} kg</strong> (T₁={tHotC} °C)</span>
              <input type="range" min={0.5} max={5} step={0.5} value={mHot} onChange={(e) => setMHot(Number(e.target.value))} className="w-full accent-[#E06C75]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Suhu Awal Besi T₁: <strong className="font-mono text-slate-900">{tHotC} °C</strong></span>
              <input type="range" min={60} max={200} step={10} value={tHotC} onChange={(e) => setTHotC(Number(e.target.value))} className="w-full accent-[#E06C75]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Massa Air m₂: <strong className="font-mono text-slate-900">{mWater} kg</strong> (T₂={tColdC} °C)</span>
              <input type="range" min={0.5} max={4} step={0.5} value={mWater} onChange={(e) => setMWater(Number(e.target.value))} className="w-full accent-[#5B8DEF]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Suhu Awal Air T₂: <strong className="font-mono text-slate-900">{tColdC} °C</strong></span>
              <input type="range" min={10} max={40} step={5} value={tColdC} onChange={(e) => setTColdC(Number(e.target.value))} className="w-full accent-[#5B8DEF]" />
            </label>
          </div>

          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3 text-xs">
            <div className="font-semibold text-slate-900">Kesetimbangan Asas Black (Q_lepas = Q_terima)</div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-slate-500">Suhu Setimbang T_eq</div>
                <div className="mt-1 font-mono text-base font-semibold text-[#0F766E]">{cal.tEqC.toFixed(2)} °C</div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-slate-500">Kalor Berpindah Q</div>
                <div className="mt-1 font-mono text-base font-semibold text-[#B45309]">{(cal.heatTransferredJ / 1000).toFixed(2)} kJ</div>
              </div>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Karena kalor jenis air (4.200 J/kg·K) hampir 10× lipat kalor jenis besi (450 J/kg·K), suhu setimbang selalu jauh lebih dekat ke suhu awal air!
            </p>
          </div>
        </div>
      )}

      {mode === 'transfer' && (
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3 text-xs">
            <div className="font-semibold text-slate-900">Perbandingan Laju Hantaran Kalor H (Watt)</div>
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-slate-500">Konduksi (kAΔT/d)</div>
                <div className="mt-1 font-mono text-sm font-semibold text-[#0F766E]">{hCond.toFixed(0)} W</div>
                <div className="mt-1 text-[11px] text-slate-500">k=0,8 W/mK · d={thicknessM}m</div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-slate-500">Konveksi (hAΔT)</div>
                <div className="mt-1 font-mono text-sm font-semibold text-[#1D4ED8]">{hConv.toFixed(0)} W</div>
                <div className="mt-1 text-[11px] text-slate-500">h=25 W/m²K</div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-slate-500">Radiasi (eσAΔT⁴_K)</div>
                <div className="mt-1 font-mono text-sm font-semibold text-[#B45309]">{hRad.toFixed(1)} W</div>
                <div className="mt-1 text-[11px] text-slate-500">T={(hotTempC + 273.15).toFixed(1)} K</div>
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-3 text-slate-700">
              Perhatian: Radiasi menggunakan <strong className="text-[#B45309]">T⁴ dalam Kelvin mutlak</strong> ({hotTempC} °C = {(hotTempC + 273.15).toFixed(1)} K). Jangan pernah memasukkan °C ke dalam T⁴!
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3 text-xs">
            <label className="block space-y-1">
              <span className="text-slate-600">Suhu Permukaan Panas: <strong className="font-mono text-slate-900">{hotTempC} °C</strong></span>
              <input type="range" min={50} max={400} step={25} value={hotTempC} onChange={(e) => setHotTempC(Number(e.target.value))} className="w-full accent-[#E06C75]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Suhu Lingkungan: <strong className="font-mono text-slate-900">{envTempC} °C</strong></span>
              <input type="range" min={10} max={40} step={5} value={envTempC} onChange={(e) => setEnvTempC(Number(e.target.value))} className="w-full accent-[#5B8DEF]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Luas Penampang A: <strong className="font-mono text-slate-900">{areaM2.toFixed(1)} m²</strong></span>
              <input type="range" min={0.5} max={4} step={0.5} value={areaM2} onChange={(e) => setAreaM2(Number(e.target.value))} className="w-full accent-[#38A39B]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Ketebalan Dinding d: <strong className="font-mono text-slate-900">{thicknessM.toFixed(2)} m</strong></span>
              <input type="range" min={0.01} max={0.1} step={0.01} value={thicknessM} onChange={(e) => setThicknessM(Number(e.target.value))} className="w-full accent-[#38A39B]" />
            </label>
          </div>
        </div>
      )}
    </div>
  );
}
