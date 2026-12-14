import { APP_NAME } from "@/shared/constants/app";
import { cn } from "@/shared/utils/cn";

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
  tone?: "default" | "inverse";
}

export function Logo({ className, showWordmark = true, tone = "default" }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        aria-hidden="true"
        className="grid size-9 shrink-0 place-items-center rounded-xl bg-linear-to-br from-primary via-primary to-chart-2 text-primary-foreground shadow-sm"
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="none">
          <path
            d="M5.5 17.5v-11l6.5 6 6.5-6v11"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      {showWordmark ? (
        <span
          className={cn(
            "text-[17px] font-semibold tracking-tight",
            tone === "inverse" ? "text-sidebar-foreground" : "text-foreground",
          )}
        >
          {APP_NAME}
        </span>
      ) : null}
    </span>
  );
}
