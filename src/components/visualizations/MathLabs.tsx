import { useState, useMemo } from 'react';
import { solveQuadratic, riemannSum } from '../../lib/mathEval';
import { MathFormula } from '../MathText';

function Slider({
  label,
  value,
  min,
  max,
  step = 0.5,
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
        <span className="font-mono tabular-nums text-blue-700">
          {Number.isInteger(step) ? value : value.toFixed(2).replace(/\.00$/, '')}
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
        className="w-full cursor-pointer accent-blue-700"
      />
    </label>
  );
}

export function MathVisualizer({ vizType }: { vizType: string }) {
  // Shared small hooks for each mode
  const [c, setC] = useState(2);
  const [d, setD] = useState(3);
  const [a, setA] = useState(1);
  const [b, setB] = useState(-4);
  const [k, setK] = useState(3);
  const [m00, setM00] = useState(1);
  const [m01, setM01] = useState(0.5);
  const [m10, setM10] = useState(0);
  const [m11, setM11] = useState(1);
  const [base, setBase] = useState(2);
  const [seriesMode, setSeriesMode] = useState<'arith' | 'geom'>('geom');
  const [terms, setTerms] = useState(8);
  const [ratio, setRatio] = useState(0.6);
  const [diff, setDiff] = useState(3);
  const [xInput, setXInput] = useState(3);
  const [limitDelta, setLimitDelta] = useState(0.5);
  const [r1, setR1] = useState(-2);
  const [r2, setR2] = useState(0);
  const [r3, setR3] = useState(2);
  const [x0, setX0] = useState(1.2);
  const [trType, setTrType] = useState<'translate' | 'rotate' | 'scale' | 'reflect'>('rotate');
  const [angle, setAngle] = useState(45);
  const [ux, setUx] = useState(3);
  const [uy, setUy] = useState(2);
  const [vx, setVx] = useState(1);
  const [vy, setVy] = useState(3);
  const [res1, setRes1] = useState(6);
  const [res2, setRes2] = useState(8);
  const [p1, setP1] = useState(3);
  const [p2, setP2] = useState(2);
  const [trigAngle, setTrigAngle] = useState(45);
  const [trigAmp, setTrigAmp] = useState(1);
  const [trigFreq, setTrigFreq] = useState(1);
  const [shape, setShape] = useState<'cylinder' | 'cone'>('cylinder');
  const [radius, setRadius] = useState(3);
  const [height, setHeight] = useState(5);
  const [riemannN, setRiemannN] = useState(8);
  const [pctUp, setPctUp] = useState(20);
  const [pctDown, setPctDown] = useState(20);

  // Derivative cubic f(x) = 0.25x^3 - 0.5x^2 - x + 2
  const derivF = (x: number) => 0.25 * x * x * x - 0.5 * x * x - x + 2;
  const derivFp = (x: number) => 0.75 * x * x - x - 1;

  // Integral f(x) = 0.25x^2 + 0.8
  const intF = (x: number) => 0.25 * x * x + 0.8;

  const quad = useMemo(() => solveQuadratic(a || 0.5, b, k), [a, b, k]);

  if (vizType === 'math_abs') {
    const low = c - d;
    const high = c + d;
    const toSvg = (x: number) => 30 + ((x + 8) / 16) * 340;
    return (
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <div className="mb-2 flex items-center justify-between text-xs text-slate-600">
            <MathFormula latex={`|x - (${c})| \\le ${d} \\iff ${low.toFixed(1)} \\le x \\le ${high.toFixed(1)}`} />
          </div>
          <svg viewBox="0 0 400 180" className="w-full h-auto" role="img" aria-label="Garis bilangan dan grafik nilai mutlak">
            {/* Axes */}
            <line x1="30" y1="130" x2="370" y2="130" stroke="#94a3b8" strokeWidth="1.5" />
            <line x1={toSvg(0)} y1="15" x2={toSvg(0)} y2="140" stroke="#e2e8f0" strokeWidth="1" />
            {/* V curve y = |x-c| */}
            <polyline
              points={[-8, c, 8].map((x) => `${toSvg(x)},${130 - Math.abs(x - c) * 10}`).join(' ')}
              fill="none"
              stroke="#1d4ed8"
              strokeWidth="2.5"
            />
            {/* Threshold line y = d */}
            <line x1="30" y1={130 - d * 10} x2="370" y2={130 - d * 10} stroke="#dc2626" strokeDasharray="5 4" strokeWidth="1.5" />
            {/* Solution region */}
            <line x1={Math.max(30, toSvg(low))} y1="130" x2={Math.min(370, toSvg(high))} y2="130" stroke="#059669" strokeWidth="6" strokeLinecap="round" />
            <circle cx={toSvg(c)} cy="130" r="4" fill="#1d4ed8" />
            <circle cx={Math.max(30, toSvg(low))} cy="130" r="4.5" fill="#059669" />
            <circle cx={Math.min(370, toSvg(high))} cy="130" r="4.5" fill="#059669" />
            {[-6, -4, -2, 0, 2, 4, 6].map((tick) => (
              <g key={tick}>
                <line x1={toSvg(tick)} y1="126" x2={toSvg(tick)} y2="134" stroke="#64748b" />
                <text x={toSvg(tick)} y="150" textAnchor="middle" fontSize="10" fill="#475569">{tick}</text>
              </g>
            ))}
            <text x="36" y={Math.max(22, 124 - d * 10)} fontSize="10" fill="#dc2626">Batas y = {d}</text>
          </svg>
        </div>
        <div className="flex flex-col justify-center gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <Slider label="Titik pusat (c)" value={c} min={-4} max={4} step={0.5} onChange={setC} />
          <Slider label="Jarak maksimum (d)" value={d} min={0.5} max={6} step={0.5} onChange={setD} />
          <div className="border-t border-slate-200 pt-3 text-xs text-slate-700 leading-relaxed">
            <span className="font-semibold text-slate-900">Interpretasi:</span> Interval hijau menunjukkan seluruh nilai <span className="font-mono">x</span> yang jaraknya ke <span className="font-mono">{c}</span> tidak melebihi <span className="font-mono">{d}</span>. Lebar interval = <span className="font-mono tabular-nums">{(2 * d).toFixed(1)}</span>.
          </div>
        </div>
      </div>
    );
  }

  if (vizType === 'math_matrix') {
    const det = m00 * m11 - m01 * m10;
    const tx = (x: number, y: number) => 200 + (m00 * x + m01 * y) * 35;
    const ty = (x: number, y: number) => 120 - (m10 * x + m11 * y) * 35;
    const polyPts = [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 1],
    ]
      .map(([x, y]) => `${tx(x, y)},${ty(x, y)}`)
      .join(' ');
    return (
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <svg viewBox="0 0 400 240" className="w-full h-auto" role="img" aria-label="Transformasi matriks 2D">
            <line x1="20" y1="120" x2="380" y2="120" stroke="#cbd5e1" />
            <line x1="200" y1="20" x2="200" y2="220" stroke="#cbd5e1" />
            {/* Original unit square */}
            <polygon points="200,120 235,120 235,85 200,85" fill="#e2e8f0" fillOpacity="0.6" stroke="#94a3b8" strokeDasharray="4 3" />
            {/* Transformed parallelogram */}
            <polygon
              points={polyPts}
              fill={det >= 0 ? '#1d4ed8' : '#dc2626'}
              fillOpacity="0.22"
              stroke={det >= 0 ? '#1d4ed8' : '#dc2626'}
              strokeWidth="2.5"
            />
            <text x="16" y="24" fontSize="11" fill="#334155">Asli: abu putus-putus · Transformasi: berwarna</text>
          </svg>
        </div>
        <div className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <div className="grid grid-cols-2 gap-3">
            <Slider label="a (baris 1 kol 1)" value={m00} min={-2} max={2} step={0.25} onChange={setM00} />
            <Slider label="b (baris 1 kol 2)" value={m01} min={-2} max={2} step={0.25} onChange={setM01} />
            <Slider label="c (baris 2 kol 1)" value={m10} min={-2} max={2} step={0.25} onChange={setM10} />
            <Slider label="d (baris 2 kol 2)" value={m11} min={-2} max={2} step={0.25} onChange={setM11} />
          </div>
          <div className="border-t border-slate-200 pt-3 text-xs space-y-1">
            <div className="font-mono tabular-nums font-semibold text-slate-900">
              det(A) = {det.toFixed(2)} ({Math.abs(det) < 0.05 ? 'Singular / tidak punya invers' : 'Non-singular / punya invers'})
            </div>
            <p className="text-slate-600">
              Nilai |det(A)| menunjukkan faktor perubahan luas bidang satuan setelah transformasi.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (vizType === 'math_log') {
    const safeB = Math.max(0.3, Math.abs(base - 1) < 0.1 ? 1.2 : base);
    const sx = (x: number) => 200 + x * 28;
    const sy = (y: number) => 120 - y * 24;
    const expPts: string[] = [];
    const logPts: string[] = [];
    for (let x = -4; x <= 4; x += 0.2) {
      const y = Math.pow(safeB, x);
      if (y <= 5 && y >= -4) expPts.push(`${sx(x)},${sy(y)}`);
    }
    for (let x = 0.12; x <= 6; x += 0.15) {
      const y = Math.log(x) / Math.log(safeB);
      if (y <= 5 && y >= -4.5) logPts.push(`${sx(x)},${sy(y)}`);
    }
    return (
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <svg viewBox="0 0 400 240" className="w-full h-auto" role="img" aria-label="Grafik fungsi eksponen dan logaritma">
            <line x1="20" y1="120" x2="380" y2="120" stroke="#94a3b8" />
            <line x1="200" y1="15" x2="200" y2="225" stroke="#94a3b8" />
            <line x1={sx(-4)} y1={sy(-4)} x2={sx(4)} y2={sy(4)} stroke="#cbd5e1" strokeDasharray="4 4" strokeWidth="1.5" />
            <polyline points={expPts.join(' ')} fill="none" stroke="#1d4ed8" strokeWidth="2.5" />
            <polyline points={logPts.join(' ')} fill="none" stroke="#0f766e" strokeWidth="2.5" />
            <text x="20" y="24" fontSize="11" fill="#1d4ed8">y = {safeB.toFixed(1)}ˣ</text>
            <text x="20" y="40" fontSize="11" fill="#0f766e">y = log_{safeB.toFixed(1)}(x)</text>
            <text x="315" y="40" fontSize="10" fill="#64748b">Cermin y = x</text>
          </svg>
        </div>
        <div className="flex flex-col justify-center gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <Slider label="Basis (a)" value={safeB} min={0.4} max={4} step={0.1} onChange={setBase} />
          <div className="text-xs text-slate-600 leading-relaxed">
            {safeB > 1
              ? 'Karena a > 1, kedua fungsi monoton naik. Titik (0, 1) pada eksponen bercermin ke (1, 0) pada logaritma.'
              : 'Karena 0 < a < 1, kedua fungsi monoton turun namun tetap simetris terhadap garis y = x.'}
          </div>
        </div>
      </div>
    );
  }

  if (vizType === 'math_series') {
    const seq = Array.from({ length: Math.round(terms) }, (_, i) => {
      const val = seriesMode === 'arith' ? 2 + i * diff : 10 * Math.pow(ratio, i);
      return { n: i + 1, val };
    });
    let acc = 0;
    const data = seq.map((s) => {
      acc += s.val;
      return { ...s, sum: acc };
    });
    const maxVal = Math.max(...data.map((pt) => Math.max(pt.val, pt.sum)), 1);
    const barW = 300 / data.length;
    return (
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <svg viewBox="0 0 400 220" className="w-full h-auto" role="img" aria-label="Grafik suku dan jumlah parsial deret">
            <line x1="45" y1="185" x2="365" y2="185" stroke="#94a3b8" />
            {data.map((pt, i) => {
              const h = (pt.val / maxVal) * 145;
              const sumY = 185 - (pt.sum / maxVal) * 145;
              const x = 55 + i * barW;
              return (
                <g key={pt.n}>
                  <rect x={x} y={185 - h} width={Math.max(8, barW - 8)} height={Math.max(2, h)} fill="#1d4ed8" fillOpacity="0.75" rx="2" />
                  <circle cx={x + Math.max(8, barW - 8) / 2} cy={sumY} r="3.5" fill="#b45309" />
                  <text x={x + Math.max(8, barW - 8) / 2} y="202" fontSize="10" textAnchor="middle" fill="#475569">{pt.n}</text>
                </g>
              );
            })}
            <text x="50" y="20" fontSize="11" fill="#1d4ed8">Batang: Suku Uₙ</text>
            <text x="175" y="20" fontSize="11" fill="#b45309">Titik: Jumlah Parsial Sₙ</text>
          </svg>
        </div>
        <div className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <div className="flex gap-1 rounded-md bg-slate-200/70 p-1">
            <button onClick={() => setSeriesMode('arith')} className={`flex-1 rounded py-1.5 text-xs font-medium ${seriesMode === 'arith' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}`}>Aritmetika</button>
            <button onClick={() => setSeriesMode('geom')} className={`flex-1 rounded py-1.5 text-xs font-medium ${seriesMode === 'geom' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}`}>Geometri</button>
          </div>
          <Slider label="Jumlah suku (n)" value={terms} min={4} max={12} step={1} onChange={setTerms} />
          {seriesMode === 'arith' ? (
            <Slider label="Beda (b)" value={diff} min={1} max={8} step={1} onChange={setDiff} />
          ) : (
            <Slider label="Rasio (r)" value={ratio} min={0.2} max={1.2} step={0.1} onChange={setRatio} />
          )}
          <div className="border-t border-slate-200 pt-2 text-xs font-mono tabular-nums text-slate-800">
            S_{terms} = {acc.toFixed(2)}
            {seriesMode === 'geom' && ratio < 1 && (
              <div className="mt-1 text-emerald-700">Konvergen ke S∞ = {(10 / (1 - ratio)).toFixed(2)}</div>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (vizType === 'math_quadratic') {
    const sx = (x: number) => 200 + x * 28;
    const sy = (y: number) => 120 - y * 14;
    const pts: string[] = [];
    for (let x = -6; x <= 6; x += 0.2) {
      const y = (a || 0.5) * x * x + b * x + k;
      if (y > -9 && y < 9) pts.push(`${sx(x)},${sy(y)}`);
    }
    return (
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <svg viewBox="0 0 400 240" className="w-full h-auto" role="img" aria-label="Grafik parabola kuadrat">
            <line x1="20" y1="120" x2="380" y2="120" stroke="#94a3b8" strokeWidth="1.5" />
            <line x1="200" y1="15" x2="200" y2="225" stroke="#cbd5e1" />
            <polyline points={pts.join(' ')} fill="none" stroke="#1d4ed8" strokeWidth="2.5" />
            {quad.roots.map((r, i) => (
              <circle key={i} cx={sx(r)} cy="120" r="5" fill="#059669" />
            ))}
            <circle cx={sx(quad.vertexX)} cy={Math.max(18, Math.min(220, sy(quad.vertexY)))} r="4.5" fill="#b45309" />
            <text x="24" y="24" fontSize="11" fill="#1e293b">
              f(x) = {(a || 0.5).toFixed(1)}x² + ({b.toFixed(1)})x + ({k.toFixed(1)})
            </text>
          </svg>
        </div>
        <div className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <Slider label="Koefisien a" value={a} min={-2} max={2} step={0.5} onChange={(v) => setA(v === 0 ? 0.5 : v)} />
          <Slider label="Koefisien b" value={b} min={-6} max={6} step={0.5} onChange={setB} />
          <Slider label="Konstanta c" value={k} min={-5} max={6} step={0.5} onChange={setK} />
          <div className="border-t border-slate-200 pt-2 text-xs font-mono tabular-nums space-y-1 text-slate-800">
            <div>D = {quad.discriminant.toFixed(2)}</div>
            <div>Puncak = ({quad.vertexX.toFixed(2)}, {quad.vertexY.toFixed(2)})</div>
            <div>Akar real: {quad.roots.length > 0 ? quad.roots.map((r) => r.toFixed(2)).join(', ') : 'Tidak ada'}</div>
          </div>
        </div>
      </div>
    );
  }

  if (vizType === 'math_composite') {
    const gx = xInput - 1;
    const fgx = 2 * gx + 3;
    return (
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="flex flex-col items-center justify-center rounded-lg border border-slate-200 bg-white p-6">
          <div className="flex flex-wrap items-center justify-center gap-3 text-center">
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
              <div className="text-[11px] text-slate-500">Input x</div>
              <div className="font-mono text-xl font-semibold text-slate-900 tabular-nums">{xInput}</div>
            </div>
            <span className="text-slate-400">→</span>
            <div className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-3">
              <div className="text-[11px] text-blue-700">g(x) = x - 1</div>
              <div className="font-mono text-xl font-semibold text-blue-900 tabular-nums">{gx}</div>
            </div>
            <span className="text-slate-400">→</span>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3">
              <div className="text-[11px] text-emerald-700">f(g(x)) = 2g + 3</div>
              <div className="font-mono text-xl font-semibold text-emerald-900 tabular-nums">{fgx}</div>
            </div>
          </div>
          <div className="mt-5 text-xs text-slate-600">
            Invers: <span className="font-mono">f⁻¹({fgx}) = {((fgx - 3) / 2).toFixed(1)}</span> → <span className="font-mono">g⁻¹({gx}) = {gx + 1}</span> (kembali ke input awal)
          </div>
        </div>
        <div className="flex flex-col justify-center gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <Slider label="Nilai input (x)" value={xInput} min={-4} max={10} step={1} onChange={setXInput} />
          <p className="text-xs text-slate-600">
            Komposisi (f ∘ g)(x) memproses fungsi dalam <strong>g</strong> terlebih dahulu sebelum diteruskan ke <strong>f</strong>.
          </p>
        </div>
      </div>
    );
  }

  if (vizType === 'math_limit') {
    const leftX = 2 - limitDelta;
    const rightX = 2 + limitDelta;
    const sx = (x: number) => 40 + (x / 4) * 320;
    const sy = (y: number) => 195 - (y / 6) * 165;
    return (
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <svg viewBox="0 0 400 220" className="w-full h-auto" role="img" aria-label="Pendekatan limit kiri dan kanan">
            <line x1="40" y1="195" x2="365" y2="195" stroke="#94a3b8" />
            <line x1="40" y1="20" x2="40" y2="195" stroke="#94a3b8" />
            <line x1={sx(0)} y1={sy(2)} x2={sx(4)} y2={sy(6)} stroke="#1d4ed8" strokeWidth="2.5" />
            {/* Removable hole at (2, 4) */}
            <circle cx={sx(2)} cy={sy(4)} r="6" fill="#ffffff" stroke="#dc2626" strokeWidth="2.5" />
            {/* Left and right approaching dots */}
            <circle cx={sx(leftX)} cy={sy(leftX + 2)} r="5" fill="#0f766e" />
            <circle cx={sx(rightX)} cy={sy(rightX + 2)} r="5" fill="#b45309" />
            <line x1={sx(2)} y1={sy(4)} x2={sx(2)} y2="195" stroke="#cbd5e1" strokeDasharray="4 4" />
            <text x={sx(2)} y="210" fontSize="10" textAnchor="middle" fill="#dc2626">x = 2 (lubang)</text>
            <text x="52" y="34" fontSize="11" fill="#1d4ed8">f(x) = (x² - 4)/(x - 2)</text>
          </svg>
        </div>
        <div className="flex flex-col justify-center gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <Slider label="Jarak pendekatan (δ)" value={limitDelta} min={0.05} max={1.5} step={0.05} onChange={setLimitDelta} />
          <div className="text-xs font-mono tabular-nums space-y-1 text-slate-800">
            <div className="text-teal-700">Kiri: f({leftX.toFixed(2)}) = {(leftX + 2).toFixed(2)}</div>
            <div className="text-amber-700">Kanan: f({rightX.toFixed(2)}) = {(rightX + 2).toFixed(2)}</div>
            <div className="pt-1 font-semibold">Limit x → 2 = 4.00</div>
          </div>
        </div>
      </div>
    );
  }

  if (vizType === 'math_poly') {
    const poly = (x: number) => 0.15 * (x - r1) * (x - r2) * (x - r3);
    const sx = (x: number) => 200 + x * 32;
    const sy = (y: number) => 120 - y * 18;
    const pts: string[] = [];
    for (let x = -5; x <= 5; x += 0.15) {
      const y = poly(x);
      if (y > -6 && y < 6) pts.push(`${sx(x)},${sy(y)}`);
    }
    return (
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <svg viewBox="0 0 400 240" className="w-full h-auto" role="img" aria-label="Grafik polinomial derajat 3">
            <line x1="20" y1="120" x2="380" y2="120" stroke="#94a3b8" />
            <line x1="200" y1="15" x2="200" y2="225" stroke="#cbd5e1" />
            <polyline points={pts.join(' ')} fill="none" stroke="#1d4ed8" strokeWidth="2.5" />
            {[r1, r2, r3].map((r, i) => (
              <circle key={i} cx={sx(r)} cy="120" r="5" fill="#059669" />
            ))}
          </svg>
        </div>
        <div className="flex flex-col justify-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <Slider label="Akar r₁" value={r1} min={-4} max={4} step={0.5} onChange={setR1} />
          <Slider label="Akar r₂" value={r2} min={-4} max={4} step={0.5} onChange={setR2} />
          <Slider label="Akar r₃" value={r3} min={-4} max={4} step={0.5} onChange={setR3} />
          <p className="text-xs text-slate-600">
            Coba samakan dua akar (mis. r₂ = r₃): kurva akan hanya menyinggung sumbu x (multiplisitas genap).
          </p>
        </div>
      </div>
    );
  }

  if (vizType === 'math_derivative') {
    const sx = (x: number) => 200 + x * 42;
    const sy = (y: number) => 130 - y * 24;
    const curvePts: string[] = [];
    for (let x = -3.2; x <= 4.2; x += 0.1) {
      curvePts.push(`${sx(x)},${sy(derivF(x))}`);
    }
    const y0 = derivF(x0);
    const slope = derivFp(x0);
    const xL = x0 - 1.5;
    const xR = x0 + 1.5;
    const yL = y0 + slope * (xL - x0);
    const yR = y0 + slope * (xR - x0);
    const stateLabel = Math.abs(slope) < 0.12 ? 'Titik Stasioner' : slope > 0 ? 'Fungsi Naik (+)' : 'Fungsi Turun (−)';
    return (
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <svg viewBox="0 0 400 240" className="w-full h-auto" role="img" aria-label="Garis singgung dan kurva turunan">
            <line x1="20" y1="130" x2="380" y2="130" stroke="#94a3b8" />
            <line x1="200" y1="15" x2="200" y2="225" stroke="#cbd5e1" />
            <polyline points={curvePts.join(' ')} fill="none" stroke="#1d4ed8" strokeWidth="2.5" />
            <line x1={sx(xL)} y1={sy(yL)} x2={sx(xR)} y2={sy(yR)} stroke="#b45309" strokeWidth="2.5" />
            <circle cx={sx(x0)} cy={sy(y0)} r="5.5" fill="#b45309" />
            <text x="20" y="24" fontSize="11" fill="#1d4ed8">f(x) = 0.25x³ − 0.5x² − x + 2</text>
          </svg>
        </div>
        <div className="flex flex-col justify-center gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <Slider label="Posisi titik x₀" value={x0} min={-2.2} max={3.5} step={0.1} onChange={setX0} />
          <div className="border-t border-slate-200 pt-3 text-xs font-mono tabular-nums space-y-1">
            <div>f({x0.toFixed(1)}) = {y0.toFixed(2)}</div>
            <div className="text-amber-800 font-semibold">f′({x0.toFixed(1)}) = {slope.toFixed(2)}</div>
            <div className="pt-1 font-sans text-slate-700 font-medium">Status: {stateLabel}</div>
          </div>
          <p className="text-[11px] text-slate-500">
            Petunjuk: coba geser x₀ ke sekitar <strong>−0.7</strong> atau <strong>2.0</strong> untuk menemukan titik stasioner.
          </p>
        </div>
      </div>
    );
  }

  if (vizType === 'math_transform') {
    const basePts = [[0.5, 0.5], [2.2, 0.5], [2.2, 1.8], [0.5, 1.8]];
    const rad = (angle * Math.PI) / 180;
    const apply = ([x, y]: number[]): number[] => {
      if (trType === 'translate') return [x - 1.5, y + 1];
      if (trType === 'rotate') return [x * Math.cos(rad) - y * Math.sin(rad), x * Math.sin(rad) + y * Math.cos(rad)];
      if (trType === 'scale') return [x * (k / 2), y * (k / 2)];
      return [-x, y];
    };
    const sx = (x: number) => 200 + x * 36;
    const sy = (y: number) => 120 - y * 36;
    return (
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <svg viewBox="0 0 400 240" className="w-full h-auto" role="img" aria-label="Transformasi geometri">
            <line x1="20" y1="120" x2="380" y2="120" stroke="#94a3b8" />
            <line x1="200" y1="15" x2="200" y2="225" stroke="#94a3b8" />
            <polygon points={basePts.map(([x, y]) => `${sx(x)},${sy(y)}`).join(' ')} fill="#e2e8f0" stroke="#64748b" strokeDasharray="4 3" />
            <polygon points={basePts.map(apply).map(([x, y]) => `${sx(x)},${sy(y)}`).join(' ')} fill="#1d4ed8" fillOpacity="0.22" stroke="#1d4ed8" strokeWidth="2.5" />
          </svg>
        </div>
        <div className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <div className="grid grid-cols-2 gap-1.5">
            {(['translate', 'rotate', 'scale', 'reflect'] as const).map((t) => (
              <button key={t} onClick={() => setTrType(t)} className={`rounded py-1.5 text-xs font-medium capitalize ${trType === t ? 'bg-blue-700 text-white' : 'bg-white border border-slate-200 text-slate-700'}`}>
                {t === 'translate' ? 'Translasi' : t === 'rotate' ? 'Rotasi' : t === 'scale' ? 'Dilatasi' : 'Refleksi Y'}
              </button>
            ))}
          </div>
          {trType === 'rotate' && <Slider label="Sudut rotasi (θ)" value={angle} min={0} max={270} step={15} unit="°" onChange={setAngle} />}
          {trType === 'scale' && <Slider label="Skala (k)" value={k / 2} min={0.5} max={1.8} step={0.1} onChange={(v) => setK(v * 2)} />}
          <p className="text-xs text-slate-600">
            {trType === 'scale' ? `Luas berubah sebesar k² = ${((k / 2) * (k / 2)).toFixed(2)}×.` : 'Translasi, rotasi, dan refleksi bersifat isometri (luas tetap sama).'}
          </p>
        </div>
      </div>
    );
  }

  if (vizType === 'math_vector') {
    const dot = ux * vx + uy * vy;
    const magU = Math.hypot(ux, uy);
    const magV = Math.hypot(vx, vy);
    const cosT = magU && magV ? Math.max(-1, Math.min(1, dot / (magU * magV))) : 1;
    const theta = (Math.acos(cosT) * 180) / Math.PI;
    const sx = (x: number) => 120 + x * 32;
    const sy = (y: number) => 180 - y * 28;
    return (
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <svg viewBox="0 0 400 230" className="w-full h-auto" role="img" aria-label="Diagram vektor dan resultan">
            <line x1="20" y1="180" x2="380" y2="180" stroke="#cbd5e1" />
            <line x1="120" y1="15" x2="120" y2="215" stroke="#cbd5e1" />
            <line x1={sx(0)} y1={sy(0)} x2={sx(ux)} y2={sy(uy)} stroke="#1d4ed8" strokeWidth="3" />
            <line x1={sx(0)} y1={sy(0)} x2={sx(vx)} y2={sy(vy)} stroke="#0f766e" strokeWidth="3" />
            <line x1={sx(0)} y1={sy(0)} x2={sx(ux + vx)} y2={sy(uy + vy)} stroke="#b45309" strokeWidth="2.5" strokeDasharray="5 4" />
            <circle cx={sx(ux)} cy={sy(uy)} r="4" fill="#1d4ed8" />
            <circle cx={sx(vx)} cy={sy(vy)} r="4" fill="#0f766e" />
            <circle cx={sx(ux + vx)} cy={sy(uy + vy)} r="4" fill="#b45309" />
            <text x={sx(ux) + 6} y={sy(uy)} fontSize="11" fill="#1d4ed8">u({ux},{uy})</text>
            <text x={sx(vx) + 6} y={sy(vy)} fontSize="11" fill="#0f766e">v({vx},{vy})</text>
            <text x={sx(ux + vx) + 6} y={sy(uy + vy)} fontSize="11" fill="#b45309">u+v</text>
          </svg>
        </div>
        <div className="flex flex-col gap-2.5 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <Slider label="uₓ" value={ux} min={-2} max={5} step={1} onChange={setUx} />
          <Slider label="uᵧ" value={uy} min={0} max={5} step={1} onChange={setUy} />
          <Slider label="vₓ" value={vx} min={-2} max={5} step={1} onChange={setVx} />
          <Slider label="vᵧ" value={vy} min={0} max={5} step={1} onChange={setVy} />
          <div className="border-t border-slate-200 pt-2 text-xs font-mono tabular-nums space-y-1">
            <div>u · v = {dot}</div>
            <div>Sudut θ = {theta.toFixed(1)}°</div>
          </div>
        </div>
      </div>
    );
  }

  if (vizType === 'math_lp') {
    // Constraints: x + y <= res1, 2x + y <= res2, x>=0, y>=0
    const sx = (x: number) => 45 + (x / 10) * 320;
    const sy = (y: number) => 200 - (y / 10) * 175;
    const candidates: [number, number][] = [
      [0, 0],
      [Math.min(res1, res2 / 2), 0],
      [0, Math.min(res1, res2)],
    ];
    const ix = res2 - res1;
    const iy = res1 - ix;
    if (ix >= 0 && iy >= 0) candidates.push([ix, iy]);
    const valid = candidates.filter(([x, y]) => x >= -0.01 && y >= -0.01 && x + y <= res1 + 0.01 && 2 * x + y <= res2 + 0.01);
    valid.sort((p, q) => Math.atan2(p[1], p[0]) - Math.atan2(q[1], q[0]));
    let best = { x: 0, y: 0, z: 0 };
    for (const [x, y] of valid) {
      const z = p1 * x + p2 * y;
      if (z >= best.z) best = { x, y, z };
    }
    return (
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <svg viewBox="0 0 400 230" className="w-full h-auto" role="img" aria-label="Feasible region program linier">
            <line x1="45" y1="200" x2="375" y2="200" stroke="#94a3b8" />
            <line x1="45" y1="20" x2="45" y2="200" stroke="#94a3b8" />
            <polygon points={valid.map(([x, y]) => `${sx(x)},${sy(y)}`).join(' ')} fill="#1d4ed8" fillOpacity="0.18" stroke="#1d4ed8" strokeWidth="2" />
            <line x1={sx(0)} y1={sy(res1)} x2={sx(res1)} y2={sy(0)} stroke="#0f766e" strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1={sx(0)} y1={sy(res2)} x2={sx(res2 / 2)} y2={sy(0)} stroke="#b45309" strokeWidth="1.5" strokeDasharray="4 3" />
            <circle cx={sx(best.x)} cy={sy(best.y)} r="6" fill="#059669" />
            <text x={sx(best.x) + 8} y={sy(best.y) - 6} fontSize="11" fill="#065f46" fontWeight="600">
              Opt ({best.x.toFixed(1)}, {best.y.toFixed(1)})
            </text>
          </svg>
        </div>
        <div className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <Slider label="Batas x + y ≤" value={res1} min={3} max={9} step={1} onChange={setRes1} />
          <Slider label="Batas 2x + y ≤" value={res2} min={4} max={12} step={1} onChange={setRes2} />
          <Slider label="Laba c₁ (x)" value={p1} min={1} max={6} step={1} onChange={setP1} />
          <Slider label="Laba c₂ (y)" value={p2} min={1} max={6} step={1} onChange={setP2} />
          <div className="border-t border-slate-200 pt-2 text-xs font-mono tabular-nums text-emerald-800 font-semibold">
            Z maks = {best.z.toFixed(1)} di ({best.x.toFixed(1)}, {best.y.toFixed(1)})
          </div>
        </div>
      </div>
    );
  }

  if (vizType === 'math_trig') {
    const rad = (trigAngle * Math.PI) / 180;
    const cx = 85;
    const cy = 110;
    const radPx = 54;
    const px = cx + radPx * Math.cos(rad);
    const py = cy - radPx * Math.sin(rad);
    const wavePts: string[] = [];
    for (let deg = 0; deg <= 360; deg += 5) {
      const r = (deg * Math.PI) / 180;
      wavePts.push(`${175 + (deg / 360) * 205},${cy - Math.sin(r * trigFreq) * 44 * trigAmp}`);
    }
    return (
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <svg viewBox="0 0 400 220" className="w-full h-auto" role="img" aria-label="Lingkaran satuan dan grafik sinus">
            <circle cx={cx} cy={cy} r={radPx} fill="none" stroke="#94a3b8" strokeWidth="1.5" />
            <line x1={cx - 65} y1={cy} x2={cx + 65} y2={cy} stroke="#e2e8f0" />
            <line x1={cx} y1={cy - 65} x2={cx} y2={cy + 65} stroke="#e2e8f0" />
            <line x1={cx} y1={cy} x2={px} y2={py} stroke="#1d4ed8" strokeWidth="2.5" />
            <circle cx={px} cy={py} r="4.5" fill="#1d4ed8" />
            <line x1="175" y1={cy} x2="380" y2={cy} stroke="#cbd5e1" />
            <polyline points={wavePts.join(' ')} fill="none" stroke="#0f766e" strokeWidth="2.5" />
            <circle cx={175 + (trigAngle / 360) * 205} cy={cy - Math.sin(rad * trigFreq) * 44 * trigAmp} r="4.5" fill="#b45309" />
            <text x="175" y="24" fontSize="11" fill="#0f766e">y = {trigAmp.toFixed(1)} sin({trigFreq}x)</text>
          </svg>
        </div>
        <div className="flex flex-col justify-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <Slider label="Sudut (θ)" value={trigAngle} min={0} max={360} step={5} unit="°" onChange={setTrigAngle} />
          <Slider label="Amplitudo (A)" value={trigAmp} min={0.4} max={1.5} step={0.1} onChange={setTrigAmp} />
          <Slider label="Frekuensi sudut (B)" value={trigFreq} min={1} max={3} step={1} onChange={setTrigFreq} />
          <div className="border-t border-slate-200 pt-2 text-xs font-mono tabular-nums">
            sin({trigAngle}°) = {Math.sin(rad).toFixed(3)} · cos({trigAngle}°) = {Math.cos(rad).toFixed(3)}
          </div>
        </div>
      </div>
    );
  }

  if (vizType === 'math_geometry') {
    const vol = shape === 'cylinder' ? Math.PI * radius * radius * height : (Math.PI * radius * radius * height) / 3;
    const slant = Math.hypot(radius, height);
    const area = shape === 'cylinder' ? 2 * Math.PI * radius * (radius + height) : Math.PI * radius * (radius + slant);
    const rPx = radius * 12;
    const hPx = height * 16;
    return (
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="flex items-center justify-center rounded-lg border border-slate-200 bg-white p-4">
          <svg viewBox="0 0 300 210" className="w-full max-w-xs h-auto" role="img" aria-label="Bangun ruang tabung atau kerucut">
            {shape === 'cylinder' ? (
              <g>
                <ellipse cx="150" cy={165} rx={rPx} ry="16" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="2" />
                <rect x={150 - rPx} y={165 - hPx} width={rPx * 2} height={hPx} fill="#dbeafe" fillOpacity="0.6" />
                <line x1={150 - rPx} y1={165 - hPx} x2={150 - rPx} y2={165} stroke="#1d4ed8" strokeWidth="2" />
                <line x1={150 + rPx} y1={165 - hPx} x2={150 + rPx} y2={165} stroke="#1d4ed8" strokeWidth="2" />
                <ellipse cx="150" cy={165 - hPx} rx={rPx} ry="16" fill="#bfdbfe" stroke="#1d4ed8" strokeWidth="2" />
              </g>
            ) : (
              <g>
                <ellipse cx="150" cy={165} rx={rPx} ry="16" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="2" />
                <polygon points={`${150 - rPx},165 150,${165 - hPx} ${150 + rPx},165`} fill="#dbeafe" fillOpacity="0.7" stroke="#1d4ed8" strokeWidth="2" />
              </g>
            )}
            <text x="150" y="198" textAnchor="middle" fontSize="11" fill="#334155">r = {radius} cm · t = {height} cm</text>
          </svg>
        </div>
        <div className="flex flex-col justify-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <div className="flex gap-1 rounded-md bg-slate-200/70 p-1">
            <button onClick={() => setShape('cylinder')} className={`flex-1 rounded py-1.5 text-xs font-medium ${shape === 'cylinder' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}`}>Tabung</button>
            <button onClick={() => setShape('cone')} className={`flex-1 rounded py-1.5 text-xs font-medium ${shape === 'cone' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}`}>Kerucut</button>
          </div>
          <Slider label="Jari-jari (r)" value={radius} min={1} max={6} step={0.5} unit="cm" onChange={setRadius} />
          <Slider label="Tinggi (t)" value={height} min={2} max={8} step={0.5} unit="cm" onChange={setHeight} />
          <div className="border-t border-slate-200 pt-2 text-xs font-mono tabular-nums space-y-1">
            <div>Volume = {vol.toFixed(1)} cm³</div>
            <div>Luas Permukaan = {area.toFixed(1)} cm²</div>
          </div>
        </div>
      </div>
    );
  }

  if (vizType === 'math_integral') {
    const approx = riemannSum(intF, 0, 4, riemannN, 'midpoint');
    const exact = (0.25 * Math.pow(4, 3)) / 3 + 0.8 * 4;
    const sx = (x: number) => 40 + (x / 4) * 320;
    const sy = (y: number) => 195 - (y / 5.2) * 165;
    const dx = 4 / riemannN;
    const curvePts: string[] = [];
    for (let x = 0; x <= 4; x += 0.1) curvePts.push(`${sx(x)},${sy(intF(x))}`);
    return (
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <svg viewBox="0 0 400 220" className="w-full h-auto" role="img" aria-label="Jumlah Riemann integral tentu">
            <line x1="40" y1="195" x2="365" y2="195" stroke="#94a3b8" />
            <line x1="40" y1="20" x2="40" y2="195" stroke="#94a3b8" />
            {Array.from({ length: riemannN }, (_, i) => {
              const xMid = (i + 0.5) * dx;
              const h = intF(xMid);
              return (
                <rect
                  key={i}
                  x={sx(i * dx)}
                  y={sy(h)}
                  width={Math.max(1, (dx / 4) * 320)}
                  height={195 - sy(h)}
                  fill="#1d4ed8"
                  fillOpacity="0.22"
                  stroke="#1d4ed8"
                  strokeWidth="1"
                />
              );
            })}
            <polyline points={curvePts.join(' ')} fill="none" stroke="#0f766e" strokeWidth="2.5" />
            <text x="48" y="34" fontSize="11" fill="#0f766e">f(x) = 0.25x² + 0.8 pada [0, 4]</text>
          </svg>
        </div>
        <div className="flex flex-col justify-center gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <Slider label="Jumlah partisi (n)" value={riemannN} min={2} max={32} step={1} onChange={setRiemannN} />
          <div className="border-t border-slate-200 pt-2 text-xs font-mono tabular-nums space-y-1">
            <div>Riemann (midpoint): {approx.toFixed(4)}</div>
            <div>Eksak ∫₀⁴ f(x)dx: {exact.toFixed(4)}</div>
            <div className="text-slate-600">Galat: {Math.abs(exact - approx).toFixed(4)}</div>
          </div>
        </div>
      </div>
    );
  }

  // Default: math_quant (Quantitative reasoning percentage compounding)
  const finalVal = 100 * (1 + pctUp / 100) * (1 - pctDown / 100);
  const netPct = finalVal - 100;
  return (
    <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
      <div className="flex flex-col justify-center gap-4 rounded-lg border border-slate-200 bg-white p-5">
        <div className="space-y-3 text-xs">
          <div>
            <div className="mb-1 flex justify-between font-medium text-slate-700"><span>Nilai Awal</span><span className="font-mono tabular-nums">100.0</span></div>
            <div className="h-6 rounded bg-slate-200" style={{ width: '65%' }} />
          </div>
          <div>
            <div className="mb-1 flex justify-between font-medium text-blue-700"><span>Setelah Naik +{pctUp}%</span><span className="font-mono tabular-nums">{(100 + pctUp).toFixed(1)}</span></div>
            <div className="h-6 rounded bg-blue-600" style={{ width: `${Math.min(100, (100 + pctUp) * 0.65)}%` }} />
          </div>
          <div>
            <div className="mb-1 flex justify-between font-medium text-slate-900"><span>Setelah Turun −{pctDown}%</span><span className="font-mono tabular-nums">{finalVal.toFixed(1)} ({netPct >= 0 ? '+' : ''}{netPct.toFixed(1)}%)</span></div>
            <div className={`h-6 rounded ${netPct >= 0 ? 'bg-emerald-600' : 'bg-amber-600'}`} style={{ width: `${Math.min(100, finalVal * 0.65)}%` }} />
          </div>
        </div>
      </div>
      <div className="flex flex-col justify-center gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
        <Slider label="Kenaikan awal" value={pctUp} min={5} max={50} step={5} unit="%" onChange={setPctUp} />
        <Slider label="Penurunan berikut" value={pctDown} min={5} max={50} step={5} unit="%" onChange={setPctDown} />
        <p className="text-xs text-slate-600">
          Perubahan persentase beruntun dikalikan: <span className="font-mono">{(1 + pctUp / 100).toFixed(2)} × {(1 - pctDown / 100).toFixed(2)} = {(finalVal / 100).toFixed(3)}</span>.
        </p>
      </div>
    </div>
  );
}
