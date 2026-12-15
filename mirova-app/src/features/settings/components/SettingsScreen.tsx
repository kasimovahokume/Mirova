"use client";

import { useState } from "react";

import { PageHeader } from "@/shared/components/common/PageHeader";
import { AppearanceSection } from "@/features/settings/components/AppearanceSection";
import { DataSection } from "@/features/settings/components/DataSection";
import { NotificationsSection } from "@/features/settings/components/NotificationsSection";
import { ProfileSection } from "@/features/settings/components/ProfileSection";
import { SettingsNav } from "@/features/settings/components/SettingsNav";
import type { CsvApplication, SettingsSectionId } from "@/features/settings/types";

interface SettingsScreenProps {
  applications: CsvApplication[];
}

/**
 * /settings client screen: the active section lives in local state.
 * Profile edits are local to this page and are not reflected in the sidebar (no shared store).
 */
export function SettingsScreen({ applications }: SettingsScreenProps) {
  const [active, setActive] = useState<SettingsSectionId>("profile");

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Hesab"
        title="Parametrlər"
        description="Profil, bildirişlər, dil və tema ayarları."
      />

      <div className="grid items-start gap-6 lg:grid-cols-[13rem_minmax(0,1fr)]">
        <SettingsNav active={active} onChange={setActive} />

        <div className="min-w-0">
          {active === "profile" ? <ProfileSection /> : null}
          {active === "notifications" ? <NotificationsSection /> : null}
          {active === "appearance" ? <AppearanceSection /> : null}
          {active === "data" ? <DataSection applications={applications} /> : null}
        </div>
      </div>
    </div>
  );
}
