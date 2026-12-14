import Link from "next/link";
import { Compass } from "lucide-react";

import { Logo } from "@/shared/components/common/Logo";
import { Button } from "@/shared/components/ui/button";
import { ROUTES } from "@/shared/constants/routes";

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-5 bg-background px-6 text-center">
      <Logo />
      <span className="grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary">
        <Compass className="size-5" aria-hidden="true" />
      </span>
      <div className="space-y-1">
        <h1 className="text-xl font-semibold tracking-tight">Səhifə tapılmadı</h1>
        <p className="text-sm text-muted-foreground">
          Axtardığın ünvan mövcud deyil və ya köçürülüb.
        </p>
      </div>
      <Button asChild>
        <Link href={ROUTES.home}>Ana səhifəyə qayıt</Link>
      </Button>
    </div>
  );
}
