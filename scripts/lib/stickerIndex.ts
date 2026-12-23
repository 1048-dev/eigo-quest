/** FINAL 5: シールの 一覧（[レッスン番号, 絵文字, 英語, 日本語]）。scripts/stickers-index.ts と テストで つかう */
import { getLesson, itemsOfLesson } from "../../src/lib/curriculum";
import { canPicture } from "../../src/lib/curriculum/emoji";
import { emojiKey } from "../../src/lib/curriculum/choiceMeaning";
import { stickerCandidates, VARIETY_LAST_LESSON, type StickerRow } from "../../src/lib/curriculum/variety";

export function buildStickerIndex(): StickerRow[] {
  const rows: StickerRow[] = [];
  let world = 0;
  const used = new Set<string>();
  // ループ 176: ことばは ワールドを こえて おぼえる（まえは ワールドごとに リセット → friend が 10 まい）
  const usedWords = new Set<string>();
  const ek = (it: { emoji?: string }) => emojiKey(it.emoji) ?? it.emoji ?? "";
  const wk = (it: { text: string }) => it.text.trim().toLowerCase();
  const wordCount = (s: string) => s.trim().split(/\s+/).length;
  for (let n = 1; n <= VARIETY_LAST_LESSON; n++) {
    const lesson = getLesson(n);
    if (!lesson) continue;
    if (lesson.world !== world) { world = lesson.world; used.clear(); }
    const items = itemsOfLesson(lesson);
    const ids = stickerCandidates(n, items.map((i) => ({ id: i.id, kind: i.kind, emoji: i.emoji, picture: canPicture(i) })));
    let cands = ids.map((id) => items.find((i) => i.id === id)).filter((i): i is (typeof items)[number] => !!i);
    // めいれい しか ない 回は みじかい めいれいから（ながい 文の シールを へらす。おなじ 長さは もとの じゅんばん）
    if (cands.length && cands.every((c) => c.kind === "COMMAND")) cands = [...cands].sort((a, b) => wordCount(a.text) - wordCount(b.text));
    // まだ つかって いない ことば ＋ この ワールドで まだ の え → ことば → え → さいしょの こうほ
    const it = cands.find((c) => !usedWords.has(wk(c)) && !used.has(ek(c)))
      ?? cands.find((c) => !usedWords.has(wk(c)))
      ?? cands.find((c) => !used.has(ek(c)))
      ?? cands[0];
    if (!it?.emoji) continue;
    used.add(ek(it));
    usedWords.add(wk(it));
    rows.push([n, it.emoji, it.text, it.ja]);
  }
  return rows;
}
