import type { LucideIcon } from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  /** Optional count shown on the right side of the item. */
  count?: number;
}

export interface NavSection {
  id: string;
  label: string;
  items: NavItem[];
}
