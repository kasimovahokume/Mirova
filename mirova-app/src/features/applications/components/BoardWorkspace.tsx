"use client";

import { useCallback, useMemo, useState } from "react";
import { SearchX } from "lucide-react";

import { Button } from "@/shared/components/ui/button";
import { EmptyState } from "@/shared/components/common/EmptyState";
import { MOCK_TODAY } from "@/shared/constants/app";
import type { CalendarEvent } from "@/shared/types/calendar";
import type { PipelineStatusId } from "@/shared/types/pipeline";
import { FilterBar } from "@/features/applications/components/FilterBar";
import { KanbanBoard } from "@/features/applications/components/KanbanBoard";
import { TodayPanel } from "@/features/applications/components/TodayPanel";
import { getFollowUps } from "@/features/applications/board-metrics";
import {
  DEFAULT_FILTERS,
  filterApplications,
  isFilterActive,
} from "@/features/applications/filters";
import type { Application, ApplicationFilters } from "@/features/applications/types";

interface BoardWorkspaceProps {
  applications: Application[];
  events: CalendarEvent[];
  onMove: (applicationId: string, status: PipelineStatusId) => void;
  onOpenApplication: (applicationId: string) => void;
}

/** Client shell for /board: owns filter state, feeds the board and the today panel. */
export function BoardWorkspace({
  applications,
  events,
  onMove,
  onOpenApplication,
}: BoardWorkspaceProps) {
  const [filters, setFilters] = useState<ApplicationFilters>(DEFAULT_FILTERS);

  const active = isFilterActive(filters);
  const filtered = useMemo(() => filterApplications(applications, filters), [applications, filters]);
  const followUps = useMemo(() => getFollowUps(applications, MOCK_TODAY), [applications]);
  const reset = useCallback(() => setFilters(DEFAULT_FILTERS), []);

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_19rem]">
      <div className="min-w-0 space-y-4">
        <FilterBar
          filters={filters}
          onChange={setFilters}
          onReset={reset}
          active={active}
          resultCount={filtered.length}
          totalCount={applications.length}
        />

        {active && filtered.length === 0 ? (
          <div className="rounded-2xl bg-card p-6 ring-1 ring-border/70">
            <EmptyState
              icon={SearchX}
              title="Uyğun müraciət tapılmadı"
              description="Axtarış və filtr şərtlərinə uyğun nəticə yoxdur. Filtrləri sıfırlayıb yenidən bax."
              action={
                <Button type="button" variant="outline" size="sm" onClick={reset}>
                  Filtrləri sıfırla
                </Button>
              }
            />
          </div>
        ) : (
          <KanbanBoard
            applications={filtered}
            onMove={onMove}
            onOpenApplication={onOpenApplication}
          />
        )}
      </div>

      <TodayPanel events={events} followUps={followUps} />
    </div>
  );
}
