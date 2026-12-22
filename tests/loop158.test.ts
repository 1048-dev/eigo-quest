/**
 * 改善ループ 158:
 *  1. 日にちの かず「2にち」「7にち」→ ふつか・なのか（声も 子も よみまちがえる。1にち ＝ いちにち は そのまま）
 *  2. L399 の hundred and fifty → hundred fifty（アメリカ英語）・altogether
 *  3. L953 -ease（please は イーズ）・L207 の 英語・L456 の 字幕・L696 gone
 *  4. こたえの 黒板（L1118・L953・L816）・絵文字（L456・L615・L657）
 *  5. コードの せつめい: Give me five! の g・ch の「とくべつ」・yes・3単現の it
 */
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { ALL_ITEMS, getLesson } from "@/lib/curriculum";
import { endingSWhy, w10Question } from "@/lib/curriculum/questions";
import { w13Question } from "@/lib/curriculum/phonicsQ/w13";
import { Y3_WHY } from "@/lib/curriculum/w15Phonics";
import { unknownSlideItems } from "@/lib/teacher/timing";

const lesson = (n: number) => getLesson(n)!;
const worlds = readdirSync("content/curriculum/worlds").filter((f) => f.endsWith(".json"));

describe("ループ 158", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（157 も）", () => {
    expect(execFileSync(process.execPath, ["scripts/loop158-content.mjs", "--dry"], { encoding: "utf8" })).toContain("dry: 0 かえた");
    expect(execFileSync(process.execPath, ["scripts/loop157-content.mjs", "--dry"], { encoding: "utf8" })).toContain("0 かえた");
  });

  it("「2にち」〜「9にち」「20にち」が ない（日にちは かなで よむ）", () => {
    const re = /(?<![0-9０-９、,])(20|[2-9]) ?にち(?!よう|じ)/;
    for (const f of worlds) expect(re.test(readFileSync(`content/curriculum/worlds/${f}`, "utf8")), f).toBe(false);
    const l188 = JSON.stringify(lesson(188));
    expect(l188).toContain("ふつか");
    expect(l188).toContain("みっか");
    expect(JSON.stringify(lesson(148))).toContain("1しゅうかんは なのか");
    expect(JSON.stringify(lesson(352))).toContain("いつか？ はつか？");
  });

  it("L399 は アメリカ英語の hundred fifty・altogether（台本も）", () => {
    for (const s of [JSON.stringify(lesson(399)), readFileSync("scripts/roleplay/world-14.ts", "utf8")]) {
      expect(s).not.toMatch(/hundred and fifty/i);
      expect(s).not.toContain("all together");
      expect(s).toContain("three hundred fifty yen");
    }
  });

  it("L953・L207・L456・L696 の ことば", () => {
    expect(lesson(953).phonics.tipJa).toContain("please・ease は「イーズ」");
    expect(lesson(953).teacher!.segments[9].say).toContain("Here, E, A, S, E");
    expect(lesson(207).teacher!.segments[18].say).toContain("Kiko has her favorite subject on Tuesday.");
    expect(lesson(456).teacher!.segments[10].subtitleJa).not.toContain("singed");
    expect(lesson(696).phonics.tipJa).toContain("「ゴーン」");
    expect(lesson(696).phonics.tipJa).not.toContain("「ゴン」");
  });

  it("こたえの 黒板と 絵文字", () => {
    expect(lesson(1118).teacher!.segments[20].slide!.items).not.toContain("Sure. I'm listening.");
    expect(lesson(953).teacher!.segments[19].slide!.items.join(" ")).toContain("The village became green");
    expect(lesson(816).teacher!.segments[18].slide!.items).toContain("Onigiri is a kind of fish.");
    for (const n of [1118, 953, 816]) expect(unknownSlideItems(lesson(n))).toEqual([]);
    expect(lesson(456).vocab[3].emoji).toBe("🍡");
    expect(lesson(615).vocab[2].emoji).toBe("🏷️");
    expect(lesson(657).teacher!.segments[4].slide!.emoji).toBe("🐲");
  });

  it("Give me five! の g は「グ」（文 でも ことばで しらべる）", () => {
    const it5 = ALL_ITEMS.find((i) => i.lessonNo === 280 && i.text === "Give me five!")!;
    const q = w10Question(it5, () => 0.3)!;
    expect(q.answer).toBe("g");
    expect(q.explanationJa).not.toContain("「ジ」（j");
  });

  it("ch の せつめいに うその りゆうが ない", () => {
    for (const item of ALL_ITEMS) {
      const q = w13Question(item, () => 0.3);
      const e = q?.explanationJa ?? "";
      expect(e, item.text).not.toContain("（  の あと）");
      expect(e, item.text).not.toMatch(/（[ .,!?]? の あと）/);
      if (/\bmuch\b/i.test(item.text) && q?.answer === "ch") expect(e).toContain("とくべつ");
      if (/stomach|echo|mechanic|headache/i.test(item.text)) expect(q?.answer === "ch" || q?.answer === "tch").toBe(false);
    }
  });

  it("y・3単現の せつめい", () => {
    expect(Y3_WHY["イー"]).not.toContain("key");
    expect(readFileSync("src/lib/curriculum/phonicsQ/w15.ts", "utf8")).toContain('w === "yes"');
    expect(endingSWhy("sleeps", 370)).toContain("he・she・it");
  });
});
