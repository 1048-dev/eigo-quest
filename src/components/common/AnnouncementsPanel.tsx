"use client";
/**
 * おしらせパネル。/api/announcements が届かなくても、内蔵のおしらせ（content/announcements.json）を表示する。
 */
import { useEffect, useState } from "react";
import { apiGet } from "@/lib/api/client";
import { AnnouncementsResponseSchema, type Announcement } from "@/lib/api/contracts";
import { offlineAnnouncements } from "@/lib/offline/announcements";
import { useK } from "@/lib/kana/KanaMode";

/** 札の 色（白い 文字との コントラスト 4.5 以上。run10 axe color-contrast。tests/a11y-contrast.test.ts） */
export const CATEGORY: Record<Announcement["category"], { label: string; color: string }> = {
  update: { label: "アップデート", color: "#1f7a70" },
  event: { label: "イベント", color: "#b4500f" },
  tips: { label: "コツ", color: "#7442d8" },
  parents: { label: "おうちの方へ", color: "#866a0e" },
  maintenance: { label: "メンテナンス", color: "#5f646c" },
};
/** run20 D: 小1・小2 の 札（かな） */
export const CATEGORY_KANA: Record<Announcement["category"], string> = {
  update: "アップデート", event: "イベント", tips: "コツ", parents: "おうちの かたへ", maintenance: "メンテナンス",
};

export function AnnouncementsPanel({ limit = 3 }: { limit?: number }) {
  const [list, setList] = useState<Announcement[]>(() => offlineAnnouncements().announcements);
  const [open, setOpen] = useState<string | null>(null);
  // 改善ループ 127: 3〜6年は 学校で ならった 漢字だけ（まだの 漢字が ある おしらせは かなの 文）
  const k = useK();

  useEffect(() => {
    let alive = true;
    apiGet("/api/announcements", AnnouncementsResponseSchema).then((r) => {
      if (alive && r.ok && r.data.announcements.length > 0) setList(r.data.announcements);
    });
    return () => { alive = false; };
  }, []);

  const items = (list ?? []).slice(0, limit);
  if (items.length === 0) return null;
  return (
    <section className="card rpg-rivets p-4" aria-labelledby="ann-h">
      <h2 id="ann-h" className="font-title text-sm text-[var(--gold-dark)]">📜 おしらせ</h2>
      <ul className="mt-2 divide-y divide-dashed divide-[var(--parchment-edge)]">
        {items.map((a) => {
          const c = CATEGORY[a.category] ?? CATEGORY.update;
          const isOpen = open === a.id;
          return (
            <li key={a.id} className="py-2">
              <button className="lt-stack flex min-h-9 w-full items-start gap-2 text-left" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : a.id)}>
                <span className="mt-0.5 shrink-0 rounded-full px-2 py-0.5 text-[11px] font-black text-white" style={{ background: c.color }}>{k(c.label, CATEGORY_KANA[a.category] ?? c.label)}</span>
                <span className="lt-grow flex-1 text-sm font-bold leading-snug">{a.pinned && "📌 "}{k(a.title, a.titleKana || a.title)}</span>
                <span className="shrink-0 text-[11px] text-[var(--ink-2)]">{a.date}</span>
              </button>
              {isOpen && <p className="mt-1.5 whitespace-pre-line pl-1 text-sm text-[var(--ink-2)]">{k(a.body, a.bodyKana || a.body)}</p>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
