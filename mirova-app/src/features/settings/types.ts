import type { PipelineStatusId, SourceId } from "@/shared/types/pipeline";

export type SettingsSectionId = "profile" | "notifications" | "appearance" | "data";

export interface ProfileValues {
  name: string;
  email: string;
  roleId: string;
}

export interface ProfileFieldError {
  field: "name" | "email" | "role";
  message: string;
}

export type AppLanguage = "az" | "en";

/**
 * Minimal input shape for the CSV export — features/settings never imports features/applications.
 * `Application` from the applications feature satisfies it structurally.
 */
export interface CsvApplication {
  company: string;
  role: string;
  status: PipelineStatusId;
  source: SourceId;
  /** ISO date (yyyy-MM-dd). */
  appliedAt: string;
  matchScore?: number;
  location: string;
  salary?: string;
  notes?: string;
}
