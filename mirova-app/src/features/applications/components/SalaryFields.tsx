import { Input } from "@/shared/components/ui/input";
import { FormField } from "@/features/applications/components/FormField";
import type { ApplicationFormErrors } from "@/features/applications/application-form";

interface SalaryFieldsProps {
  min: string;
  max: string;
  errors: ApplicationFormErrors;
  onChange: (field: "salaryMin" | "salaryMax", value: string) => void;
}

/** Optional min/max salary inputs (numeric, min <= max — checked in application-form). */
export function SalaryFields({ min, max, errors, onChange }: SalaryFieldsProps) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <FormField label="Əmək haqqı (min)" htmlFor="app-salaryMin" error={errors.salaryMin}>
        <Input
          id="app-salaryMin"
          inputMode="numeric"
          value={min}
          onChange={(event) => onChange("salaryMin", event.target.value)}
          placeholder="3000"
          aria-invalid={Boolean(errors.salaryMin)}
          aria-describedby={errors.salaryMin ? "app-salaryMin-error" : undefined}
        />
      </FormField>
      <FormField label="Əmək haqqı (maks)" htmlFor="app-salaryMax" error={errors.salaryMax}>
        <Input
          id="app-salaryMax"
          inputMode="numeric"
          value={max}
          onChange={(event) => onChange("salaryMax", event.target.value)}
          placeholder="4000"
          aria-invalid={Boolean(errors.salaryMax)}
          aria-describedby={errors.salaryMax ? "app-salaryMax-error" : undefined}
        />
      </FormField>
    </div>
  );
}
