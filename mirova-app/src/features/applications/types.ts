import type { EmploymentType, InterviewFormat, WorkMode } from "@/shared/types/application";
import type { PipelineStatusId, SourceId } from "@/shared/types/pipeline";

export type { EmploymentType, InterviewFormat, WorkMode } from "@/shared/types/application";

export interface ApplicationContact {
  id: string;
  name: string;
  role: string;
  email: string;
  /** Optional public profile text, e.g. "linkedin.com/in/...". */
  linkedin?: string;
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
  format: InterviewFormat;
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
  /** Free-form tags used by the board search (tech stack, work mode, ...). */
  tags?: string[];
  /** Fake AI match score, 0–100. */
  matchScore?: number;
  notes?: string;
  /** Optional vacancy URL entered in the manual form. */
  jobLink?: string;
  /** Pasted vacancy text kept when the posting was parsed by the fake AI helper. */
  jobDescription?: string;
  contacts: ApplicationContact[];
  timeline: TimelineEntry[];
  interview?: InterviewInfo;
}

export interface ApplicationFilters {
  query: string;
  status: PipelineStatusId | "all";
  source: SourceId | "all";
}

/** Raw values of the "Yeni müraciət" form (all inputs are strings). */
export interface ApplicationFormValues {
  company: string;
  role: string;
  jobLink: string;
  salaryMin: string;
  salaryMax: string;
  source: SourceId;
  workMode: WorkMode;
  notes: string;
  /** Set only when the form was prefilled by the fake AI analysis. */
  matchScore?: number;
  jobDescription?: string;
}
