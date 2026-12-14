import { PIPELINE_STATUS_MAP } from "@/shared/constants/pipeline";
import type { PipelineStatusId } from "@/shared/types/pipeline";
import { cn } from "@/shared/utils/cn";

interface StatusBadgeProps {
  status: PipelineStatusId;
  withDot?: boolean;
  className?: string;
}

export function StatusBadge({ status, withDot = true, className }: StatusBadgeProps) {
  const config = PIPELINE_STATUS_MAP[status];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset",
        config.chipClass,
        className,
      )}
    >
      {withDot ? (
        <span aria-hidden="true" className={cn("size-1.5 rounded-full", config.dotClass)} />
      ) : null}
      {config.label}
    </span>
  );
}
