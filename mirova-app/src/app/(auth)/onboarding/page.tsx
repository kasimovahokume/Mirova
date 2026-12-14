import type { Metadata } from "next";

import { OnboardingView } from "@/views/onboarding";

export const metadata: Metadata = { title: "Onboarding" };

export default function Page() {
  return <OnboardingView />;
}
