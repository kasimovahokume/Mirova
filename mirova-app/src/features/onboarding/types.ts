import type { OnboardingStepConfig } from "@/shared/constants/onboarding";

export type OnboardingStepId = OnboardingStepConfig["id"];

export interface OnboardingDraft {
  roleId: string | null;
  skills: string[];
  weeklyGoal: number | null;
}
