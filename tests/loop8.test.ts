/** 改善ループ 8: 子どもが ほんとうに いう・書く ことば（とちゅうの 結果・自分の こたえ・学校でも ○ の 書きかた） */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { pickHeard } from "@/lib/conversation/heard";
import { matchedOptionIndex } from "@/lib/conversation/engine";
import { gradeLocally } from "@/lib/grading/localGrader";
import { EXTRA_MS, FREE_QUIET_MS, QUIET_MS, joinParts, listenForTarget, listenFree } from "@/lib/speech/recognition";
import { matchOne, matchSpeech, numberWords, speechWords } from "@/lib/speech/speechMatch";
import { readAloudMatch } from "@/lib/yearly/scoring";
import { reportLinks } from "@/lib/services/parentService";
import { getLesson, itemsOfLesson } from "@/lib/curriculum";
import { makeQuestion, seededRng } from "@/lib/curriculum/questions";

const THANK = ["I want to thank my friends.", "I want to thank my teacher.", "I want to thank my family."];

describe("かいわ: いった 候補だけ", () => {
  it("候補を いった → その 候補（大文字・記号は 気にしない）", () => {
    for (const o of THANK) expect(pickHeard(THANK, [o.toLowerCase().replace(".", "")])).toMatchObject({ ok: true, heard: o });
  });
  it("自分の こたえ → いった とおり（候補に かえない）", () => {
    expect(pickHeard(THANK, ["I want to thank my grandpa"])).toMatchObject({ ok: false, heard: "I want to thank my grandpa" });
    expect(pickHeard(["I like red.", "I like 〇〇."], ["I like purple"])).toMatchObject({ ok: true, heard: "I like purple" });
    expect(pickHeard(["I like red.", "I like 〇〇."], ["I like red"])).toMatchObject({ ok: true, heard: "I like red." });
  });
  it("〇〇 を まだ いって いない", () => {
    expect(pickHeard(["Hello! I'm 〇〇."], ["hello I'm"])).toMatchObject({ ok: false, incomplete: true });
    expect(pickHeard(["Hello! I'm 〇〇."], ["hello I'm Ken"])).toMatchObject({ ok: true, heard: "hello I'm Ken", incomplete: false });
  });
  it("はい と いいえ・できる と できない を まちがえない", () => {
    expect(pickHeard(["Yes, I can.", "No, I can't."], ["no I can't"]).heard).toBe("No, I can't.");
    expect(pickHeard(["I can swim."], ["I can't swim"])).toMatchObject({ ok: false, heard: "I can't swim" });
  });
  it("「I am Ken」でも「I'm 〇〇.」の 返事", () => {
    expect(matchedOptionIndex("hello I am Ken", ["Nice to meet you!", "Hello! I'm 〇〇."])).toBe(1);
  });
});

describe("きく: 話して いる とちゅうで おわらない", () => {
  interface Fake { continuous: boolean; onresult: (e: unknown) => void; onend: () => void; stopped: boolean; aborted: boolean }
  let rec: Fake;
  beforeEach(() => {
    vi.useFakeTimers();
    class R { stopped = false; aborted = false; constructor() { rec = this as unknown as Fake; } start() {} stop() { this.stopped = true; } abort() { this.aborted = true; } }
    vi.stubGlobal("window", { SpeechRecognition: R });
  });
  afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });
  const result = (text: string, isFinal = false, confidence = 0.9) => { const r = [{ transcript: text, confidence }] as unknown as { isFinal: boolean }; r.isFinal = isFinal; return r; };
  const hear = (text: string, isFinal = false, confidence = 0.9) => rec.onresult({ results: [result(text, isFinal, confidence)] });
  const settled = async (p: Promise<unknown>) => { let v: unknown; void p.then((x) => { v = x; }); await vi.advanceTimersByTimeAsync(0); return v; };
  const LONG = "I left my bag on the train.";

  it("6わり いえて いても さいごの ことばまで まつ。ぜんぶ いえたら すぐ", async () => {
    const l = listenForTarget(LONG, matchSpeech);
    hear("I left my bag");
    expect(matchOne(LONG, "I left my bag").ok).toBe(true);
    await vi.advanceTimersByTimeAsync(QUIET_MS - 100);
    expect(rec.aborted || rec.stopped).toBe(false);
    hear("I left my bag on the train");
    expect(await settled(l.result)).toMatchObject({ kind: "heard", matched: true, score: 1 });
  });
  it("だまったら QUIET_MS で おわり（おわりの しらせが 来ない 端末でも）", async () => {
    const l = listenForTarget(LONG, matchSpeech);
    hear("I left my bag");
    await vi.advanceTimersByTimeAsync(QUIET_MS + 1600);
    expect(await settled(l.result)).toMatchObject({ kind: "heard", matched: true });
  });
  it("Android の 確信度 0 の isFinal は とちゅうの 結果", async () => {
    const l = listenForTarget(LONG, matchSpeech);
    hear("I left my bag", true, 0);
    expect(await settled(l.result)).toBeUndefined();
    hear("I left my bag", true, 0.8);
    expect(await settled(l.result)).toMatchObject({ matched: true });
  });
  it("ゆっくりでも ことばが とどく あいだは のばす。それでも いつかは おわる", async () => {
    const l = listenForTarget("", () => ({ ok: false, score: 0, heard: "x" }), { timeoutMs: 5000, latest: true });
    for (let t = 0; t < 10_000; t += 2000) { await vi.advanceTimersByTimeAsync(2000); hear("um"); }
    expect(rec.stopped).toBe(false);
    for (let t = 0; t < EXTRA_MS; t += 2000) { hear("um"); await vi.advanceTimersByTimeAsync(2000); }
    expect(await settled(l.result)).toMatchObject({ kind: "heard", matched: false });
  });
  it("だまって いれば いままでどおり silence", async () => {
    const l = listenForTarget("Hello.", matchSpeech, { timeoutMs: 5000 });
    await vi.advanceTimersByTimeAsync(6600);
    expect(await settled(l.result)).toEqual({ kind: "silence" });
  });
  it("ちからだめし: いきつぎの あとも つなぐ・だまったら おわり・タップで おわり", async () => {
    const a = listenFree(25_000);
    expect(rec.continuous).toBe(true);
    rec.onresult({ results: [result("My name is Ken", true)] });
    await vi.advanceTimersByTimeAsync(3000);
    rec.onresult({ results: [result("My name is Ken", true), result("I like soccer")] });
    await vi.advanceTimersByTimeAsync(FREE_QUIET_MS + 1600);
    expect(await settled(a.result)).toBe("My name is Ken I like soccer");
    const b = listenFree(25_000);
    hear("I like dogs");
    b.stop();
    await vi.advanceTimersByTimeAsync(1600);
    expect(await settled(b.result)).toBe("I like dogs");
  });
  it("まえの ぶんも くりかえす 結果（Android）は 1回だけ", () => {
    expect(joinParts(["I", "I like", "I like dogs"])).toBe("I like dogs");
    expect(joinParts(["I like dogs", "I like cats"])).toBe("I like dogs I like cats");
  });
});

describe("認識の 書きかた", () => {
  it("3rd・50%・大きな 数・年・they'll", () => {
    expect(speechWords("3rd 21st 20th 12th")).toEqual(speechWords("third twenty first twentieth twelfth"));
    expect(matchOne("fifty percent", "50%").ok).toBe(true);
    expect(matchOne("they'll", "they will").ok).toBe(true);
    expect(numberWords(1950)).toBe("nineteen fifty");
    expect(numberWords(3800)).toBe("three thousand eight hundred");
    expect(speechWords("3,800 meters")).toEqual(speechWords("3800 meters"));
  });
  it("音読の 点は 書きかたで へらない", () => {
    expect(readAloudMatch("I'm 7. They're here.", "I am seven they are hear")).toBe(1);
    expect(readAloudMatch("I like dogs.", "banana")).toBe(0);
  });
});

describe("書く: 学校でも ○ の 書きかた", () => {
  const v = (e: string, a: string) => gradeLocally(e, a, "school").verdict;
  it("○", () => {
    for (const [e, a] of [
      ["I'm not sure about that.", "I am not sure about that."], ["She is a vet.", "She's a vet."], ["No, I don't.", "No, I do not."], ["I can't swim.", "I cannot swim."], ["We won't go.", "We will not go."],
      ["Yes, I do.", "Yes I do."], ["Stop the bus!", "Stop the bus."], ["Excuse me. I'm lost.", "Excuse me.I'm lost."], ["No, I can't. Sorry.", "No, I can't.Sorry."], ["I like dogs.", "I like dogs ."],
    ]) expect(v(e, a), a).toBe("PASS");
  });
  it("まちがいは いままでどおり ○に しない", () => {
    for (const [e, a] of [
      ["I'm not sure.", "Im not sure."], ["I'm not sure.", "i'm not sure."], ["I'm not sure.", "I'm not sure"], ["Are you OK?", "Are you OK."], ["I like dogs.", "I like dog."],
      ["I can't swim.", "I can swim."], ["He isn't here.", "He is here."], ["Let's go home.", "Lets go home."], ["On Monday, I run.", "On monday, I run."],
    ]) expect(v(e, a), a).not.toBe("PASS");
  });
  it("文を 書く 問題は 声を きける。ことば 1つは いままでどおり（声なし）", () => {
    const items = itemsOfLesson(getLesson(848)!);
    const q = (text: RegExp) => { const it = items.find((i) => i.schoolCore && text.test(i.text))!; return { it, q: makeQuestion(it, "spell", items, seededRng(1), 0, { lessonNo: 848 }) }; };
    const s = q(/ /);
    expect(s.q.audioText).toBe(s.it.text);
    const w = items.find((i) => i.kind === "WORD" && !i.text.includes(" "))!;
    expect(makeQuestion(w, "spell", items, seededRng(1), 0, { lessonNo: 848 }).audioText).toBeUndefined();
  });
});

describe("学習レポートの 月", () => {
  const now = new Date("2026-12-07T03:00:00Z");
  const months = (done: [number, string][], since?: string) => reportLinks(new Map(done), now, since ? new Date(since) : undefined).months.map((m) => m.month);
  it("登録する 前の 月は 出さない", () => {
    expect(months([], "2026-12-05T00:00:00Z")).toEqual(["2026-12"]);
    expect(months([[1, "2026-12-06"]], "2026-12-05T00:00:00Z")).toEqual(["2026-12"]);
    expect(months([], "2026-11-20T00:00:00Z")).toEqual(["2026-12", "2026-11"]);
  });
  it("おためしの きろくを ひきついだ 子は その 月から", () => {
    expect(months([[1, "2026-11-28"]], "2026-12-05T00:00:00Z")).toEqual(["2026-12", "2026-11"]);
  });
});
