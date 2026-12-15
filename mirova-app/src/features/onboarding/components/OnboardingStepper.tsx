import { Check } from "lucide-react";

import { ONBOARDING_STEPS } from "@/shared/constants/onboarding";
import { cn } from "@/shared/utils/cn";

interface OnboardingStepperProps {
  currentIndex: number;
}

/** Compact progress indicator for the three onboarding steps. */
export function OnboardingStepper({ currentIndex }: OnboardingStepperProps) {
  return (
    <ol className="mt-6 flex items-center gap-2" aria-label="Onboarding addımları">
      {ONBOARDING_STEPS.map((step, index) => {
        const Icon = step.icon;
        const isDone = index < currentIndex;
        const isCurrent = index === currentIndex;

        return (
          <li
            key={step.id}
            aria-current={isCurrent ? "step" : undefined}
            className="flex min-w-0 flex-1 items-center gap-2"
          >
            <span
              aria-hidden="true"
              className={cn(
                "grid size-8 shrink-0 place-items-center rounded-full ring-1 transition-colors",
                isDone
                  ? "bg-primary text-primary-foreground ring-primary"
                  : isCurrent
                    ? "bg-primary/10 text-primary ring-primary/40"
                    : "bg-muted text-muted-foreground ring-border",
              )}
            >
              {isDone ? <Check className="size-4" /> : <Icon className="size-4" />}
            </span>
            <span
              className={cn(
                "hidden truncate text-xs font-medium sm:block",
                isCurrent || isDone ? "text-foreground" : "text-muted-foreground",
              )}
            >
              {step.label}
            </span>
            {index < ONBOARDING_STEPS.length - 1 ? (
              <span
                aria-hidden="true"
                className={cn("h-px flex-1", isDone ? "bg-primary/50" : "bg-border")}
              />
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
