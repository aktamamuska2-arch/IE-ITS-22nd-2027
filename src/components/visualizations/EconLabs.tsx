import type { ComponentType } from 'react';
import { PPFLab } from './economics/PPFLab';
import { MarketStructureLab } from './economics/MarketStructureLab';
import { InflationLab } from './economics/InflationLab';
import { PolicyLab } from './economics/PolicyLab';
import { MacroeconomicsLab } from './economics/MacroeconomicsLab';
import { SupplyDemandLab } from './economics/SupplyDemandLab';
import { SustainabilityLab } from './economics/SustainabilityLab';
import { FinancialSystemLab } from './economics/FinancialSystemLab';
import { ElasticityLab } from './economics/ElasticityLab';
import { CostStructureLab } from './economics/CostStructureLab';
import { NationalIncomeLab } from './economics/NationalIncomeLab';

export const ECON_VIZ_REGISTRY: Record<string, ComponentType<{ initialMode?: string }>> = {
  econ_ppf: PPFLab,
  econ_market: MarketStructureLab,
  econ_inflation: InflationLab,
  econ_policy: PolicyLab,
  econ_adas: MacroeconomicsLab,
  econ_sd: SupplyDemandLab,
  econ_sustainability: SustainabilityLab,
  econ_finance: FinancialSystemLab,
  econ_elasticity: ElasticityLab,
  econ_cost: CostStructureLab,
  econ_gdp: NationalIncomeLab,
};

export function EconVisualizer({
  vizType,
  initialMode,
}: {
  vizType: string;
  initialMode?: string;
}) {
  const Component = ECON_VIZ_REGISTRY[vizType];
  if (!Component) {
    return (
      <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-xs text-rose-800">
        Visualisasi ekonomi tidak terdaftar untuk tipe <span className="font-mono">{vizType}</span>.
      </div>
    );
  }
  return <Component initialMode={initialMode} />;
}
