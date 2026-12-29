import { useState } from 'react';
import {
  matrixAdd2x2,
  matrixDet2x2,
  matrixInverse2x2,
  matrixMul2x2,
  matrixScalar2x2,
  matrixSub2x2,
  solveLinear2x2,
  type Mat2x2,
} from '../../../lib/mathEval';
import { CoordinatePlane, MathSlider, Readout, SegmentedToggle, fmtNum } from './MathVizPrimitives';

type MatrixMode = 'algebra' | 'det_inv' | 'transform';
type AlgOp = 'add' | 'sub' | 'scalar' | 'mul';

function MatrixGrid({
  label,
  mat,
  onChange,
  readOnly = false,
  accent = 'slate',
}: {
  label: string;
  mat: Mat2x2;
  onChange?: (r: number, c: number, val: number) => void;
  readOnly?: boolean;
  accent?: 'slate' | 'blue' | 'emerald';
}) {
  const borderColor =
    accent === 'blue' ? 'border-blue-600' : accent === 'emerald' ? 'border-[#4EA875]' : 'border-slate-500';
  return (
    <div className="space-y-1">
      <div className="text-[11px] font-semibold text-slate-600 text-center">{label}</div>
      <div className={`inline-grid grid-cols-2 gap-1.5 border-x-2 ${borderColor} rounded-sm px-2 py-1.5 bg-white`}>
        {[0, 1].map((r) =>
          [0, 1].map((c) =>
            readOnly ? (
              <div
                key={`${r}-${c}`}
                className="w-14 h-9 flex items-center justify-center rounded bg-slate-50 font-mono text-xs font-semibold tabular-nums text-slate-900"
              >
                {fmtNum(mat[r][c], 2)}
              </div>
            ) : (
              <input
                key={`${r}-${c}`}
                type="number"
                step={0.5}
                value={mat[r][c]}
                aria-label={`${label} baris ${r + 1} kolom ${c + 1}`}
                onChange={(e) => {
                  const v = parseFloat(e.target.value);
                  onChange?.(r, c, Number.isNaN(v) ? 0 : v);
                }}
                className="w-14 h-9 rounded border border-slate-200 bg-slate-50 text-center font-mono text-xs font-semibold tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            )
          )
        )}
      </div>
    </div>
  );
}

export function MatrixLab({ initialMode }: { initialMode?: string }) {
  const defaultMode: MatrixMode =
    initialMode === 'det_inv' || initialMode === 'transform' ? initialMode : 'algebra';
  const [mode, setMode] = useState<MatrixMode>(defaultMode);
  const [algOp, setAlgOp] = useState<AlgOp>('mul');
  const [scalarK, setScalarK] = useState(2);

  const [matA, setMatA] = useState<Mat2x2>([
    [2, 1],
    [1, 3],
  ]);
  const [matB, setMatB] = useState<Mat2x2>([
    [1, 2],
    [3, 0],
  ]);
  const [rhs, setRhs] = useState<[number, number]>([5, 5]);

  const updateMat = (
    setter: React.Dispatch<React.SetStateAction<Mat2x2>>,
    r: number,
    c: number,
    val: number
  ) => {
    setter((prev) => {
      const next: Mat2x2 = [
        [prev[0][0], prev[0][1]],
        [prev[1][0], prev[1][1]],
      ];
      next[r][c] = val;
      return next;
    });
  };

  const resultMat: Mat2x2 =
    algOp === 'add'
      ? matrixAdd2x2(matA, matB)
      : algOp === 'sub'
      ? matrixSub2x2(matA, matB)
      : algOp === 'scalar'
      ? matrixScalar2x2(matA, scalarK)
      : matrixMul2x2(matA, matB);

  const detA = matrixDet2x2(matA);
  const invA = matrixInverse2x2(matA);
  const sol = solveLinear2x2(matA, rhs);

  // Transform square vertices with A
  const unitCorners: [number, number][] = [
    [0, 0],
    [1, 0],
    [1, 1],
    [0, 1],
  ];
  const mappedCorners = unitCorners.map(([x, y]): [number, number] => [
    matA[0][0] * x + matA[0][1] * y,
    matA[1][0] * x + matA[1][1] * y,
  ]);
  const maxCoord = Math.max(
    3,
    ...mappedCorners.flatMap(([x, y]) => [Math.abs(x) + 0.5, Math.abs(y) + 0.5])
  );
  const bound = Math.min(8, Math.ceil(maxCoord));

  return (
    <div className="space-y-4">
      <SegmentedToggle
        options={[
          { id: 'algebra', label: 'Operasi Aljabar' },
          { id: 'det_inv', label: 'Determinan, Invers & AX = B' },
          { id: 'transform', label: 'Transformasi Geometri 2D' },
        ]}
        value={mode}
        onChange={setMode}
      />

      {mode === 'algebra' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <SegmentedToggle
              options={[
                { id: 'add', label: 'A + B' },
                { id: 'sub', label: 'A - B' },
                { id: 'scalar', label: 'k · A' },
                { id: 'mul', label: 'A × B' },
              ]}
              value={algOp}
              onChange={setAlgOp}
            />
            {algOp === 'scalar' && (
              <div className="w-44">
                <MathSlider label="Skalar k" value={scalarK} min={-4} max={5} step={0.5} onChange={setScalarK} />
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <MatrixGrid label="Matriks A" mat={matA} onChange={(r, c, v) => updateMat(setMatA, r, c, v)} accent="blue" />
            <span className="font-mono text-lg font-bold text-slate-600">
              {algOp === 'add' ? '+' : algOp === 'sub' ? '−' : algOp === 'scalar' ? `× ${fmtNum(scalarK, 1)}` : '×'}
            </span>
            {algOp !== 'scalar' && (
              <MatrixGrid label="Matriks B" mat={matB} onChange={(r, c, v) => updateMat(setMatB, r, c, v)} />
            )}
            <span className="font-mono text-lg font-bold text-slate-600">=</span>
            <MatrixGrid label="Hasil" mat={resultMat} readOnly accent="emerald" />
          </div>

          {algOp === 'mul' && (
            <div className="rounded-lg border border-blue-200 bg-[#EFF6FF]/50 p-3 space-y-1 text-xs text-slate-900">
              <div className="font-semibold text-[#1D4ED8]">Rincian Perkalian Baris × Kolom:</div>
              <div className="grid gap-1 sm:grid-cols-2 font-mono text-[11px]">
                <div>c₁₁ = ({fmtNum(matA[0][0])})({fmtNum(matB[0][0])}) + ({fmtNum(matA[0][1])})({fmtNum(matB[1][0])}) = {fmtNum(resultMat[0][0])}</div>
                <div>c₁₂ = ({fmtNum(matA[0][0])})({fmtNum(matB[0][1])}) + ({fmtNum(matA[0][1])})({fmtNum(matB[1][1])}) = {fmtNum(resultMat[0][1])}</div>
                <div>c₂₁ = ({fmtNum(matA[1][0])})({fmtNum(matB[0][0])}) + ({fmtNum(matA[1][1])})({fmtNum(matB[1][0])}) = {fmtNum(resultMat[1][0])}</div>
                <div>c₂₂ = ({fmtNum(matA[1][0])})({fmtNum(matB[0][1])}) + ({fmtNum(matA[1][1])})({fmtNum(matB[1][1])}) = {fmtNum(resultMat[1][1])}</div>
              </div>
              <div className="text-[11px] text-slate-600 pt-1">
                Ingat: perkalian matriks umumnya <strong>tidak komutatif</strong> (A × B belum tentu sama dengan B × A).
              </div>
            </div>
          )}
        </div>
      )}

      {mode === 'det_inv' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-center gap-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <MatrixGrid label="Matriks A" mat={matA} onChange={(r, c, v) => updateMat(setMatA, r, c, v)} accent="blue" />
            <div className="space-y-1">
              <div className="text-[11px] font-semibold text-slate-600 text-center">Vektor b</div>
              <div className="inline-grid grid-cols-1 gap-1.5 border-x-2 border-slate-500 rounded-sm px-2 py-1.5 bg-white">
                {[0, 1].map((idx) => (
                  <input
                    key={idx}
                    type="number"
                    step={0.5}
                    value={rhs[idx]}
                    aria-label={`Konstanta b${idx + 1}`}
                    onChange={(e) => {
                      const v = parseFloat(e.target.value);
                      setRhs((prev) => (idx === 0 ? [Number.isNaN(v) ? 0 : v, prev[1]] : [prev[0], Number.isNaN(v) ? 0 : v]));
                    }}
                    className="w-14 h-9 rounded border border-slate-200 bg-slate-50 text-center font-mono text-xs font-semibold tabular-nums text-slate-900"
                  />
                ))}
              </div>
            </div>
            {invA ? (
              <MatrixGrid label="Invers A⁻¹" mat={invA} readOnly accent="emerald" />
            ) : (
              <div className="rounded-lg border border-amber-300 bg-[#FFFBEB] px-3 py-2 text-xs text-[#B45309] max-w-[180px]">
                Matriks <strong>singular</strong> (det = 0). A⁻¹ tidak ada.
              </div>
            )}
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <Readout
              label="Determinan det(A) = ad − bc"
              value={fmtNum(detA)}
              sub={`(${fmtNum(matA[0][0])})(${fmtNum(matA[1][1])}) − (${fmtNum(matA[0][1])})(${fmtNum(matA[1][0])})`}
              tone={Math.abs(detA) < 1e-6 ? 'amber' : 'blue'}
            />
            <Readout
              label="Status Invertibilitas"
              value={Math.abs(detA) < 1e-6 ? 'Singular (Tidak Ada A⁻¹)' : 'Non-Singular (Ada A⁻¹)'}
              sub={Math.abs(detA) < 1e-6 ? 'Baris/kolom saling bergantung' : 'Luas daerah diskala |det(A)|'}
              tone={Math.abs(detA) < 1e-6 ? 'amber' : 'emerald'}
            />
            <Readout
              label="Solusi SPL AX = b"
              value={sol ? `x = ${fmtNum(sol[0])}, y = ${fmtNum(sol[1])}` : 'Tidak tunggal'}
              sub={sol ? 'X = A⁻¹ · b' : 'Perlu cek konsistensi SPL'}
            />
          </div>
        </div>
      )}

      {mode === 'transform' && (
        <div className="grid gap-4 lg:grid-cols-[1fr_220px]">
          <CoordinatePlane
            xMin={-bound}
            xMax={bound}
            yMin={-bound}
            yMax={bound}
            xStep={bound > 4 ? 2 : 1}
            yStep={bound > 4 ? 2 : 1}
            height={230}
            ariaLabel="Visualisasi transformasi unit square oleh matriks A"
          >
            {({ tx, ty }) => (
              <>
                <polygon
                  points={unitCorners.map(([x, y]) => `${tx(x)},${ty(y)}`).join(' ')}
                  fill="#94a3b8"
                  fillOpacity={0.2}
                  stroke="#6B7A90"
                  strokeDasharray="4 3"
                />
                <polygon
                  points={mappedCorners.map(([x, y]) => `${tx(x)},${ty(y)}`).join(' ')}
                  fill={Math.abs(detA) < 1e-6 ? '#DC2626' : '#1D4ED8'}
                  fillOpacity={0.2}
                  stroke={Math.abs(detA) < 1e-6 ? '#DC2626' : '#1D4ED8'}
                  strokeWidth={2}
                />
                {/* Basis vectors i' and j' */}
                <line x1={tx(0)} y1={ty(0)} x2={tx(matA[0][0])} y2={ty(matA[1][0])} stroke="#5B8DEF" strokeWidth={2.5} />
                <line x1={tx(0)} y1={ty(0)} x2={tx(matA[0][1])} y2={ty(matA[1][1])} stroke="#4EA875" strokeWidth={2.5} />
                <circle cx={tx(matA[0][0])} cy={ty(matA[1][0])} r={4} fill="#5B8DEF" />
                <circle cx={tx(matA[0][1])} cy={ty(matA[1][1])} r={4} fill="#4EA875" />
              </>
            )}
          </CoordinatePlane>

          <div className="space-y-3">
            <MatrixGrid label="Ubah Matriks A" mat={matA} onChange={(r, c, v) => updateMat(setMatA, r, c, v)} accent="blue" />
            <Readout
              label="Determinan & Luas"
              value={`det = ${fmtNum(detA)}`}
              sub={
                detA < 0
                  ? `Orientasi terbalik; luas ×${fmtNum(Math.abs(detA))}`
                  : detA === 0
                  ? 'Bangun pipih menjadi garis/titik'
                  : `Luas bayangan = ${fmtNum(detA)} × luas awal`
              }
              tone={detA === 0 ? 'amber' : detA < 0 ? 'red' : 'blue'}
            />
          </div>
        </div>
      )}
    </div>
  );
}
