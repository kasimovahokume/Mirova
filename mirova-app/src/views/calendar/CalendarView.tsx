import { PageHeader } from "@/shared/components/common/PageHeader";
import { MOCK_EVENTS } from "@/features/calendar/data/events";
import { CalendarScreen } from "@/features/calendar/components/CalendarScreen";

export function CalendarView() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Planlama"
        title="Təqvim"
        description="Müsahibələr, son tarixlər və follow-up-lar bir təqvimdə."
      />
      <CalendarScreen events={MOCK_EVENTS} />
    </div>
  );
}
