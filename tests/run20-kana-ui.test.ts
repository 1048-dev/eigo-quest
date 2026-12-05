/**
 * run20 D: 小1・小2（いまの レッスンが L1〜400）の 子どもの 画面に 漢字を 出さない「かなモード」。
 *  - データの かなの 文（モンスター・ワールド・ビリモの セリフ・ごほうび・おしらせ・ステージ・力だめし など）に 漢字が ない
 *  - かなモードの きめかた（L400 まで）・保護者の 画面は かなモードに しない
 *  - L1〜400 で ひらく としょかんの 本文に 漢字が ない
 */
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { KANA_MAX_LESSON, KANJI_RE, currentLessonFrom, hasKanji, isKanaLesson, pickKana } from "@/lib/kana";
import { isParentPath } from "@/lib/kana/KanaMode";
import { ARCHETYPES, ELEMENTS, MONSTERS, RARITY_STYLE } from "@/lib/game/monsters";
import { WORLD_COUNT, WORLD_NAMES_KANA, worldName } from "@/lib/game/worlds";
import { CHARACTERS } from "@/lib/game/characters";
import { companionLine, OFFLINE_LINE, type CompanionInput } from "@/lib/game/companion";
import { rewardForConversation, rewardForLesson, rewardForLibrary, rewardForRecap, rewardForStreak, rewardForTest } from "@/lib/domain/coins";
import { listArenas } from "@/lib/domain/arena";
import { SKILL_LABELS_KANA } from "@/lib/domain/mastery";
import { STAGES } from "@/lib/curriculum/stages";
import { ASSESSMENTS } from "@/lib/curriculum";
import { BAND_CAN_DO_KANA, BAND_EIKEN_KANA, formatDayJa } from "@/lib/yearly/labels";
import { LEGAL_DOCS } from "@/lib/legal/links";
import { offlineAnnouncements } from "@/lib/offline";
import { SKILLS } from "@/lib/domain/types";
import type { AssessmentKind } from "@/lib/domain/types";

const KANJI = /[㐀-鿿]/;
const noKanji = (label: string, s: string) => expect(KANJI.test(s), `${label}: 「${s}」に 漢字`).toBe(false);

describe("run20 D: かなモードの きめかた", () => {
  it("L400 までは かな・L401 から いままでの 文", () => {
    expect(KANA_MAX_LESSON).toBe(400);
    expect(isKanaLesson(1)).toBe(true);
    expect(isKanaLesson(300)).toBe(true);
    expect(isKanaLesson(400)).toBe(true);
    expect(isKanaLesson(401)).toBe(false);
    expect(isKanaLesson(500)).toBe(false);
  });
  it("いまの レッスン = クリアした いちばん 大きい レッスン + 1（なにも なければ L1）", () => {
    expect(currentLessonFrom([])).toBe(1);
    expect(currentLessonFrom([1, 2, 3])).toBe(4);
    expect(currentLessonFrom([299, 5, Number.NaN])).toBe(300);
  });
  it("pickKana・hasKanji・KANJI_RE", () => {
    expect(pickKana(true, "漢字", "かんじ")).toBe("かんじ");
    expect(pickKana(false, "漢字", "かんじ")).toBe("漢字");
    expect(hasKanji("えいごクエスト")).toBe(false);
    expect(hasKanji("英語クエスト")).toBe(true);
    expect(KANJI_RE.test("々")).toBe(true);
  });
  it("保護者の 画面は かなモードに しない（だれが あそぶ？・スタートは 子どもの 画面）", () => {
    for (const p of ["/parent", "/admin", "/login", "/register", "/forgot-password", "/forgot-pin", "/reset-password", "/verify-email", "/setup-pin", "/d/abc", "/terms", "/privacy", "/tokushoho"]) expect(isParentPath(p), p).toBe(true);
    for (const p of ["/map", "/dashboard", "/gacha", "/arena", "/ranking", "/library", "/library/story/s1-01", "/yearly", "/who", "/welcome", "/lesson/1", "/test/check-1", "/recap/1"]) expect(isParentPath(p), p).toBe(false);
  });
});

describe("run20 D: データの かなの 文に 漢字が ない", () => {
  it("モンスター 100 体: 名前・二つ名・ランク・属性・おぼえる ことば", () => {
    for (const m of MONSTERS) {
      noKanji(`${m.id} nameJa`, m.nameJa);
      noKanji(`${m.id} titleKana`, m.titleKana);
      for (const w of m.words) noKanji(`${m.id} ${w.en}`, w.jaKana);
    }
    for (const e of ELEMENTS) { noKanji(e.id, e.kana); noKanji(e.id, e.ja); noKanji(e.id, e.wordJaKana); }
    for (const a of ARCHETYPES) { noKanji(a.id, a.kindKana); noKanji(a.id, a.ja); noKanji(a.id, a.wordJaKana); }
    for (const r of Object.values(RARITY_STYLE)) { noKanji("frame", r.frameJa); noKanji("grade", r.gradeKana); }
  });
  it("ワールド 40 の 名前（かな）", () => {
    for (let w = 1; w <= WORLD_COUNT; w++) noKanji(`world ${w}`, worldName(w, true));
    expect(Object.keys(WORLD_NAMES_KANA).length).toBeGreaterThanOrEqual(26);
    expect(worldName(15)).toBe("かぜの草原");
    expect(worldName(15, true)).toBe("かぜの そうげん");
  });
  it("キャラクターの 肩書き", () => {
    for (const c of Object.values(CHARACTERS)) { noKanji(c.id, c.titleKana); noKanji(c.id, c.name); }
  });
  it("ビリモの セリフ（ぜんぶの ばめん × かなモード）", () => {
    const base: CompanionInput = { playerName: "あお", streakDays: 0, coins: 10, lessonsCleared: 3, kana: true };
    const inputs: CompanionInput[] = [
      { ...base, hasTreasureAlert: true },
      { ...base, current: { type: "CHECK", status: "WAIT_TOMORROW", lessonNo: 3 } },
      { ...base, current: { type: "BOSS", status: "AVAILABLE", lessonNo: 30 } },
      { ...base, current: { type: "MINI", status: "AVAILABLE", lessonNo: 5 } },
      { ...base, current: { type: "CHECK", status: "AVAILABLE", lessonNo: 3 } },
      ...SKILLS.map((s) => ({ ...base, weakestSkill: s })),
      { ...base, streakDays: 9 },
      { ...base, lessonsCleared: 0 },
      ...[8, 14, 20].map((hour) => ({ ...base, current: { type: "LESSON" as const, status: "AVAILABLE", lessonNo: 4 }, hour })),
      { ...base },
    ];
    const seen = new Set<string>();
    for (const i of inputs) {
      const kana = companionLine(i).text;
      noKanji("companion", kana);
      seen.add(kana);
      // いままでの 文（かなモードで ない）は かわらない
      expect(companionLine({ ...i, kana: false }).text).not.toBe("");
    }
    expect(seen.size).toBeGreaterThanOrEqual(14);
    noKanji("offline", OFFLINE_LINE.text);
    expect(companionLine({ ...base, kana: false, current: { type: "CHECK", status: "AVAILABLE", lessonNo: 3 } }).text).toContain("復習クエスト");
  });
  it("コインの ごほうびの 一言（labelKana）", () => {
    const kinds: AssessmentKind[] = ["DAILY_CHECK", "MINI", "BOSS", "TREASURE", "ARENA"];
    const rewards = [
      rewardForLesson({ alreadyCompleted: false }),
      ...kinds.flatMap((kind) => [true, false].flatMap((isFirstAttempt) => [0, 5].map((arenaPlaysToday) =>
        rewardForTest({ kind, passed: true, score: 1, isFirstAttempt, alreadyPassed: false, arenaPlaysToday, viaTreasureAlert: kind === "ARENA" })))),
      ...[1, 7, 30, 60].map((d) => rewardForStreak(d)),
      rewardForRecap({ alreadyRewardedToday: false }),
      rewardForConversation({ finished: true, alreadyRewarded: false }),
      rewardForLibrary({ completed: true, alreadyRewardedToday: false }),
    ];
    let n = 0;
    for (const r of rewards) for (const c of r.coins) { noKanji(c.labelJa, c.labelKana); n++; }
    expect(n).toBeGreaterThan(20);
  });
  it("アリーナの 名前・6つの ちから・ステージ・力だめしの めやす・日づけ・きやく", () => {
    for (const a of listArenas(ASSESSMENTS, new Map())) noKanji(a.titleJa, a.titleKana);
    for (const s of SKILLS) noKanji(s, SKILL_LABELS_KANA[s]);
    for (const s of STAGES) noKanji(`stage ${s.stage}`, s.nameKana);
    for (const v of [...Object.values(BAND_EIKEN_KANA), ...Object.values(BAND_CAN_DO_KANA)]) noKanji("band", v);
    noKanji("day", formatDayJa("2027-11-25", true));
    expect(formatDayJa("2027-11-25")).toBe("2027年11月25日");
    for (const d of Object.values(LEGAL_DOCS)) noKanji(d.labelJa, d.labelKana);
  });
  it("おしらせ: 漢字の ある おしらせには かなの 題と 本文が ある", () => {
    const list = offlineAnnouncements().announcements;
    expect(list.length).toBeGreaterThan(0);
    for (const a of list) {
      if (KANJI.test(a.title)) { expect(a.titleKana, a.id).not.toBe(""); noKanji(a.id, a.titleKana); }
      if (KANJI.test(a.body)) { expect(a.bodyKana, a.id).not.toBe(""); noKanji(a.id, a.bodyKana); }
    }
  });
});

describe("run20 D: L1〜400 で ひらく としょかんの 文", () => {
  const root = path.resolve(__dirname, "..", "content", "library");
  const read = (f: string) => JSON.parse(readFileSync(path.join(root, f), "utf8")) as Record<string, unknown>;
  const strings = (o: unknown, out: string[] = []): string[] => {
    if (typeof o === "string") out.push(o);
    else if (Array.isArray(o)) for (const x of o) strings(x, out);
    else if (o && typeof o === "object") for (const v of Object.values(o)) strings(v, out);
    return out;
  };
  it("おはなし・チャンツ・フリートークの 本文（unlockLesson ≤ 400）", () => {
    for (const f of ["stories-1.json", "stories-2.json", "chants.json", "talk.json"]) {
      const d = read(f);
      const list = Object.values(d).find(Array.isArray) as { id: string; unlockLesson: number }[];
      for (const it of list.filter((x) => x.unlockLesson <= 400)) for (const s of strings(it)) noKanji(`${f} ${it.id}`, s);
    }
  });
  it("一覧に 出る 題（チャンツ・フリートーク は ぜんぶ、おはなしは ステージ 1・2）", () => {
    const idx = read("index.json") as { stories: { id: string; stage: number; titleJa: string }[]; chants: { id: string; titleJa: string; focusJa: string }[]; talks: { id: string; titleJa: string }[] };
    for (const s of idx.stories.filter((x) => x.stage <= 2)) noKanji(s.id, s.titleJa);
    for (const c of idx.chants) { noKanji(c.id, c.titleJa); noKanji(c.id, c.focusJa); }
    for (const t of idx.talks) noKanji(t.id, t.titleJa);
  });
});
