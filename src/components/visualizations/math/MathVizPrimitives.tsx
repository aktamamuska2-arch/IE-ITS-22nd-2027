import type { ReactNode } from 'react';

export function fmtNum(n: number, digits = 2): string {
  if (!Number.isFinite(n)) return '—';
  const rounded = Math.abs(n) < 1e-9 ? 0 : n;
  return Number(rounded.toFixed(digits)).toString();
}

export function MathSlider({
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
    <label className="block space-y-1.5">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-slate-700">{label}</span>
        <span className="font-mono tabular-nums text-[#2563EB] font-bold">
          {fmtNum(value, step < 0.1 ? 2 : 1)}
          {unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full accent-[#2563EB]"
      />
    </label>
  );
}

export function SegmentedToggle<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { id: T; label: string }[];
  value: T;
  onChange: (id: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1.5" role="tablist">
      {options.map((opt) => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.id)}
            className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              active
                ? 'bg-[#2563EB] text-white shadow-xs'
                : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

export function Readout({
  label,
  value,
  sub,
  tone = 'neutral',
}: {
  label: string;
  value: string;
  sub?: string;
  tone?: 'neutral' | 'blue' | 'emerald' | 'amber' | 'red';
}) {
  const toneClass = {
    neutral: 'bg-slate-50 text-slate-900 border-slate-200',
    blue: 'bg-[#EFF6FF] text-blue-950 border-blue-200',
    emerald: 'bg-[#ECFDF5] text-emerald-950 border-emerald-200',
    amber: 'bg-[#FFFBEB] text-amber-950 border-amber-200',
    red: 'bg-[#FEF2F2] text-rose-950 border-rose-200',
  }[tone];

  return (
    <div className={`rounded-xl border px-3.5 py-2.5 ${toneClass}`}>
      <div className="text-[11px] font-medium opacity-75">{label}</div>
      <div className="font-mono text-sm font-bold tabular-nums mt-0.5">{value}</div>
      {sub && <div className="text-[11px] opacity-75 mt-0.5">{sub}</div>}
    </div>
  );
}

export function FormulaStrip({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 font-mono text-xs text-slate-800 flex flex-wrap items-center justify-between gap-2">
      {children}
    </div>
  );
}

/**
 * Shared SVG coordinate plane helper styled as a crisp light STEM coordinate canvas.
 */
export function CoordinatePlane({
  width = 480,
  height = 240,
  xMin,
  xMax,
  yMin,
  yMax,
  pad = 30,
  xStep = 1,
  yStep = 1,
  xLabel = 'x',
  yLabel = 'y',
  ariaLabel,
  children,
}: {
  width?: number;
  height?: number;
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  pad?: number;
  xStep?: number;
  yStep?: number;
  xLabel?: string;
  yLabel?: string;
  ariaLabel: string;
  children: (map: {
    tx: (x: number) => number;
    ty: (y: number) => number;
    xMin: number;
    xMax: number;
    yMin: number;
    yMax: number;
  }) => ReactNode;
}) {
  const tx = (x: number) => pad + ((x - xMin) / (xMax - xMin)) * (width - 2 * pad);
  const ty = (y: number) => height - pad - ((y - yMin) / (yMax - yMin)) * (height - 2 * pad);

  const xTicks: number[] = [];
  const startX = Math.ceil(xMin / xStep) * xStep;
  for (let x = startX; x <= xMax + 1e-6; x += xStep) {
    xTicks.push(Math.abs(x) < 1e-9 ? 0 : Number(x.toFixed(2)));
  }

  const yTicks: number[] = [];
  const startY = Math.ceil(yMin / yStep) * yStep;
  for (let y = startY; y <= yMax + 1e-6; y += yStep) {
    yTicks.push(Math.abs(y) < 1e-9 ? 0 : Number(y.toFixed(2)));
  }

  const axisY = yMin <= 0 && yMax >= 0 ? ty(0) : ty(yMin);
  const axisX = xMin <= 0 && xMax >= 0 ? tx(0) : tx(xMin);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full max-w-xl h-auto rounded-xl border border-slate-200 bg-[#F8FAFC]"
      role="img"
      aria-label={ariaLabel}
    >
      {/* Crisp light grid lines */}
      {xTicks.map((x) => (
        <line
          key={`gx-${x}`}
          x1={tx(x)}
          y1={pad}
          x2={tx(x)}
          y2={height - pad}
          stroke="#E2E8F0"
          strokeWidth={1}
        />
      ))}
      {yTicks.map((y) => (
        <line
          key={`gy-${y}`}
          x1={pad}
          y1={ty(y)}
          x2={width - pad}
          y2={ty(y)}
          stroke="#E2E8F0"
          strokeWidth={1}
        />
      ))}

      {/* Main Axes */}
      <line x1={pad} y1={axisY} x2={width - pad} y2={axisY} stroke="#64748B" strokeWidth={1.35} />
      <line x1={axisX} y1={pad} x2={axisX} y2={height - pad} stroke="#64748B" strokeWidth={1.35} />

      {/* Axis labels */}
      <text x={width - pad + 8} y={axisY + 4} fontSize={10} fill="#334155" fontWeight={700}>
        {xLabel}
      </text>
      <text x={axisX} y={pad - 8} textAnchor="middle" fontSize={10} fill="#334155" fontWeight={700}>
        {yLabel}
      </text>

      {/* Tick numbers */}
      {xTicks.map((x) =>
        x === 0 && xMin < 0 && xMax > 0 ? null : (
          <text
            key={`tx-${x}`}
            x={tx(x)}
            y={Math.min(height - 10, axisY + 13)}
            textAnchor="middle"
            fontSize={9}
            fill="#64748B"
          >
            {x}
          </text>
        )
      )}
      {yTicks.map((y) =>
        y === 0 && yMin < 0 && yMax > 0 ? null : (
          <text
            key={`ty-${y}`}
            x={Math.max(20, axisX - 6)}
            y={ty(y) + 3}
            textAnchor="end"
            fontSize={9}
            fill="#64748B"
          >
            {y}
          </text>
        )
      )}

      {children({ tx, ty, xMin, xMax, yMin, yMax })}
    </svg>
  );
}
