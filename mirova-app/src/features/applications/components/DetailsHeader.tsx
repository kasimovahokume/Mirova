"use client";

import { LetterAvatar } from "@/shared/components/common/LetterAvatar";
import { Select } from "@/shared/components/ui/select";
import { PIPELINE_STATUSES } from "@/shared/constants/pipeline";
import type { PipelineStatusId } from "@/shared/types/pipeline";
import { formatPlace, resolveMatchScore } from "@/features/applications/details-helpers";
import type { Application } from "@/features/applications/types";

interface DetailsHeaderProps {
  application: Application;
  onStatusChange: (status: PipelineStatusId) => void;
}

/** Sheet header: company, role, place, match badge and the status select. */
export function DetailsHeader({ application, onStatusChange }: DetailsHeaderProps) {
  const score = resolveMatchScore(application);

  return (
    <header className="space-y-4 border-b border-border/70 p-5 pr-12">
      <div className="flex items-start gap-3">
        <LetterAvatar name={application.company} size="lg" />
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-lg font-semibold tracking-tight">{application.company}</h2>
          <p className="truncate text-sm text-muted-foreground">{application.role}</p>
          <p className="mt-1 text-xs text-muted-foreground">{formatPlace(application)}</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
          Uyğunluq <span className="font-semibold tabular-nums">{score}%</span>
        </span>
        <div className="min-w-0 flex-1">
          <label htmlFor="details-status" className="sr-only">
            Mərhələ
          </label>
          <Select
            id="details-status"
            value={application.status}
            onChange={(event) => onStatusChange(event.target.value as PipelineStatusId)}
            className="h-9 text-sm"
          >
            {PIPELINE_STATUSES.map((status) => (
              <option key={status.id} value={status.id}>
                {status.label}
              </option>
            ))}
          </Select>
        </div>
      </div>
    </header>
  );
}
