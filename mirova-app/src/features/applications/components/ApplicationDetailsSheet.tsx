"use client";

import { useEffect, useRef, useState } from "react";

import { Tabs, type TabItem } from "@/shared/components/common/Tabs";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/shared/components/ui/sheet";
import type { PipelineStatusId } from "@/shared/types/pipeline";
import { AnalysisTab } from "@/features/applications/components/AnalysisTab";
import { ContactsTab } from "@/features/applications/components/ContactsTab";
import { DetailsHeader } from "@/features/applications/components/DetailsHeader";
import { InterviewsTab } from "@/features/applications/components/InterviewsTab";
import { NotesTab } from "@/features/applications/components/NotesTab";
import { TimelineTab } from "@/features/applications/components/TimelineTab";
import type { Application } from "@/features/applications/types";

type DetailsTabId = "analysis" | "timeline" | "contacts" | "interviews" | "notes";

const DETAIL_TABS: TabItem<DetailsTabId>[] = [
  { id: "analysis", label: "Analiz" },
  { id: "timeline", label: "Zaman xətti" },
  { id: "contacts", label: "Əlaqələr" },
  { id: "interviews", label: "Müsahibə" },
  { id: "notes", label: "Qeydlər" },
];

const PANEL_CLASS = "pt-4";

interface ApplicationDetailsSheetProps {
  application: Application | null;
  onOpenChange: (open: boolean) => void;
  onStatusChange: (applicationId: string, status: PipelineStatusId) => void;
  onNotesSave: (applicationId: string, notes: string) => void;
}

/** Right-side details sheet; reads the live application object so edits show up on the board. */
export function ApplicationDetailsSheet({
  application,
  onOpenChange,
  onStatusChange,
  onNotesSave,
}: ApplicationDetailsSheetProps) {
  const [activeTab, setActiveTab] = useState<DetailsTabId>("analysis");
  const applicationId = application?.id ?? null;
  const lastIdRef = useRef<string | null>(null);

  useEffect(() => {
    setActiveTab("analysis");
    if (applicationId) lastIdRef.current = applicationId;
  }, [applicationId]);

  /** Controlled sheet has no DialogTrigger, so Radix cannot restore focus by itself — focus the card. */
  function handleCloseAutoFocus(event: Event) {
    event.preventDefault();
    const id = lastIdRef.current;
    if (!id) return;
    document.querySelector<HTMLElement>(`[data-application-id="${id}"]`)?.focus();
  }

  return (
    <Sheet open={application !== null} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        onCloseAutoFocus={handleCloseAutoFocus}
        className="w-full gap-0 border-l border-border bg-card p-0 text-card-foreground [&>button]:text-muted-foreground [&>button]:hover:bg-accent [&>button]:hover:text-foreground sm:max-w-md"
      >
        {application ? (
          <>
            <SheetTitle className="sr-only">
              {application.company} — {application.role}
            </SheetTitle>
            <SheetDescription className="sr-only">
              Müraciətin ətraflı məlumatı
            </SheetDescription>

            <DetailsHeader
              application={application}
              onStatusChange={(status) => onStatusChange(application.id, status)}
            />

            <div className="min-h-0 flex-1 overflow-y-auto p-5">
              <Tabs
                tabs={DETAIL_TABS}
                value={activeTab}
                onValueChange={setActiveTab}
                ariaLabel="Müraciət bölmələri"
                idPrefix="details"
              />

              <div
                id="details-panel-analysis"
                role="tabpanel"
                aria-labelledby="details-tab-analysis"
                hidden={activeTab !== "analysis"}
                className={PANEL_CLASS}
              >
                <AnalysisTab application={application} />
              </div>

              <div
                id="details-panel-timeline"
                role="tabpanel"
                aria-labelledby="details-tab-timeline"
                hidden={activeTab !== "timeline"}
                className={PANEL_CLASS}
              >
                <TimelineTab timeline={application.timeline} />
              </div>

              <div
                id="details-panel-contacts"
                role="tabpanel"
                aria-labelledby="details-tab-contacts"
                hidden={activeTab !== "contacts"}
                className={PANEL_CLASS}
              >
                <ContactsTab contacts={application.contacts} />
              </div>

              <div
                id="details-panel-interviews"
                role="tabpanel"
                aria-labelledby="details-tab-interviews"
                hidden={activeTab !== "interviews"}
                className={PANEL_CLASS}
              >
                <InterviewsTab interview={application.interview} contacts={application.contacts} />
              </div>

              <div
                id="details-panel-notes"
                role="tabpanel"
                aria-labelledby="details-tab-notes"
                hidden={activeTab !== "notes"}
                className={PANEL_CLASS}
              >
                <NotesTab
                  applicationId={application.id}
                  notes={application.notes}
                  onSave={(notes) => onNotesSave(application.id, notes)}
                />
              </div>
            </div>
          </>
        ) : null}
      </SheetContent>
    </Sheet>
  );
}
