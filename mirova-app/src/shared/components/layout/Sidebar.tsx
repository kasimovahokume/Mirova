import { cn } from "@/shared/utils/cn";
import { SidebarContent } from "./SidebarContent";

interface SidebarProps {
  className?: string;
}

export function Sidebar({ className }: SidebarProps) {
  return (
    <aside
      className={cn(
        "sticky top-0 hidden h-dvh w-[17.5rem] shrink-0 flex-col border-r border-sidebar-border bg-sidebar lg:flex",
        className,
      )}
    >
      <SidebarContent />
    </aside>
  );
}
