import type { Application, ApplicationFilters } from "@/features/applications/types";

export const DEFAULT_FILTERS: ApplicationFilters = { query: "", source: "all", status: "all" };

function normalize(value: string): string {
  return value.toLocaleLowerCase("az").trim();
}

/** True when any filter is narrower than the default. */
export function isFilterActive(filters: ApplicationFilters): boolean {
  return filters.query.trim().length > 0 || filters.source !== "all" || filters.status !== "all";
}

/**
 * Pure filter: case-insensitive query over company, role and tags,
 * plus exact source / status matches.
 */
export function filterApplications(
  applications: Application[],
  filters: ApplicationFilters,
): Application[] {
  const query = normalize(filters.query);

  return applications.filter((application) => {
    if (filters.status !== "all" && application.status !== filters.status) return false;
    if (filters.source !== "all" && application.source !== filters.source) return false;
    if (!query) return true;

    return [application.company, application.role, ...(application.tags ?? [])]
      .map(normalize)
      .some((field) => field.includes(query));
  });
}
