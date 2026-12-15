import { ChartPie } from "lucide-react";

import { EmptyState } from "@/shared/components/common/EmptyState";
import { SectionCard } from "@/shared/components/common/SectionCard";
import { cn } from "@/shared/utils/cn";
import type { SourceId } from "@/shared/types/pipeline";
import type { SourceShareItem } from "@/features/stats/types";

const SOURCE_CHART_CLASS: Record<SourceId, { stroke: string; dot: string }> = {
  "career-site": { stroke: "stroke-chart-1", dot: "bg-chart-1" },
  "company-site": { stroke: "stroke-chart-2", dot: "bg-chart-2" },
  referral: { stroke: "stroke-chart-3", dot: "bg-chart-3" },
  social: { stroke: "stroke-chart-4", dot: "bg-chart-4" },
  other: { stroke: "stroke-chart-5", dot: "bg-chart-5" },
};

const RADIUS = 15.9155;

interface SourceDonutProps {
  items: SourceShareItem[];
}

/** SVG donut (stroke-dasharray) + text legend with source name, count and percent. */
export function SourceDonut({ items }: SourceDonutProps) {
  const total = items.reduce((sum, item) => sum + item.value, 0);
  let cumulative = 0;
  const segments = items.map((item) => {
    const share = total > 0 ? (item.value / total) * 100 : 0;
    const offset = cumulative;
    cumulative += share;
    return { ...item, share, offset };
  });
  const legendText = items
    .map((item) => `${item.label}: ${item.value} (${item.percent}%)`)
    .join(", ");

  return (
    <SectionCard
      title="Mənbə üzrə nəticə"
      description="Müraciətlərin mənbələrə görə payı"
      className="h-full"
      contentClassName="p-5 pt-4"
    >
      {items.length > 0 ? (
        <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center">
          <div className="relative size-40 shrink-0">
            <svg
              viewBox="0 0 42 42"
              role="img"
              aria-label={`Mənbələr üzrə pay — ${legendText}`}
              className="size-full -rotate-90"
            >
              <circle
                cx="21"
                cy="21"
                r={RADIUS}
                fill="none"
                strokeWidth="5.5"
                className="stroke-muted"
              />
              {segments.map((segment) => (
                <circle
                  key={segment.id}
                  cx="21"
                  cy="21"
                  r={RADIUS}
                  fill="none"
                  strokeWidth="5.5"
                  pathLength={100}
                  strokeDasharray={`${segment.share} ${100 - segment.share}`}
                  strokeDashoffset={-segment.offset}
                  className={SOURCE_CHART_CLASS[segment.id].stroke}
                />
              ))}
            </svg>
            <div
              aria-hidden="true"
              className="absolute inset-0 flex flex-col items-center justify-center"
            >
              <span className="text-2xl font-semibold tracking-tight tabular-nums">{total}</span>
              <span className="text-xs text-muted-foreground">müraciət</span>
            </div>
          </div>

          <ul className="w-full min-w-0 flex-1 space-y-2.5">
            {items.map((item) => (
              <li key={item.id} className="flex items-center gap-2.5 text-sm">
                <span
                  aria-hidden="true"
                  className={cn("size-2.5 shrink-0 rounded-full", SOURCE_CHART_CLASS[item.id].dot)}
                />
                <span className="min-w-0 flex-1 truncate">{item.label}</span>
                <span className="font-medium tabular-nums">{item.value}</span>
                <span className="w-9 text-right text-xs text-muted-foreground tabular-nums">
                  {item.percent}%
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <EmptyState
          icon={ChartPie}
          title="Məlumat yoxdur"
          description="Bu dövrdə mənbələr üzrə payı göstərmək üçün müraciət yoxdur."
          className="px-4 py-8"
        />
      )}
    </SectionCard>
  );
}
