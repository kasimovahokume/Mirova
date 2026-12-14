import type { Metadata } from "next";

import { SettingsView } from "@/views/settings";

export const metadata: Metadata = { title: "Parametrlər" };

export default function Page() {
  return <SettingsView />;
}
