"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { MAIN_NAV } from "@/shared/constants/navigation";
import { cn } from "@/shared/utils/cn";

interface SidebarNavProps {
  onNavigate?: () => void;
}

export function SidebarNav({ onNavigate }: SidebarNavProps) {
  const pathname = usePathname();

  return (
    <nav aria-label="Əsas naviqasiya" className="flex flex-col gap-6">
      {MAIN_NAV.map((section) => (
        <div key={section.id}>
          <p className="px-3 pb-2 text-[11px] font-medium uppercase tracking-[0.14em] text-sidebar-muted">
            {section.label}
          </p>
          <ul className="space-y-1">
            {section.items.map((item) => {
              const isActive =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              const Icon = item.icon;

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-sidebar-active focus-visible:outline-none",
                      isActive
                        ? "bg-sidebar-accent font-semibold text-sidebar-foreground"
                        : "font-medium text-sidebar-muted hover:bg-white/5 hover:text-sidebar-foreground",
                    )}
                  >
                    {isActive ? (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-sidebar-active"
                      />
                    ) : null}
                    <Icon
                      aria-hidden="true"
                      className={cn(
                        "size-[18px] shrink-0 transition-colors",
                        isActive
                          ? "text-sidebar-active"
                          : "text-sidebar-muted group-hover:text-sidebar-foreground",
                      )}
                    />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
