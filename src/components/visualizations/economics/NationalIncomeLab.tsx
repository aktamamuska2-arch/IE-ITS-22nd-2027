import { useState } from 'react';
import { gdpMetrics } from '../../../lib/econIndEval';

interface Props {
  initialMode?: string;
}

export function NationalIncomeLab({ initialMode }: Props) {
  const [mode, setMode] = useState<'expenditure' | 'deflator'>(
    initialMode === 'deflator' ? 'deflator' : 'expenditure'
  );
  const [c, setC] = useState(500);
  const [iVal, setIVal] = useState(150);
  const [g, setG] = useState(200);
  const [exportsVal, setExportsVal] = useState(120);
  const [importsVal, setImportsVal] = useState(100);
  const [deflator, setDeflator] = useState(125);
  const [netFactor, setNetFactor] = useState(-40);

  const m = gdpMetrics({
    c,
    i: iVal,
    g,
    exportsVal,
    importsVal,
    deflatorCurr: deflator,
    netFactorIncomeAbroad: netFactor,
  });

  const bars = [
    { label: 'C (Konsumsi)', val: c, color: '#5B8DEF' },
    { label: 'I (Investasi)', val: iVal, color: '#67C587' },
    { label: 'G (Pemerintah)', val: g, color: '#5EC6D8' },
    { label: 'X − M (Neto)', val: m.netExports, color: m.netExports >= 0 ? '#E5B567' : '#E88C95' },
  ];
  const maxBar = Math.max(500, c, iVal, g, Math.abs(m.netExports));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'expenditure' as const, label: 'GDP = C + I + G + (X − M)' },
          { id: 'deflator' as const, label: 'Nominal vs Riil, Deflator & GNP' },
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

      <div className="grid gap-5 lg:grid-cols-[1.15fr_1fr]">
        <div className="space-y-3 rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 text-xs">
          {mode === 'expenditure' ? (
            <>
              <div className="space-y-2.5">
                {bars.map((b) => (
                  <div key={b.label} className="space-y-1">
                    <div className="flex justify-between text-slate-600">
                      <span>{b.label}</span>
                      <span className="font-mono text-slate-900">{b.val}</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${Math.min(100, (Math.abs(b.val) / maxBar) * 100)}%`,
                          backgroundColor: b.color,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t border-slate-200 pt-3 flex justify-between items-baseline">
                <span className="text-slate-500">Total GDP Nominal</span>
                <span className="font-mono text-xl font-semibold text-slate-900">{m.nominalGDP}</span>
              </div>
            </>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-[11px] text-slate-500">GDP Nominal</div>
                <div className="font-mono text-lg font-semibold text-slate-900">{m.nominalGDP}</div>
              </div>
              <div className="rounded-lg border border-emerald-200 bg-[#ECFDF5] p-3">
                <div className="text-[11px] text-[#15803D]">GDP Riil (Basis 100)</div>
                <div className="font-mono text-lg font-semibold text-[#15803D]">{m.realGDP}</div>
              </div>
              <div className="rounded-lg border border-amber-200 bg-[#FFFBEB] p-3">
                <div className="text-[11px] text-[#B45309]">GDP Deflator</div>
                <div className="font-mono text-lg font-semibold text-[#B45309]">{m.gdpDeflator}%</div>
              </div>
              <div className="rounded-lg border border-blue-200 bg-[#EFF6FF] p-3">
                <div className="text-[11px] text-[#1D4ED8]">GNP = GDP + NFP</div>
                <div className="font-mono text-lg font-semibold text-[#1D4ED8]">{m.gnp}</div>
              </div>
            </div>
          )}
        </div>

        <div className="space-y-2.5 text-xs">
          <label className="block space-y-1 text-slate-600">
            <div className="flex justify-between"><span>Konsumsi (C)</span><span className="font-mono text-slate-900">{c}</span></div>
            <input type="range" min={100} max={800} step={25} value={c} onChange={(e) => setC(Number(e.target.value))} className="w-full accent-[#5B8DEF]" />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="block space-y-1 text-slate-600">
              <div className="flex justify-between"><span>Investasi (I)</span><span className="font-mono text-slate-900">{iVal}</span></div>
              <input type="range" min={50} max={400} step={25} value={iVal} onChange={(e) => setIVal(Number(e.target.value))} className="w-full accent-[#67C587]" />
            </label>
            <label className="block space-y-1 text-slate-600">
              <div className="flex justify-between"><span>Pemerintah (G)</span><span className="font-mono text-slate-900">{g}</span></div>
              <input type="range" min={50} max={400} step={25} value={g} onChange={(e) => setG(Number(e.target.value))} className="w-full accent-[#5EC6D8]" />
            </label>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <label className="block space-y-1 text-slate-600">
              <div className="flex justify-between"><span>Ekspor (X)</span><span className="font-mono text-slate-900">{exportsVal}</span></div>
              <input type="range" min={0} max={300} step={10} value={exportsVal} onChange={(e) => setExportsVal(Number(e.target.value))} className="w-full accent-[#E5B567]" />
            </label>
            <label className="block space-y-1 text-slate-600">
              <div className="flex justify-between"><span>Impor (M)</span><span className="font-mono text-slate-900">{importsVal}</span></div>
              <input type="range" min={0} max={300} step={10} value={importsVal} onChange={(e) => setImportsVal(Number(e.target.value))} className="w-full accent-[#E88C95]" />
            </label>
          </div>
          {mode === 'deflator' && (
            <div className="grid grid-cols-2 gap-3 border-t border-slate-200 pt-2.5">
              <label className="block space-y-1 text-slate-600">
                <div className="flex justify-between"><span>Deflator</span><span className="font-mono text-[#B45309]">{deflator}</span></div>
                <input type="range" min={80} max={180} step={5} value={deflator} onChange={(e) => setDeflator(Number(e.target.value))} className="w-full accent-[#E5B567]" />
              </label>
              <label className="block space-y-1 text-slate-600">
                <div className="flex justify-between"><span>NFP Luar Negeri</span><span className="font-mono text-[#1D4ED8]">{netFactor}</span></div>
                <input type="range" min={-150} max={150} step={10} value={netFactor} onChange={(e) => setNetFactor(Number(e.target.value))} className="w-full accent-[#5B8DEF]" />
              </label>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
