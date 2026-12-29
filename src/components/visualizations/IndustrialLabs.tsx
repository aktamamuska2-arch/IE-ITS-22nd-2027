import type { ComponentType } from 'react';
import { CIMOSALab } from './industrial/CIMOSALab';
import { PioneersTimeline } from './industrial/PioneersTimeline';
import { SWOTTOWSLab } from './industrial/SWOTTOWSLab';
import { IndustrialScopeMap } from './industrial/IndustrialScopeMap';
import { SystemThinkingLab } from './industrial/SystemThinkingLab';
import { TimeStudyLab } from './industrial/TimeStudyLab';
import { BusinessModelCanvasLab } from './industrial/BusinessModelCanvasLab';
import { QualityDimensionsLab } from './industrial/QualityDimensionsLab';
import { ProductDevelopmentLab } from './industrial/ProductDevelopmentLab';
import { ManageProcessLab } from './industrial/ManageProcessLab';
import { IndustrialClusterLab } from './industrial/IndustrialClusterLab';
import { ERPLab } from './industrial/ERPLab';
import { SupportProcessLab } from './industrial/SupportProcessLab';

export const INDUSTRIAL_VIZ_REGISTRY: Record<string, ComponentType<{ initialMode?: string }>> = {
  ind_cimosa: CIMOSALab,
  ind_pioneers: PioneersTimeline,
  ind_swot: SWOTTOWSLab,
  ind_scope: IndustrialScopeMap,
  ind_cld: SystemThinkingLab,
  ind_timestudy: TimeStudyLab,
  ind_bmc: BusinessModelCanvasLab,
  ind_quality: QualityDimensionsLab,
  ind_qfd: ProductDevelopmentLab,
  ind_manage: ManageProcessLab,
  ind_cluster: IndustrialClusterLab,
  ind_erp: ERPLab,
  ind_support: SupportProcessLab,
};

export function IndustrialVisualizer({
  vizType,
  initialMode,
}: {
  vizType: string;
  initialMode?: string;
}) {
  const Component = INDUSTRIAL_VIZ_REGISTRY[vizType];
  if (!Component) {
    return (
      <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-xs text-rose-800">
        Visualisasi industri tidak terdaftar untuk tipe <span className="font-mono">{vizType}</span>.
      </div>
    );
  }
  return <Component initialMode={initialMode} />;
}
