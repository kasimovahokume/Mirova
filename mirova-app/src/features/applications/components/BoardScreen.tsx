"use client";

import { useMemo, useState } from "react";
import { CalendarClock, FileText, Trophy } from "lucide-react";
import { toast } from "sonner";

import { PageHeader } from "@/shared/components/common/PageHeader";
import { StatCard } from "@/shared/components/common/StatCard";
import { MOCK_TODAY } from "@/shared/constants/app";
import { PIPELINE_STATUS_MAP } from "@/shared/constants/pipeline";
import type { CalendarEvent } from "@/shared/types/calendar";
import type { PipelineStatusId } from "@/shared/types/pipeline";
import { ApplicationDetailsSheet } from "@/features/applications/components/ApplicationDetailsSheet";
import { BoardWorkspace } from "@/features/applications/components/BoardWorkspace";
import { NewApplicationButton } from "@/features/applications/components/NewApplicationButton";
import { NewApplicationDialog } from "@/features/applications/components/NewApplicationDialog";
import { buildApplication } from "@/features/applications/application-form";
import { getBoardStats } from "@/features/applications/board-metrics";
import type {
  Application,
  ApplicationFormValues,
  TimelineEntry,
} from "@/features/applications/types";

interface BoardScreenProps {
  applications: Application[];
  events: CalendarEvent[];
}

/** /board client screen: owns in-memory applications state, dialogs, stats and follow-ups. */
export function BoardScreen({ applications, events }: BoardScreenProps) {
  const [items, setItems] = useState<Application[]>(applications);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const stats = useMemo(() => getBoardStats(items), [items]);
  const selectedApplication = items.find((item) => item.id === selectedId) ?? null;

  /** One status-change path for drag & drop and the details select — keeps stats and follow-ups in sync. */
  function handleStatusChange(applicationId: string, status: PipelineStatusId) {
    const application = items.find((item) => item.id === applicationId);
    if (!application || application.status === status) return;

    const entry: TimelineEntry = {
      id: `${application.id}-tl-${application.timeline.length + 1}`,
      date: MOCK_TODAY,
      title: `Status dəyişdi: ${PIPELINE_STATUS_MAP[application.status].label} → ${PIPELINE_STATUS_MAP[status].label}`,
    };

    setItems((current) =>
      current.map((item) =>
        item.id === applicationId
          ? { ...item, status, updatedAt: MOCK_TODAY, timeline: [...item.timeline, entry] }
          : item,
      ),
    );

    toast.success(
      `Müraciət «${application.company}» → «${PIPELINE_STATUS_MAP[status].label}» mərhələsinə keçirildi`,
    );
  }

  function handleNotesSave(applicationId: string, notes: string) {
    setItems((current) =>
      current.map((item) =>
        item.id === applicationId ? { ...item, notes: notes || undefined } : item,
      ),
    );
    toast.success("Qeydlər yadda saxlanıldı");
  }

  function handleCreate(values: ApplicationFormValues) {
    const application = buildApplication(values, items);
    setItems((current) => [application, ...current]);
    setDialogOpen(false);
    toast.success(`Müraciət «${application.company}» əlavə edildi`);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="İş sahəsi"
        title="İş lövhəsi"
        description="Müraciətlərini mərhələlər üzrə izlə və növbəti addımı bil."
        actions={<NewApplicationButton onClick={() => setDialogOpen(true)} />}
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          label="Aktiv müraciət"
          value={stats.active}
          hint="Cavab gözlənilən müraciətlər"
          icon={FileText}
        />
        <StatCard
          label="Müsahibə"
          value={stats.interviews}
          hint="Müsahibə mərhələsində"
          icon={CalendarClock}
        />
        <StatCard
          label="Təklif"
          value={stats.offers}
          hint="İş təklifi alınıb"
          icon={Trophy}
        />
      </div>

      <BoardWorkspace
        applications={items}
        events={events}
        onMove={handleStatusChange}
        onOpenApplication={setSelectedId}
      />

      <NewApplicationDialog open={dialogOpen} onOpenChange={setDialogOpen} onCreate={handleCreate} />

      <ApplicationDetailsSheet
        application={selectedApplication}
        onOpenChange={(open) => {
          if (!open) setSelectedId(null);
        }}
        onStatusChange={handleStatusChange}
        onNotesSave={handleNotesSave}
      />
    </div>
  );
}
