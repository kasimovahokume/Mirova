import { CalendarDays } from "lucide-react";

import { EmptyState } from "@/shared/components/common/EmptyState";
import { PageHeader } from "@/shared/components/common/PageHeader";
import { SectionCard } from "@/shared/components/common/SectionCard";

export function CalendarView() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Planlama"
        title="Təqvim"
        description="Müsahibələr, son tarixlər və follow-up-lar bir təqvimdə."
      />

      <SectionCard>
        <EmptyState
          icon={CalendarDays}
          title="Təqvim hazırlanır"
          description="Aylıq görünüş və gündəlik siyahı 5-ci addımda əlavə olunacaq."
        />
      </SectionCard>
    </div>
  );
}
