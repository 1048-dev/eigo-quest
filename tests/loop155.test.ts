/**
 * 改善ループ 155:
 *  1. 1行の クイズの スライドで こたえが 見える もの（「She helps ～.」「The races were exciting.」）→ A・B（「___」の 文 ＋ A・B）
 *  2. ループ 154 で きれた 選択肢（L526・L1073・L1159）と 手で なおした スライド（L1041・L966・L579・L919・L301・L1166・L655）
 *  3. スライドの「___」は 先生が いう「blank」（timing.spokenInSegment）
 *  4. 力だめし: ステージが さがった ときは のびを くらべない
 *  5. 暗証番号の まどに かなの ひとこと・ごいけんを おくった あとの 2行も かな
 *  6. L455 の was/were（you）・L966 の -ance（t → ce）
 */
import { readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { spokenInSegment, unknownSlideItems } from "@/lib/teacher/timing";
import { growthBetween } from "@/lib/yearly/scoring";
import type { LessonDef } from "@/lib/curriculum/types";
// @ts-expect-error -- .mjs の スクリプト（型なし）
import { run, parseOptions, revealsOne, blankTemplate } from "../scripts/loop155-quiz-slides.mjs";

const src = (p: string) => readFileSync(p, "utf8");
type Seg = { kind: string; say?: string; subtitleJa?: string; subtitleEn?: string; slide?: { title?: string; items?: string[] } };
type Lesson = { lessonNo: number; teacher: { segments: Seg[] } };
const lessons = new Map<number, Lesson>();
for (const f of readdirSync("content/curriculum/worlds").filter((x) => x.endsWith(".json"))) {
  const j = JSON.parse(src(`content/curriculum/worlds/${f}`));
  for (const l of (j.lessons ?? j) as Lesson[]) lessons.set(l.lessonNo, l);
}
const items = (n: number, i: number) => lessons.get(n)!.teacher.segments[i].slide?.items;

describe("1. 1行の クイズの スライド", () => {
  it("こたえを さす 1行の スライドは もう ない（スクリプトの dry run が 0 こ）", () => {
    expect(run(true)).toEqual([]);
  });
  it.each([
    [229, 18, ["She help people.", "She helps people."]],
    [263, 18, ["I enjoyed the fireworks.", "I enjoy the fireworks yesterday."]],
    [307, 18, ["The races ___ exciting.", "was", "were"]],
    [332, 18, ["___ is very kind.", "He", "She"]],
    [899, 18, ["Ms. Lin is a person ___ designs games.", "who", "which"]],
    [232, 18, ["We have a station, ___ we don't have an airport.", "but", "too"]],
    [936, 18, ["water", "fat"]],
    [768, 18, ["Birimo ate the last cookie.", "Birimo", "last"]],
    [660, 18, ["courage", "a green leaf"]],
  ])("L%i:%i", (n, i, want) => {
    expect(items(n, i)).toEqual(want);
  });
  it("～ の かたちが どちらにも あう ときは そのまま（こたえを さして いない）", () => {
    expect(revealsOne("I'm good at ～.", "I'm good at draw.", "I'm good at drawing.")).toBe(false);
    expect(revealsOne("She helps ～.", "She help people.", "She helps people.")).toBe(true);
    expect(revealsOne("smiled", "t", "d")).toBe(false);
  });
  it("先生の ひとこと（Careful!）は 選択肢に 入れない・blank の 文を つくる", () => {
    expect(parseOptions("Quiz time! A, He doesn't likes spiders. Or B, He doesn't like spiders. Careful! Think!")).toEqual(["He doesn't likes spiders.", "He doesn't like spiders."]);
    expect(blankTemplate("Quiz time! Kiko and music. She, blank, music. A, like. Or B, likes. Which one?")).toBe("She ___ music.");
  });
});

describe("2. きれた 選択肢・手で なおした スライド", () => {
  it.each([
    [526, 18, ["You look sad. What's wrong?", "You sound happy!"]],
    [1073, 19, ["I have a question about the giant squid. How big are its eyes?", "Eyes? Arms? Food? Sleep?"]],
    [1159, 17, ["Mine is better, so stop!", "Why choose only one? Let's combine our ideas."]],
    [1041, 19, ["an opinion"]],
    [966, 18, ["next to a tall shelf", "under a strong table"]],
    [579, 18, ["a warm coat", "a big snowball"]],
    [919, 18, ["candles", "more TVs"]],
    [301, 18, ["jumped", "jump"]],
    [1166, 18, ["so people feel safe", "so owls can find food"]],
    [1166, 19, ["People feel safe."]],
    [655, 19, ["narrator"]],
  ])("L%i:%i", (n, i, want) => {
    expect(items(n, i)).toEqual(want);
  });
  it("なおした レッスンの スライドの ことばは ぜんぶ レッスンか 声に ある", () => {
    for (const n of [229, 232, 307, 332, 526, 579, 655, 660, 768, 899, 919, 966, 1041, 1073, 1159, 1166, 1188]) {
      expect(unknownSlideItems(lessons.get(n) as unknown as LessonDef), `L${n}`).toEqual([]);
    }
  });
});

describe("3. ___ は blank", () => {
  it("クイズの セグメントで「blank」と いえば「___」の 文は よい", () => {
    expect(spokenInSegment("The races ___ exciting.", "Quiz time! The races, blank, exciting. A, was. Or B, were.", "check")).toBe(true);
    expect(spokenInSegment("The races ___ fun.", "Quiz time! The races, blank, exciting. A, was. Or B, were.", "check")).toBe(false);
  });
});

describe("4. 力だめしの のび", () => {
  const r = (stage: number, total: number) => ({ takenOn: "2026-01-10", stage, band: "B" as never, scaled: { listening: total, reading: total, speaking: total, writing: total, total } });
  it("ステージが さがった（2 → 1）ときは くらべない", () => {
    expect(growthBetween(r(2, 250), r(1, 180))).toBeNull();
  });
  it("おなじ・あがった ときは いままでどおり", () => {
    expect(growthBetween(r(1, 150), r(1, 180))?.delta.total).toBe(30);
    expect(growthBetween(r(1, 180), r(2, 200))?.delta.total).toBe(20);
  });
});

describe("5. 子が 見る おとなの まど", () => {
  it("暗証番号の まどに かなの ひとこと", () => {
    expect(src("src/components/account/PinPad.tsx")).toMatch(/data-testid="pin-kid-note">おうちの ひとに わたしてね</);
  });
  it("ごいけんを おくった あとの 2行は k() で かな", () => {
    const s = src("src/components/common/FeedbackButton.tsx");
    expect(s).toContain('k(thanks, "おくったよ。ありがとう！")');
    expect(s).toContain('k("続けて送る", "もう いちど おくる")');
  });
});

describe("6. ないよう", () => {
  it("L455 の was/were に you が 入る", () => {
    const seg = lessons.get(455)!.teacher.segments.find((s) => /Here's the point/.test(s.say ?? ""))!;
    expect(seg.say).toContain("We, you, they, or two or more? Were, weren't.");
    expect(seg.subtitleJa).toContain("we・you・they");
  });
  it("L966 の -ance は t が ce に かわる", () => {
    const seg = lessons.get(966)!.teacher.segments.find((s) => s.kind === "phonics" && /Distance/.test(s.say ?? ""))!;
    expect(seg.say).toContain("The T changes to C, E.");
    expect(seg.subtitleJa).toContain("t が ce に かわるね");
  });
});
