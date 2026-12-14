import type { PipelineStatusId, SourceId } from "@/shared/types/pipeline";

export interface FunnelStage {
  id: PipelineStatusId;
  label: string;
  value: number;
}

export interface WeeklyActivityPoint {
  /** Short week label, e.g. "2 dek". */
  label: string;
  applications: number;
  interviews: number;
}

export interface SourceBreakdown {
  id: SourceId;
  label: string;
  value: number;
}

export interface StatsSummary {
  totalApplications: number;
  activeApplications: number;
  interviews: number;
  offers: number;
  responseRate: number;
  averageMatchScore: number;
}
