import type { LucideIcon } from "lucide-react";

/** Every stage of the application pipeline, in display order. */
export type PipelineStatusId =
  | "saved"
  | "applied"
  | "replied"
  | "interview"
  | "offer"
  | "rejected";

export interface PipelineStatus {
  id: PipelineStatusId;
  label: string;
  description: string;
  icon: LucideIcon;
  /** Solid background, used for dots and chart segments. */
  dotClass: string;
  /** Pill styling for badges. */
  chipClass: string;
  /** Small accent bar used on kanban columns. */
  accentClass: string;
}

/** Where an application came from. Labels are kept out of the UI layer. */
export type SourceId =
  | "career-site"
  | "company-site"
  | "referral"
  | "social"
  | "other";

export interface SourceOption {
  id: SourceId;
  label: string;
  icon: LucideIcon;
}
