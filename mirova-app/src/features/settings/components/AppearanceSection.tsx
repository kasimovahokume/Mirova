"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Check, Monitor, Moon, Sun } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Select } from "@/shared/components/ui/select";
import { SectionCard } from "@/shared/components/common/SectionCard";
import { cn } from "@/shared/utils/cn";
import type { AppLanguage } from "@/features/settings/types";

const THEME_OPTIONS: { id: "light" | "dark" | "system"; label: string; icon: LucideIcon }[] = [
  { id: "light", label: "İşıqlı", icon: Sun },
  { id: "dark", label: "Tünd", icon: Moon },
  { id: "system", label: "Sistem", icon: Monitor },
];

/** Language (visual only) + theme radio group wired to next-themes after mount to avoid hydration flicker. */
export function AppearanceSection() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [language, setLanguage] = useState<AppLanguage>("az");

  useEffect(() => setMounted(true), []);

  const activeTheme = mounted ? theme : undefined;

  return (
    <SectionCard title="Dil və tema" description="İnterfeys dili və rəng teması">
      <div className="space-y-6">
        <div className="space-y-1.5">
          <label htmlFor="settings-language" className="block text-sm font-medium text-foreground">
            Dil
          </label>
          <Select
            id="settings-language"
            value={language}
            wrapperClassName="w-full sm:w-56"
            onChange={(event) => setLanguage(event.target.value as AppLanguage)}
          >
            <option value="az">Azərbaycan</option>
            <option value="en">English</option>
          </Select>
          <p className="text-xs text-muted-foreground">
            Digər dil dəstəyi sonra əlavə olunacaq
          </p>
        </div>

        <div className="space-y-2">
          <p id="theme-label" className="text-sm font-medium text-foreground">
            Tema
          </p>
          <div
            role="radiogroup"
            aria-labelledby="theme-label"
            className="grid gap-2 sm:grid-cols-3"
          >
            {THEME_OPTIONS.map((option) => {
              const Icon = option.icon;
              const selected = activeTheme === option.id;

              return (
                <label
                  key={option.id}
                  className={cn(
                    "flex cursor-pointer items-center gap-2.5 rounded-xl p-3 text-sm font-medium ring-1 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
                    selected
                      ? "bg-primary/10 text-primary ring-primary/40"
                      : "bg-muted/40 ring-border/60 hover:bg-accent",
                  )}
                >
                  <input
                    type="radio"
                    name="settings-theme"
                    value={option.id}
                    className="sr-only"
                    checked={selected}
                    onChange={() => setTheme(option.id)}
                  />
                  <Icon className="size-4 shrink-0" aria-hidden="true" />
                  <span className="flex-1">{option.label}</span>
                  {selected ? <Check className="size-4 shrink-0" aria-hidden="true" /> : null}
                </label>
              );
            })}
          </div>
        </div>
      </div>
    </SectionCard>
  );
}
