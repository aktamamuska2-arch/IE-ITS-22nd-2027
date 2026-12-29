import type { Topic } from '../../types/academy';
import { MathVisualizer } from './MathLabs';
import { PhysicsVisualizer } from './PhysicsLabs';
import { StatsVisualizer } from './StatsLabs';
import { LanguageVisualizer } from './LanguageLabs';
import { EconVisualizer } from './EconLabs';
import { IndustrialVisualizer } from './IndustrialLabs';

interface VizOverride {
  vizType?: string;
  vizMode?: string;
  vizTitle?: string;
  vizCaption?: string;
}

export function TopicVisualizer({
  topic,
  override,
  embedded = false,
}: {
  topic: Topic;
  override?: VizOverride;
  embedded?: boolean;
}) {
  const activeVizType = override?.vizType ?? topic.vizType;
  const activeTitle = override?.vizTitle ?? topic.vizTitle;
  const activeCaption = override?.vizCaption ?? topic.vizCaption;

  const renderLab = () => {
    switch (topic.worldId) {
      case 'math':
        return <MathVisualizer vizType={activeVizType} initialMode={override?.vizMode} />;
      case 'physics':
        return <PhysicsVisualizer vizType={activeVizType} initialMode={override?.vizMode} />;
      case 'stats':
        return <StatsVisualizer vizType={activeVizType} initialMode={override?.vizMode} />;
      case 'language':
        return <LanguageVisualizer vizType={activeVizType} initialMode={override?.vizMode} />;
      case 'economics':
        return <EconVisualizer vizType={activeVizType} initialMode={override?.vizMode} />;
      case 'industrial':
        return <IndustrialVisualizer vizType={activeVizType} initialMode={override?.vizMode} />;
    }
  };

  if (embedded) {
    return (
      <div className="pt-2 border-t border-slate-100 space-y-3">
        {topic.vizIsIllustrative && (
          <div className="flex justify-end">
            <span className="text-[11px] text-amber-700 font-semibold">Data ilustratif</span>
          </div>
        )}
        {renderLab()}
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-3.5">
        <div>
          <h4 className="text-sm font-bold text-slate-900">{activeTitle}</h4>
          <p className="text-xs text-slate-500 mt-1 leading-relaxed">{activeCaption}</p>
        </div>
        {topic.vizIsIllustrative && (
          <span className="text-[11px] text-amber-700 font-semibold whitespace-nowrap">
            Data ilustratif
          </span>
        )}
      </div>
      {renderLab()}
    </div>
  );
}
