import { MOCK_TODAY } from "@/shared/constants/app";
import type { Application, ApplicationFormValues } from "@/features/applications/types";

export interface ApplicationFormErrors {
  company?: string;
  role?: string;
  jobLink?: string;
  salaryMin?: string;
  salaryMax?: string;
}

export const EMPTY_APPLICATION_FORM: ApplicationFormValues = {
  company: "",
  role: "",
  jobLink: "",
  salaryMin: "",
  salaryMax: "",
  source: "career-site",
  workMode: "hybrid",
  notes: "",
};

const URL_PATTERN = /^(https?:\/\/)?[\w-]+(\.[\w-]+)+([/?#][^\s]*)?$/i;
const DIGITS_PATTERN = /^\d+$/;

/** Returns null for empty input, NaN for invalid input, otherwise the amount. */
function parseAmount(raw: string): number | null {
  const cleaned = raw.replace(/[\s.,]/g, "");
  if (!cleaned) return null;
  return DIGITS_PATTERN.test(cleaned) ? Number(cleaned) : Number.NaN;
}

export function validateApplicationForm(values: ApplicationFormValues): ApplicationFormErrors {
  const errors: ApplicationFormErrors = {};

  if (!values.company.trim()) errors.company = "Şirkət adını daxil et";
  if (!values.role.trim()) errors.role = "Vəzifəni daxil et";
  if (values.jobLink.trim() && !URL_PATTERN.test(values.jobLink.trim())) {
    errors.jobLink = "Düzgün link daxil et (məs. https://example.com)";
  }

  const min = parseAmount(values.salaryMin);
  const max = parseAmount(values.salaryMax);
  if (min !== null && Number.isNaN(min)) errors.salaryMin = "Yalnız rəqəm daxil et";
  if (max !== null && Number.isNaN(max)) errors.salaryMax = "Yalnız rəqəm daxil et";
  if (min !== null && max !== null && !Number.isNaN(min) && !Number.isNaN(max) && min > max) {
    errors.salaryMax = "Maksimum minimumdan az ola bilməz";
  }

  return errors;
}

export function hasFormErrors(errors: ApplicationFormErrors): boolean {
  return Object.values(errors).some(Boolean);
}

function formatAmount(value: number): string {
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

function formatSalary(minRaw: string, maxRaw: string): string | undefined {
  const min = parseAmount(minRaw);
  const max = parseAmount(maxRaw);
  const minValue = min !== null && !Number.isNaN(min) ? min : null;
  const maxValue = max !== null && !Number.isNaN(max) ? max : null;

  if (minValue !== null && maxValue !== null) {
    return `${formatAmount(minValue)} – ${formatAmount(maxValue)} ₼`;
  }
  const single = minValue ?? maxValue;
  return single === null ? undefined : `${formatAmount(single)} ₼`;
}

/** Next free "app-NN" id based on the current list. */
export function nextApplicationId(applications: Application[]): string {
  const highest = applications.reduce((current, item) => {
    const numeric = Number(item.id.replace(/\D/g, ""));
    return Number.isFinite(numeric) && numeric > current ? numeric : current;
  }, 0);

  return `app-${String(highest + 1).padStart(2, "0")}`;
}

/** Builds a new "applied" application from the form values (all dates use MOCK_TODAY). */
export function buildApplication(
  values: ApplicationFormValues,
  existing: Application[],
): Application {
  const id = nextApplicationId(existing);

  return {
    id,
    company: values.company.trim(),
    role: values.role.trim(),
    location: values.workMode === "remote" ? "Uzaqdan" : "Bakı, Azərbaycan",
    workMode: values.workMode,
    employmentType: "full-time",
    status: "applied",
    source: values.source,
    salary: formatSalary(values.salaryMin, values.salaryMax),
    appliedAt: MOCK_TODAY,
    updatedAt: MOCK_TODAY,
    matchScore: values.matchScore,
    notes: values.notes.trim() || undefined,
    jobLink: values.jobLink.trim() || undefined,
    jobDescription: values.jobDescription,
    contacts: [],
    timeline: [{ id: `${id}-tl-1`, date: MOCK_TODAY, title: "Müraciət edildi" }],
  };
}
