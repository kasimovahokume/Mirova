import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import { Logo } from "@/shared/components/common/Logo";
import { Button } from "@/shared/components/ui/button";
import { APP_DESCRIPTION } from "@/shared/constants/app";
import { ROUTES } from "@/shared/constants/routes";

export function LandingView() {
  return (
    <div className="flex min-h-dvh flex-col bg-linear-to-b from-primary/8 via-background to-background">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5">
        <Logo />
        <div className="flex items-center gap-1.5">
          <Button asChild variant="ghost" size="sm">
            <Link href={ROUTES.login}>Daxil ol</Link>
          </Button>
          <Button asChild size="sm">
            <Link href={ROUTES.register}>Başla</Link>
          </Button>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-5 pb-24 text-center">
        <span className="animate-fade-in inline-flex items-center gap-1.5 rounded-full bg-card px-3 py-1 text-xs font-medium text-primary ring-1 ring-primary/15">
          <Sparkles className="size-3.5" aria-hidden="true" />
          Portfolio layihəsi
        </span>

        <h1 className="animate-fade-up mt-5 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          İş axtarışını <span className="text-gradient-brand">bir yerdə</span> idarə et
        </h1>

        <p className="animate-fade-up mt-4 max-w-xl text-base text-muted-foreground text-pretty [animation-delay:80ms]">
          {APP_DESCRIPTION}
        </p>

        <div className="animate-fade-up mt-7 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row [animation-delay:160ms]">
          <Button asChild size="lg">
            <Link href={ROUTES.register}>
              Pulsuz başla
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href={ROUTES.board}>Lövhəyə bax</Link>
          </Button>
        </div>

        <p className="animate-fade-up mt-6 text-xs text-muted-foreground [animation-delay:220ms]">
          Demo məlumatlarla işləyir — qeydiyyat tələb olunmur.
        </p>
      </main>
    </div>
  );
}
