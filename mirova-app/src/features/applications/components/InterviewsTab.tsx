import { CalendarClock, User, Video } from "lucide-react";

import { INTERVIEW_FORMAT_LABELS } from "@/shared/constants/application-meta";
import { formatLongDate } from "@/shared/utils/date";
import type { ApplicationContact, InterviewInfo } from "@/features/applications/types";

interface InterviewsTabProps {
  interview?: InterviewInfo;
  contacts: ApplicationContact[];
}

/** "Müsahibə" tab: date, time, format and the contact the interview is with. */
export function InterviewsTab({ interview, contacts }: InterviewsTabProps) {
  if (!interview) {
    return (
      <p className="rounded-xl border border-dashed border-border px-3 py-8 text-center text-xs text-muted-foreground">
        Müsahibə hələ təyin edilməyib.
      </p>
    );
  }

  const contact = contacts[0];

  return (
    <article className="rounded-xl bg-muted/50 p-4 ring-1 ring-border/60">
      <p className="text-sm font-medium">{interview.stage}</p>
      <dl className="mt-3 space-y-2 text-xs">
        <div className="flex items-center gap-2">
          <CalendarClock className="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
          <dt className="sr-only">Tarix</dt>
          <dd className="tabular-nums">
            {formatLongDate(interview.date)} · {interview.time}
          </dd>
        </div>
        <div className="flex items-center gap-2">
          <Video className="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
          <dt className="sr-only">Format</dt>
          <dd>
            {INTERVIEW_FORMAT_LABELS[interview.format]}
            {interview.location ? ` · ${interview.location}` : ""}
          </dd>
        </div>
        <div className="flex items-center gap-2">
          <User className="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
          <dt className="sr-only">Kiminlə</dt>
          <dd>{contact ? `${contact.name} (${contact.role})` : "Əlaqə qeyd olunmayıb"}</dd>
        </div>
      </dl>
    </article>
  );
}
