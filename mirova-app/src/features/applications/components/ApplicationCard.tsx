"use client";

import { memo } from "react";
import { CalendarClock, MapPin, Wallet } from "lucide-react";

import { LetterAvatar } from "@/shared/components/common/LetterAvatar";
import { WORK_MODE_LABELS } from "@/shared/constants/application-meta";
import { cn } from "@/shared/utils/cn";
import { formatShortDate } from "@/shared/utils/date";
import type { Application } from "@/features/applications/types";

interface ApplicationCardProps {
  application: Application;
  className?: string;
}

function ApplicationCardBase({ application, className }: ApplicationCardProps) {
  const { company, role, location, workMode, salary, appliedAt, interview, matchScore } =
    application;
  const isRemote = location.trim().toLowerCase() === "uzaqdan";
  const place = isRemote
    ? WORK_MODE_LABELS.remote
    : `${location.split(",")[0].trim()} · ${WORK_MODE_LABELS[workMode]}`;

  return (
    <article className={cn("rounded-xl bg-card p-3 ring-1 ring-border/70", className)}>
      <div className="flex items-start gap-2.5">
        <LetterAvatar name={company} size="sm" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm leading-tight font-medium">{company}</p>
          <p className="mt-0.5 truncate text-xs text-muted-foreground">{role}</p>
        </div>
        {typeof matchScore === "number" ? (
          <span
            title="Uyğunluq balı"
            className="shrink-0 rounded-full bg-primary/10 px-1.5 py-0.5 text-[11px] font-medium text-primary tabular-nums"
          >
            {matchScore}%
          </span>
        ) : null}
      </div>

      <div className="mt-3 space-y-1.5 text-xs text-muted-foreground">
        <p className="flex items-center gap-1.5">
          <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">{place}</span>
        </p>
        {salary ? (
          <p className="flex items-center gap-1.5">
            <Wallet className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate tabular-nums">{salary}</span>
          </p>
        ) : null}
        {interview ? (
          <p className="flex items-center gap-1.5 font-medium text-status-interview">
            <CalendarClock className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">
              {formatShortDate(interview.date)} · {interview.time}
            </span>
          </p>
        ) : (
          <p className="flex items-center gap-1.5">
            <CalendarClock className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">Müraciət: {formatShortDate(appliedAt)}</span>
          </p>
        )}
      </div>
    </article>
  );
}

/** Memoized board card — keeps re-renders local when drag state moves in step 3C. */
export const ApplicationCard = memo(ApplicationCardBase);
