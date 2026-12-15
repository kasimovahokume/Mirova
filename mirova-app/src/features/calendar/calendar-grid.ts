import { CALENDAR_MONTH_NAMES } from "@/shared/constants/calendar";
import type { CalendarEvent } from "@/shared/types/calendar";
import {
  addDaysIso,
  getDaysInMonth,
  getWeekdayIndex,
  parseIsoDate,
  toIsoDate,
} from "@/shared/utils/date";

/** 6 rows × 7 columns — always enough to cover a month plus leading/trailing days. */
export const GRID_DAY_COUNT = 42;

export interface CalendarDay {
  iso: string;
  day: number;
  inCurrentMonth: boolean;
}

/** "2026-12-15" → "2026-12". */
export function monthKeyOf(isoDate: string): string {
  return isoDate.slice(0, 7);
}

/** Shifts a "yyyy-MM" month key by whole months (handles year boundaries). */
export function shiftMonth(monthKey: string, deltaMonths: number): string {
  const [year, month] = monthKey.split("-").map(Number);
  const total = year * 12 + (month - 1) + deltaMonths;
  const nextYear = Math.floor(total / 12);
  const nextMonth = ((total % 12) + 12) % 12 + 1;

  return `${nextYear}-${String(nextMonth).padStart(2, "0")}`;
}

/** "2026-12" → "Dekabr 2026". */
export function formatMonthTitle(monthKey: string): string {
  const [year, month] = monthKey.split("-").map(Number);
  const name = CALENDAR_MONTH_NAMES[month - 1] ?? "";

  return `${name} ${year}`.trim();
}

/** Moves an ISO date into another month, clamping the day (31 → 28/30). */
export function dateInMonth(isoDate: string, monthKey: string): string {
  const { day } = parseIsoDate(isoDate);
  const [year, month] = monthKey.split("-").map(Number);
  const clampedDay = Math.min(day, getDaysInMonth(year, month));

  return toIsoDate(year, month, clampedDay);
}

/** Builds the 42-cell Monday-first grid for a month, including neighbouring days. */
export function buildMonthGrid(monthKey: string): CalendarDay[] {
  const [year, month] = monthKey.split("-").map(Number);
  const firstIso = toIsoDate(year, month, 1);
  const startIso = addDaysIso(firstIso, -getWeekdayIndex(firstIso));

  return Array.from({ length: GRID_DAY_COUNT }, (_, index) => {
    const iso = addDaysIso(startIso, index);
    return { iso, day: parseIsoDate(iso).day, inCurrentMonth: iso.startsWith(monthKey) };
  });
}

/** Groups events by ISO date, each day sorted by start time. */
export function eventsByDate(events: CalendarEvent[]): Record<string, CalendarEvent[]> {
  const grouped: Record<string, CalendarEvent[]> = {};

  for (const event of events) {
    if (!grouped[event.date]) grouped[event.date] = [];
    grouped[event.date].push(event);
  }

  for (const dayEvents of Object.values(grouped)) {
    dayEvents.sort((a, b) => a.startTime.localeCompare(b.startTime));
  }

  return grouped;
}

/** Next ISO date for calendar keyboard navigation, or null for unrelated keys. */
export function moveDayByKey(isoDate: string, key: string): string | null {
  switch (key) {
    case "ArrowLeft":
      return addDaysIso(isoDate, -1);
    case "ArrowRight":
      return addDaysIso(isoDate, 1);
    case "ArrowUp":
      return addDaysIso(isoDate, -7);
    case "ArrowDown":
      return addDaysIso(isoDate, 7);
    case "PageUp":
      return dateInMonth(isoDate, shiftMonth(monthKeyOf(isoDate), -1));
    case "PageDown":
      return dateInMonth(isoDate, shiftMonth(monthKeyOf(isoDate), 1));
    default:
      return null;
  }
}
