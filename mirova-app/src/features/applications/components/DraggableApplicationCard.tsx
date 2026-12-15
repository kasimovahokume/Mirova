"use client";

import { useDraggable } from "@dnd-kit/core";

import { cn } from "@/shared/utils/cn";
import { ApplicationCard } from "@/features/applications/components/ApplicationCard";
import type { Application } from "@/features/applications/types";

interface DraggableApplicationCardProps {
  application: Application;
  onOpen: (applicationId: string) => void;
  /** Returns true right after a drag so the trailing click does not open the sheet. */
  shouldIgnoreClick: () => boolean;
}

/**
 * Wraps the memoized card with drag listeners + click/Enter to open details.
 * Space starts a drag (KeyboardSensor), Enter opens the sheet.
 */
export function DraggableApplicationCard({
  application,
  onOpen,
  shouldIgnoreClick,
}: DraggableApplicationCardProps) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: application.id,
    data: { company: application.company, status: application.status },
  });

  return (
    <div
      ref={setNodeRef}
      data-application-id={application.id}
      {...attributes}
      {...listeners}
      aria-label={`${application.company} — ${application.role}. Enter — ətraflı, Space — sürüşdür`}
      onClick={() => {
        if (shouldIgnoreClick()) return;
        onOpen(application.id);
      }}
      onKeyDown={(event) => {
        const sensorKeyDown = listeners?.onKeyDown as
          | ((keyboardEvent: React.KeyboardEvent<HTMLDivElement>) => void)
          | undefined;
        sensorKeyDown?.(event);
        if (event.key === "Enter" && !event.defaultPrevented) {
          event.preventDefault();
          onOpen(application.id);
        }
      }}
      className={cn(
        "touch-manipulation rounded-xl outline-none select-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        isDragging ? "opacity-40" : "cursor-grab active:cursor-grabbing",
      )}
    >
      <ApplicationCard application={application} />
    </div>
  );
}
