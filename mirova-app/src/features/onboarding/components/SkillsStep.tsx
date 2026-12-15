import { Check } from "lucide-react";

import { ONBOARDING_SKILLS } from "@/shared/constants/onboarding";
import { cn } from "@/shared/utils/cn";

interface SkillsStepProps {
  value: string[];
  onToggle: (skill: string) => void;
}

/** Step 2 — multi-select skill chips. */
export function SkillsStep({ value, onToggle }: SkillsStepProps) {
  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Ən azı bir bacarıq seç. Seçdiklərin {value.length} bacarıq.
      </p>
      <div className="flex flex-wrap gap-2">
        {ONBOARDING_SKILLS.map((skill) => {
          const selected = value.includes(skill);

          return (
            <button
              key={skill}
              type="button"
              aria-pressed={selected}
              onClick={() => onToggle(skill)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium ring-1 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                selected
                  ? "bg-primary text-primary-foreground ring-primary"
                  : "bg-muted/60 text-foreground ring-border/70 hover:bg-accent/70",
              )}
            >
              {selected ? <Check className="size-3.5" aria-hidden="true" /> : null}
              {skill}
            </button>
          );
        })}
      </div>
    </div>
  );
}
