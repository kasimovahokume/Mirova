"use client";

import { useRef } from "react";

import { cn } from "@/shared/utils/cn";

export interface TabItem<T extends string = string> {
  id: T;
  label: string;
}

interface TabsProps<T extends string> {
  tabs: TabItem<T>[];
  value: T;
  onValueChange: (value: T) => void;
  ariaLabel: string;
  /** Namespaces ids: `${idPrefix}-tab-${id}` and `${idPrefix}-panel-${id}`. */
  idPrefix?: string;
  className?: string;
}

/**
 * Hand-written accessible tab list: roving tabindex, ArrowLeft/ArrowRight/Home/End.
 * Panels stay in the parent with `id="${idPrefix}-panel-${id}"`, `role="tabpanel"`,
 * `aria-labelledby="${idPrefix}-tab-${id}"` and `hidden` when inactive.
 */
export function Tabs<T extends string>({
  tabs,
  value,
  onValueChange,
  ariaLabel,
  idPrefix = "tabs",
  className,
}: TabsProps<T>) {
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const currentIndex = tabs.findIndex((tab) => tab.id === value);

  function select(index: number) {
    const nextTab = tabs[index];
    if (!nextTab) return;
    onValueChange(nextTab.id);
    tabRefs.current[nextTab.id]?.focus();
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      select((currentIndex + 1) % tabs.length);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      select((currentIndex - 1 + tabs.length) % tabs.length);
    } else if (event.key === "Home") {
      event.preventDefault();
      select(0);
    } else if (event.key === "End") {
      event.preventDefault();
      select(tabs.length - 1);
    }
  }

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      onKeyDown={handleKeyDown}
      className={cn("flex gap-1 overflow-x-auto rounded-xl bg-muted/60 p-1", className)}
    >
      {tabs.map((tab) => {
        const selected = tab.id === value;

        return (
          <button
            key={tab.id}
            ref={(node) => {
              tabRefs.current[tab.id] = node;
            }}
            id={`${idPrefix}-tab-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={selected}
            aria-controls={`${idPrefix}-panel-${tab.id}`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onValueChange(tab.id)}
            className={cn(
              "flex-1 rounded-lg px-2.5 py-1.5 text-sm font-medium whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
              selected
                ? "bg-card text-foreground ring-1 ring-border/70"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
