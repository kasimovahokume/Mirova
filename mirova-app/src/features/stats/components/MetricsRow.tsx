import { CalendarCheck, FileText, MessageCircle, Trophy } from "lucide-react";

import { StatCard } from "@/shared/components/common/StatCard";
import type { StatsMetrics } from "@/features/stats/types";

interface MetricsRowProps {
  metrics: StatsMetrics;
}

/** Four period metrics: sent applications, responses, interviews reached and offers. */
export function MetricsRow({ metrics }: MetricsRowProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        label="Müraciət"
        value={metrics.applications}
        hint="Göndərilmiş müraciətlər"
        icon={FileText}
      />
      <StatCard
        label="Cavab"
        value={metrics.responses}
        hint="Şirkətin cavab verdiyi müraciətlər"
        icon={MessageCircle}
      />
      <StatCard
        label="Müsahibə"
        value={metrics.interviews}
        hint="Müsahibə mərhələsinə çatanlar"
        icon={CalendarCheck}
      />
      <StatCard
        label="Təklif"
        value={metrics.offers}
        hint="İş təklifi alanlar"
        icon={Trophy}
      />
    </div>
  );
}
