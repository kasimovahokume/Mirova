export type CalendarEventType = "interview" | "deadline" | "follow-up" | "task";

/** Shared calendar event shape — features read it without importing each other. */
export interface CalendarEvent {
  id: string;
  title: string;
  company?: string;
  type: CalendarEventType;
  /** ISO date (yyyy-MM-dd). */
  date: string;
  startTime: string;
  endTime?: string;
  location?: string;
  applicationId?: string;
}
