import { useState } from 'react';
import {
  combWithRepetition,
  combination,
  compoundProbabilityBounds,
  compoundProbabilityMetrics,
  permCircular,
  permMultiset,
  permWithRepetition,
  permutation,
} from '../../../lib/statsPhysicsEval';

type Mode = 'sample_space' | 'counting' | 'additive' | 'conditional';
type SampleViz = 'daftar' | 'venn' | 'kontingensi' | 'tree';

export function ProbabilityLab({ initialMode }: { initialMode?: string }) {
  const [mode, setMode] = useState<Mode>(
    initialMode === 'sample_space' ||
      initialMode === 'counting' ||
      initialMode === 'conditional'
      ? initialMode
      : 'additive'
  );
  const [sampleViz, setSampleViz] = useState<SampleViz>('daftar');

  // Counting lab
  const [countN, setCountN] = useState(5);
  const [countR, setCountR] = useState(3);

  // Compound prob lab with Fréchet clamping
  const [pA, setPA] = useState(0.5);
  const [pB, setPB] = useState(0.4);
  const [pAandBInput, setPAandBInput] = useState(0.2);

  const bounds = compoundProbabilityBounds(pA, pB);
  const prob = compoundProbabilityMetrics(pA, pB, pAandBInput);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-200 pb-3">
        {[
          { id: 'sample_space' as const, label: '4 Visualisasi Ruang Sampel' },
          { id: 'counting' as const, label: 'Pencacahan (Permutasi & Kombinasi)' },
          { id: 'additive' as const, label: 'Venn & Aturan Aditif (Batas Fréchet)' },
          { id: 'conditional' as const, label: 'Kontingensi, P(A|B) & Independensi' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setMode(t.id)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              mode === t.id
                ? 'bg-[#7C3AED] text-white'
                : 'bg-slate-50 text-slate-600 hover:text-slate-900 border border-slate-200'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {mode === 'sample_space' && (
        <div className="space-y-3 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'daftar' as const, label: '1. Daftar Himpunan' },
              { id: 'venn' as const, label: '2. Diagram Venn' },
              { id: 'kontingensi' as const, label: '3. Tabel Kontingensi' },
              { id: 'tree' as const, label: '4. Tree Diagram' },
            ].map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setSampleViz(v.id)}
                className={`rounded-md border px-3 py-1.5 font-medium ${
                  sampleViz === v.id
                    ? 'border-[#9A80E8] bg-[#F5F3FF] text-slate-900'
                    : 'border-slate-200 bg-slate-50 text-slate-600'
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2">
            {sampleViz === 'daftar' && (
              <>
                <div className="font-semibold text-slate-900">Metode Daftar: Menulis Semua Titik Sampel</div>
                <p className="font-mono text-sm text-[#6D28D9]">S = &#123;Grade A, Grade B, Grade C&#125; atau Dadu S = &#123;1, 2, 3, 4, 5, 6&#125;</p>
              </>
            )}
            {sampleViz === 'venn' && (
              <>
                <div className="font-semibold text-slate-900">Diagram Venn: Irisan Dua Himpunan Ternak</div>
                <p className="text-slate-600">Kandang A ∩ Kandang B memuat sapi yang sekaligus sehat dan produktif, sedangkan bagian luar himpunan adalah sapi karantina.</p>
              </>
            )}
            {sampleViz === 'kontingensi' && (
              <>
                <div className="font-semibold text-slate-900">Tabel Kontingensi 2×2 (Pelemparan 2 Koin)</div>
                <div className="grid grid-cols-3 max-w-sm gap-1 text-center font-mono pt-1">
                  <div className="bg-slate-50 p-1.5 text-slate-500">K1 \ K2</div>
                  <div className="bg-slate-50 p-1.5 text-slate-700">Angka (A)</div>
                  <div className="bg-slate-50 p-1.5 text-slate-700">Gambar (G)</div>
                  <div className="bg-slate-50 p-1.5 text-slate-700">A</div>
                  <div className="bg-[#F5F3FF] p-1.5 text-[#6D28D9]">AA</div>
                  <div className="bg-[#F5F3FF] p-1.5 text-[#6D28D9]">AG</div>
                  <div className="bg-slate-50 p-1.5 text-slate-700">G</div>
                  <div className="bg-[#F5F3FF] p-1.5 text-[#6D28D9]">GA</div>
                  <div className="bg-[#F5F3FF] p-1.5 text-[#6D28D9]">GG</div>
                </div>
              </>
            )}
            {sampleViz === 'tree' && (
              <>
                <div className="font-semibold text-slate-900">Tree Diagram: Cabang Bertahap (Jenis Ternak → Grade)</div>
                <p className="font-mono text-[#6D28D9]">Sapi → &#123;(Sapi, Super), (Sapi, Biasa)&#125;; Ayam → &#123;(Ayam, Super), (Ayam, Biasa)&#125;</p>
              </>
            )}
          </div>
        </div>
      )}

      {mode === 'counting' && (
        <div className="grid gap-4 lg:grid-cols-3 text-xs">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
            <div className="font-semibold text-slate-900">Parameter Pencacahan</div>
            <label className="block space-y-1">
              <span className="text-slate-600">Total Objek (n): <strong className="font-mono text-slate-900">{countN}</strong></span>
              <input type="range" min={2} max={9} value={countN} onChange={(e) => { const next = Number(e.target.value); setCountN(next); if (countR > next) setCountR(next); }} className="w-full accent-[#9A80E8]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">Dipilih / Disusun (r): <strong className="font-mono text-slate-900">{countR}</strong></span>
              <input type="range" min={1} max={countN} value={countR} onChange={(e) => setCountR(Number(e.target.value))} className="w-full accent-[#9A80E8]" />
            </label>
          </div>
          <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-2.5 font-mono tabular-nums">
            <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3">
              <div className="font-sans text-[11px] text-slate-500">Permutasi Tanpa Ulang (nPr)</div>
              <div className="text-lg font-semibold text-[#6D28D9] mt-1">{permutation(countN, countR)}</div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3">
              <div className="font-sans text-[11px] text-slate-500">Permutasi Berulang (n^r)</div>
              <div className="text-lg font-semibold text-[#1D4ED8] mt-1">{permWithRepetition(countN, countR)}</div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3">
              <div className="font-sans text-[11px] text-slate-500">Permutasi Siklis ((n−1)!)</div>
              <div className="text-lg font-semibold text-[#15803D] mt-1">{permCircular(countN)}</div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3">
              <div className="font-sans text-[11px] text-slate-500">Kombinasi Tanpa Ulang (nCr)</div>
              <div className="text-lg font-semibold text-[#B45309] mt-1">{combination(countN, countR)}</div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3">
              <div className="font-sans text-[11px] text-slate-500">Kombinasi Berulang</div>
              <div className="text-lg font-semibold text-slate-900 mt-1">{combWithRepetition(countN, countR)}</div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3">
              <div className="font-sans text-[11px] text-slate-500">Multiset ({countN}!, ulang 2 &amp; 1)</div>
              <div className="text-lg font-semibold text-slate-700 mt-1">{permMultiset([2, 1, Math.max(0, countN - 3)])}</div>
            </div>
          </div>
        </div>
      )}

      {(mode === 'additive' || mode === 'conditional') && (
        <div className="grid gap-4 lg:grid-cols-2 text-xs">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-semibold text-slate-900">Kendali Peluang (Penjagaan Fréchet)</span>
              <div className="flex gap-2">
                <button type="button" onClick={() => setPAandBInput(Number((pA * pB).toFixed(3)))} className="text-[11px] text-[#15803D] hover:underline">
                  Set Independen
                </button>
                {bounds.minIntersection <= 1e-6 && (
                  <button type="button" onClick={() => setPAandBInput(0)} className="text-[11px] text-[#B45309] hover:underline">
                    Set Saling Lepas
                  </button>
                )}
              </div>
            </div>
            <label className="block space-y-1">
              <span className="text-slate-600">P(A): <strong className="font-mono text-slate-900">{prob.pA.toFixed(2)}</strong></span>
              <input type="range" min={0.1} max={0.9} step={0.05} value={pA} onChange={(e) => setPA(Number(e.target.value))} className="w-full accent-[#5B8DEF]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">P(B): <strong className="font-mono text-slate-900">{prob.pB.toFixed(2)}</strong></span>
              <input type="range" min={0.1} max={0.9} step={0.05} value={pB} onChange={(e) => setPB(Number(e.target.value))} className="w-full accent-[#38A39B]" />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-600">
                P(A ∩ B): <strong className="font-mono text-[#6D28D9]">{prob.pAandB.toFixed(3)}</strong>{' '}
                <span className="text-[11px] text-slate-500">
                  (sah: {bounds.minIntersection.toFixed(2)} .. {bounds.maxIntersection.toFixed(2)})
                </span>
              </span>
              <input
                type="range"
                min={bounds.minIntersection}
                max={bounds.maxIntersection}
                step={0.01}
                value={prob.pAandB}
                onChange={(e) => setPAandBInput(Number(e.target.value))}
                className="w-full accent-[#9A80E8]"
              />
            </label>
          </div>

          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3">
            <div className="grid grid-cols-2 gap-2.5 font-mono tabular-nums">
              <div className="rounded-lg bg-slate-50 p-2.5 border border-slate-200">
                <span className="font-sans text-[11px] text-slate-500">P(A ∪ B)</span>
                <strong className="block text-base text-slate-900">{prob.pAorB.toFixed(3)}</strong>
              </div>
              <div className="rounded-lg bg-slate-50 p-2.5 border border-slate-200">
                <span className="font-sans text-[11px] text-slate-500">P(A | B)</span>
                <strong className="block text-base text-[#6D28D9]">{prob.pAGivenB !== null ? prob.pAGivenB.toFixed(3) : 'N/A'}</strong>
              </div>
            </div>
            <div className="text-[11px] flex flex-wrap gap-3 font-medium">
              <span className={prob.isIndependent ? 'text-[#15803D]' : 'text-slate-600'}>
                ● {prob.isIndependent ? 'Independen (P(A∩B) = P(A)P(B))' : 'Dependen (P(A|B) ≠ P(A))'}
              </span>
              <span className={prob.isMutuallyExclusive ? 'text-[#B45309]' : 'text-slate-600'}>
                ● {prob.isMutuallyExclusive ? 'Mutually Exclusive (Irisan = 0)' : 'Dapat Terjadi Bersama'}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1 text-center font-mono text-[11px] pt-1">
              <div className="bg-slate-50 p-1.5 text-slate-500">Kontingensi</div>
              <div className="bg-slate-50 p-1.5 text-slate-700">B</div>
              <div className="bg-slate-50 p-1.5 text-slate-700">Bᶜ</div>
              <div className="bg-slate-50 p-1.5 text-slate-700">A</div>
              <div className="bg-[#F5F3FF] p-1.5 text-[#6D28D9]">{prob.contingency.aAndB.toFixed(3)}</div>
              <div className="bg-slate-50 p-1.5 text-slate-800">{prob.contingency.aAndNotB.toFixed(3)}</div>
              <div className="bg-slate-50 p-1.5 text-slate-700">Aᶜ</div>
              <div className="bg-slate-50 p-1.5 text-slate-800">{prob.contingency.notAAndB.toFixed(3)}</div>
              <div className="bg-slate-50 p-1.5 text-slate-800">{prob.contingency.notAAndNotB.toFixed(3)}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
