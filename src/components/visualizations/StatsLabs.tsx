import type { ComponentType } from 'react';
import { StatisticsFoundationsLab } from './statistics/StatisticsFoundationsLab';
import { DataClassificationLab } from './statistics/DataClassificationLab';
import { SamplingLab } from './statistics/SamplingLab';
import { DataPropertiesLab } from './statistics/DataPropertiesLab';
import { ProbabilityLab } from './statistics/ProbabilityLab';
import { DistributionLab } from './statistics/DistributionLab';

export const STATS_VIZ_REGISTRY: Record<string, ComponentType<{ initialMode?: string }>> = {
  stat_intro: StatisticsFoundationsLab,
  stat_data_scale: DataClassificationLab,
  stat_sampling: SamplingLab,
  stat_properties: DataPropertiesLab,
  stat_probability: ProbabilityLab,
  stat_distribution: DistributionLab,
};

export function StatsVisualizer({
  vizType,
  initialMode,
}: {
  vizType: string;
  initialMode?: string;
}) {
  const Component = STATS_VIZ_REGISTRY[vizType];
  if (!Component) {
    return (
      <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-xs text-rose-800">
        Visualisasi statistika tidak terdaftar untuk tipe{' '}
        <span className="font-mono">{vizType}</span>.
      </div>
    );
  }
  return <Component key={`${vizType}-${initialMode ?? 'default'}`} initialMode={initialMode} />;
}
