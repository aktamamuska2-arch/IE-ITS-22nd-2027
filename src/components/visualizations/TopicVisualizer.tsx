import type { Topic } from '../../types/academy';
import { MathVisualizer } from './MathLabs';
import { PhysicsVisualizer } from './PhysicsLabs';
import { StatsVisualizer } from './StatsLabs';
import { LanguageVisualizer } from './LanguageLabs';
import { EconVisualizer } from './EconLabs';
import { IndustrialVisualizer } from './IndustrialLabs';

export function TopicVisualizer({ topic }: { topic: Topic }) {
  const renderLab = () => {
    switch (topic.worldId) {
      case 'math':
        return <MathVisualizer vizType={topic.vizType} />;
      case 'physics':
        return <PhysicsVisualizer vizType={topic.vizType} />;
      case 'stats':
        return <StatsVisualizer vizType={topic.vizType} />;
      case 'language':
        return <LanguageVisualizer vizType={topic.vizType} />;
      case 'economics':
        return <EconVisualizer vizType={topic.vizType} />;
      case 'industrial':
        return <IndustrialVisualizer vizType={topic.vizType} />;
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h4 className="text-sm font-semibold text-slate-900">{topic.vizTitle}</h4>
          <p className="text-xs text-slate-500 mt-0.5">{topic.vizCaption}</p>
        </div>
        {topic.vizIsIllustrative && (
          <span className="text-[11px] text-amber-700 font-medium whitespace-nowrap">
            Data ilustratif
          </span>
        )}
      </div>
      {renderLab()}
    </div>
  );
}
