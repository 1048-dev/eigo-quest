/**
 * 内蔵の おしらせ（content/announcements.json）。
 * FINAL 10: おしらせパネルが lib/offline（カリキュラム・ガチャ・図鑑）を まるごと よみこまない ように 分けた。
 */
import announcementsRaw from "@content/announcements.json";
import { AnnouncementsResponseSchema, type AnnouncementsResponse } from "@/lib/api/contracts";

/** おしらせ: content/announcements.json（ピン留め→新しい順） */
export function offlineAnnouncements(): AnnouncementsResponse {
  const parsed = AnnouncementsResponseSchema.safeParse(announcementsRaw);
  const list = parsed.success ? parsed.data.announcements : [];
  const sorted = [...list].sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.date.localeCompare(a.date));
  return { success: true, offline: true, announcements: sorted };
}
