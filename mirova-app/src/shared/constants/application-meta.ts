import type { EmploymentType, InterviewFormat, WorkMode } from "@/shared/types/application";

export const WORK_MODE_LABELS: Record<WorkMode, string> = {
  remote: "Uzaqdan",
  hybrid: "Hibrid",
  onsite: "Ofisdə",
};

export const WORK_MODES: WorkMode[] = ["remote", "hybrid", "onsite"];

export const EMPLOYMENT_TYPE_LABELS: Record<EmploymentType, string> = {
  "full-time": "Tam iş günü",
  "part-time": "Yarım iş günü",
  contract: "Müqavilə",
  internship: "Təcrübə",
};

export const INTERVIEW_FORMAT_LABELS: Record<InterviewFormat, string> = {
  online: "Onlayn",
  onsite: "Ofisdə",
  phone: "Telefon",
};
