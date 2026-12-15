import Link from "next/link";

import { RegisterForm } from "@/features/auth";
import { ROUTES } from "@/shared/constants/routes";

export function RegisterView() {
  return (
    <div className="rounded-2xl bg-card p-6 ring-1 ring-border/70 sm:p-8">
      <h1 className="text-xl font-semibold tracking-tight">Hesab yarat</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Bir neçə addımda iş axtarışını izləməyə başla.
      </p>

      <RegisterForm />

      <p className="mt-4 text-center text-sm text-muted-foreground">
        Hesabın var?{" "}
        <Link
          href={ROUTES.login}
          className="rounded font-medium text-primary hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          Daxil ol
        </Link>
      </p>

      <p className="mt-2 text-center text-xs text-muted-foreground">
        <Link
          href={ROUTES.onboarding}
          className="rounded underline-offset-4 hover:text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          Onboarding addımlarına bax
        </Link>
      </p>
    </div>
  );
}
