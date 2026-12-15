"use client";

import { usePathname } from "next/navigation";

import { AuthShell } from "@/shared/components/layout/AuthShell";
import { ROUTES } from "@/shared/constants/routes";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return <AuthShell wide={pathname === ROUTES.onboarding}>{children}</AuthShell>;
}
