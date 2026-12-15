import { WORK_MODE_LABELS } from "@/shared/constants/application-meta";
import type { Application } from "@/features/applications/types";

const COMMON_FRONTEND_SKILLS = [
  "React",
  "TypeScript",
  "Next.js",
  "JavaScript",
  "HTML & CSS",
  "Tailwind CSS",
  "Git",
  "REST API",
  "Testing",
  "Node.js",
];

const MAX_MISSING_SKILLS = 4;

function normalize(value: string): string {
  return value.toLocaleLowerCase("az").trim();
}

/** "Bakı · Hibrid" or "Uzaqdan" — shared by cards and the details header. */
export function formatPlace(application: Application): string {
  const isRemote = normalize(application.location) === "uzaqdan";
  if (isRemote) return WORK_MODE_LABELS.remote;

  const city = application.location.split(",")[0].trim();
  return `${city} · ${WORK_MODE_LABELS[application.workMode]}`;
}

/** Stored match score, or a stable fallback derived from the tag count for manual entries. */
export function resolveMatchScore(application: Application): number {
  if (typeof application.matchScore === "number") return application.matchScore;
  return Math.min(82, 52 + (application.tags?.length ?? 0) * 6);
}

/** Deterministic missing skills: fixed common skills minus the application's tags (max 4). */
export function getMissingSkills(application: Application): string[] {
  const tags = (application.tags ?? []).map(normalize);
  return COMMON_FRONTEND_SKILLS.filter((skill) => !tags.includes(normalize(skill))).slice(
    0,
    MAX_MISSING_SKILLS,
  );
}

/** Fake advice line for the tip card in the analysis tab. */
export function getAdviceText(application: Application): string {
  const missing = getMissingSkills(application);

  if (missing.length > 0) {
    return `Bu elan üçün CV-də ${missing[0]} layihələrini vurğula və nəticələri rəqəmlərlə göstər.`;
  }

  return "Bu elan üçün CV-də ən güclü layihələrini vurğula və müsahibəyə hazır suallarla get.";
}
