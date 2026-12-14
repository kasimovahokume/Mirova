import { BarChart3, CalendarDays, LayoutDashboard, Settings2 } from "lucide-react";

import { ROUTES } from "@/shared/constants/routes";
import type { NavSection } from "@/shared/types/navigation";

export const MAIN_NAV: NavSection[] = [
  {
    id: "workspace",
    label: "İş sahəsi",
    items: [
      { href: ROUTES.board, label: "Lövhə", icon: LayoutDashboard },
      { href: ROUTES.calendar, label: "Təqvim", icon: CalendarDays },
      { href: ROUTES.stats, label: "Statistika", icon: BarChart3 },
    ],
  },
  {
    id: "account",
    label: "Hesab",
    items: [{ href: ROUTES.settings, label: "Parametrlər", icon: Settings2 }],
  },
];
