import type { OnboardingStepConfig } from "@/shared/constants/onboarding";

export type OnboardingStepId = OnboardingStepConfig["id"];

export interface RoleOption {
  id: string;
  label: string;
  description: string;
}

export interface SkillOption {
  id: string;
  label: string;
}

export interface OnboardingDraft {
  roleId: string | null;
  skills: string[];
  weeklyGoal: number;
}
