import { PIPELINE_STATUS_MAP } from "@/shared/constants/pipeline";
import { APPLICATION_SOURCES } from "@/shared/constants/sources";
import type { SourceId } from "@/shared/types/pipeline";
import type { CsvApplication } from "@/features/settings/types";

export const CSV_FILENAME = "mirova-muracietler.csv";

const UTF8_BOM = "\uFEFF";
const LINE_BREAK = "\r\n";

const CSV_HEADERS = [
  "Şirkət",
  "Vəzifə",
  "Status",
  "Mənbə",
  "Müraciət tarixi",
  "Uyğunluq xalı",
  "Yer",
  "Maaş",
  "Qeydlər",
];

const SOURCE_LABEL_MAP = Object.fromEntries(
  APPLICATION_SOURCES.map((source) => [source.id, source.label]),
) as Record<SourceId, string>;

/** Wraps every field in quotes and doubles inner quotes (RFC 4180 style). */
function escapeField(value: string): string {
  return `"${value.replace(/"/g, '""')}"`;
}

/** Builds CSV text with a UTF-8 BOM and CRLF endings so Excel keeps Azerbaijani letters. */
export function buildApplicationsCsv(applications: CsvApplication[]): string {
  const rows = applications.map((application) =>
    [
      application.company,
      application.role,
      PIPELINE_STATUS_MAP[application.status].label,
      SOURCE_LABEL_MAP[application.source] ?? application.source,
      application.appliedAt,
      application.matchScore !== undefined ? String(application.matchScore) : "",
      application.location,
      application.salary ?? "",
      application.notes ?? "",
    ]
      .map(escapeField)
      .join(","),
  );

  const headerRow = CSV_HEADERS.map(escapeField).join(",");

  return `${UTF8_BOM}${[headerRow, ...rows].join(LINE_BREAK)}${LINE_BREAK}`;
}
