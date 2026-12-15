import type { ProfileFieldError, ProfileValues } from "@/features/settings/types";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const NAME_MIN_LENGTH = 2;
export const MAX_SKILLS = 20;

/** Hand-written profile validation: name required (>= 2 chars), email format, role chosen. */
export function validateProfile(values: ProfileValues): ProfileFieldError[] {
  const errors: ProfileFieldError[] = [];
  const name = values.name.trim();

  if (!name) errors.push({ field: "name", message: "Adı daxil et" });
  else if (name.length < NAME_MIN_LENGTH) {
    errors.push({ field: "name", message: `Ad ən azı ${NAME_MIN_LENGTH} simvol olmalıdır` });
  }

  const email = values.email.trim();
  if (!email) errors.push({ field: "email", message: "E-poçt ünvanını daxil et" });
  else if (!EMAIL_PATTERN.test(email)) {
    errors.push({ field: "email", message: "Düzgün e-poçt ünvanı daxil et" });
  }

  if (!values.roleId) errors.push({ field: "role", message: "Rol seç" });

  return errors;
}

export function profileError(
  errors: ProfileFieldError[],
  field: ProfileFieldError["field"],
): string | undefined {
  return errors.find((error) => error.field === field)?.message;
}

/** Returns an error for a new skill, or null when it may be added (empty input is ignored by the caller). */
export function validateNewSkill(skill: string, existing: string[]): string | null {
  const trimmed = skill.trim();
  if (!trimmed) return null;
  if (existing.length >= MAX_SKILLS) return `Maksimum ${MAX_SKILLS} bacarıq əlavə etmək olar`;
  if (existing.some((item) => item.toLowerCase() === trimmed.toLowerCase())) {
    return "Bu bacarıq artıq əlavə olunub";
  }

  return null;
}
