import { cn } from "@/shared/utils/cn";

interface MatchRingProps {
  score: number;
  size?: "md" | "lg";
}

const SIZE_CLASSES = {
  md: "size-16",
  lg: "size-20",
} as const;

const RADIUS = 34;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

function ringColor(score: number): string {
  if (score >= 80) return "stroke-primary";
  if (score >= 60) return "stroke-status-interview";
  return "stroke-status-rejected";
}

/** Pure SVG ring for the fake match score; the arc animates via a CSS transition. */
export function MatchRing({ score, size = "md" }: MatchRingProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(score)));

  return (
    <div
      role="img"
      aria-label={`Uyğunluq balı: ${clamped}%`}
      className={cn("relative grid shrink-0 place-items-center", SIZE_CLASSES[size])}
    >
      <svg viewBox="0 0 80 80" className="absolute inset-0 size-full -rotate-90" aria-hidden="true">
        <circle cx="40" cy="40" r={RADIUS} fill="none" strokeWidth="7" className="stroke-muted" />
        <circle
          cx="40"
          cy="40"
          r={RADIUS}
          fill="none"
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE * (1 - clamped / 100)}
          className={cn(
            "transition-[stroke-dashoffset] duration-700 ease-out",
            ringColor(clamped),
          )}
        />
      </svg>
      <span className="text-base font-semibold tracking-tight tabular-nums">{clamped}%</span>
    </div>
  );
}
