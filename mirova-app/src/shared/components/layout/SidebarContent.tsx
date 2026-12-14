"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { toast } from "sonner";

import { LetterAvatar } from "@/shared/components/common/LetterAvatar";
import { Logo } from "@/shared/components/common/Logo";
import { Button } from "@/shared/components/ui/button";
import { ROUTES } from "@/shared/constants/routes";
import { CURRENT_USER } from "@/shared/data/current-user";
import { SidebarNav } from "./SidebarNav";

interface SidebarContentProps {
  onNavigate?: () => void;
}

export function SidebarContent({ onNavigate }: SidebarContentProps) {
  const { weeklyGoal, weeklyProgress } = CURRENT_USER;
  const goalPercent = Math.min(100, Math.round((weeklyProgress / weeklyGoal) * 100));

  function handleNewApplication() {
    toast("Yeni müraciət forması tezliklə əlavə olunacaq");
    onNavigate?.();
  }

  return (
    <div className="flex h-full flex-col gap-6 overflow-y-auto px-3 py-5">
      <Link
        href={ROUTES.board}
        onClick={onNavigate}
        aria-label="Mirova — lövhəyə keç"
        className="rounded-xl px-2 focus-visible:ring-2 focus-visible:ring-sidebar-active focus-visible:outline-none"
      >
        <Logo tone="inverse" />
      </Link>

      <Button
        variant="default"
        className="mx-1 shadow-sm"
        onClick={handleNewApplication}
      >
        <Plus aria-hidden="true" />
        Yeni müraciət
      </Button>

      <SidebarNav onNavigate={onNavigate} />

      <div className="mt-auto space-y-3">
        <div className="rounded-xl bg-white/5 p-3 ring-1 ring-inset ring-white/10">
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-xs text-sidebar-muted">Həftəlik hədəf</p>
            <p className="text-xs font-medium tabular-nums text-sidebar-foreground">
              {weeklyProgress} / {weeklyGoal}
            </p>
          </div>
          <div
            role="progressbar"
            aria-label="Həftəlik müraciət hədəfi"
            aria-valuemin={0}
            aria-valuemax={weeklyGoal}
            aria-valuenow={weeklyProgress}
            className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10"
          >
            <div
              className="h-full rounded-full bg-linear-to-r from-primary to-sidebar-active transition-[width] duration-500"
              style={{ width: `${goalPercent}%` }}
            />
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-xl px-2 py-1.5">
          <LetterAvatar name={CURRENT_USER.name} size="sm" />
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-sidebar-foreground">
              {CURRENT_USER.name}
            </p>
            <p className="truncate text-xs text-sidebar-muted">{CURRENT_USER.role}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
