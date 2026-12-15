"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/shared/components/ui/button";
import { ONBOARDING_STEPS } from "@/shared/constants/onboarding";
import { ROUTES } from "@/shared/constants/routes";
import { GoalStep } from "@/features/onboarding/components/GoalStep";
import { OnboardingStepper } from "@/features/onboarding/components/OnboardingStepper";
import { RoleStep } from "@/features/onboarding/components/RoleStep";
import { SkillsStep } from "@/features/onboarding/components/SkillsStep";
import type { OnboardingDraft } from "@/features/onboarding/types";

const INITIAL_DRAFT: OnboardingDraft = { roleId: null, skills: [], weeklyGoal: null };

/** Three-step onboarding wizard; state lives in memory for the current visit only. */
export function OnboardingWizard() {
  const router = useRouter();
  const [stepIndex, setStepIndex] = useState(0);
  const [draft, setDraft] = useState<OnboardingDraft>(INITIAL_DRAFT);

  const currentStep = ONBOARDING_STEPS[stepIndex];
  const isLastStep = stepIndex === ONBOARDING_STEPS.length - 1;
  const canContinue =
    currentStep.id === "role"
      ? draft.roleId !== null
      : currentStep.id === "skills"
        ? draft.skills.length > 0
        : draft.weeklyGoal !== null;

  function toggleSkill(skill: string) {
    setDraft((current) => ({
      ...current,
      skills: current.skills.includes(skill)
        ? current.skills.filter((item) => item !== skill)
        : [...current.skills, skill],
    }));
  }

  function handleNext() {
    if (!canContinue) return;

    if (!isLastStep) {
      setStepIndex((index) => index + 1);
      return;
    }

    toast.success("Profilin hazırdır! İş lövhəsinə yönləndirilirsən.");
    router.push(ROUTES.board);
  }

  return (
    <div className="rounded-2xl bg-card p-6 ring-1 ring-border/70 sm:p-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
        Onboarding
      </p>
      <h1 className="mt-2 text-xl font-semibold tracking-tight">Səni tanıyaq</h1>
      <p className="mt-1 text-sm text-muted-foreground">{currentStep.description}</p>

      <OnboardingStepper currentIndex={stepIndex} />

      <div className="mt-6">
        {currentStep.id === "role" ? (
          <RoleStep
            value={draft.roleId}
            onChange={(roleId) => setDraft((current) => ({ ...current, roleId }))}
          />
        ) : null}
        {currentStep.id === "skills" ? (
          <SkillsStep value={draft.skills} onToggle={toggleSkill} />
        ) : null}
        {currentStep.id === "goal" ? (
          <GoalStep
            value={draft.weeklyGoal}
            onChange={(weeklyGoal) => setDraft((current) => ({ ...current, weeklyGoal }))}
          />
        ) : null}
      </div>

      <div className="mt-6 flex gap-3">
        {stepIndex > 0 ? (
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={() => setStepIndex((index) => Math.max(0, index - 1))}
          >
            <ArrowLeft aria-hidden="true" />
            Geri
          </Button>
        ) : null}
        <Button
          type="button"
          size="lg"
          className="flex-1"
          disabled={!canContinue}
          onClick={handleNext}
        >
          {isLastStep ? "Lövhəyə keç" : "Növbəti"}
          {isLastStep ? <Check aria-hidden="true" /> : <ArrowRight aria-hidden="true" />}
        </Button>
      </div>
    </div>
  );
}
