export type CalendarEventType = "interview" | "deadline" | "follow-up" | "task";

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
