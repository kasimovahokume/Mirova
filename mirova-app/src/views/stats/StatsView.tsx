import { MOCK_APPLICATIONS } from "@/features/applications";
import { StatsScreen } from "@/features/stats";

// Stats read the initial mock list; /board edits stay in memory and are not carried to /stats yet.
export function StatsView() {
  return <StatsScreen applications={MOCK_APPLICATIONS} />;
}
