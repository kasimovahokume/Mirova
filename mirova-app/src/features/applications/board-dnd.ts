import type { Announcements } from "@dnd-kit/core";

type DragData = Record<string, unknown> | undefined;

function dataLabel(data: DragData, key: string): string {
  const value = data?.[key];
  return typeof value === "string" ? value : "";
}

export const SCREEN_READER_INSTRUCTIONS = {
  draggable:
    "Kartı götürmək üçün boşluq düyməsini bas, ox düymələri ilə hərəkət et və buraxmaq üçün yenidən boşluq düyməsini bas. Ləğv etmək üçün Escape düyməsini bas.",
};

/** Short Azerbaijani screen reader announcements for board drag & drop. */
export const BOARD_ANNOUNCEMENTS: Announcements = {
  onDragStart: ({ active }) =>
    `«${dataLabel(active.data.current, "company")}» kartı götürüldü. Köçürmək üçün ox düymələrindən istifadə et.`,
  onDragOver: ({ active, over }) =>
    over
      ? `«${dataLabel(active.data.current, "company")}» kartı «${dataLabel(over.data.current, "label")}» sütununun üzərindədir.`
      : `«${dataLabel(active.data.current, "company")}» kartı sütunlardan kənardadır.`,
  onDragEnd: ({ active, over }) =>
    over
      ? `«${dataLabel(active.data.current, "company")}» kartı «${dataLabel(over.data.current, "label")}» sütununa buraxıldı.`
      : `«${dataLabel(active.data.current, "company")}» kartı buraxılmadı.`,
  onDragCancel: ({ active }) =>
    `«${dataLabel(active.data.current, "company")}» kartının hərəkəti ləğv edildi.`,
};
