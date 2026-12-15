import { readFileSync } from "node:fs";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { externalBrowserUrl, inAppBrowser } from "@/lib/device/inApp";
import { gatePageHtml } from "@/lib/siteGate";
import { canUseRecorded, yearlyItemLines } from "@/lib/yearly/audio";
import type { ChoiceItem } from "@/lib/yearly/types";

const src = (f: string) => readFileSync(path.join(__dirname, "..", f), "utf8");
const LINE_UA = "Mozilla/5.0 (Linux; Android 14; Pixel 7 Build/UQ1A; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/131.0 Mobile Safari/537.36 Line/14.21.0/IAB";
const SAFARI_UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1";

describe("改善ループ 23: LINE の 中の ブラウザ", () => {
  it("LINE・ほかの アプリ・ふつうの ブラウザを 見わける", () => {
    expect(inAppBrowser(LINE_UA)).toBe("line");
    expect(inAppBrowser(`${SAFARI_UA} Instagram 300.0`)).toBe("other");
    expect(inAppBrowser(SAFARI_UA)).toBeNull();
    expect(inAppBrowser(`${SAFARI_UA} online/1 Timeline`)).toBeNull();
    expect(inAppBrowser(null)).toBeNull();
  });
  it("openExternalBrowser=1 を 1回だけ・# の まえに つける", () => {
    expect(externalBrowserUrl("/map")).toBe("/map?openExternalBrowser=1");
    expect(externalBrowserUrl("https://a.example/d/x?y=1#z")).toBe("https://a.example/d/x?y=1&openExternalBrowser=1#z");
    expect(externalBrowserUrl("/map?openExternalBrowser=1")).toBe("/map?openExternalBrowser=1");
  });
  it("合い言葉の 画面は LINE の ときだけ ボタンを 出す（行き先は おなじ サイトの パスだけ）", () => {
    expect(gatePageHtml("/map", null, LINE_UA)).toContain('href="/map?openExternalBrowser=1"');
    expect(gatePageHtml("//evil.example", null, LINE_UA)).toContain('href="/?openExternalBrowser=1"');
    expect(gatePageHtml('/a"><script>x</script>', null, LINE_UA)).not.toContain("<script>");
    expect(gatePageHtml("/map", null, SAFARI_UA)).not.toContain("openExternalBrowser");
  });
});

describe("改善ループ 23: レッスンの そとも エマ先生の 声", () => {
  afterEach(() => { vi.unstubAllGlobals(); vi.resetModules(); });

  async function setup(have: string[], opts: { synth: boolean; fail?: boolean }) {
    vi.resetModules();
    const played: string[] = [];
    const spoken: string[] = [];
    vi.stubGlobal("Audio", class {
      src = ""; preload = ""; muted = false; playbackRate = 1; defaultPlaybackRate = 1; currentTime = 0; duration = 1;
      onended: (() => void) | null = null; onerror: (() => void) | null = null; onloadedmetadata: (() => void) | null = null;
      play() {
        if (opts.fail) return Promise.reject(new Error("404"));
        played.push(this.src);
        setTimeout(() => { this.currentTime = 0.9; }, 100);
        setTimeout(() => this.onended?.(), 250);
        return Promise.resolve();
      }
      pause() {}
    });
    if (opts.synth) vi.stubGlobal("SpeechSynthesisUtterance", class { onstart?: () => void; onend?: () => void; constructor(public text: string) {} });
    const synth = { speak(u: { text: string; onstart?: () => void; onend?: () => void }) { spoken.push(u.text); u.onstart?.(); setTimeout(() => u.onend?.(), 5); }, cancel() {}, getVoices: () => [] };
    vi.stubGlobal("window", { addEventListener() {}, ...(opts.synth ? { speechSynthesis: synth } : {}) });
    const { ttsHash, speakTtsText } = await import("@/lib/speech/ttsKey");
    const { buildTtsIndex } = await import("@/lib/speech/ttsConfig");
    const body = buildTtsIndex(have.map((t) => ttsHash(speakTtsText(t, "en"))));
    vi.stubGlobal("fetch", async () => new Response(body, { headers: { "content-type": "text/plain" } }));
    await (await import("@/lib/speech/ttsAudio")).loadTtsManifest();
    return { played, spoken, tts: await import("@/lib/speech/tts") };
  }

  it("としょかん: mp3 が ある 文は mp3・ことばの ハイライトは すすんで -1 で おわる", async () => {
    const { played, spoken, tts } = await setup(["Haru sees a little yellow friend."], { synth: true });
    const seen: number[] = [];
    await tts.speakTracked("Haru sees a little yellow friend.", 1, (i) => seen.push(i)).done;
    expect(played).toHaveLength(1);
    expect(spoken).toEqual([]);
    expect(seen[0]).toBe(0);
    expect(seen.at(-2)).toBe(5);
    expect(seen.at(-1)).toBe(-1);
  });
  it("としょかん: mp3 が ない・ならせない ときは ブラウザの 声", async () => {
    const a = await setup(["Other."], { synth: true });
    await a.tts.speakTracked("Hello there.", 1, () => {}).done;
    expect(a.played).toEqual([]);
    expect(a.spoken).toEqual(["Hello there."]);
    const b = await setup(["Hello there."], { synth: true, fail: true });
    await b.tts.speakTracked("Hello there.", 1, () => {}).done;
    expect(b.spoken).toEqual(["Hello there."]);
  });
  it("としょかん: とめたら ブラウザの 声に もどらない", async () => {
    const { spoken, tts } = await setup(["Hello there."], { synth: true });
    const t = tts.speakTracked("Hello there.", 1, () => {});
    t.cancel();
    await t.done;
    expect(spoken).toEqual([]);
  });
  it("まとめ: さいごの「Great job! See you tomorrow!」は 文ごとの mp3・ブラウザの 声が なくても なる", async () => {
    const { played, tts } = await setup(["Great job!", "See you tomorrow!"], { synth: false });
    await tts.speakSentences("Great job! See you tomorrow!");
    expect(played).toHaveLength(2);
    const p = src("src/components/recap/RecapPlayer.tsx");
    expect(p).toMatch(/const ok = !!synth \|\| typeof Audio !== "undefined"/);
    expect(p).toMatch(/speakSentences\(s\.en!\)/);
  });

  it("ちからだめし: 会話の ふたりは ブラウザの 声・ブラウザの 声が なければ mp3・1つでも mp3 が なければ ブラウザの 声", () => {
    const dialog = { id: "x", skill: "listening", format: "dialog", audio: [{ speaker: "A", en: "Hi." }, { speaker: "B", en: "Hello." }], prompt: "Who?", choices: ["a", "b"], answer: 0 } as ChoiceItem;
    const lines = yearlyItemLines(dialog, 3);
    expect(lines.map((l) => l.en)).toEqual(["Hi.", "Hello.", "Question. Who?"]);
    expect(canUseRecorded(lines, () => true, true)).toBe(false);
    expect(canUseRecorded(lines, () => true, false)).toBe(true);
    expect(canUseRecorded(lines, (t) => t !== "Hi.", false)).toBe(false);
    const resp = { id: "y", skill: "listening", format: "response", audio: [{ speaker: "N", en: "How are you?" }], choices: ["Good.", "Blue.", "Two."], answer: 0 } as ChoiceItem;
    expect(yearlyItemLines(resp, 1).map((l) => l.en)).toEqual(["How are you?", "1. Good.", "2. Blue.", "3. Two."]);
    expect(yearlyItemLines(resp, 3).map((l) => l.en)).toEqual(["How are you?"]);
    expect(canUseRecorded(yearlyItemLines(resp, 1), () => true, true)).toBe(true);
  });

  it("声の 計画: としょかん・まとめ・ちからだめしの 文が 入り、レッスンの じゅんばんの まま・「そろった レッスン」には 数えない", { timeout: 180_000 }, async () => {
    const { LESSONS } = await import("@/lib/curriculum");
    const { allTtsJobs, LATER_KINDS } = await import("@/lib/speech/ttsPlan");
    const { extraTtsLines } = await import("@/lib/speech/ttsExtra");
    const extra = await extraTtsLines();
    const jobs = allTtsJobs(LESSONS.slice(0, 30), extra);
    const kinds = new Set(jobs.map((j) => j.kind));
    expect(kinds.has("library") && kinds.has("yearly")).toBe(true);
    expect(jobs.some((j) => j.kind === "library" && j.text.includes("Haru sees a little yellow friend."))).toBe(true);
    let last = 0;
    for (const j of jobs) { expect(j.lessonNo).toBeGreaterThanOrEqual(last); last = j.lessonNo; }
    expect(new Set(jobs.map((j) => j.hash)).size).toBe(jobs.length);
    expect(extra.every((e) => LATER_KINDS.has(e.kind) && e.lessonNo >= 1 && e.lessonNo <= 1200)).toBe(true);
    // まとめは 授業に ない 行だけ（まるごとの mp3 が ある 行を 文ごとに もういちど つくらない）
    expect(jobs.filter((j) => j.kind === "recap").length).toBeLessThan(10);
    // extra を わたさなければ いままでと おなじ
    expect(allTtsJobs(LESSONS.slice(0, 3)).some((j) => ["library", "recap", "yearly"].includes(j.kind))).toBe(false);
  });
});
