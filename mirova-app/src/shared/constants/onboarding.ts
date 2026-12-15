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

export interface OnboardingRoleOption {
  id: string;
  label: string;
  description: string;
}

export const ONBOARDING_ROLES: OnboardingRoleOption[] = [
  { id: "frontend", label: "Frontend tərtibatçı", description: "React, Next.js, UI" },
  { id: "backend", label: "Backend tərtibatçı", description: "API, verilənlər bazası" },
  { id: "fullstack", label: "Full-stack tərtibatçı", description: "Frontend + backend" },
  { id: "mobile", label: "Mobil tərtibatçı", description: "iOS, Android, React Native" },
  { id: "qa", label: "QA mühəndisi", description: "Test və keyfiyyət nəzarəti" },
  { id: "devops", label: "DevOps mühəndisi", description: "İnfrastruktur və CI/CD" },
  { id: "data", label: "Data analitiki", description: "Məlumat və hesabatlar" },
  { id: "designer", label: "UI/UX dizayner", description: "İnterfeys və təcrübə dizaynı" },
];

export const ONBOARDING_SKILLS: string[] = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "HTML & CSS",
  "Tailwind CSS",
  "Git",
  "REST API",
  "Node.js",
  "SQL",
  "Testing",
  "Figma",
];

export interface OnboardingGoalOption {
  value: number;
  label: string;
  description: string;
}

export const ONBOARDING_GOALS: OnboardingGoalOption[] = [
  { value: 3, label: "3 müraciət", description: "Sakit temp, keyfiyyətə fokus" },
  { value: 5, label: "5 müraciət", description: "Balanslı həftəlik ritm" },
  { value: 8, label: "8 müraciət", description: "Aktiv iş axtarışı" },
  { value: 10, label: "10+ müraciət", description: "Maksimum sürət" },
];
