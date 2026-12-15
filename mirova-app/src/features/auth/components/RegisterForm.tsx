"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { UserPlus } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/shared/components/ui/button";
import { ROUTES } from "@/shared/constants/routes";
import { AuthField } from "@/features/auth/components/AuthField";
import { fieldError, validateRegister } from "@/features/auth/validation";
import type { AuthFieldError, RegisterValues } from "@/features/auth/types";

/** Mock registration form — validates locally and redirects to the demo board. */
export function RegisterForm() {
  const router = useRouter();
  const [values, setValues] = useState<RegisterValues>({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState<AuthFieldError[]>([]);

  function update<K extends keyof RegisterValues>(field: K, value: RegisterValues[K]) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => current.filter((error) => error.field !== field));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateRegister(values);
    setErrors(nextErrors);
    if (nextErrors.length > 0) return;

    toast.success("Hesabın yaradıldı! Demo lövhəyə yönləndirilirsən.");
    router.push(ROUTES.board);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
      <AuthField
        label="Ad, soyad"
        name="name"
        value={values.name}
        onChange={(value) => update("name", value)}
        error={fieldError(errors, "name")}
        placeholder="Aysel Quliyeva"
        autoComplete="name"
      />
      <AuthField
        label="E-poçt"
        name="email"
        type="email"
        value={values.email}
        onChange={(value) => update("email", value)}
        error={fieldError(errors, "email")}
        placeholder="aysel@example.com"
        autoComplete="email"
      />
      <AuthField
        label="Şifrə"
        name="password"
        type="password"
        value={values.password}
        onChange={(value) => update("password", value)}
        error={fieldError(errors, "password")}
        hint="Ən azı 6 simvol olmalıdır"
        placeholder="Şifrə yarat"
        autoComplete="new-password"
      />
      <Button type="submit" size="lg" className="w-full">
        <UserPlus aria-hidden="true" />
        Hesab yarat
      </Button>
    </form>
  );
}
