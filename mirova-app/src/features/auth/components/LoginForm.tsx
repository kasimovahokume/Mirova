"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogIn } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/shared/components/ui/button";
import { ROUTES } from "@/shared/constants/routes";
import { AuthField } from "@/features/auth/components/AuthField";
import { fieldError, validateLogin } from "@/features/auth/validation";
import type { AuthFieldError, LoginValues } from "@/features/auth/types";

/** Mock login form — validates locally and redirects to the demo board. */
export function LoginForm() {
  const router = useRouter();
  const [values, setValues] = useState<LoginValues>({ email: "", password: "" });
  const [errors, setErrors] = useState<AuthFieldError[]>([]);

  function update<K extends keyof LoginValues>(field: K, value: LoginValues[K]) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => current.filter((error) => error.field !== field));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateLogin(values);
    setErrors(nextErrors);
    if (nextErrors.length > 0) return;

    toast.success("Xoş gəldin! Demo lövhəyə yönləndirilirsən.");
    router.push(ROUTES.board);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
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
        placeholder="Ən azı 6 simvol"
        autoComplete="current-password"
      />
      <Button type="submit" size="lg" className="w-full">
        <LogIn aria-hidden="true" />
        Daxil ol
      </Button>
    </form>
  );
}
