import { daysBetween } from "@/shared/utils/date";
import type { Application } from "@/features/applications/types";

/** An applied application with no reply for this many days needs a follow-up. */
export const FOLLOW_UP_AFTER_DAYS = 7;

export interface BoardStats {
  /** Still in play: status "applied", "replied" or "interview". */
  active: number;
  /** Currently in the "interview" stage. */
  interviews: number;
  /** Reached the "offer" stage. */
  offers: number;
}

/** Stat cards on /board — always computed from the full mock list, never from filtered results. */
export function getBoardStats(applications: Application[]): BoardStats {
  return {
    active: applications.filter(
      (application) =>
        application.status === "applied" ||
        application.status === "replied" ||
        application.status === "interview",
    ).length,
    interviews: applications.filter((application) => application.status === "interview").length,
    offers: applications.filter((application) => application.status === "offer").length,
  };
}

/** "Təkrar yaz" list: applied applications with no reply for 7+ days, oldest first. */
export function getFollowUps(applications: Application[], todayIso: string): Application[] {
  return applications
    .filter(
      (application) =>
        application.status === "applied" &&
        daysBetween(application.appliedAt, todayIso) >= FOLLOW_UP_AFTER_DAYS,
    )
    .sort((a, b) => a.appliedAt.localeCompare(b.appliedAt));
}
