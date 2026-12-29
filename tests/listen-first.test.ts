/**
 * run15 A: きいてから まねする 授業（src/lib/teacher/listenFirst.ts）
 *  - あたらしい ことば・TPR・表現は 英語で 2 回 → まねする まち時間 → 日本語の 説明
 *  - 黒板の 英語は かならず 声で きこえる（1,200 レッスン ぜんぶ・台本 と 自動の 授業）
 */
import { describe, expect, it } from "vitest";
import { LESSONS, getLesson } from "@/lib/curriculum";
import type { LessonDef } from "@/lib/domain/types";
import { buildTeacherTimeline } from "@/lib/teacher/timeline";
import { TEACHER_MIN_MS, TEACHER_TIMELINE_MAX_MS } from "@/lib/teacher/timing";
import { applyListenFirst, isSpoken, isUnreadableItem, itemSpeech, normKey, unspokenItems } from "@/lib/teacher/listenFirst";
import { pickConversationPartner } from "@/lib/conversation/engine";

const L = (n: number): LessonDef => {
  const l = getLesson(n);
  if (!l) throw new Error(`lesson ${n} missing`);
  return l;
};

describe("ことばの 形", () => {
  it("normKey は 大文字・記号を そろえる", () => {
    expect(normKey("Hello. I'm Haru!")).toBe("hello i'm haru");
    expect(normKey("I’m")).toBe("i'm");
  });
  it("itemSpeech は 記号・～・絵文字を よまない", () => {
    expect(itemSpeech("/s/")).toBe("s");
    expect(itemSpeech("Hello. I'm ～.")).toBe("Hello. I'm.");
    expect(itemSpeech("👋 hello")).toBe("hello");
  });
  it("isSpoken: 日本語の 中の 英語も、～ の 前後も 見る", () => {
    const seg = { kind: "goal" as const, lang: "mix" as const, say: "ゴールは Hello. で あいさつ、I'm で なまえ。" };
    expect(isSpoken(seg, "Hello. I'm ～.")).toBe(true);
    expect(isSpoken(seg, "friend")).toBe(false);
    expect(isSpoken(seg, "きょうの ゴール")).toBe(true);
  });
});

describe("L1（小1・W1）", () => {
  const lesson = L(1);
  const tl = buildTeacherTimeline(lesson, { partner: "haru" });
  const firstWords = tl.segments.findIndex((s) => s.kind === "words");

  it("hello は まず 英語で 2 回 → まねする 時間 → そのあと 日本語の 説明", () => {
    const listen = tl.segments[firstWords];
    expect(listen.focus?.en).toBe("hello");
    expect(listen.lang).toBe("en");
    expect(listen.units.every((u) => u.lang === "en")).toBe(true);
    expect((listen.say.match(/hello/gi) ?? []).length).toBe(2);
    expect(listen.pauseMs).toBeGreaterThanOrEqual(1500);
    const explain = tl.segments[firstWords + 1];
    expect(explain.focus).toBeUndefined();
    expect(explain.say).toContain("こんにちは");
    expect(explain.units.some((u) => u.lang === "ja")).toBe(true);
  });
  it("黒板は 大きな 絵（ことばの 絵文字）。W1〜2 は きいた あとで つづりを 見せる", () => {
    const listen = tl.segments[firstWords];
    expect(listen.focus?.emoji).toBe("👋");
    expect(listen.focus?.revealAfter).toBe(true);
    expect(listen.itemEmoji[0]).toBe("👋");
  });
  it("ことば 4 つ・TPR 4 つ・みじかい 表現 3 つ が ぜんぶ 2 回 きける", () => {
    const heard = tl.segments.filter((s) => s.focus).map((s) => s.focus!.en);
    for (const v of lesson.vocab) expect(heard).toContain(v.en);
    for (const t of lesson.tpr) expect(heard).toContain(t.en);
    for (const e of lesson.school.expressions.filter((x) => !x.en.includes("～"))) expect(heard).toContain(e.en);
  });
  it("おなじ ことばは 2 回 しょうかい しない（スピード チャレンジは そのまま）", () => {
    const heard = tl.segments.filter((s) => s.focus).map((s) => normKey(s.focus!.en));
    expect(new Set(heard).size).toBe(heard.length);
  });
  it("W3 からは つづりを さいしょから 見せる", () => {
    const w3 = LESSONS.find((l) => l.world === 3)!;
    const f = buildTeacherTimeline(w3).segments.find((s) => s.focus);
    expect(f?.focus?.revealAfter).toBe(false);
  });
});

describe("ぜんぶの レッスン", () => {
  it("黒板の 英語は かならず 声で きこえる・長さは はんいの 中・ことばの セグメントの 前に listen-first", () => {
    for (const lesson of LESSONS) {
      const partner = lesson.conversation ? pickConversationPartner(lesson.lessonNo, lesson.conversation) : undefined;
      const tl = buildTeacherTimeline(lesson, { partner });
      // ループ 225: 声で 読むと こわれる わく（I like ～s.・～, please.・日本語・（ ））は わざと 読まない
      for (const s of tl.segments) expect(unspokenItems(s).filter((it) => !isUnreadableItem(it, lesson.world)), `L${lesson.lessonNo} #${s.index} ${s.kind}`).toEqual([]);
      expect(tl.totalMs, `L${lesson.lessonNo}`).toBeGreaterThanOrEqual(TEACHER_MIN_MS);
      expect(tl.totalMs, `L${lesson.lessonNo}`).toBeLessThanOrEqual(TEACHER_TIMELINE_MAX_MS);
      const firstWords = tl.segments.find((s) => s.kind === "words");
      if (firstWords) expect(firstWords.focus, `L${lesson.lessonNo}`).toBeDefined();
      for (const s of tl.segments.filter((x) => x.focus)) {
        expect(s.pauseMs, `L${lesson.lessonNo}`).toBeGreaterThanOrEqual(1500);
        expect(s.say).not.toMatch(/[～〜/]|undefined/);
      }
    }
  });
  it("台本が ない（自動の 授業）でも 同じ きまり", () => {
    for (const n of [1, 45, 150, 300, 700, 1200]) {
      const tl = buildTeacherTimeline({ ...L(n), teacher: undefined });
      expect(tl.source).toBe("auto");
      expect(tl.segments.some((s) => s.focus)).toBe(true);
      for (const s of tl.segments) expect(unspokenItems(s), `L${n} ${s.kind}`).toEqual([]);
    }
  });
  it("あいさつで 話さない ことばは 黒板から おろし、ほかは さいごに 英語で 読む", () => {
    const lesson = L(1);
    const segs = applyListenFirst([
      { kind: "greet", lang: "ja", say: "こんにちは！", slide: { title: "x", items: ["hello"] } },
      { kind: "wrap", lang: "ja", say: "よく がんばりました！", slide: { title: "x", items: ["friend"] } },
    ], lesson);
    expect(segs[0].slide?.items).toEqual([]);
    expect(segs[1].say).toContain("friend.");
    expect(segs[1].lang).toBe("mix");
  });
});
