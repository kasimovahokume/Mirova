"use client";

import { useState } from "react";
import { Save } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Select } from "@/shared/components/ui/select";
import { SectionCard } from "@/shared/components/common/SectionCard";
import { ONBOARDING_ROLES } from "@/shared/constants/onboarding";
import { CURRENT_USER } from "@/shared/data/current-user";
import { SkillsEditor } from "@/features/settings/components/SkillsEditor";
import { profileError, validateProfile } from "@/features/settings/settings-validation";
import type { ProfileFieldError, ProfileValues } from "@/features/settings/types";

function initialRoleId(): string {
  return ONBOARDING_ROLES.find((role) => role.label === CURRENT_USER.role)?.id ?? "frontend";
}

/**
 * Profile form + skills editor. Edits stay local to this page:
 * the sidebar reads CURRENT_USER directly and is not updated (no shared store yet).
 */
export function ProfileSection() {
  const [values, setValues] = useState<ProfileValues>({
    name: CURRENT_USER.name,
    email: CURRENT_USER.email,
    roleId: initialRoleId(),
  });
  const [skills, setSkills] = useState<string[]>(CURRENT_USER.skills);
  const [errors, setErrors] = useState<ProfileFieldError[]>([]);

  function update(field: keyof ProfileValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateProfile(values);
    setErrors(nextErrors);
    if (nextErrors.length > 0) return;
    toast.success("Profil məlumatları yadda saxlanıldı");
  }

  const nameError = profileError(errors, "name");
  const emailError = profileError(errors, "email");
  const roleError = profileError(errors, "role");

  return (
    <SectionCard title="Profil" description="Şəxsi məlumatlar və bacarıqlar">
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="space-y-1.5">
          <label htmlFor="profile-name" className="block text-sm font-medium text-foreground">
            Ad və soyad
          </label>
          <Input
            id="profile-name"
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            autoComplete="name"
            aria-invalid={Boolean(nameError)}
            aria-describedby={nameError ? "profile-name-error" : undefined}
          />
          {nameError ? (
            <p id="profile-name-error" role="alert" className="text-xs text-destructive">
              {nameError}
            </p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="profile-email" className="block text-sm font-medium text-foreground">
            E-poçt
          </label>
          <Input
            id="profile-email"
            type="email"
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            autoComplete="email"
            aria-invalid={Boolean(emailError)}
            aria-describedby={emailError ? "profile-email-error" : undefined}
          />
          {emailError ? (
            <p id="profile-email-error" role="alert" className="text-xs text-destructive">
              {emailError}
            </p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="profile-role" className="block text-sm font-medium text-foreground">
            Rol
          </label>
          <Select
            id="profile-role"
            value={values.roleId}
            onChange={(event) => update("roleId", event.target.value)}
            aria-invalid={Boolean(roleError)}
            aria-describedby={roleError ? "profile-role-error" : undefined}
          >
            {ONBOARDING_ROLES.map((role) => (
              <option key={role.id} value={role.id}>
                {role.label}
              </option>
            ))}
          </Select>
          {roleError ? (
            <p id="profile-role-error" role="alert" className="text-xs text-destructive">
              {roleError}
            </p>
          ) : null}
        </div>

        <SkillsEditor skills={skills} onChange={setSkills} />

        <Button type="submit">
          <Save className="size-4" aria-hidden="true" />
          Dəyişiklikləri saxla
        </Button>
      </form>
    </SectionCard>
  );
}
