import { BoardScreen, MOCK_APPLICATIONS } from "@/features/applications";
import { MOCK_EVENTS } from "@/features/calendar";

export function BoardView() {
  return <BoardScreen applications={MOCK_APPLICATIONS} events={MOCK_EVENTS} />;
}
