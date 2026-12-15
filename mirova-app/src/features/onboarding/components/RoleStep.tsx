import { Check } from "lucide-react";

import { ONBOARDING_ROLES } from "@/shared/constants/onboarding";
import { cn } from "@/shared/utils/cn";

interface RoleStepProps {
  value: string | null;
  onChange: (roleId: string) => void;
}

/** Step 1 — single-select grid of target roles. */
export function RoleStep({ value, onChange }: RoleStepProps) {
  return (
    <div role="radiogroup" aria-label="Rol seçimi" className="grid gap-3 sm:grid-cols-2">
      {ONBOARDING_ROLES.map((role) => {
        const selected = value === role.id;

        return (
          <button
            key={role.id}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(role.id)}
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
              <span className="block text-sm font-medium">{role.label}</span>
              <span className="block text-xs text-muted-foreground">{role.description}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
