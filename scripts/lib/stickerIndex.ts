/** FINAL 5: シールの 一覧（[レッスン番号, 絵文字, 英語, 日本語]）。scripts/stickers-index.ts と テストで つかう */
import { getLesson, itemsOfLesson } from "../../src/lib/curriculum";
import { canPicture } from "../../src/lib/curriculum/emoji";
import { emojiKey } from "../../src/lib/curriculum/choiceMeaning";
import { stickerCandidates, VARIETY_LAST_LESSON, type StickerRow } from "../../src/lib/curriculum/variety";

export function buildStickerIndex(): StickerRow[] {
  const rows: StickerRow[] = [];
  let world = 0;
  const used = new Set<string>();
  for (let n = 1; n <= VARIETY_LAST_LESSON; n++) {
    const lesson = getLesson(n);
    if (!lesson) continue;
    if (lesson.world !== world) { world = lesson.world; used.clear(); }
    const items = itemsOfLesson(lesson);
    const ids = stickerCandidates(n, items.map((i) => ({ id: i.id, kind: i.kind, emoji: i.emoji, picture: canPicture(i) })));
    // おなじ ワールドで まだ つかって いない え（ぜんぶ つかって いれば さいしょの こうほ）
    const pick = ids.find((id) => !used.has(emojiKey(items.find((i) => i.id === id)?.emoji) ?? "")) ?? ids[0];
    const it = pick ? items.find((i) => i.id === pick) : undefined;
    if (!it?.emoji) continue;
    used.add(emojiKey(it.emoji) ?? it.emoji);
    rows.push([n, it.emoji, it.text, it.ja]);
  }
  return rows;
}
