/**
 * 改善ループ 45:
 *  - 認識が 記号で 書く ことば（7:00・$5・10°・5 km）も「いえた」に なる
 *  - きいて いる とちゅうで 画面が かくれた（電話・ロック）ら「きこえなかった」に しない・かくれて いる あいだは 声を 出さない
 * マイク・音は つかわない（にせの 認識・にせの document）。
 */
import { afterEach, describe, expect, it, vi } from "vitest";
import { getLesson, TOTAL_LESSONS } from "@/lib/curriculum";
import { matchedOptionIndex } from "@/lib/conversation/engine";
import { pickHeard } from "@/lib/conversation/heard";
import { buildRolePlay } from "@/lib/conversation/roleplay";
import { matchSpeech } from "@/lib/speech/speechMatch";
import { readAloudMatch } from "@/lib/yearly/scoring";

describe("認識の 書きかた", () => {
  it.each([
    ["seven o'clock", "7:00"], ["seven o'clock", "7 o'clock"], ["It's seven o'clock.", "it's 7:00"], ["I get up at six.", "I get up at 6:00"],
    ["seven thirty", "7:30"], ["seven oh five", "7:05"], ["five dollars", "$5"], ["one dollar", "$1"], ["fifty cents", "$0.50"], ["fifty cents", "50¢"],
    ["three hundred yen", "¥300"], ["ten degrees", "10°"], ["five kilometers", "5 km"], ["two plus three", "2 + 3"], ["number one", "#1"], ["Doctor Lee", "Dr. Lee"], ["bread and butter", "bread & butter"],
  ])("%s ← %s", (target, heard) => {
    const m = matchSpeech(target, [heard]);
    expect(m.ok).toBe(true);
    expect(m.complete).toBe(true);
  });

  it("ちがう 時間・ちがう ねだんは いえたに ならない", () => {
    expect(matchSpeech("seven o'clock", ["9:00"]).complete).toBe(false);
    expect(matchSpeech("five dollars", ["$8"]).complete).toBe(false);
    expect(matchSpeech("ten", ["$5"]).ok).toBe(false);
  });

  it("音読の 点も おなじ", () => {
    expect(readAloudMatch("It is seven o'clock.", "it's 7:00")).toBe(1);
  });

  it("かいわ: o'clock の こたえは「10:00」と 書かれても その 候補に なる（1,200 レッスン ぜんぶ）", () => {
    const HOURS = ["one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
    const re = new RegExp(`\\b(${HOURS.join("|")}) o['’]clock`, "gi");
    const bad: string[] = [];
    let n = 0;
    for (let no = 1; no <= TOTAL_LESSONS; no++) {
      const conv = getLesson(no)?.conversation;
      if (!conv) continue;
      for (const s of buildRolePlay(no, conv).steps) s.child.forEach((o, i) => {
        if (o.includes("〇")) return;
        const written = o.replace(re, (_m, h: string) => `${HOURS.indexOf(h.toLowerCase()) + 1}:00`);
        if (written === o) return;
        n++;
        const p = pickHeard(s.child, [written]);
        if (!p.ok || p.heard !== o || matchedOptionIndex(p.heard, s.child) !== i) bad.push(`L${no} ${o} → ${p.heard}`);
      });
    }
    expect(n).toBeGreaterThan(30);
    expect(bad).toEqual([]);
  });
});

/** かくす・もどす ことが できる にせの document */
function fakeDocument() {
  const hs = new Set<() => void>();
  const doc = { visibilityState: "visible", addEventListener: (_t: string, h: () => void) => { hs.add(h); }, removeEventListener: (_t: string, h: () => void) => { hs.delete(h); } };
  vi.stubGlobal("document", doc);
  return { set: (v: "visible" | "hidden") => { doc.visibilityState = v; for (const h of [...hs]) h(); }, listeners: () => hs.size };
}

describe("きいて いる とちゅうで 画面が かくれた", () => {
  afterEach(() => { vi.unstubAllGlobals(); vi.useRealTimers(); });

  class FakeRec {
    static last: FakeRec;
    aborted = false;
    onresult: ((e: unknown) => void) | null = null; onend: (() => void) | null = null; onerror: ((e: unknown) => void) | null = null;
    constructor() { FakeRec.last = this; }
    start() {} stop() {}
    /** かくれて いる ときは「ことわられた」と いう 端末も ある。ふつうは aborted */
    abort() { this.aborted = true; this.onerror?.({ error: document.visibilityState === "hidden" ? "not-allowed" : "aborted" }); this.onend?.(); }
    hear(t: string) { this.onresult?.({ results: [Object.assign([{ transcript: t, confidence: 0 }], { isFinal: false })] }); }
  }
  async function setup() {
    vi.useFakeTimers();
    const doc = fakeDocument();
    vi.stubGlobal("window", { webkitSpeechRecognition: FakeRec });
    const { listenForTarget } = await import("@/lib/speech/recognition");
    return { doc, listen: (t: string) => listenForTarget(t, matchSpeech) };
  }

  it("なにも きこえて いない → away（だまって いた・ことわられた に しない）。マイクは とめる", async () => {
    const { doc, listen } = await setup();
    const l = listen("I like dogs.");
    doc.set("hidden");
    expect(await l.result).toEqual({ kind: "away" });
    expect(FakeRec.last.aborted).toBe(true);
    expect(doc.listeners()).toBe(0);
  });

  it("もう いえて いれば その 結果", async () => {
    const { doc, listen } = await setup();
    const l = listen("I like big brown dogs very much.");
    FakeRec.last.hear("I like big brown dogs");
    doc.set("hidden");
    expect(await l.result).toMatchObject({ kind: "heard", matched: true });
  });

  it("ふつうに おわったら 見はりは のこらない", async () => {
    const { doc, listen } = await setup();
    const l = listen("I like dogs.");
    FakeRec.last.hear("I like dogs");
    await vi.advanceTimersByTimeAsync(4000);
    expect((await l.result).kind).toBe("heard");
    expect(doc.listeners()).toBe(0);
  });

  it("playUncut: 見えて いれば すぐ（タップの なかで）ならす。かくれて いれば もどってから", async () => {
    const doc = fakeDocument();
    const { playUncut } = await import("@/lib/device/away");
    const play = vi.fn(async () => undefined);
    const first = playUncut(play, () => undefined, () => true);
    expect(play).toHaveBeenCalledTimes(1);
    await first;
    doc.set("hidden");
    const waiting = playUncut(play, () => undefined, () => true);
    await Promise.resolve();
    expect(play).toHaveBeenCalledTimes(1);
    doc.set("visible");
    await waiting;
    expect(play).toHaveBeenCalledTimes(2);
  });

  it("playUncut: とちゅうで かくれたら とめて、もどってから はじめから。ばんが かわって いたら ならさない", async () => {
    const doc = fakeDocument();
    const { playUncut } = await import("@/lib/device/away");
    let end: () => void = () => undefined;
    let mine = true;
    const play = vi.fn(() => new Promise<void>((r) => { end = r; }));
    const run = playUncut(play, () => end(), () => mine);
    doc.set("hidden");
    await Promise.resolve();
    doc.set("visible");
    await vi.waitFor(() => expect(play).toHaveBeenCalledTimes(2));
    doc.set("hidden");
    mine = false;
    doc.set("visible");
    await run;
    expect(play).toHaveBeenCalledTimes(2);
  });
});
