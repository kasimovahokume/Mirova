import { Building2, Globe, MoreHorizontal, Share2, Users } from "lucide-react";

import type { SourceOption } from "@/shared/types/pipeline";

export const APPLICATION_SOURCES: SourceOption[] = [
  { id: "career-site", label: "Karyera saytı", icon: Globe },
  { id: "company-site", label: "Şirkətin saytı", icon: Building2 },
  { id: "referral", label: "Referal", icon: Users },
  { id: "social", label: "Sosial şəbəkə", icon: Share2 },
  { id: "other", label: "Digər", icon: MoreHorizontal },
];
