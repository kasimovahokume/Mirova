import type { WorkMode } from "@/shared/types/application";
import type { SourceId } from "@/shared/types/pipeline";

export interface AnalyzedPosting {
  company: string;
  role: string;
  workMode: WorkMode;
  source: SourceId;
  salaryMin?: string;
  salaryMax?: string;
  matchScore: number;
  keywords: string[];
  jobDescription: string;
}

const SKILL_KEYWORDS: { label: string; pattern: RegExp }[] = [
  { label: "React", pattern: /\breact\b/i },
  { label: "TypeScript", pattern: /typescript|\bts\b/i },
  { label: "Next.js", pattern: /next\.?js/i },
  { label: "JavaScript", pattern: /javascript|\bjs\b/i },
  { label: "Tailwind CSS", pattern: /tailwind/i },
  { label: "Node.js", pattern: /node\.?js/i },
  { label: "HTML/CSS", pattern: /html|\bcss\b/i },
  { label: "REST API", pattern: /rest|api/i },
  { label: "Git", pattern: /\bgit\b/i },
  { label: "Testing", pattern: /test|jest|vitest|playwright/i },
];

/** Reads "Label: value" lines such as "Şirkət: Lumenor". */
function labeledValue(text: string, labels: string[]): string | undefined {
  for (const line of text.split(/\r?\n/)) {
    const match = line.match(/^\s*([^:]{1,30}):\s*(.+)$/);
    if (!match) continue;
    const key = match[1].trim().toLocaleLowerCase("az");
    if (labels.includes(key)) return match[2].trim().slice(0, 80);
  }
  return undefined;
}

function detectWorkMode(text: string): WorkMode {
  if (/uzaqdan|remote|distantly/i.test(text)) return "remote";
  if (/hibrid|hybrid/i.test(text)) return "hybrid";
  return "onsite";
}

function detectSource(text: string): SourceId {
  if (/referal|referral|tövsiyə/i.test(text)) return "referral";
  if (/linkedin|instagram|facebook|telegram/i.test(text)) return "social";
  if (/şirkətin saytı|company website/i.test(text)) return "company-site";
  return "career-site";
}

function toAmount(raw: string): number | undefined {
  const value = Number(raw.replace(/[\s.,]/g, ""));
  if (!Number.isFinite(value) || value < 300 || value > 20000) return undefined;
  return value;
}

/** Looks for "3 000 – 4 000 ₼" style ranges; falls back to no salary. */
function detectSalary(text: string): { salaryMin?: string; salaryMax?: string } {
  const match = text.match(/(\d[\d\s.,]*)(?:\s*[-–—]\s*(\d[\d\s.,]*))?\s*(?:₼|azn|manat|\$|usd|eur)/i);
  if (!match) return {};

  const min = toAmount(match[1]);
  const max = match[2] ? toAmount(match[2]) : undefined;
  if (min === undefined) return {};

  return {
    salaryMin: String(min),
    salaryMax: max !== undefined && max >= min ? String(max) : undefined,
  };
}

function detectRole(text: string): string {
  const labeled = labeledValue(text, ["vəzifə", "position", "role", "title"]);
  if (labeled) return labeled;

  const firstLine = text.split(/\r?\n/).find((line) => line.trim().length > 0)?.trim() ?? "";
  if (firstLine.length >= 3 && firstLine.length <= 60 && !firstLine.endsWith(":")) return firstLine;

  return "Frontend tərtibatçı";
}

/**
 * Fake "AI" parser for the demo: keyword checks on the pasted posting only.
 * Deterministic — the same text always yields the same result.
 */
export function analyzeJobPosting(text: string): AnalyzedPosting {
  const keywords = SKILL_KEYWORDS.filter((keyword) => keyword.pattern.test(text)).map(
    (keyword) => keyword.label,
  );
  const workMode = detectWorkMode(text);
  const salary = detectSalary(text);
  const matchScore = Math.max(
    55,
    Math.min(96, 58 + keywords.length * 5 + (text.trim().length > 200 ? 3 : 0)),
  );

  return {
    company: labeledValue(text, ["şirkət", "company", "employer"]) ?? "Yeni şirkət",
    role: detectRole(text),
    workMode,
    source: detectSource(text),
    ...salary,
    matchScore,
    keywords,
    jobDescription: text.trim(),
  };
}
