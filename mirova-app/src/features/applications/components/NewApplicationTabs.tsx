"use client";

import { useState } from "react";

import { Tabs, type TabItem } from "@/shared/components/common/Tabs";
import { AiAnalyzeTab } from "@/features/applications/components/AiAnalyzeTab";
import { ApplicationForm } from "@/features/applications/components/ApplicationForm";
import type { AnalyzedPosting } from "@/features/applications/fake-analysis";
import type { ApplicationFormValues } from "@/features/applications/types";

type TabId = "ai" | "manual";

const TABS: TabItem<TabId>[] = [
  { id: "ai", label: "Sürətli (AI)" },
  { id: "manual", label: "Əl ilə" },
];

const ID_PREFIX = "new-app";

interface NewApplicationTabsProps {
  onCreate: (values: ApplicationFormValues) => void;
}

/** Tabs for the "Yeni müraciət" dialog; both panels stay mounted so the form keeps its values. */
export function NewApplicationTabs({ onCreate }: NewApplicationTabsProps) {
  const [activeTab, setActiveTab] = useState<TabId>("ai");
  const [prefill, setPrefill] = useState<Partial<ApplicationFormValues> | null>(null);

  function handleAnalyzed(result: AnalyzedPosting) {
    setPrefill({
      company: result.company,
      role: result.role,
      workMode: result.workMode,
      source: result.source,
      salaryMin: result.salaryMin ?? "",
      salaryMax: result.salaryMax ?? "",
      matchScore: result.matchScore,
      jobDescription: result.jobDescription,
    });
    setActiveTab("manual");
    document.getElementById(`${ID_PREFIX}-tab-manual`)?.focus();
  }

  return (
    <div className="space-y-4">
      <Tabs
        tabs={TABS}
        value={activeTab}
        onValueChange={setActiveTab}
        ariaLabel="Müraciət əlavə etmə üsulu"
        idPrefix={ID_PREFIX}
      />

      <div
        id={`${ID_PREFIX}-panel-ai`}
        role="tabpanel"
        aria-labelledby={`${ID_PREFIX}-tab-ai`}
        hidden={activeTab !== "ai"}
      >
        <AiAnalyzeTab onAnalyzed={handleAnalyzed} />
      </div>

      <div
        id={`${ID_PREFIX}-panel-manual`}
        role="tabpanel"
        aria-labelledby={`${ID_PREFIX}-tab-manual`}
        hidden={activeTab !== "manual"}
      >
        <ApplicationForm prefill={prefill} onSubmit={onCreate} />
      </div>
    </div>
  );
}
