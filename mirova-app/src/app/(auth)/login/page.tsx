import type { Metadata } from "next";

import { LoginView } from "@/views/login";

export const metadata: Metadata = { title: "Daxil ol" };

export default function Page() {
  return <LoginView />;
}
