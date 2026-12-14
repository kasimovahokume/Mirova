import type { PipelineStatusId, SourceId } from "@/shared/types/pipeline";

export type WorkMode = "remote" | "hybrid" | "onsite";
export type EmploymentType = "full-time" | "part-time" | "contract" | "internship";

export interface ApplicationContact {
  id: string;
  name: string;
  role: string;
  email: string;
}

export interface TimelineEntry {
  id: string;
  /** ISO date (yyyy-MM-dd). */
  date: string;
  title: string;
  description?: string;
}

export interface InterviewInfo {
  id: string;
  stage: string;
  /** ISO date (yyyy-MM-dd). */
  date: string;
  time: string;
  format: "online" | "onsite" | "phone";
  location?: string;
}

export interface Application {
  id: string;
  company: string;
  role: string;
  location: string;
  workMode: WorkMode;
  employmentType: EmploymentType;
  status: PipelineStatusId;
  source: SourceId;
  salary?: string;
  /** ISO date (yyyy-MM-dd). */
  appliedAt: string;
  /** ISO date (yyyy-MM-dd). */
  updatedAt: string;
  /** Fake AI match score, 0–100. */
  matchScore?: number;
  notes?: string;
  contacts: ApplicationContact[];
  timeline: TimelineEntry[];
  interview?: InterviewInfo;
}

export interface ApplicationFilters {
  query: string;
  status: PipelineStatusId | "all";
  workMode: WorkMode | "all";
}
