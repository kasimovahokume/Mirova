import type { AuthFieldError, LoginValues, RegisterValues } from "@/features/auth/types";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_PASSWORD_LENGTH = 6;

function validateEmail(value: string): string | null {
  if (!value.trim()) return "E-poçt ünvanını daxil et";
  if (!EMAIL_PATTERN.test(value.trim())) return "Düzgün e-poçt ünvanı daxil et";
  return null;
}

function validatePassword(value: string): string | null {
  if (!value) return "Şifrəni daxil et";
  if (value.length < MIN_PASSWORD_LENGTH) return `Şifrə ən azı ${MIN_PASSWORD_LENGTH} simvol olmalıdır`;
  return null;
}

export function validateLogin(values: LoginValues): AuthFieldError[] {
  const errors: AuthFieldError[] = [];
  const email = validateEmail(values.email);
  const password = validatePassword(values.password);

  if (email) errors.push({ field: "email", message: email });
  if (password) errors.push({ field: "password", message: password });

  return errors;
}

export function validateRegister(values: RegisterValues): AuthFieldError[] {
  const errors: AuthFieldError[] = [];
  const name = values.name.trim();

  if (!name) errors.push({ field: "name", message: "Adını daxil et" });
  else if (name.length < 2) errors.push({ field: "name", message: "Ad ən azı 2 simvol olmalıdır" });

  const email = validateEmail(values.email);
  const password = validatePassword(values.password);

  if (email) errors.push({ field: "email", message: email });
  if (password) errors.push({ field: "password", message: password });

  return errors;
}

export function fieldError(
  errors: AuthFieldError[],
  field: AuthFieldError["field"],
): string | undefined {
  return errors.find((error) => error.field === field)?.message;
}
