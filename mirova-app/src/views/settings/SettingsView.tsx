import { Settings2 } from "lucide-react";

import { EmptyState } from "@/shared/components/common/EmptyState";
import { PageHeader } from "@/shared/components/common/PageHeader";
import { SectionCard } from "@/shared/components/common/SectionCard";

export function SettingsView() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Hesab"
        title="Parametrlər"
        description="Profil, bildirişlər və görünüş ayarları."
      />

      <SectionCard>
        <EmptyState
          icon={Settings2}
          title="Ayarlar hazırlanır"
          description="Profil, bildiriş və tema bölmələri 5-ci addımda tamamlanacaq."
        />
      </SectionCard>
    </div>
  );
}
