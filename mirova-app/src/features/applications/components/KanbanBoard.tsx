"use client";

import { useCallback, useRef, useState } from "react";
import {
  DndContext,
  DragOverlay,
  KeyboardCode,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  closestCorners,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import { LayoutGrid } from "lucide-react";

import { EmptyState } from "@/shared/components/common/EmptyState";
import { PIPELINE_STATUSES, PIPELINE_STATUS_MAP } from "@/shared/constants/pipeline";
import type { PipelineStatusId } from "@/shared/types/pipeline";
import { ApplicationCard } from "@/features/applications/components/ApplicationCard";
import { KanbanColumn } from "@/features/applications/components/KanbanColumn";
import {
  BOARD_ANNOUNCEMENTS,
  SCREEN_READER_INSTRUCTIONS,
} from "@/features/applications/board-dnd";
import type { Application } from "@/features/applications/types";

interface KanbanBoardProps {
  applications: Application[];
  onMove: (applicationId: string, status: PipelineStatusId) => void;
  onOpenApplication: (applicationId: string) => void;
}

/** Six-column board with local drag state; only the moved card's columns re-render on drop. */
export function KanbanBoard({ applications, onMove, onOpenApplication }: KanbanBoardProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const draggedRef = useRef(false);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 180, tolerance: 8 } }),
    // Space only — Enter is reserved for opening the details sheet.
    useSensor(KeyboardSensor, {
      keyboardCodes: {
        start: [KeyboardCode.Space],
        cancel: [KeyboardCode.Esc],
        end: [KeyboardCode.Space],
      },
    }),
  );

  const shouldIgnoreClick = useCallback(() => {
    if (!draggedRef.current) return false;
    draggedRef.current = false;
    return true;
  }, []);

  function markDragEnded() {
    draggedRef.current = true;
    window.setTimeout(() => {
      draggedRef.current = false;
    }, 100);
  }

  function handleDragStart(event: DragStartEvent) {
    setActiveId(String(event.active.id));
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    setActiveId(null);
    markDragEnded();
    if (!over) return;

    const application = applications.find((item) => item.id === String(active.id));
    const targetStatus = over.id as PipelineStatusId;
    if (!application || !(targetStatus in PIPELINE_STATUS_MAP)) return;
    if (application.status === targetStatus) return;

    onMove(application.id, targetStatus);
  }

  function handleDragCancel() {
    setActiveId(null);
    markDragEnded();
  }

  if (applications.length === 0) {
    return (
      <div className="rounded-2xl bg-card p-6 ring-1 ring-border/70">
        <EmptyState
          icon={LayoutGrid}
          title="Hələ müraciət yoxdur"
          description="İlk müraciətini əlavə edəndə kartlar mərhələlər üzrə burada görünəcək."
        />
      </div>
    );
  }

  const activeApplication = activeId
    ? (applications.find((application) => application.id === activeId) ?? null)
    : null;

  const grouped = Object.fromEntries(
    PIPELINE_STATUSES.map((status) => [
      status.id,
      applications
        .filter((application) => application.status === status.id)
        .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)),
    ]),
  ) as Record<PipelineStatusId, Application[]>;

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      accessibility={{
        announcements: BOARD_ANNOUNCEMENTS,
        screenReaderInstructions: SCREEN_READER_INSTRUCTIONS,
      }}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      <div
        role="region"
        aria-label="Kanban lövhəsi"
        className="-mx-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 lg:pb-3"
      >
        <div className="flex w-max snap-x gap-4 lg:px-1">
          {PIPELINE_STATUSES.map((status) => (
            <KanbanColumn
              key={status.id}
              status={status}
              applications={grouped[status.id]}
              onOpenApplication={onOpenApplication}
              shouldIgnoreClick={shouldIgnoreClick}
            />
          ))}
        </div>
      </div>

      <DragOverlay dropAnimation={{ duration: 200, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }}>
        {activeApplication ? (
          <ApplicationCard
            application={activeApplication}
            className="w-[16.5rem] rotate-1 cursor-grabbing shadow-lg ring-primary/40"
          />
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
