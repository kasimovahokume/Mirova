import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/shared/components/ui/button";
import { ONBOARDING_STEPS } from "@/shared/constants/onboarding";
import { ROUTES } from "@/shared/constants/routes";

export function OnboardingView() {
  return (
    <div className="rounded-2xl bg-card p-6 ring-1 ring-border/70 sm:p-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
        Onboarding
      </p>
      <h1 className="mt-2 text-xl font-semibold tracking-tight">Səni tanıyaq</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Üç qısa addımda lövhəni özünə uyğunlaşdır.
      </p>

      <ol className="mt-6 space-y-3">
        {ONBOARDING_STEPS.map((step, index) => {
          const Icon = step.icon;

          return (
            <li
              key={step.id}
              className="flex items-start gap-3 rounded-xl bg-muted/60 p-3 ring-1 ring-border/60"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-card text-primary ring-1 ring-border/70">
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-medium">
                  {index + 1}. {step.label}
                </p>
                <p className="text-xs text-muted-foreground">{step.description}</p>
              </div>
            </li>
          );
        })}
      </ol>

      <Button asChild size="lg" className="mt-6 w-full">
        <Link href={ROUTES.board}>
          Lövhəyə keç
          <ArrowRight aria-hidden="true" />
        </Link>
      </Button>
    </div>
  );
}
