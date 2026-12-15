import { cn } from "@/shared/utils/cn";
import { formatLongDate } from "@/shared/utils/date";
import type { TimelineEntry } from "@/features/applications/types";

interface TimelineTabProps {
  timeline: TimelineEntry[];
}

/** "Zaman xətti" tab: vertical list of entries, newest first. */
export function TimelineTab({ timeline }: TimelineTabProps) {
  if (timeline.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-border px-3 py-8 text-center text-xs text-muted-foreground">
        Zaman xətti hələ boşdur
      </p>
    );
  }

  const sorted = [...timeline].reverse().sort((a, b) => b.date.localeCompare(a.date));

  return (
    <ol className="space-y-4">
      {sorted.map((entry, index) => (
        <li key={entry.id} className="flex gap-3">
          <div className="flex flex-col items-center">
            <span
              aria-hidden="true"
              className={cn(
                "mt-1.5 size-2.5 shrink-0 rounded-full",
                index === 0 ? "bg-primary" : "bg-border",
              )}
            />
            {index < sorted.length - 1 ? (
              <span aria-hidden="true" className="mt-1 w-px flex-1 bg-border" />
            ) : null}
          </div>
          <div className="min-w-0 flex-1 pb-1">
            <p className="text-xs text-muted-foreground tabular-nums">
              {formatLongDate(entry.date)}
            </p>
            <p className="mt-0.5 text-sm font-medium">{entry.title}</p>
            {entry.description ? (
              <p className="mt-0.5 text-xs text-muted-foreground text-pretty">
                {entry.description}
              </p>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
