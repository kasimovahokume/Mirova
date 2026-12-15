import { TrendingDown, TrendingUp } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { SectionCard } from "@/shared/components/common/SectionCard";
import { cn } from "@/shared/utils/cn";
import { Sparkline } from "@/features/stats/components/Sparkline";
import { formatDays } from "@/features/stats/stats-helpers";
import type { ResponseSummary } from "@/features/stats/types";

interface ResponseTimeCardProps {
  summary: ResponseSummary;
}

interface TrendView {
  icon: LucideIcon | null;
  text: string | null;
  className: string;
}

function getTrendView(trendDays: number | null): TrendView {
  if (trendDays === null) return { icon: null, text: null, className: "" };
  if (trendDays === 0) {
    return { icon: null, text: "Dəyişməyib", className: "text-muted-foreground" };
  }
  if (trendDays > 0) {
    return {
      icon: TrendingDown,
      text: `${formatDays(trendDays)} gün daha sürətli`,
      className: "text-status-offer",
    };
  }
  return {
    icon: TrendingUp,
    text: `${formatDays(Math.abs(trendDays))} gün daha yavaş`,
    className: "text-status-rejected",
  };
}

/** Average days to first response + deterministic sparkline and recent-vs-earlier trend. */
export function ResponseTimeCard({ summary }: ResponseTimeCardProps) {
  const { averageDays, trendDays, points } = summary;
  const trend = getTrendView(trendDays);
  const TrendIcon = trend.icon;

  return (
    <SectionCard
      title="Orta cavab müddəti"
      description="Müraciətdən şirkətin ilk cavabına qədər orta gün sayı"
      contentClassName="p-5 pt-4"
    >
      {averageDays === null ? (
        <p className="rounded-xl border border-dashed border-border px-3 py-6 text-center text-xs text-muted-foreground">
          Bu dövrdə cavab alınmış müraciət yoxdur
        </p>
      ) : (
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-3xl font-semibold tracking-tight tabular-nums">
              {formatDays(averageDays)} gün
            </p>
            {trend.text ? (
              <p
                className={cn(
                  "mt-1.5 flex items-center gap-1.5 text-xs font-medium",
                  trend.className,
                )}
              >
                {TrendIcon ? <TrendIcon className="size-3.5" aria-hidden="true" /> : null}
                {trend.text}
              </p>
            ) : null}
          </div>
          <Sparkline points={points} />
        </div>
      )}
    </SectionCard>
  );
}
