"use client";

import { Select } from "@/shared/components/ui/select";
import { PERIOD_OPTIONS } from "@/features/stats/stats-helpers";
import type { StatsPeriod } from "@/features/stats/types";

interface PeriodSelectProps {
  value: StatsPeriod;
  onChange: (period: StatsPeriod) => void;
}

/** Styled native select for the stats period filter. */
export function PeriodSelect({ value, onChange }: PeriodSelectProps) {
  return (
    <div className="flex items-center gap-2">
      <label htmlFor="stats-period" className="text-xs font-medium text-muted-foreground">
        Dövr
      </label>
      <Select
        id="stats-period"
        value={value}
        wrapperClassName="w-40"
        onChange={(event) => onChange(event.target.value as StatsPeriod)}
      >
        {PERIOD_OPTIONS.map((option) => (
          <option key={option.id} value={option.id}>
            {option.label}
          </option>
        ))}
      </Select>
    </div>
  );
}
