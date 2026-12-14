import { Bookmark, CalendarCheck, Reply, Send, Trophy, XCircle } from "lucide-react";

import type { PipelineStatus, PipelineStatusId } from "@/shared/types/pipeline";

/** Single source of truth for pipeline labels, icons and colors. */
export const PIPELINE_STATUSES: PipelineStatus[] = [
  {
    id: "saved",
    label: "Saxlanılıb",
    description: "Bəyəndiyin, hələ müraciət etmədiyin vakansiyalar",
    icon: Bookmark,
    dotClass: "bg-status-saved",
    chipClass: "bg-status-saved/10 text-status-saved ring-status-saved/25",
    accentClass: "bg-status-saved",
  },
  {
    id: "applied",
    label: "Müraciət edilib",
    description: "CV göndərilib, cavab gözlənilir",
    icon: Send,
    dotClass: "bg-status-applied",
    chipClass: "bg-status-applied/10 text-status-applied ring-status-applied/25",
    accentClass: "bg-status-applied",
  },
  {
    id: "replied",
    label: "Cavab verilib",
    description: "Şirkət əlaqə saxlayıb",
    icon: Reply,
    dotClass: "bg-status-replied",
    chipClass: "bg-status-replied/10 text-status-replied ring-status-replied/25",
    accentClass: "bg-status-replied",
  },
  {
    id: "interview",
    label: "Müsahibə",
    description: "Müsahibə mərhələsində",
    icon: CalendarCheck,
    dotClass: "bg-status-interview",
    chipClass:
      "bg-status-interview/10 text-status-interview ring-status-interview/25",
    accentClass: "bg-status-interview",
  },
  {
    id: "offer",
    label: "Təklif",
    description: "İş təklifi alınıb",
    icon: Trophy,
    dotClass: "bg-status-offer",
    chipClass: "bg-status-offer/10 text-status-offer ring-status-offer/25",
    accentClass: "bg-status-offer",
  },
  {
    id: "rejected",
    label: "Rədd edilib",
    description: "Proses bağlanıb",
    icon: XCircle,
    dotClass: "bg-status-rejected",
    chipClass: "bg-status-rejected/10 text-status-rejected ring-status-rejected/25",
    accentClass: "bg-status-rejected",
  },
];

export const PIPELINE_STATUS_MAP = Object.fromEntries(
  PIPELINE_STATUSES.map((status) => [status.id, status]),
) as Record<PipelineStatusId, PipelineStatus>;
