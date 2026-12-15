import type { PipelineStatusId, SourceId } from "@/shared/types/pipeline";

/**
 * Minimal input shape for the stats feature — features/stats never imports features/applications.
 * `Application` from the applications feature satisfies it structurally.
 */
export interface StatsApplication {
  id: string;
  status: PipelineStatusId;
  source: SourceId;
  /** ISO date (yyyy-MM-dd). */
  appliedAt: string;
  /** ISO date (yyyy-MM-dd); fallback response date when the timeline has no later entry. */
  updatedAt: string;
  timeline: { date: string }[];
}

export type StatsPeriod = "30d" | "3m" | "all";

export interface StatsMetrics {
  applications: number;
  responses: number;
  interviews: number;
  offers: number;
}

export type FunnelStageId = "applications" | "responses" | "interviews" | "offers";

export interface FunnelStage {
  id: FunnelStageId;
  label: string;
  value: number;
  /** Share of the previous stage (0–100); null for the first stage. */
  previousPercent: number | null;
  /** Bar width relative to the first stage (0–100). */
  widthPercent: number;
}

export interface SourceShareItem {
  id: SourceId;
  label: string;
  value: number;
  /** Whole-number share of all submitted applications (0–100). */
  percent: number;
}

export interface ResponseSeriesPoint {
  id: string;
  /** Short applied date, e.g. "18 noy". */
  label: string;
  days: number;
}

export interface ResponseSummary {
  /** Average days to first response; null when nobody replied yet. */
  averageDays: number | null;
  /** Earlier half minus recent half (positive = recent responses are faster); null when < 2 points. */
  trendDays: number | null;
  points: ResponseSeriesPoint[];
}
