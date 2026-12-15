import { SectionCard } from "@/shared/components/common/SectionCard";
import { cn } from "@/shared/utils/cn";
import type { FunnelStage, FunnelStageId } from "@/features/stats/types";

const STAGE_BAR_CLASS: Record<FunnelStageId, string> = {
  applications: "bg-chart-2",
  responses: "bg-chart-1",
  interviews: "bg-chart-3",
  offers: "bg-chart-4",
};

interface FunnelChartProps {
  stages: FunnelStage[];
}

/** CSS funnel: bars shrink from "Müraciət" to "Təklif"; each stage shows count and % of the previous one. */
export function FunnelChart({ stages }: FunnelChartProps) {
  const summary = stages
    .map(
      (stage) =>
        `${stage.label}: ${stage.value}${stage.previousPercent !== null ? ` (${stage.previousPercent}%)` : ""}`,
    )
    .join(", ");

  return (
    <SectionCard
      title="Hunnel"
      description="Mərhələlər arası çevrilmə"
      className="h-full"
      contentClassName="p-5 pt-4"
    >
      <div role="img" aria-label={`Hunnel — ${summary}`} className="space-y-4">
        {stages.map((stage) => (
          <div key={stage.id}>
            <div className="mb-1.5 flex items-baseline justify-between gap-2 text-sm">
              <span className="font-medium">{stage.label}</span>
              <span className="tabular-nums text-muted-foreground">
                <span className="font-semibold text-foreground">{stage.value}</span>
                {stage.previousPercent !== null ? (
                  <span className="ml-2 text-xs">{stage.previousPercent}%</span>
                ) : null}
              </span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-muted">
              <div
                className={cn(
                  "h-full rounded-full transition-[width] duration-500 motion-reduce:transition-none",
                  STAGE_BAR_CLASS[stage.id],
                )}
                style={{
                  width: `${stage.value > 0 ? Math.max(stage.widthPercent, 4) : 0}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs text-muted-foreground">
        Faizlər əvvəlki mərhələyə nisbətdir.
      </p>
    </SectionCard>
  );
}
