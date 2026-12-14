import type { Metadata } from "next";

import { StatsView } from "@/views/stats";

export const metadata: Metadata = { title: "Statistika" };

export default function Page() {
  return <StatsView />;
}
