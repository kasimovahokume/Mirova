import { AlarmClock, CalendarClock, ListTodo, MessageCircle } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import type { CalendarEventType } from "@/shared/types/calendar";

export interface CalendarEventTypeMeta {
  label: string;
  icon: LucideIcon;
  chipClass: string;
  /** Solid background used for the small day dots on the month grid. */
  dotClass: string;
}

/** Azerbaijani month names, January first (index = month - 1). */
export const CALENDAR_MONTH_NAMES = [
  "Yanvar",
  "Fevral",
  "Mart",
  "Aprel",
  "May",
  "İyun",
  "İyul",
  "Avqust",
  "Sentyabr",
  "Oktyabr",
  "Noyabr",
  "Dekabr",
] as const;

/** Monday-first weekday headers for the month grid. */
export const CALENDAR_WEEKDAYS = ["B.e", "Ç.a", "Ç", "C.a", "C", "Ş", "B"] as const;

/** Single source of truth for calendar event labels, icons and colors. */
export const CALENDAR_EVENT_META: Record<CalendarEventType, CalendarEventTypeMeta> = {
  interview: {
    label: "Müsahibə",
    icon: CalendarClock,
    chipClass: "bg-status-interview/10 text-status-interview ring-status-interview/25",
    dotClass: "bg-status-interview",
  },
  deadline: {
    label: "Son tarix",
    icon: AlarmClock,
    chipClass: "bg-status-rejected/10 text-status-rejected ring-status-rejected/25",
    dotClass: "bg-status-rejected",
  },
  "follow-up": {
    label: "Təkrar yaz",
    icon: MessageCircle,
    chipClass: "bg-status-replied/10 text-status-replied ring-status-replied/25",
    dotClass: "bg-status-replied",
  },
  task: {
    label: "Tapşırıq",
    icon: ListTodo,
    chipClass: "bg-status-applied/10 text-status-applied ring-status-applied/25",
    dotClass: "bg-status-applied",
  },
};
