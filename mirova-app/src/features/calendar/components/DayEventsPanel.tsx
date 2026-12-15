"use client";

import { CalendarClock, CalendarDays } from "lucide-react";

import { EmptyState } from "@/shared/components/common/EmptyState";
import { CALENDAR_EVENT_META } from "@/shared/constants/calendar";
import { cn } from "@/shared/utils/cn";
import { formatLongDate } from "@/shared/utils/date";
import type { CalendarEvent } from "@/shared/types/calendar";

interface DayEventsPanelProps {
  date: string;
  events: CalendarEvent[];
}

/** Right-hand panel: events of the selected day, styled like the board's TodayPanel. */
export function DayEventsPanel({ date, events }: DayEventsPanelProps) {
  return (
    <aside aria-label="Seçilmiş günün tədbirləri" className="space-y-4 lg:sticky lg:top-20">
      <section className="rounded-2xl bg-card p-5 ring-1 ring-border/70">
        <header className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-primary">Seçilmiş gün</p>
            <h2 className="mt-0.5 text-base font-semibold tracking-tight">
              {formatLongDate(date)}
            </h2>
          </div>
          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary tabular-nums">
            {events.length}
          </span>
        </header>

        <div className="mt-4 space-y-2.5">
          {events.length > 0 ? (
            events.map((event) => {
              const meta = CALENDAR_EVENT_META[event.type];
              const Icon = meta.icon;
              const subtitle = [event.company, event.location].filter(Boolean).join(" · ");

              return (
                <article key={event.id} className="rounded-xl bg-muted/50 p-3 ring-1 ring-border/60">
                  <div className="flex items-start gap-2.5">
                    <span
                      className={cn(
                        "mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg ring-1 ring-inset",
                        meta.chipClass,
                      )}
                    >
                      <Icon className="size-3.5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{event.title}</p>
                      {subtitle ? (
                        <p className="mt-0.5 truncate text-xs text-muted-foreground">{subtitle}</p>
                      ) : null}
                      <p className="mt-1 flex items-center gap-1.5 text-xs font-medium tabular-nums">
                        <CalendarClock className="size-3.5 text-muted-foreground" aria-hidden="true" />
                        {event.startTime}
                        {event.endTime ? ` – ${event.endTime}` : ""}
                        <span className="ml-1 font-normal text-muted-foreground">
                          {meta.label}
                        </span>
                      </p>
                    </div>
                  </div>
                </article>
              );
            })
          ) : (
            <EmptyState
              icon={CalendarDays}
              title="Tədbir yoxdur"
              description="Bu tarix üçün planlaşdırılmış iş yoxdur."
              className="px-4 py-8"
            />
          )}
        </div>
      </section>
    </aside>
  );
}
