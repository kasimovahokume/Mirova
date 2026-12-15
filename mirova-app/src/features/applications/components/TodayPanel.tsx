import { CalendarClock, MessageCircle } from "lucide-react";

import { LetterAvatar } from "@/shared/components/common/LetterAvatar";
import { MOCK_TODAY } from "@/shared/constants/app";
import { CALENDAR_EVENT_META } from "@/shared/constants/calendar";
import { cn } from "@/shared/utils/cn";
import { daysBetween, formatLongDate } from "@/shared/utils/date";
import type { CalendarEvent } from "@/shared/types/calendar";
import type { Application } from "@/features/applications/types";

interface TodayPanelProps {
  events: CalendarEvent[];
  followUps: Application[];
}

/** Right-hand panel: today's events (from MOCK_TODAY) + stale follow-ups. */
export function TodayPanel({ events, followUps }: TodayPanelProps) {
  const todayEvents = events
    .filter((event) => event.date === MOCK_TODAY)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));

  return (
    <aside aria-label="Bu günün işləri" className="space-y-4 lg:sticky lg:top-20">
      <section className="rounded-2xl bg-card p-5 ring-1 ring-border/70">
        <header className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold tracking-tight">Bu günün işləri</h2>
            <p className="mt-0.5 text-xs text-muted-foreground">{formatLongDate(MOCK_TODAY)}</p>
          </div>
          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary tabular-nums">
            {todayEvents.length}
          </span>
        </header>

        <div className="mt-4 space-y-2.5">
          {todayEvents.length > 0 ? (
            todayEvents.map((event) => {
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
                      </p>
                    </div>
                  </div>
                </article>
              );
            })
          ) : (
            <p className="rounded-xl border border-dashed border-border px-3 py-5 text-center text-xs text-muted-foreground">
              Bu gün üçün planlaşdırılmış iş yoxdur
            </p>
          )}
        </div>
      </section>

      <section className="rounded-2xl bg-card p-5 ring-1 ring-border/70">
        <header className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold tracking-tight">Təkrar yaz</h2>
            <p className="mt-0.5 text-xs text-muted-foreground">
              7+ gündür cavab gözləyən müraciətlər
            </p>
          </div>
          <span className="rounded-full bg-status-interview/10 px-2 py-0.5 text-xs font-medium text-status-interview tabular-nums">
            {followUps.length}
          </span>
        </header>

        <div className="mt-4 space-y-2.5">
          {followUps.length > 0 ? (
            followUps.map((application) => (
              <article
                key={application.id}
                className="flex items-start gap-2.5 rounded-xl bg-muted/50 p-3 ring-1 ring-border/60"
              >
                <LetterAvatar name={application.company} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{application.company}</p>
                  <p className="truncate text-xs text-muted-foreground">{application.role}</p>
                  <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-status-interview">
                    <MessageCircle className="size-3.5 shrink-0" aria-hidden="true" />
                    {daysBetween(application.appliedAt, MOCK_TODAY)} gündür cavab yoxdur
                  </p>
                </div>
              </article>
            ))
          ) : (
            <p className="rounded-xl border border-dashed border-border px-3 py-5 text-center text-xs text-muted-foreground">
              Təkrar yazılacaq müraciət yoxdur
            </p>
          )}
        </div>
      </section>
    </aside>
  );
}
