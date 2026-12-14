import type { LucideIcon } from "lucide-react";

export interface LandingFeature {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  /** Bento cell size on desktop. */
  span?: "sm" | "md" | "lg";
}

export interface PreviewCardData {
  company: string;
  role: string;
  statusLabel: string;
  toneClass: string;
}
