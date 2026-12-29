import type { ComponentType } from 'react';
import { AbsoluteValueLab } from './math/AbsoluteValueLab';
import { MatrixLab } from './math/MatrixLab';
import { LogarithmLab } from './math/LogarithmLab';
import { SequenceSeriesLab } from './math/SequenceSeriesLab';
import { QuadraticLab } from './math/QuadraticLab';
import { FunctionLab } from './math/FunctionLab';
import { LimitLab } from './math/LimitLab';
import { PolynomialLab } from './math/PolynomialLab';
import { DerivativeLab } from './math/DerivativeLab';
import { TransformLab } from './math/TransformLab';
import { VectorLab } from './math/VectorLab';
import { LinearProgrammingLab } from './math/LinearProgrammingLab';
import { TrigonometryLab } from './math/TrigonometryLab';
import { GeometryLab } from './math/GeometryLab';
import { IntegralLab } from './math/IntegralLab';
import { QuantitativeLab } from './math/QuantitativeLab';

/**
 * Explicit registry for all 16 Mathematical World interactive labs.
 * Never falls back silently to another topic's visualization.
 */
export const MATH_VIZ_REGISTRY: Record<string, ComponentType<{ initialMode?: string }>> = {
  math_abs: AbsoluteValueLab,
  math_matrix: MatrixLab,
  math_log: LogarithmLab,
  math_series: SequenceSeriesLab,
  math_quadratic: QuadraticLab,
  math_composite: FunctionLab,
  math_limit: LimitLab,
  math_poly: PolynomialLab,
  math_derivative: DerivativeLab,
  math_transform: TransformLab,
  math_vector: VectorLab,
  math_lp: LinearProgrammingLab,
  math_trig: TrigonometryLab,
  math_geometry: GeometryLab,
  math_integral: IntegralLab,
  math_quant: QuantitativeLab,
};

export function MathVisualizer({
  vizType,
  initialMode,
}: {
  vizType: string;
  initialMode?: string;
}) {
  const LabComponent = MATH_VIZ_REGISTRY[vizType];
  if (!LabComponent) {
    return (
      <div
        role="alert"
        className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900"
      >
        Visualisasi interaktif untuk kode <code>{vizType}</code> belum terdaftar pada
        registri laboratorium Matematika.
      </div>
    );
  }
  return <LabComponent initialMode={initialMode} />;
}
