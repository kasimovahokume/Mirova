import { MOCK_APPLICATIONS } from "@/features/applications";
import { SettingsScreen } from "@/features/settings";

// Profile edits are local to the settings page and are not reflected in the sidebar (no shared store).
export function SettingsView() {
  return <SettingsScreen applications={MOCK_APPLICATIONS} />;
}
