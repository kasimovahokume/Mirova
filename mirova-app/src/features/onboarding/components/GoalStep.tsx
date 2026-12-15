import { Check } from "lucide-react";

import { ONBOARDING_GOALS } from "@/shared/constants/onboarding";
import { cn } from "@/shared/utils/cn";

interface GoalStepProps {
  value: number | null;
  onChange: (goal: number) => void;
}

/** Step 3 — single-select weekly application goal. */
export function GoalStep({ value, onChange }: GoalStepProps) {
  return (
    <div role="radiogroup" aria-label="Həftəlik hədəf seçimi" className="grid gap-3 sm:grid-cols-2">
      {ONBOARDING_GOALS.map((goal) => {
        const selected = value === goal.value;

        return (
          <button
            key={goal.value}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(goal.value)}
            className={cn(
              "flex items-start gap-3 rounded-xl p-3.5 text-left ring-1 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
              selected
                ? "bg-primary/8 ring-primary"
                : "bg-muted/50 ring-border/70 hover:bg-accent/60",
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ring-1 transition-colors",
                selected ? "bg-primary text-primary-foreground ring-primary" : "bg-card ring-border",
              )}
            >
              {selected ? <Check className="size-3" /> : null}
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-medium">{goal.label}</span>
              <span className="block text-xs text-muted-foreground">{goal.description}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
