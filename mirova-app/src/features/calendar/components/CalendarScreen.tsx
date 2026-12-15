"use client";

import { useCallback, useMemo, useState } from "react";

import { MOCK_TODAY } from "@/shared/constants/app";
import type { CalendarEvent } from "@/shared/types/calendar";
import { DayEventsPanel } from "@/features/calendar/components/DayEventsPanel";
import { MonthGrid } from "@/features/calendar/components/MonthGrid";
import {
  dateInMonth,
  eventsByDate,
  monthKeyOf,
  shiftMonth,
} from "@/features/calendar/calendar-grid";

const INITIAL_MONTH = monthKeyOf(MOCK_TODAY);
const NO_EVENTS: CalendarEvent[] = [];

interface CalendarScreenProps {
  events: CalendarEvent[];
}

/** /calendar client screen: owns visible month + selected day and composes the grid and panel. */
export function CalendarScreen({ events }: CalendarScreenProps) {
  const [visibleMonth, setVisibleMonth] = useState(INITIAL_MONTH);
  const [selectedDate, setSelectedDate] = useState(MOCK_TODAY);
  const eventsByDay = useMemo(() => eventsByDate(events), [events]);
  const selectedEvents = eventsByDay[selectedDate] ?? NO_EVENTS;

  const handleSelectDate = useCallback((iso: string) => {
    setSelectedDate(iso);
    setVisibleMonth(monthKeyOf(iso));
  }, []);

  function goToMonth(nextMonth: string) {
    setVisibleMonth(nextMonth);
    setSelectedDate((current) => dateInMonth(current, nextMonth));
  }

  function handleToday() {
    setVisibleMonth(INITIAL_MONTH);
    setSelectedDate(MOCK_TODAY);
  }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <MonthGrid
        monthKey={visibleMonth}
        selectedDate={selectedDate}
        eventsByDay={eventsByDay}
        onPrevMonth={() => goToMonth(shiftMonth(visibleMonth, -1))}
        onNextMonth={() => goToMonth(shiftMonth(visibleMonth, 1))}
        onToday={handleToday}
        onSelectDate={handleSelectDate}
      />
      <DayEventsPanel date={selectedDate} events={selectedEvents} />
    </div>
  );
}
