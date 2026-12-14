"use client";

import { RotateCcw } from "lucide-react";

import { Button } from "@/shared/components/ui/button";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-xl font-semibold tracking-tight">Nəsə səhv getdi</h1>
      <p className="max-w-sm text-sm text-muted-foreground">
        {error.message || "Gözlənilməz xəta baş verdi. Yenidən cəhd et."}
      </p>
      <Button onClick={reset}>
        <RotateCcw aria-hidden="true" />
        Yenidən cəhd et
      </Button>
    </div>
  );
}
