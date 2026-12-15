"use client";

import { useEffect, useState } from "react";
import { Save } from "lucide-react";

import { Button } from "@/shared/components/ui/button";
import { DialogClose } from "@/shared/components/ui/dialog";
import { Input } from "@/shared/components/ui/input";
import { Select } from "@/shared/components/ui/select";
import { Textarea } from "@/shared/components/ui/textarea";
import { WORK_MODES, WORK_MODE_LABELS } from "@/shared/constants/application-meta";
import { APPLICATION_SOURCES } from "@/shared/constants/sources";
import type { WorkMode } from "@/shared/types/application";
import type { SourceId } from "@/shared/types/pipeline";
import { FormField } from "@/features/applications/components/FormField";
import { SalaryFields } from "@/features/applications/components/SalaryFields";
import {
  EMPTY_APPLICATION_FORM,
  hasFormErrors,
  validateApplicationForm,
  type ApplicationFormErrors,
} from "@/features/applications/application-form";
import type { ApplicationFormValues } from "@/features/applications/types";

interface ApplicationFormProps {
  prefill: Partial<ApplicationFormValues> | null;
  onSubmit: (values: ApplicationFormValues) => void;
}

/** "Əl ilə" tab: manual application form with inline validation. */
export function ApplicationForm({ prefill, onSubmit }: ApplicationFormProps) {
  const [values, setValues] = useState<ApplicationFormValues>(EMPTY_APPLICATION_FORM);
  const [errors, setErrors] = useState<ApplicationFormErrors>({});

  useEffect(() => {
    if (!prefill) return;
    setValues((current) => ({ ...current, ...prefill }));
    setErrors({});
  }, [prefill]);

  function update<K extends keyof ApplicationFormValues>(field: K, value: ApplicationFormValues[K]) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateApplicationForm(values);
    setErrors(nextErrors);
    if (hasFormErrors(nextErrors)) return;
    onSubmit(values);
  }

  const errorProps = (field: keyof ApplicationFormErrors, id: string) => ({
    "aria-invalid": Boolean(errors[field]),
    "aria-describedby": errors[field] ? `${id}-error` : undefined,
  });

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {typeof values.matchScore === "number" ? (
        <p className="rounded-xl bg-primary/8 px-3 py-2 text-xs text-primary ring-1 ring-primary/20">
          AI analizi nümunədir (demo) · Uyğunluq balı:{" "}
          <span className="font-semibold tabular-nums">{values.matchScore}%</span>
        </p>
      ) : null}

      <FormField label="Şirkət" htmlFor="app-company" required error={errors.company}>
        <Input id="app-company" value={values.company} placeholder="Lumenor"
          onChange={(event) => update("company", event.target.value)}
          {...errorProps("company", "app-company")} />
      </FormField>

      <FormField label="Vəzifə" htmlFor="app-role" required error={errors.role}>
        <Input id="app-role" value={values.role} placeholder="Frontend tərtibatçı"
          onChange={(event) => update("role", event.target.value)}
          {...errorProps("role", "app-role")} />
      </FormField>

      <FormField label="Vakansiya linki" htmlFor="app-jobLink" error={errors.jobLink}>
        <Input id="app-jobLink" type="url" inputMode="url" value={values.jobLink}
          placeholder="https://example.com/vacancy"
          onChange={(event) => update("jobLink", event.target.value)}
          {...errorProps("jobLink", "app-jobLink")} />
      </FormField>

      <SalaryFields min={values.salaryMin} max={values.salaryMax} errors={errors}
        onChange={(field, value) => update(field, value)} />

      <div className="grid gap-3 sm:grid-cols-2">
        <FormField label="Mənbə" htmlFor="app-source">
          <Select id="app-source" value={values.source}
            onChange={(event) => update("source", event.target.value as SourceId)}>
            {APPLICATION_SOURCES.map((source) => (
              <option key={source.id} value={source.id}>{source.label}</option>
            ))}
          </Select>
        </FormField>
        <FormField label="İş rejimi" htmlFor="app-workMode">
          <Select id="app-workMode" value={values.workMode}
            onChange={(event) => update("workMode", event.target.value as WorkMode)}>
            {WORK_MODES.map((mode) => (
              <option key={mode} value={mode}>{WORK_MODE_LABELS[mode]}</option>
            ))}
          </Select>
        </FormField>
      </div>

      <FormField label="Qeydlər" htmlFor="app-notes">
        <Textarea id="app-notes" rows={3} value={values.notes}
          placeholder="Əlavə qeydlər (istəyə görə)"
          onChange={(event) => update("notes", event.target.value)} />
      </FormField>

      <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end">
        <DialogClose asChild>
          <Button type="button" variant="outline">Ləğv et</Button>
        </DialogClose>
        <Button type="submit">
          <Save aria-hidden="true" />
          Müraciəti saxla
        </Button>
      </div>
    </form>
  );
}
