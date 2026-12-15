"use client";

import { ChevronDown, RotateCcw, Search } from "lucide-react";

import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { PIPELINE_STATUSES } from "@/shared/constants/pipeline";
import { APPLICATION_SOURCES } from "@/shared/constants/sources";
import type { PipelineStatusId, SourceId } from "@/shared/types/pipeline";
import type { ApplicationFilters } from "@/features/applications/types";

const SELECT_CLASS =
  "h-10 w-full appearance-none rounded-xl border border-input bg-card pr-8 pl-3 text-sm text-foreground outline-none transition-[border-color,box-shadow] focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/35 sm:w-auto";

interface FilterBarProps {
  filters: ApplicationFilters;
  onChange: (filters: ApplicationFilters) => void;
  onReset: () => void;
  active: boolean;
  resultCount: number;
  totalCount: number;
}

/** Search + source/status selects; fully controlled by the board workspace. */
export function FilterBar({
  filters,
  onChange,
  onReset,
  active,
  resultCount,
  totalCount,
}: FilterBarProps) {
  return (
    <div className="rounded-2xl bg-card p-4 ring-1 ring-border/70">
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <div className="relative min-w-0 flex-1 sm:min-w-56">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={filters.query}
            onChange={(event) => onChange({ ...filters, query: event.target.value })}
            placeholder="Şirkət, vəzifə və ya teq axtar"
            aria-label="Müraciətlərdə axtarış"
            className="pl-9"
          />
        </div>

        <div className="relative">
          <select
            aria-label="Mənbəyə görə filtr"
            value={filters.source}
            onChange={(event) =>
              onChange({ ...filters, source: event.target.value as SourceId | "all" })
            }
            className={SELECT_CLASS}
          >
            <option value="all">Bütün mənbələr</option>
            {APPLICATION_SOURCES.map((source) => (
              <option key={source.id} value={source.id}>
                {source.label}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
        </div>

        <div className="relative">
          <select
            aria-label="Mərhələyə görə filtr"
            value={filters.status}
            onChange={(event) =>
              onChange({ ...filters, status: event.target.value as PipelineStatusId | "all" })
            }
            className={SELECT_CLASS}
          >
            <option value="all">Bütün mərhələlər</option>
            {PIPELINE_STATUSES.map((status) => (
              <option key={status.id} value={status.id}>
                {status.label}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
        </div>

        {active ? (
          <Button type="button" variant="ghost" onClick={onReset} className="sm:ml-auto">
            <RotateCcw aria-hidden="true" />
            Filtrləri sıfırla
          </Button>
        ) : null}
      </div>

      {active ? (
        <p aria-live="polite" className="mt-3 text-xs text-muted-foreground">
          {totalCount} müraciətdən {resultCount} nəticə göstərilir
        </p>
      ) : null}
    </div>
  );
}
