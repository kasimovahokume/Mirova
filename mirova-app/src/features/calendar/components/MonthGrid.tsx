"use client";

import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/shared/components/ui/button";
import { CALENDAR_WEEKDAYS } from "@/shared/constants/calendar";
import { MOCK_TODAY } from "@/shared/constants/app";
import { DayCell } from "@/features/calendar/components/DayCell";
import {
  buildMonthGrid,
  formatMonthTitle,
  moveDayByKey,
} from "@/features/calendar/calendar-grid";
import type { CalendarEvent } from "@/shared/types/calendar";

const EMPTY_EVENTS: CalendarEvent[] = [];

interface MonthGridProps {
  monthKey: string;
  selectedDate: string;
  eventsByDay: Record<string, CalendarEvent[]>;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onToday: () => void;
  onSelectDate: (iso: string) => void;
}

/** Month card: header controls, weekday row and the 6×7 day grid with keyboard navigation. */
export function MonthGrid({
  monthKey,
  selectedDate,
  eventsByDay,
  onPrevMonth,
  onNextMonth,
  onToday,
  onSelectDate,
}: MonthGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const focusAfterMoveRef = useRef(false);
  const days = buildMonthGrid(monthKey);

  useEffect(() => {
    if (!focusAfterMoveRef.current) return;
    focusAfterMoveRef.current = false;
    gridRef.current?.querySelector<HTMLButtonElement>(`[data-date="${selectedDate}"]`)?.focus();
  }, [selectedDate, monthKey]);

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const nextDate = moveDayByKey(selectedDate, event.key);
    if (!nextDate) return;
    event.preventDefault();
    focusAfterMoveRef.current = true;
    onSelectDate(nextDate);
  }

  return (
    <section
      aria-label={formatMonthTitle(monthKey)}
      className="min-w-0 rounded-2xl bg-card p-3 ring-1 ring-border/70 sm:p-5"
    >
      <header className="mb-4 flex items-center justify-between gap-2">
        <h2 className="text-base font-semibold tracking-tight sm:text-lg">
          {formatMonthTitle(monthKey)}
        </h2>
        <div className="flex items-center gap-1.5">
          <Button type="button" variant="outline" size="sm" onClick={onToday}>
            Bu gün
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Əvvəlki ay"
            onClick={onPrevMonth}
          >
            <ChevronLeft aria-hidden="true" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Növbəti ay"
            onClick={onNextMonth}
          >
            <ChevronRight aria-hidden="true" />
          </Button>
        </div>
      </header>

      <div
        ref={gridRef}
        role="group"
        aria-label="Ay günləri"
        onKeyDown={handleKeyDown}
        className="grid grid-cols-7 gap-1 sm:gap-1.5"
      >
        {CALENDAR_WEEKDAYS.map((weekday) => (
          <div
            key={weekday}
            aria-hidden="true"
            className="pb-1 text-center text-[11px] font-medium text-muted-foreground sm:text-xs"
          >
            {weekday}
          </div>
        ))}

        {days.map((day) => (
          <DayCell
            key={day.iso}
            iso={day.iso}
            day={day.day}
            inCurrentMonth={day.inCurrentMonth}
            isToday={day.iso === MOCK_TODAY}
            isSelected={day.iso === selectedDate}
            events={eventsByDay[day.iso] ?? EMPTY_EVENTS}
            onSelect={onSelectDate}
          />
        ))}
      </div>
    </section>
  );
}
