import { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  bernoulliPMF,
  betaPDF,
  binomialPMF,
  exponentialCDF,
  exponentialPDF,
  gammaPDF,
  geometricPMF,
  hypergeometricPMF,
  integrateSimpsons,
  multinomialPMF,
  negativeBinomialPMF,
  normalCDF,
  normalPDF,
  poissonPMF,
  uniformCDF,
  uniformPDF,
  weibullCDF,
  weibullPDF,
} from '../../../lib/statsPhysicsEval';

type DistId =
  | 'bernoulli'
  | 'binomial'
  | 'multinomial'
  | 'neg_binomial'
  | 'geometric'
  | 'hypergeometric'
  | 'poisson'
  | 'uniform'
  | 'exponential'
  | 'normal'
  | 'gamma'
  | 'beta'
  | 'weibull';

const DISCRETE_LIST: { id: DistId; label: string }[] = [
  { id: 'bernoulli', label: 'Bernoulli' },
  { id: 'binomial', label: 'Binomial' },
  { id: 'multinomial', label: 'Multinomial' },
  { id: 'neg_binomial', label: 'Binomial Negatif' },
  { id: 'geometric', label: 'Geometrik' },
  { id: 'hypergeometric', label: 'Hipergeometrik' },
  { id: 'poisson', label: 'Poisson' },
];

const CONTINUOUS_LIST: { id: DistId; label: string }[] = [
  { id: 'uniform', label: 'Uniform' },
  { id: 'exponential', label: 'Eksponensial' },
  { id: 'normal', label: 'Normal (Z)' },
  { id: 'gamma', label: 'Gamma (Enrich)' },
  { id: 'beta', label: 'Beta (Enrich)' },
  { id: 'weibull', label: 'Weibull (Enrich)' },
];

function initialDistFromMode(mode?: string): DistId {
  switch (mode) {
    case 'discrete_family':
      return 'hypergeometric';
    case 'poisson':
      return 'poisson';
    case 'normal':
      return 'normal';
    case 'continuous_enrichment':
      return 'weibull';
    default:
      return 'binomial';
  }
}

export function DistributionLab({ initialMode }: { initialMode?: string }) {
  const [dist, setDist] = useState<DistId>(initialDistFromMode(initialMode));

  // Discrete params
  const [pSuccess, setPSuccess] = useState(0.3);
  const [nTrials, setNTrials] = useState(10);
  const [rTarget, setRTarget] = useState(3);
  const [popN, setPopN] = useState(30);
  const [popK, setPopK] = useState(12);
  const [lambdaRate, setLambdaRate] = useState(5);
  const [segT, setSegT] = useState(0.4);
  const [multiP1, setMultiP1] = useState(0.5);
  const [multiP2, setMultiP2] = useState(0.3);

  // Continuous params
  const [uniA, setUniA] = useState(150);
  const [uniB, setUniB] = useState(200);
  const [expRate, setExpRate] = useState(0.5);
  const [normMu, setNormMu] = useState(15);
  const [normSigma, setNormSigma] = useState(3.5);
  const [shapeAlpha, setShapeAlpha] = useState(2.5);
  const [rateOrBeta, setRateOrBeta] = useState(2);
  const [intervalA, setIntervalA] = useState(15);
  const [intervalB, setIntervalB] = useState(22);

  const isDiscrete = DISCRETE_LIST.some((d) => d.id === dist);

  const discreteData = useMemo(() => {
    const rows: { x: string; prob: number }[] = [];
    if (dist === 'bernoulli') {
      rows.push({ x: '0 (Fail)', prob: bernoulliPMF(0, pSuccess) });
      rows.push({ x: '1 (Success)', prob: bernoulliPMF(1, pSuccess) });
    } else if (dist === 'binomial') {
      for (let k = 0; k <= nTrials; k++) {
        rows.push({ x: String(k), prob: binomialPMF(nTrials, k, pSuccess) });
      }
    } else if (dist === 'multinomial') {
      const p3 = Math.max(0.05, Number((1 - multiP1 - multiP2).toFixed(2)));
      const normSum = multiP1 + multiP2 + p3;
      const probs = [multiP1 / normSum, multiP2 / normSum, p3 / normSum];
      for (let x1 = 0; x1 <= 4; x1++) {
        const x2 = Math.floor((4 - x1) / 2);
        const x3 = 4 - x1 - x2;
        rows.push({
          x: `(${x1},${x2},${x3})`,
          prob: multinomialPMF([x1, x2, x3], probs),
        });
      }
    } else if (dist === 'neg_binomial') {
      for (let y = rTarget; y <= rTarget + 12; y++) {
        rows.push({ x: `y=${y}`, prob: negativeBinomialPMF(y, rTarget, pSuccess) });
      }
    } else if (dist === 'geometric') {
      for (let y = 1; y <= 12; y++) {
        rows.push({ x: `y=${y}`, prob: geometricPMF(y, pSuccess) });
      }
    } else if (dist === 'hypergeometric') {
      const minX = Math.max(0, nTrials - (popN - popK));
      const maxX = Math.min(nTrials, popK);
      for (let x = minX; x <= maxX; x++) {
        rows.push({ x: String(x), prob: hypergeometricPMF(popN, popK, nTrials, x) });
      }
    } else if (dist === 'poisson') {
      const maxK = Math.max(10, Math.ceil(lambdaRate * segT * 2.5 + 4));
      for (let k = 0; k <= maxK; k++) {
        rows.push({ x: String(k), prob: poissonPMF(lambdaRate, k, segT) });
      }
    }
    return rows.map((r) => ({ ...r, prob: Number(r.prob.toFixed(5)) }));
  }, [dist, pSuccess, nTrials, rTarget, popN, popK, lambdaRate, segT, multiP1, multiP2]);

  const continuousInfo = useMemo(() => {
    let minX = 0;
    let maxX = 10;
    let pdfFn = (x: number) => uniformPDF(x, 0, 1);

    if (dist === 'uniform') {
      const hi = Math.max(uniA + 5, uniB);
      minX = uniA - 10;
      maxX = hi + 10;
      pdfFn = (x: number) => uniformPDF(x, uniA, hi);
    } else if (dist === 'exponential') {
      minX = 0;
      maxX = Math.max(4, 5 / expRate);
      pdfFn = (x: number) => exponentialPDF(x, expRate);
    } else if (dist === 'normal') {
      minX = normMu - 4 * normSigma;
      maxX = normMu + 4 * normSigma;
      pdfFn = (x: number) => normalPDF(x, normMu, normSigma);
    } else if (dist === 'gamma') {
      minX = 0.02;
      maxX = Math.max(6, (shapeAlpha / Math.max(0.2, rateOrBeta)) * 3.5);
      pdfFn = (x: number) => gammaPDF(x, shapeAlpha, rateOrBeta);
    } else if (dist === 'beta') {
      minX = 0.01;
      maxX = 0.99;
      pdfFn = (x: number) => betaPDF(x, shapeAlpha, rateOrBeta);
    } else if (dist === 'weibull') {
      minX = 0.02;
      maxX = Math.max(4, rateOrBeta * 2.8);
      pdfFn = (x: number) => weibullPDF(x, shapeAlpha, rateOrBeta);
    }

    const lo = Math.max(minX, Math.min(intervalA, intervalB));
    const hi = Math.min(maxX, Math.max(intervalA, intervalB));
    const steps = 80;
    const dx = (maxX - minX) / steps;
    const curve = [];
    for (let i = 0; i <= steps; i++) {
      const x = minX + i * dx;
      const density = pdfFn(x);
      const safeD = Number.isFinite(density) ? Number(density.toFixed(5)) : 0;
      curve.push({
        x: Number(x.toFixed(2)),
        density: safeD,
        shaded: x >= lo && x <= hi ? safeD : 0,
      });
    }

    let areaProb = 0;
    if (dist === 'uniform') {
      const bTop = Math.max(uniA + 5, uniB);
      areaProb = uniformCDF(hi, uniA, bTop) - uniformCDF(lo, uniA, bTop);
    } else if (dist === 'exponential') {
      areaProb = exponentialCDF(hi, expRate) - exponentialCDF(lo, expRate);
    } else if (dist === 'normal') {
      areaProb = normalCDF(hi, normMu, normSigma) - normalCDF(lo, normMu, normSigma);
    } else if (dist === 'weibull') {
      areaProb = weibullCDF(hi, shapeAlpha, rateOrBeta) - weibullCDF(lo, shapeAlpha, rateOrBeta);
    } else {
      areaProb = integrateSimpsons(pdfFn, lo, hi, 120);
    }

    return { curve, minX, maxX, lo, hi, areaProb: Math.max(0, Math.min(1, areaProb)) };
  }, [dist, uniA, uniB, expRate, normMu, normSigma, shapeAlpha, rateOrBeta, intervalA, intervalB]);

  const discreteSum = discreteData.reduce((s, r) => s + r.prob, 0);

  return (
    <div className="space-y-4">
      {/* Category selectors */}
      <div className="space-y-2 border-b border-slate-200 pb-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-semibold text-slate-500 mr-1">Diskrit (PMF):</span>
          {DISCRETE_LIST.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => setDist(d.id)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                dist === d.id
                  ? 'bg-[#7C3AED] text-white'
                  : 'bg-slate-50 text-slate-600 border border-slate-200 hover:text-slate-900'
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-semibold text-slate-500 mr-1">Kontinu (PDF Area):</span>
          {CONTINUOUS_LIST.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => {
                setDist(d.id);
                if (d.id === 'uniform') {
                  setIntervalA(160);
                  setIntervalB(185);
                } else if (d.id === 'normal') {
                  setIntervalA(15);
                  setIntervalB(22);
                } else if (d.id === 'beta') {
                  setIntervalA(0.2);
                  setIntervalB(0.7);
                } else {
                  setIntervalA(0.5);
                  setIntervalB(2.5);
                }
              }}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                dist === d.id
                  ? 'bg-[#0D9488] text-white'
                  : 'bg-slate-50 text-slate-600 border border-slate-200 hover:text-slate-900'
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 h-64 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3">
          {isDiscrete ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={discreteData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="x" tick={{ fontSize: 11, fill: '#475569' }} />
                <YAxis tick={{ fontSize: 11, fill: '#475569' }} />
                <Tooltip contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#CBD5E1', color: '#0F172A', fontSize: 12 }} />
                <Bar dataKey="prob" name="P(X = x)" fill="#9A80E8" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={continuousInfo.curve}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="x" tick={{ fontSize: 11, fill: '#475569' }} />
                <YAxis tick={{ fontSize: 11, fill: '#475569' }} />
                <Tooltip contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#CBD5E1', color: '#0F172A', fontSize: 12 }} />
                <Area type="monotone" dataKey="density" name="Kepadatan f(x)" stroke="#1D4ED8" fill="#5B8DEF" fillOpacity={0.12} />
                <Area type="monotone" dataKey="shaded" name="Luas Interval P(a ≤ X ≤ b)" stroke="#38A39B" fill="#38A39B" fillOpacity={0.45} />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3 text-xs">
          {isDiscrete ? (
            <>
              <div className="font-semibold text-slate-900">Parameter PMF Diskrit</div>
              {(dist === 'bernoulli' || dist === 'binomial' || dist === 'neg_binomial' || dist === 'geometric') && (
                <label className="block space-y-1">
                  <span className="text-slate-600">Peluang Sukses (p): <strong className="font-mono text-slate-900">{pSuccess.toFixed(2)}</strong></span>
                  <input type="range" min={0.05} max={0.95} step={0.05} value={pSuccess} onChange={(e) => setPSuccess(Number(e.target.value))} className="w-full accent-[#9A80E8]" />
                </label>
              )}
              {(dist === 'binomial' || dist === 'hypergeometric') && (
                <label className="block space-y-1">
                  <span className="text-slate-600">Ukuran Sampel (n): <strong className="font-mono text-slate-900">{nTrials}</strong></span>
                  <input type="range" min={3} max={18} value={nTrials} onChange={(e) => setNTrials(Number(e.target.value))} className="w-full accent-[#9A80E8]" />
                </label>
              )}
              {dist === 'neg_binomial' && (
                <label className="block space-y-1">
                  <span className="text-slate-600">Target Sukses (r): <strong className="font-mono text-slate-900">{rTarget}</strong></span>
                  <input type="range" min={1} max={6} value={rTarget} onChange={(e) => setRTarget(Number(e.target.value))} className="w-full accent-[#9A80E8]" />
                </label>
              )}
              {dist === 'hypergeometric' && (
                <>
                  <label className="block space-y-1">
                    <span className="text-slate-600">Populasi (N): <strong className="font-mono text-slate-900">{popN}</strong></span>
                    <input type="range" min={Math.max(12, nTrials)} max={50} value={popN} onChange={(e) => setPopN(Number(e.target.value))} className="w-full accent-[#9A80E8]" />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-slate-600">Sukses di Populasi (X): <strong className="font-mono text-slate-900">{popK}</strong></span>
                    <input type="range" min={2} max={popN} value={popK} onChange={(e) => setPopK(Number(e.target.value))} className="w-full accent-[#9A80E8]" />
                  </label>
                </>
              )}
              {dist === 'poisson' && (
                <>
                  <label className="block space-y-1">
                    <span className="text-slate-600">Laju λ per segmen: <strong className="font-mono text-slate-900">{lambdaRate}</strong></span>
                    <input type="range" min={1} max={12} step={0.5} value={lambdaRate} onChange={(e) => setLambdaRate(Number(e.target.value))} className="w-full accent-[#9A80E8]" />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-slate-600">Segmen t: <strong className="font-mono text-slate-900">{segT} (λt={(lambdaRate * segT).toFixed(2)})</strong></span>
                    <input type="range" min={0.1} max={2} step={0.1} value={segT} onChange={(e) => setSegT(Number(e.target.value))} className="w-full accent-[#9A80E8]" />
                  </label>
                </>
              )}
              {dist === 'multinomial' && (
                <>
                  <label className="block space-y-1">
                    <span className="text-slate-600">p₁: <strong className="font-mono text-slate-900">{multiP1.toFixed(2)}</strong></span>
                    <input type="range" min={0.1} max={0.6} step={0.05} value={multiP1} onChange={(e) => setMultiP1(Number(e.target.value))} className="w-full accent-[#9A80E8]" />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-slate-600">p₂: <strong className="font-mono text-slate-900">{multiP2.toFixed(2)}</strong></span>
                    <input type="range" min={0.1} max={0.35} step={0.05} value={multiP2} onChange={(e) => setMultiP2(Number(e.target.value))} className="w-full accent-[#9A80E8]" />
                  </label>
                </>
              )}
              <div className="border-t border-slate-200 pt-2 text-[11px] text-slate-600">
                Tinggi batang diskrit menyatakan probabilitas eksak P(X=x).{' '}
                {dist !== 'multinomial' && (
                  <span className="font-mono text-[#15803D]">∑P ≈ {discreteSum.toFixed(3)}</span>
                )}
              </div>
            </>
          ) : (
            <>
              <div className="font-semibold text-slate-900">Parameter &amp; Integrasi Luas PDF</div>
              {dist === 'uniform' && (
                <>
                  <label className="block space-y-1">
                    <span className="text-slate-600">Batas a: <strong className="font-mono text-slate-900">{uniA}</strong></span>
                    <input type="range" min={100} max={180} step={5} value={uniA} onChange={(e) => setUniA(Number(e.target.value))} className="w-full accent-[#38A39B]" />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-slate-600">Batas b: <strong className="font-mono text-slate-900">{Math.max(uniA + 5, uniB)}</strong></span>
                    <input type="range" min={uniA + 5} max={240} step={5} value={uniB} onChange={(e) => setUniB(Number(e.target.value))} className="w-full accent-[#38A39B]" />
                  </label>
                </>
              )}
              {dist === 'exponential' && (
                <label className="block space-y-1">
                  <span className="text-slate-600">Laju λ: <strong className="font-mono text-slate-900">{expRate.toFixed(2)}</strong> (μ={(1 / expRate).toFixed(2)})</span>
                  <input type="range" min={0.2} max={2} step={0.1} value={expRate} onChange={(e) => setExpRate(Number(e.target.value))} className="w-full accent-[#38A39B]" />
                </label>
              )}
              {dist === 'normal' && (
                <>
                  <label className="block space-y-1">
                    <span className="text-slate-600">Mean (μ): <strong className="font-mono text-slate-900">{normMu}</strong></span>
                    <input type="range" min={5} max={30} step={0.5} value={normMu} onChange={(e) => setNormMu(Number(e.target.value))} className="w-full accent-[#38A39B]" />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-slate-600">Standar Deviasi (σ): <strong className="font-mono text-slate-900">{normSigma}</strong></span>
                    <input type="range" min={1} max={8} step={0.5} value={normSigma} onChange={(e) => setNormSigma(Number(e.target.value))} className="w-full accent-[#38A39B]" />
                  </label>
                </>
              )}
              {(dist === 'gamma' || dist === 'beta' || dist === 'weibull') && (
                <>
                  <label className="block space-y-1">
                    <span className="text-slate-600">Shape ({dist === 'weibull' ? 'k' : 'α'}): <strong className="font-mono text-slate-900">{shapeAlpha.toFixed(1)}</strong></span>
                    <input type="range" min={0.8} max={5} step={0.2} value={shapeAlpha} onChange={(e) => setShapeAlpha(Number(e.target.value))} className="w-full accent-[#38A39B]" />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-slate-600">{dist === 'weibull' ? 'Scale λ' : dist === 'beta' ? 'Shape β' : 'Rate β'}: <strong className="font-mono text-slate-900">{rateOrBeta.toFixed(1)}</strong></span>
                    <input type="range" min={0.8} max={5} step={0.2} value={rateOrBeta} onChange={(e) => setRateOrBeta(Number(e.target.value))} className="w-full accent-[#38A39B]" />
                  </label>
                </>
              )}
              <div className="grid grid-cols-2 gap-2 pt-1">
                <label className="space-y-1">
                  <span className="text-[11px] text-slate-500">Batas Bawah a</span>
                  <input
                    type="number"
                    step="0.5"
                    value={intervalA}
                    onChange={(e) => setIntervalA(Number(e.target.value))}
                    className="w-full rounded border border-slate-200 bg-[#F8FAFC] px-2 py-1 font-mono text-slate-900"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-[11px] text-slate-500">Batas Atas b</span>
                  <input
                    type="number"
                    step="0.5"
                    value={intervalB}
                    onChange={(e) => setIntervalB(Number(e.target.value))}
                    className="w-full rounded border border-slate-200 bg-[#F8FAFC] px-2 py-1 font-mono text-slate-900"
                  />
                </label>
              </div>
              <div className="rounded-lg border border-teal-200 bg-[#F0FDFA] p-2.5 font-mono tabular-nums">
                <span className="font-sans text-[11px] text-[#0F766E] block">Luas Daerah (Probabilitas Interval):</span>
                <strong className="text-sm text-slate-900">
                  P({continuousInfo.lo.toFixed(1)} ≤ X ≤ {continuousInfo.hi.toFixed(1)}) = {(continuousInfo.areaProb * 100).toFixed(2)}%
                </strong>
                <span className="block font-sans text-[10px] text-slate-500 mt-0.5">
                  Ingat: pada distribusi kontinu P(X = c) = 0; peluang selalu berupa luas ∫f(x)dx.
                </span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
