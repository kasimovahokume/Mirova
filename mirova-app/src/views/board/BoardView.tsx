import { CalendarClock, FileText, LayoutGrid, Trophy } from "lucide-react";

import { NewApplicationButton } from "@/features/applications";
import { EmptyState } from "@/shared/components/common/EmptyState";
import { PageHeader } from "@/shared/components/common/PageHeader";
import { SectionCard } from "@/shared/components/common/SectionCard";
import { StatCard } from "@/shared/components/common/StatCard";

export function BoardView() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="İş sahəsi"
        title="İş lövhəsi"
        description="Müraciətlərini mərhələlər üzrə izlə və növbəti addımı bil."
        actions={<NewApplicationButton />}
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Aktiv müraciət" value={12} hint="Son 30 gün" icon={FileText} />
        <StatCard label="Müsahibə" value={3} hint="Bu həftə" icon={CalendarClock} />
        <StatCard label="Təklif" value={1} hint="Cavab gözlənilir" icon={Trophy} />
      </div>

      <SectionCard
        title="Kanban lövhəsi"
        description="Sürüklə-burax funksiyası 3-cü addımda gəlir"
      >
        <EmptyState
          icon={LayoutGrid}
          title="Lövhə hazırlanır"
          description="Sütunlar, kartlar və filtr paneli növbəti addımda burada görünəcək."
        />
      </SectionCard>
    </div>
  );
}
