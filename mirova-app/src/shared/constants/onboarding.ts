import { BriefcaseBusiness, Sparkles, Target } from "lucide-react";

export interface OnboardingStepConfig {
  id: "role" | "skills" | "goal";
  label: string;
  description: string;
  icon: typeof Target;
}

export const ONBOARDING_STEPS: OnboardingStepConfig[] = [
  {
    id: "role",
    label: "Rol",
    description: "Hansı sahədə iş axtardığını seç",
    icon: BriefcaseBusiness,
  },
  {
    id: "skills",
    label: "Bacarıqlar",
    description: "Güclü olduğun bacarıqları işarələ",
    icon: Sparkles,
  },
  {
    id: "goal",
    label: "Həftəlik hədəf",
    description: "Həftədə neçə müraciət etmək istəyirsən",
    icon: Target,
  },
];
