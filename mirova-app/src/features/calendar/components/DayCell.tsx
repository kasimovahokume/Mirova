"use client";

import { memo } from "react";

import { CALENDAR_EVENT_META } from "@/shared/constants/calendar";
import { cn } from "@/shared/utils/cn";
import { formatDayMonth } from "@/shared/utils/date";
import type { CalendarEvent } from "@/shared/types/calendar";

interface DayCellProps {
  iso: string;
  day: number;
  inCurrentMonth: boolean;
  isToday: boolean;
  isSelected: boolean;
  events: CalendarEvent[];
  onSelect: (iso: string) => void;
}

/** Single day button: dimmed when outside the month, ring for today, primary fill when selected. */
function DayCellBase({
  iso,
  day,
  inCurrentMonth,
  isToday,
  isSelected,
  events,
  onSelect,
}: DayCellProps) {
  const count = events.length;
  const label = count > 0 ? `${formatDayMonth(iso)}, ${count} tədbir` : formatDayMonth(iso);

  return (
    <button
      type="button"
      data-date={iso}
      aria-label={label}
      aria-pressed={isSelected}
      aria-current={isToday ? "date" : undefined}
      tabIndex={isSelected ? 0 : -1}
      onClick={() => onSelect(iso)}
      className={cn(
        "flex aspect-square w-full flex-col items-center justify-center gap-0.5 rounded-xl text-sm tabular-nums outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background",
        isSelected
          ? "bg-primary font-semibold text-primary-foreground shadow-sm"
          : "hover:bg-accent",
        !isSelected && isToday && "font-semibold text-primary ring-1 ring-primary",
        !isSelected && !isToday && !inCurrentMonth && "text-muted-foreground/45",
      )}
    >
      <span>{day}</span>
      <span className="flex h-1.5 items-center gap-0.5" aria-hidden="true">
        {events.slice(0, 3).map((event) => (
          <span
            key={event.id}
            className={cn("size-1.5 rounded-full", CALENDAR_EVENT_META[event.type].dotClass)}
          />
        ))}
      </span>
    </button>
  );
}

/** Memoized day cell: re-renders only when its own flags or events change. */
export const DayCell = memo(DayCellBase);
