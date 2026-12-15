"use client";

import { Bell, Database, Palette, UserRound } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/shared/utils/cn";
import type { SettingsSectionId } from "@/features/settings/types";

const SECTIONS: { id: SettingsSectionId; label: string; icon: LucideIcon }[] = [
  { id: "profile", label: "Profil", icon: UserRound },
  { id: "notifications", label: "Bildirişlər", icon: Bell },
  { id: "appearance", label: "Dil və tema", icon: Palette },
  { id: "data", label: "Məlumatlar", icon: Database },
];

interface SettingsNavProps {
  active: SettingsSectionId;
  onChange: (section: SettingsSectionId) => void;
}

/** Section sub-nav: scrollable horizontal row on mobile, sticky vertical list on lg+. */
export function SettingsNav({ active, onChange }: SettingsNavProps) {
  return (
    <nav
      aria-label="Parametrlər bölmələri"
      className="flex min-w-0 gap-1.5 overflow-x-auto rounded-2xl bg-card p-1.5 ring-1 ring-border/70 lg:sticky lg:top-20 lg:flex-col lg:overflow-visible"
    >
      {SECTIONS.map((section) => {
        const Icon = section.icon;
        const isActive = section.id === active;

        return (
          <button
            key={section.id}
            type="button"
            aria-current={isActive ? "page" : undefined}
            onClick={() => onChange(section.id)}
            className={cn(
              "flex shrink-0 items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium whitespace-nowrap outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring lg:w-full",
              isActive
                ? "bg-primary/10 text-primary ring-1 ring-primary/20"
                : "text-muted-foreground hover:bg-accent hover:text-foreground",
            )}
          >
            <Icon className="size-4 shrink-0" aria-hidden="true" />
            {section.label}
          </button>
        );
      })}
    </nav>
  );
}
