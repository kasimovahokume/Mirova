import { MOCK_TODAY } from "@/shared/constants/app";
import { APPLICATION_SOURCES } from "@/shared/constants/sources";
import type { PipelineStatusId, SourceId } from "@/shared/types/pipeline";
import { daysBetween, formatShortDate } from "@/shared/utils/date";
import type { FunnelStage, FunnelStageId, ResponseSummary, SourceShareItem, StatsApplication, StatsMetrics, StatsPeriod } from "@/features/stats/types";

export const PERIOD_OPTIONS: { id: StatsPeriod; label: string }[] = [
  { id: "30d", label: "Son 30 gün" },
  { id: "3m", label: "Son 3 ay" },
  { id: "all", label: "Hamısı" },
];

const PERIOD_DAYS: Record<Exclude<StatsPeriod, "all">, number> = { "30d": 30, "3m": 90 };

/** Statuses past "applied" (replied, interview, offer, rejected) mean the company responded. */
const RESPONSE_STATUSES: PipelineStatusId[] = ["replied", "interview", "offer", "rejected"];
const INTERVIEW_STATUSES: PipelineStatusId[] = ["interview", "offer"];
const OFFER_STATUSES: PipelineStatusId[] = ["offer"];

/** Submitted = actually sent (status !== "saved"); saved vacancies are never counted as applications. */
function isSubmitted(application: StatsApplication): boolean {
  return application.status !== "saved";
}

function isResponded(application: StatsApplication): boolean {
  return RESPONSE_STATUSES.includes(application.status);
}

function round1(value: number): number {
  return Math.round(value * 10) / 10;
}

/** Formats days with an Azerbaijani decimal comma, e.g. 9.857 → "9,9". */
export function formatDays(value: number): string {
  return value.toFixed(1).replace(".", ",");
}

/** Keeps applications submitted within the last N days of MOCK_TODAY; "all" keeps everything. */
export function filterByPeriod(applications: StatsApplication[], period: StatsPeriod): StatsApplication[] {
  if (period === "all") return applications;
  const maxDays = PERIOD_DAYS[period];
  return applications.filter((application) => {
    const age = daysBetween(application.appliedAt, MOCK_TODAY);
    return age >= 0 && age <= maxDays;
  });
}

/**
 * Metric definitions (submitted applications in the selected period):
 * - Müraciət: every sent application (status !== "saved").
 * - Cavab: any status except "saved"/"applied" (replied, interview, offer, rejected).
 * - Müsahibə: reached interview or offer.
 * - Təklif: status is offer.
 */
export function buildMetrics(applications: StatsApplication[]): StatsMetrics {
  const submitted = applications.filter(isSubmitted);

  return {
    applications: submitted.length,
    responses: submitted.filter(isResponded).length,
    interviews: submitted.filter((item) => INTERVIEW_STATUSES.includes(item.status)).length,
    offers: submitted.filter((item) => OFFER_STATUSES.includes(item.status)).length,
  };
}

/** Funnel stages with share of the previous stage and bar width relative to the first stage. */
export function buildFunnel(metrics: StatsMetrics): FunnelStage[] {
  const stages: { id: FunnelStageId; label: string; value: number }[] = [
    { id: "applications", label: "Müraciət", value: metrics.applications },
    { id: "responses", label: "Cavab", value: metrics.responses },
    { id: "interviews", label: "Müsahibə", value: metrics.interviews },
    { id: "offers", label: "Təklif", value: metrics.offers },
  ];
  const total = stages[0].value;

  return stages.map((stage, index) => {
    const previous = index === 0 ? null : stages[index - 1].value;

    return {
      id: stage.id,
      label: stage.label,
      value: stage.value,
      previousPercent:
        previous === null ? null : previous > 0 ? Math.round((stage.value / previous) * 100) : 0,
      widthPercent: total > 0 ? Math.round((stage.value / total) * 100) : 0,
    };
  });
}

/** Submitted applications per source, largest first; empty list when there is nothing to show. */
export function buildSourceShare(applications: StatsApplication[]): SourceShareItem[] {
  const submitted = applications.filter(isSubmitted);
  if (submitted.length === 0) return [];

  const counts = new Map<SourceId, number>();
  for (const application of submitted) {
    counts.set(application.source, (counts.get(application.source) ?? 0) + 1);
  }

  return APPLICATION_SOURCES.filter((source) => (counts.get(source.id) ?? 0) > 0)
    .map((source) => {
      const value = counts.get(source.id) ?? 0;
      return {
        id: source.id,
        label: source.label,
        value,
        percent: Math.round((value / submitted.length) * 100),
      };
    })
    .sort((a, b) => b.value - a.value);
}

/** Days from appliedAt to the first timeline entry after it; falls back to updatedAt for responded apps. */
function responseDays(application: StatsApplication): number | null {
  const laterDates = application.timeline
    .map((entry) => entry.date)
    .filter((date) => date > application.appliedAt)
    .sort();
  const responseDate = laterDates[0] ?? (isResponded(application) ? application.updatedAt : null);
  if (!responseDate || responseDate <= application.appliedAt) return null;

  return daysBetween(application.appliedAt, responseDate);
}

/** Response days per responded application ordered by appliedAt, plus average and recent-vs-earlier trend. */
export function buildResponseSeries(applications: StatsApplication[]): ResponseSummary {
  const points = applications
    .filter(isSubmitted)
    .map((application) => ({ application, days: responseDays(application) }))
    .filter((item): item is { application: StatsApplication; days: number } => item.days !== null)
    .sort((a, b) => a.application.appliedAt.localeCompare(b.application.appliedAt))
    .map((item) => ({
      id: item.application.id,
      label: formatShortDate(item.application.appliedAt),
      days: item.days,
    }));

  if (points.length === 0) return { averageDays: null, trendDays: null, points: [] };

  const average = (list: typeof points) => list.reduce((sum, point) => sum + point.days, 0) / list.length;
  const half = Math.floor(points.length / 2);
  const trendDays =
    half > 0
      ? round1(average(points.slice(0, half)) - average(points.slice(points.length - half)))
      : null;

  return { averageDays: round1(average(points)), trendDays, points };
}
