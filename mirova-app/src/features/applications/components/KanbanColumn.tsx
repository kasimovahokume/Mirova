"use client";

import { memo } from "react";
import { useDroppable } from "@dnd-kit/core";

import { cn } from "@/shared/utils/cn";
import { DraggableApplicationCard } from "@/features/applications/components/DraggableApplicationCard";
import type { Application } from "@/features/applications/types";
import type { PipelineStatus } from "@/shared/types/pipeline";

interface KanbanColumnProps {
  status: PipelineStatus;
  applications: Application[];
  onOpenApplication: (applicationId: string) => void;
  shouldIgnoreClick: () => boolean;
}

function KanbanColumnBase({
  status,
  applications,
  onOpenApplication,
  shouldIgnoreClick,
}: KanbanColumnProps) {
  const Icon = status.icon;
  const { setNodeRef, isOver } = useDroppable({
    id: status.id,
    data: { label: status.label },
  });

  return (
    <section
      ref={setNodeRef}
      aria-label={status.label}
      className={cn(
        "relative flex w-72 shrink-0 snap-start flex-col overflow-hidden rounded-2xl bg-muted/40 ring-1 ring-border/60 transition-[background-color,box-shadow] duration-150",
        isOver && "bg-primary/5 ring-2 ring-primary/50",
      )}
    >
      <span aria-hidden="true" className={cn("absolute inset-x-0 top-0 h-1", status.accentClass)} />

      <header className="flex items-center justify-between gap-2 px-3 pt-4 pb-3">
        <div className="flex min-w-0 items-center gap-2">
          <span
            className={cn(
              "grid size-6 shrink-0 place-items-center rounded-lg ring-1 ring-inset",
              status.chipClass,
            )}
          >
            <Icon className="size-3.5" aria-hidden="true" />
          </span>
          <h2 className="truncate text-sm font-semibold tracking-tight">{status.label}</h2>
        </div>
        <span className="rounded-full bg-card px-2 py-0.5 text-xs font-medium text-muted-foreground tabular-nums ring-1 ring-border/70">
          {applications.length}
        </span>
      </header>

      <div className="flex flex-1 flex-col gap-2.5 px-3 pb-3">
        {applications.length > 0 ? (
          <ul className="flex flex-col gap-2.5">
            {applications.map((application) => (
              <li key={application.id}>
                <DraggableApplicationCard
                  application={application}
                  onOpen={onOpenApplication}
                  shouldIgnoreClick={shouldIgnoreClick}
                />
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-xl border border-dashed border-border px-3 py-6 text-center text-xs text-muted-foreground">
            Bu mərhələdə müraciət yoxdur
          </p>
        )}
      </div>
    </section>
  );
}

function sameApplications(prev: Application[], next: Application[]): boolean {
  if (prev === next) return true;
  if (prev.length !== next.length) return false;

  return prev.every((item, index) => item === next[index]);
}

/** Memoized droppable column: re-renders only when its own cards change or it is hovered. */
export const KanbanColumn = memo(
  KanbanColumnBase,
  (prev, next) =>
    prev.status.id === next.status.id && sameApplications(prev.applications, next.applications),
);
