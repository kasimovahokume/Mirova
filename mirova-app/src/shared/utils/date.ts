const SHORT_MONTHS = [
  "yan",
  "fev",
  "mar",
  "apr",
  "may",
  "iyn",
  "iyl",
  "avq",
  "sen",
  "okt",
  "noy",
  "dek",
] as const;

const LONG_MONTHS = [
  "yanvar",
  "fevral",
  "mart",
  "aprel",
  "may",
  "iyun",
  "iyul",
  "avqust",
  "sentyabr",
  "oktyabr",
  "noyabr",
  "dekabr",
] as const;

const DAY_MS = 86_400_000;

export interface IsoDateParts {
  year: number;
  month: number;
  day: number;
}

/** Pure UTC timestamp for an ISO date (yyyy-MM-dd) — avoids timezone drift. */
function isoToUtcMs(isoDate: string): number {
  const { year, month, day } = parseIsoDate(isoDate);
  return Date.UTC(year, month - 1, day);
}

/** Splits an ISO date (yyyy-MM-dd) into numeric parts (month is 1-12). */
export function parseIsoDate(isoDate: string): IsoDateParts {
  const [year, month, day] = isoDate.split("-").map(Number);
  return { year, month, day };
}

/** Builds an ISO date (yyyy-MM-dd) from numeric parts (month is 1-12). */
export function toIsoDate(year: number, month: number, day: number): string {
  const mm = String(month).padStart(2, "0");
  const dd = String(day).padStart(2, "0");
  return `${year}-${mm}-${dd}`;
}

/** Converts a UTC millisecond timestamp back to an ISO date without Date objects. */
function utcMsToIso(ms: number): string {
  const z = Math.floor(ms / DAY_MS) + 719468;
  const era = Math.floor(z / 146097);
  const doe = z - era * 146097;
  const yoe = Math.floor(
    (doe - Math.floor(doe / 1460) + Math.floor(doe / 36524) - Math.floor(doe / 146096)) / 365,
  );
  const doy = doe - (365 * yoe + Math.floor(yoe / 4) - Math.floor(yoe / 100));
  const mp = Math.floor((5 * doy + 2) / 153);
  const day = doy - Math.floor((153 * mp + 2) / 5) + 1;
  const month = mp + (mp < 10 ? 3 : -9);
  const year = yoe + era * 400 + (month <= 2 ? 1 : 0);
  return toIsoDate(year, month, day);
}

/** Adds whole days to an ISO date (pure UTC math). */
export function addDaysIso(isoDate: string, deltaDays: number): string {
  return utcMsToIso(isoToUtcMs(isoDate) + deltaDays * DAY_MS);
}

/** Monday-first weekday index (0 = Monday … 6 = Sunday). */
export function getWeekdayIndex(isoDate: string): number {
  const dayIndex = Math.floor(isoToUtcMs(isoDate) / DAY_MS);
  return (((dayIndex + 3) % 7) + 7) % 7;
}

/** Number of days in a month (month is 1-12). */
export function getDaysInMonth(year: number, month: number): number {
  return Math.round((Date.UTC(year, month, 1) - Date.UTC(year, month - 1, 1)) / DAY_MS);
}

/** Formats an ISO date (yyyy-MM-dd) as "18 noy" without pulling in a date library. */
export function formatShortDate(isoDate: string): string {
  const [, month, day] = isoDate.split("-");
  const monthLabel = SHORT_MONTHS[Number(month) - 1] ?? "";

  return `${Number(day)} ${monthLabel}`.trim();
}

/** Formats an ISO date (yyyy-MM-dd) as "15 dekabr 2026". */
export function formatLongDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-");
  const monthLabel = LONG_MONTHS[Number(month) - 1] ?? "";

  return `${Number(day)} ${monthLabel} ${year}`.trim();
}

/** Formats an ISO date (yyyy-MM-dd) as "15 dekabr" (day + month, no year). */
export function formatDayMonth(isoDate: string): string {
  const { month, day } = parseIsoDate(isoDate);
  const monthLabel = LONG_MONTHS[month - 1] ?? "";

  return `${day} ${monthLabel}`.trim();
}

/** Whole days between two ISO dates (yyyy-MM-dd); positive when `toIso` is later. */
export function daysBetween(fromIso: string, toIso: string): number {
  return Math.round((isoToUtcMs(toIso) - isoToUtcMs(fromIso)) / DAY_MS);
}
