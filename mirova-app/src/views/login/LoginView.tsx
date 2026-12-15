import Link from "next/link";

import { LoginForm } from "@/features/auth";
import { ROUTES } from "@/shared/constants/routes";

export function LoginView() {
  return (
    <div className="rounded-2xl bg-card p-6 ring-1 ring-border/70 sm:p-8">
      <h1 className="text-xl font-semibold tracking-tight">Xoş gəldin</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Hesabına daxil ol və müraciətlərini idarə et.
      </p>

      <LoginForm />

      <p className="mt-4 text-center text-xs text-muted-foreground">
        Demo rejim: istənilən e-poçt və 6+ simvollu şifrə ilə daxil ola bilərsən.
      </p>

      <p className="mt-4 text-center text-sm text-muted-foreground">
        Hesabın yoxdur?{" "}
        <Link
          href={ROUTES.register}
          className="rounded font-medium text-primary hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          Qeydiyyatdan keç
        </Link>
      </p>
    </div>
  );
}
