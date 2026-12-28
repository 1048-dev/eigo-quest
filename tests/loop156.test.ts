/**
 * 改善ループ 156:
 *  1. クイズの 黒板で こたえが 見える のこり（1文字の 選択肢・～ の 1語・ことばを かえた こたえ・2行）→ A・B
 *  2. まちがった カタカナの おと（magic の g・fries/skies/flies の s・these・those・hiss・hop の くち）
 *  3. おとの ヒント（reads・y の はじめ・the）・L1010 Mr. Lee の ことば
 *  4. 力だめし: ステージが さがって のびが ない ときに「はじめての 力だめし」と いわない
 *  5. 暗証番号の まどの 見出しも かな
 */
import { execFileSync } from "node:child_process";
import { readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { unknownSlideItems } from "@/lib/teacher/timing";
import { Y3_WHY } from "@/lib/curriculum/w15Phonics";
import type { LessonDef } from "@/lib/domain/types";

const src = (p: string) => readFileSync(p, "utf8");
type Seg = { kind: string; say: string; subtitleJa?: string; slide?: { items?: string[] } };
type Lesson = { lessonNo: number; phonics?: { tipJa?: string }; teacher: { segments: Seg[] } };
const lessons = new Map<number, Lesson>();
for (const f of readdirSync("content/curriculum/worlds").filter((x) => x.endsWith(".json"))) {
  const j = JSON.parse(src(`content/curriculum/worlds/${f}`));
  for (const l of (j.lessons ?? j) as Lesson[]) lessons.set(l.lessonNo, l);
}
const seg = (n: number, i: number) => lessons.get(n)!.teacher.segments[i];

describe("1. クイズの 黒板", () => {
  it("スクリプトを もう いちど ながしても かわらない", () => {
    const out = execFileSync(process.execPath, ["scripts/loop156-content.mjs"], { encoding: "utf8" });
    expect(out).toContain("changes: 0");
  });
  it.each([
    [338, 18, ["I want ___ join the tennis club.", "to", "a"]],
    [234, 18, ["You ___ see stars at night.", "can", "have"]],
    [373, 18, ["What time ___ she get up?", "do", "does"]],
    [455, 18, ["It was dark, but we ___ scared.", "wasn't", "weren't"]],
    [466, 18, ["The end", "Once upon a time"]], // ループ 220: One day も ただしい → The end
    [988, 18, ["I promise to check my flashlight.", "I promise check my flashlight."]],
    [150, 19, ["What time is it?", "What day is it?"]],
    [1099, 17, ["The hero changes.", "A new problem starts."]],
    [1132, 18, ["Were you nervous?", "How did you feel at that moment?"]],
  ])("L%i:%i", (n, i, want) => {
    expect(seg(n, i).slide?.items).toEqual(want);
  });
  it("なおした レッスンの 黒板は ぜんぶ 先生が いう ことば（unknownSlideItems が 0）", () => {
    for (const n of [338, 234, 373, 377, 379, 457, 455, 466, 988, 435, 150, 1082, 1099, 1122, 1132, 578, 638]) {
      expect(unknownSlideItems(lessons.get(n) as unknown as LessonDef), `L${n}`).toEqual([]);
    }
  });
});

describe("2. カタカナの おと（声）", () => {
  it("magic の g は ジュ・fries/skies/flies は ズ", () => {
    expect(seg(278, 10).say).toContain("ム、ア、ジュ、イ、ク、magic!");
    expect(seg(233, 10).say).toContain("フル、アイ、ズ、fries!");
    expect(seg(234, 10).say).toContain("スク、アイ、ズ、skies! フル、アイ、ズ、flies!");
  });
  it("these は ズィーズ・those に したの ひとこと・hiss は スー・hop は まるく しない", () => {
    expect(seg(168, 10).say).toContain("「ズィーズ」");
    expect(seg(168, 10).say).not.toContain("ジーズ");
    expect(seg(177, 10).say.match(/したを はで はさんで/g)).toHaveLength(1);
    expect(seg(58, 7).say).not.toContain("シュー");
    expect(seg(58, 7).subtitleJa).toContain("ヘビの スー");
    expect(seg(173, 9).say).not.toContain("まるく");
  });
});

describe("3. ヒントと ことば", () => {
  it("reads は リーヅ・y の はじめは イェ だけ では ない・the は した", () => {
    expect(lessons.get(362)!.phonics!.tipJa).toContain("reads（リーヅ）");
    expect(lessons.get(443)!.phonics!.tipJa).toContain("イェ・ヤ・ヨ");
    expect(Y3_WHY["イェ"]).toContain("yard");
    expect(lessons.get(40)!.phonics!.tipJa).toContain("したを はの あいだに");
  });
  it("L1010 の Mr. Lee は「うれしいわ」と いわない（JSON と roleplay の ts）", () => {
    expect(JSON.stringify(lessons.get(1010))).not.toContain("うれしいわ");
    const ts = src("scripts/roleplay/world-34.ts");
    const l1010 = ts.slice(ts.indexOf("L(1010"), ts.indexOf("L(1011"));
    expect(l1010).not.toContain("うれしいわ");
  });
});

describe("4・5. 力だめしの 結果・暗証番号", () => {
  it("のびが ない ときは まえの 結果が あるか で 文を かえる", () => {
    const card = src("src/components/yearly/YearlyResultCard.tsx");
    expect(card).toContain("previousExists ?");
    expect(card).toContain("previousExists === false ?");
    expect(card).toContain("ステージが ちがう ので");
    expect(src("src/components/parent/ChildCard.tsx")).toContain("previousExists={child.yearly.count > 1}");
    expect(src("src/components/yearly/YearlyView.tsx")).toContain("previousExists={state.history.some(");
  });
  it("暗証番号の まどの 見出しは k()", () => {
    expect(src("src/components/account/PinPad.tsx")).toContain('k("おうちの方の 暗証番号", "おうちの かたの あんしょう ばんごう")');
  });
});
