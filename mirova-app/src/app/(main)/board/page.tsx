import type { Metadata } from "next";

import { BoardView } from "@/views/board";

export const metadata: Metadata = { title: "İş lövhəsi" };

export default function Page() {
  return <BoardView />;
}
