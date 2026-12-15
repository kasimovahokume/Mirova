"use client";

import { useMemo, useState } from "react";
import { ChartNoAxesColumn } from "lucide-react";

import { EmptyState } from "@/shared/components/common/EmptyState";
import { PageHeader } from "@/shared/components/common/PageHeader";
import { FunnelChart } from "@/features/stats/components/FunnelChart";
import { MetricsRow } from "@/features/stats/components/MetricsRow";
import { PeriodSelect } from "@/features/stats/components/PeriodSelect";
import { ResponseTimeCard } from "@/features/stats/components/ResponseTimeCard";
import { SourceDonut } from "@/features/stats/components/SourceDonut";
import {
  buildFunnel,
  buildMetrics,
  buildResponseSeries,
  buildSourceShare,
  filterByPeriod,
} from "@/features/stats/stats-helpers";
import type { StatsApplication, StatsPeriod } from "@/features/stats/types";

interface StatsScreenProps {
  applications: StatsApplication[];
}

/**
 * /stats client screen. Stats are computed from the initial mock list passed by the server view:
 * state changes made on /board live in memory only and are not carried over to /stats (no shared store yet).
 */
export function StatsScreen({ applications }: StatsScreenProps) {
  const [period, setPeriod] = useState<StatsPeriod>("30d");
  const filtered = useMemo(() => filterByPeriod(applications, period), [applications, period]);
  const metrics = useMemo(() => buildMetrics(filtered), [filtered]);
  const funnel = useMemo(() => buildFunnel(metrics), [metrics]);
  const sourceShare = useMemo(() => buildSourceShare(filtered), [filtered]);
  const response = useMemo(() => buildResponseSeries(filtered), [filtered]);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Analitika"
        title="Statistika"
        description="Müraciət axınını, çevrilməni və mənbələri ölç."
        actions={<PeriodSelect value={period} onChange={setPeriod} />}
      />

      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-card p-6 ring-1 ring-border/70">
          <EmptyState
            icon={ChartNoAxesColumn}
            title="Bu dövr üçün məlumat yoxdur"
            description="Seçilmiş dövrdə müraciət tapılmadı. Başqa dövr seçin və ya lövhədən yeni müraciət əlavə edin."
          />
        </div>
      ) : (
        <>
          <MetricsRow metrics={metrics} />
          <div className="grid items-stretch gap-6 lg:grid-cols-2">
            <FunnelChart stages={funnel} />
            <SourceDonut items={sourceShare} />
          </div>
          <ResponseTimeCard summary={response} />
        </>
      )}
    </div>
  );
}
