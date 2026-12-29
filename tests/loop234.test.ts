/**
 * 改善ループ 234: ランダム 50 レッスン ＋ ループ 232／233 の のこりの なおし（ほぼ 黒板だけ・L37／L550／L1031 は say も）
 *  - 「Your turn」の マイクが 黒板の れいぶんを まつ・わくの きれはし（「I want.」「Because of,.」）を 読む → 黒板を わくに
 *  - キャラの 文を つぎの 人の あとに もう いちど・おなじ 文を 2 回・ほめた あとに べつの 文 → 黒板を へらす
 *  - src: W1〜10 は 先生が いわなかった ～ の わく（I want ～.）を 声で 読まない（FRAME_SLOT_MAX_WORLD） */
import { describe, expect, it } from "vitest";
import { getLesson, LESSONS } from "@/lib/curriculum";
import { pickConversationPartner } from "@/lib/conversation/engine";
import { buildTeacherTimeline } from "@/lib/teacher/timeline";
import { unknownSlideItems } from "@/lib/teacher/timing";
import { FRAME_SLOT_MAX_WORLD, isUnreadableItem } from "@/lib/teacher/listenFirst";
import { matchSpeechAny } from "@/lib/speech/speechMatch";

const timeline = (n: number) => {
  const lesson = getLesson(n)!;
  const partner = lesson.conversation ? pickConversationPartner(lesson.lessonNo, lesson.conversation) : undefined;
  return buildTeacherTimeline(lesson, { partner }).segments;
};
const raw = (n: number, i: number) => getLesson(n)!.teacher!.segments[i];
const find = (n: number, i: number) => {
  const say = raw(n, i).say;
  return timeline(n).filter((x) => x.say.startsWith(say.slice(0, 25)));
};

/** 声は 台本 どおり（黒板の 文を たさない）・マイクは きまった めあて なし */
const ownAnswer: Array<[number, number]> = [
  [37, 15], [57, 15], [204, 17], [521, 17], [755, 17], [870, 17], [942, 17], [954, 16], [1031, 17], [1106, 17], [1111, 18],
  [704, 17], [872, 17], [1069, 17], [718, 17], [924, 17], [952, 17], [936, 17],
];
/** 声は 台本 どおり（わくの きれはし・キャラの 文 もう いちど・ほめた あとの べつの 文を 読まない） */
const plain: Array<[number, number]> = [
  [521, 7], [203, 8], [412, 8], [529, 8], [550, 7], [529, 19], [550, 18], [135, 18], [419, 19],
  [757, 7], [742, 6], [742, 7], [1013, 6], [1013, 7], [654, 7], [767, 7],
];

describe("ループ 234: Your turn は じぶんの 文で マイクが とおる（きまった めあて なし・きれはしを 読まない）", () => {
  for (const [n, i] of ownAnswer) {
    it(`L${n} seg ${i}`, () => {
      const hit = find(n, i);
      expect(hit.length, `L${n}`).toBe(1);
      expect(hit[0].speakTarget, `L${n}`).toBeUndefined();
      expect(hit[0].say, `L${n}`).toBe(raw(n, i).say);
    });
  }
  it("L57 seg 15: 「I want a watermelon.」が again に ならない（まえは 黒板の Yes! I want a goldfish. watermelon. を まった）", () => {
    expect(find(57, 15)[0].speakTarget).toBeUndefined();
  });
  it("L644 seg 17: 3 つの しつもんの どれでも とおる", () => {
    const t = find(644, 17)[0].speakTarget!;
    expect(t).toContain("What happened next?");
    expect(matchSpeechAny(t, find(644, 17)[0].speakAlts, ["What happened next?"]).ok).toBe(true);
  });
});

describe("ループ 234: なおした 文の おわりに 黒板の 文を たさない", () => {
  for (const [n, i] of plain) {
    it(`L${n} seg ${i}`, () => {
      expect(find(n, i).map((s) => s.say), `L${n} seg ${i}`).toEqual([raw(n, i).say]);
    });
  }
  it("L521 seg 7: 「I'll be as careful as a scientist!」を 2 回 いわない", () => {
    for (const s of timeline(521)) expect(s.say.split("as careful as a scientist").length).toBeLessThanOrEqual(2);
  });
  it("L757 seg 7: 黒板に まがった 引用符が ない", () => {
    for (const it of raw(757, 7).slide!.items) expect(it).not.toMatch(/[“”‘’]/);
  });
  it("なおした レッスンの 黒板は ぜんぶ レッスンの ことば", () => {
    for (const n of [37, 57, 135, 203, 204, 412, 419, 521, 529, 550, 644, 654, 704, 718, 742, 755, 757, 767, 870, 872, 924, 936, 942, 952, 954, 1013, 1031, 1035, 1069, 1106, 1111]) {
      expect(unknownSlideItems(getLesson(n)!), `L${n}`).toEqual([]);
    }
  });
});

describe("ループ 234 src: W1〜10 は 先生が いわなかった ～ の わくを 声で 読まない", () => {
  it("isUnreadableItem: ～ の わくは W1〜10 だけ 読まない（W11〜 は まえ どおり）", () => {
    expect(FRAME_SLOT_MAX_WORLD).toBeGreaterThanOrEqual(10);
    expect(isUnreadableItem("I want ～.", 1)).toBe(true);
    expect(isUnreadableItem("I want ～.", 10)).toBe(true);
    expect(isUnreadableItem("I want ～.", FRAME_SLOT_MAX_WORLD + 1)).toBe(false);
    expect(isUnreadableItem("I want ～.")).toBe(false);
    expect(isUnreadableItem("I like ～s.")).toBe(true);
    expect(isUnreadableItem("I want a goldfish.", 1)).toBe(false);
  });
  it("L37 seg 15・L203 seg 8: 「I want.」「He works at.」を 読まない", () => {
    for (const s of timeline(37)) expect(s.say).not.toMatch(/I want\.(\s|$)/);
    for (const s of timeline(203)) expect(s.say).not.toMatch(/works at\.(\s|$)/);
  });
  it("W1〜10 の ぜんぶの 授業: 先生が いわなかった ～ の わくの きれはし（I want.・It's in.）を たさない", () => {
    const bad: string[] = [];
    for (const lesson of LESSONS.filter((l) => l.world <= FRAME_SLOT_MAX_WORLD)) {
      const segs = lesson.teacher?.segments ?? [];
      const partner = lesson.conversation ? pickConversationPartner(lesson.lessonNo, lesson.conversation) : undefined;
      for (const s of buildTeacherTimeline(lesson, { partner }).segments) {
        const r = segs.find((x) => s.say !== x.say && s.say.startsWith(x.say.trim()));
        if (!r || segs.some((x) => x.say === s.say)) continue;
        const tail = s.say.slice(r.say.trim().length);
        for (const f of (r.slide?.items ?? []).filter((t) => /[～〜]/.test(t))) {
          const stem = f.replace(/\s*[～〜]\s*/g, " ").replace(/\s+([.,!?])/g, "$1").replace(/\s+/g, " ").trim().replace(/[.!?]$/, "");
          if (/^[A-Za-z]/.test(stem) && stem.length > 3 && tail.includes(`${stem}.`)) bad.push(`L${lesson.lessonNo}: ${f}`);
        }
      }
    }
    expect(bad).toEqual([]);
  });
});
