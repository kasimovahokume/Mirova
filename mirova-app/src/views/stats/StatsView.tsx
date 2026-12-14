import { ChartNoAxesColumn } from "lucide-react";

import { EmptyState } from "@/shared/components/common/EmptyState";
import { PageHeader } from "@/shared/components/common/PageHeader";
import { SectionCard } from "@/shared/components/common/SectionCard";

export function StatsView() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Analitika"
        title="Statistika"
        description="Müraciət axınını, çevrilməni və mənbələri ölç."
      />

      <SectionCard>
        <EmptyState
          icon={ChartNoAxesColumn}
          title="Qrafiklər hazırlanır"
          description="Funnel, donut və xətt qrafikləri SVG ilə 5-ci addımda qurulacaq."
        />
      </SectionCard>
    </div>
  );
}
