"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { isParentPath } from "@/lib/kana/KanaMode";

/** おうちの方の 画面（漢字の 長い 文）か。料金ページも おうちの方むけ */
export const isAdultProsePath = (path: string) => isParentPath(path) || path === "/pricing";

/**
 * ページの 中身の 入れもの。改善ループ 9: おうちの方の 画面は 文節で 改行（.ja-prose）。
 * 子どもの 画面の keep-all（かなの ことばを まんなかで 切らない）は 漢字の 文では 「、」「。」でしか 改行できず、
 * 行の おわりが ばらばらに あいたり、overflow-wrap で ことばの とちゅうで 切れたり して いた。
 */
export function PageBody({ children }: { children: ReactNode }) {
  const path = usePathname() ?? "";
  return <div className={`min-h-[calc(100dvh-2rem)]${isAdultProsePath(path) ? " ja-prose" : ""}`}>{children}</div>;
}
