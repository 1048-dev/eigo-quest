/**
 * run15 B: 「いってみよう」は いえるまで すすまない
 *  - 状態機械（src/lib/speech/speakCheck.ts）: いえた → ほめる → おわり / だめ → もういちど / 3 回 → 「つぎへ」/ マイクなし → 「いえたよ！」
 *  - タイマーで かってに すすまない（状態機械に 時間の イベントが ない・門は 時間切れが ない・部品に タイマーが ない）
 *  - 先生の 授業: 「2 回 きく → まねする」と まち時間の ある「いってみよう」は マイクで きく（1,200 レッスン ぜんぶ）
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MAX_SPEAK_TRIES, initialSpeakState, speakLog, speakReducer, speakScore, type SpeakEvent, type SpeakState } from "@/lib/speech/speakCheck";
import { waitForGate } from "@/lib/teacher/speakGate";
import { LESSONS, getLesson } from "@/lib/curriculum";
import { buildTeacherTimeline } from "@/lib/teacher/timeline";
import { speakTargetOf } from "@/lib/teacher/listenFirst";
import { matchSpeech } from "@/lib/speech/speechMatch";

const run = (events: SpeakEvent[], s: SpeakState = initialSpeakState(true)) => events.reduce(speakReducer, s);
const miss: SpeakEvent = { type: "heard", matched: false, transcript: "dog", score: 0.1 };
const hit: SpeakEvent = { type: "heard", matched: true, transcript: "hello", score: 1 };

describe("状態機械", () => {
  it("1 回目で いえた → ほめる → おわり（いえた）", () => {
    const s = run([{ type: "listen" }, hit]);
    expect(s.phase).toBe("praise");
    const d = speakReducer(s, { type: "praised" });
    expect(d).toMatchObject({ phase: "done", success: true, mode: "mic", tries: 1 });
  });
  it("ちがう / だまって いる → もういちど（retry）→ 2 回目で いえた", () => {
    const s = run([{ type: "listen" }, miss]);
    expect(s.phase).toBe("retry");
    expect(s.tries).toBe(1);
    const t = run([{ type: "listen" }, { type: "silence" }, { type: "listen" }, hit, { type: "praised" }]);
    expect(t).toMatchObject({ phase: "done", success: true, tries: 2 });
  });
  it(`${MAX_SPEAK_TRIES} 回 だめ → 「つぎへ」を まつ（gaveUp）`, () => {
    const s = run([{ type: "listen" }, miss, { type: "listen" }, { type: "silence" }, { type: "listen" }, miss]);
    expect(s.phase).toBe("gaveUp");
    expect(s.tries).toBe(3);
    expect(speakReducer(s, { type: "next" })).toMatchObject({ phase: "done", success: false, mode: "skip" });
    // 「もういちど」も できる
    expect(speakReducer(s, { type: "listen" }).phase).toBe("listening");
  });
  it("「つぎへ」は 3 回 ためす まで きかない", () => {
    for (const s of [initialSpeakState(true), run([{ type: "listen" }]), run([{ type: "listen" }, miss])]) {
      expect(speakReducer(s, { type: "next" }).phase).not.toBe("done");
    }
  });
  it("マイクが ない・ゆるされない → 「いえたよ！」を まつ", () => {
    expect(initialSpeakState(false).phase).toBe("manual");
    const d = run([{ type: "listen" }, { type: "denied" }]);
    expect(d).toMatchObject({ phase: "manual", micIssue: "denied" });
    expect(speakReducer(d, { type: "selfDone" })).toMatchObject({ phase: "done", success: true, mode: "self" });
    expect(run([{ type: "unavailable" }])).toMatchObject({ phase: "manual", micIssue: "unavailable" });
  });
  it("おわった あとは かわらない", () => {
    const d = run([{ type: "listen" }, hit, { type: "praised" }]);
    expect(run([{ type: "listen" }, miss, { type: "next" }], d)).toBe(d);
  });
});

describe("タイマーで かってに すすまない", () => {
  it("だまって いる・ちがう を 何回 くりかえしても、ボタン なしでは おわらない", () => {
    let s = initialSpeakState(true);
    for (let i = 0; i < 50; i++) {
      s = speakReducer(s, { type: "listen" });
      s = speakReducer(s, i % 2 ? miss : { type: "silence" });
      expect(s.phase).not.toBe("done");
    }
    expect(s.phase).toBe("gaveUp");
  });
  it("状態機械には 時間の イベントが ない", () => {
    const src = readFileSync(path.join(process.cwd(), "src/lib/speech/speakCheck.ts"), "utf8");
    expect(src).not.toMatch(/setTimeout|setInterval|Date\.now|performance\.now/);
    expect(src).not.toMatch(/type: "(tick|timeout|timer)"/);
  });
  it("「いってみよう」の 部品（SpeakCheck）は タイマーを つかわない", () => {
    const src = readFileSync(path.join(process.cwd(), "src/components/speech/SpeakCheck.tsx"), "utf8");
    expect(src).not.toMatch(/setTimeout\(|setInterval\(/);
  });
  it("先生の 授業の 門は 時間切れが ない（30 分 たっても あかない）", async () => {
    vi.useFakeTimers();
    let open = false;
    let resolved: boolean | null = null;
    void waitForGate(() => open, () => false).then((v) => { resolved = v; });
    await vi.advanceTimersByTimeAsync(30 * 60 * 1000);
    expect(resolved).toBeNull();
    open = true;
    await vi.advanceTimersByTimeAsync(200);
    expect(resolved).toBe(true);
  });
  it("とばす・もどる（再生が とまる）と 門は false で おわる", async () => {
    vi.useFakeTimers();
    let cancelled = false;
    let resolved: boolean | null = null;
    void waitForGate(() => false, () => cancelled).then((v) => { resolved = v; });
    await vi.advanceTimersByTimeAsync(1000);
    cancelled = true;
    await vi.advanceTimersByTimeAsync(200);
    expect(resolved).toBe(false);
  });
  it("プレイヤーは speakTarget の ある セグメントで まち時間（wait）では なく 門で まつ", () => {
    const src = readFileSync(path.join(process.cwd(), "src/components/teacher/useTeacherPlayer.ts"), "utf8");
    const at = src.indexOf("if (seg.speakTarget)");
    expect(at).toBeGreaterThan(0);
    const branch = src.slice(at, src.indexOf("} else if (seg.pauseMs > 0)", at));
    expect(branch).toContain("waitForGate(");
    expect(branch).not.toMatch(/\bwait\(/);
  });
  afterEach(() => { vi.useRealTimers(); });
});

describe("きろく（習熟度）", () => {
  it("ためした 回数で 点が かわる", () => {
    expect(speakScore({ success: true, mode: "mic", tries: 1 })).toBe(1);
    expect(speakScore({ success: true, mode: "mic", tries: 2 })).toBe(0.75);
    expect(speakScore({ success: true, mode: "mic", tries: 3 })).toBe(0.5);
    expect(speakScore({ success: true, mode: "self", tries: 0 })).toBe(0.6);
    expect(speakScore({ success: false, mode: "skip", tries: 3 })).toBe(0);
  });
  it("解答ログに ためした 回数・いえたか が のこる", () => {
    const s = run([{ type: "listen" }, miss, { type: "listen" }, hit, { type: "praised" }]);
    const log = speakLog("item-1", s)!;
    expect(log).toMatchObject({ itemId: "item-1", skill: "SPEAKING", questionType: "speak_check", correct: true, score: 0.75 });
    expect(log.answer).toContain("tries=2");
    expect(log.answer!.length).toBeLessThanOrEqual(200);
    const skip = run([{ type: "listen" }, miss, { type: "listen" }, miss, { type: "listen" }, miss, { type: "next" }]);
    expect(speakLog("item-1", skip)).toMatchObject({ correct: false, score: 0 });
  });
});

describe("先生の 授業の「いってみよう」", () => {
  it("L1: hello を 2 回 きいた あと、hello を いうまで まつ", () => {
    const tl = buildTeacherTimeline(getLesson(1)!, { partner: "haru" });
    const first = tl.segments.find((s) => s.focus);
    expect(first?.speakTarget?.toLowerCase()).toContain("hello");
    expect(matchSpeech(first!.speakTarget!, ["hello"]).ok).toBe(true);
  });
  it("ぜんぶの レッスン: 「2 回 きく → まねする」は かならず マイクで きく。お手本は 自分自身と あう", () => {
    let focus = 0;
    for (const lesson of LESSONS) {
      const tl = buildTeacherTimeline(lesson, { partner: "haru" });
      for (const s of tl.segments) {
        if (s.focus && /[A-Za-z]/.test(s.focus.en) && !/[～〜]|＿|__/.test(s.focus.en)) {
          focus++;
          expect(s.speakTarget, `L${lesson.lessonNo} #${s.index} ${s.focus.en}`).toBeTruthy();
        }
        if (s.speakTarget) {
          expect(matchSpeech(s.speakTarget, [s.speakTarget]).ok, `L${lesson.lessonNo} #${s.index} ${s.speakTarget}`).toBe(true);
          expect(s.kind === "check", `L${lesson.lessonNo} クイズは かんがえる 時間`).toBe(false);
        }
      }
    }
    expect(focus).toBeGreaterThan(1000);
  });
  it("TPR の うごく 時間・クイズの かんがえる 時間は いままでどおり（マイクで きかない）", () => {
    expect(speakTargetOf({ kind: "tpr", lang: "en", say: "Stand up!", pauseMs: 3500, slide: { title: "", items: ["Stand up."] } })).toBeUndefined();
    expect(speakTargetOf({ kind: "check", lang: "en", say: "Which?", pauseMs: 3000, slide: { title: "", items: ["cat", "dog"] } })).toBeUndefined();
    expect(speakTargetOf({ kind: "repeat", lang: "en", say: "Repeat after me. Hello.", pauseMs: 3000, slide: { title: "", items: ["Hello."] } })).toBe("Hello.");
    expect(speakTargetOf({ kind: "repeat", lang: "en", say: "Hello.", pauseMs: 0, slide: { title: "", items: ["Hello."] } })).toBeUndefined();
  });
});
