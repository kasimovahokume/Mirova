import type { Metadata } from "next";

import { CalendarView } from "@/views/calendar";

export const metadata: Metadata = { title: "Təqvim" };

export default function Page() {
  return <CalendarView />;
}
