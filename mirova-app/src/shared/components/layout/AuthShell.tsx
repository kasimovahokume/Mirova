import Link from "next/link";

import { Logo } from "@/shared/components/common/Logo";
import { APP_NAME, APP_TAGLINE } from "@/shared/constants/app";
import { ROUTES } from "@/shared/constants/routes";
import { cn } from "@/shared/utils/cn";

interface AuthShellProps {
  children: React.ReactNode;
  /** Wider content column for multi-step flows such as onboarding. */
  wide?: boolean;
}

export function AuthShell({ children, wide = false }: AuthShellProps) {
  return (
    <div className="relative flex min-h-dvh flex-col bg-background">
      <div
        aria-hidden="true"
        className="bg-dot-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_68%)]"
      />

      <header className="relative z-10 flex items-center justify-between px-5 py-5 sm:px-8">
        <Link
          href={ROUTES.home}
          className="rounded-lg focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          <Logo />
        </Link>
        <Link
          href={ROUTES.home}
          className="rounded-lg text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          Ana səhifə
        </Link>
      </header>

      <main className="relative z-10 flex flex-1 items-center justify-center px-4 pt-4 pb-12">
        <div className={cn("w-full", wide ? "max-w-2xl" : "max-w-md")}>{children}</div>
      </main>

      <footer className="relative z-10 pb-6 text-center text-xs text-muted-foreground">
        © {APP_NAME} — {APP_TAGLINE}
      </footer>
    </div>
  );
}
