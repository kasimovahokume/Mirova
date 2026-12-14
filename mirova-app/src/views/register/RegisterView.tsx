import Link from "next/link";
import { UserPlus } from "lucide-react";

import { Button } from "@/shared/components/ui/button";
import { ROUTES } from "@/shared/constants/routes";

export function RegisterView() {
  return (
    <div className="rounded-2xl bg-card p-6 ring-1 ring-border/70 sm:p-8">
      <h1 className="text-xl font-semibold tracking-tight">Hesab yarat</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Bir neçə addımda iş axtarışını izləməyə başla.
      </p>

      <div className="mt-6 rounded-xl border border-dashed border-border px-4 py-6 text-center text-sm text-muted-foreground">
        Qeydiyyat forması növbəti addımda hazırlanır.
      </div>

      <Button asChild size="lg" className="mt-5 w-full">
        <Link href={ROUTES.onboarding}>
          <UserPlus aria-hidden="true" />
          Onboardingə keç
        </Link>
      </Button>

      <p className="mt-4 text-center text-sm text-muted-foreground">
        Hesabın var?{" "}
        <Link
          href={ROUTES.login}
          className="rounded font-medium text-primary hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          Daxil ol
        </Link>
      </p>
    </div>
  );
}
