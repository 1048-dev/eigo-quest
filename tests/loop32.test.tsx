/**
 * 改善ループ 32: としょかんの クイズを 1・2年でも とける ように（選択肢の 🔊）・いっしょに きく 文の 声を そろえる・
 * 声の 計画（レッスンで つかう 文を あとまわしに しない・フリートーク・モンスターの ことば）。
 */
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { StoryQuiz } from "@/components/library/StoryQuiz";
import { MonsterCard } from "@/components/monsters/MonsterCard";
import { loadStoryStage, loadTalkThemes } from "@/lib/library/catalog";
import { LESSONS } from "@/lib/curriculum";
import { MONSTERS } from "@/lib/game/monsters";
import { allTtsJobs, type ExtraTtsLine } from "@/lib/speech/ttsPlan";
import { conversationTtsLines } from "@/lib/conversation/engine";
import { themeConversation } from "@/lib/library/talk";
import { speakTtsText, ttsHash } from "@/lib/speech/ttsKey";

afterEach(() => { vi.unstubAllGlobals(); vi.resetModules(); vi.doUnmock("@/lib/speech/ttsAudio"); });

describe("としょかんの クイズ", () => {
  it("えらぶ まえに どの 選択肢も 🔊 で きける", async () => {
    const story = (await loadStoryStage(1))[0]!;
    const html = renderToStaticMarkup(<StoryQuiz questions={story.questions} onDone={() => {}} />);
    for (const c of story.questions[0]!.choices) expect(html).toContain(`aria-label="${c}（きく）"`);
    expect(html.match(/data-hear/g)).toHaveLength(3);
    expect(html).toContain("🔊 で きいてから えらべるよ");
  });
});

describe("モンスターの カード", () => {
  it("大きい カードの 英単語は おすと きこえる・小さい カードには 出さない", () => {
    const m = MONSTERS[0]!;
    expect(renderToStaticMarkup(<MonsterCard id={m.id} size="lg" />).match(/data-hear/g)).toHaveLength(m.words.length);
    expect(renderToStaticMarkup(<MonsterCard id={m.id} size="sm" />)).not.toContain("data-hear");
    expect(renderToStaticMarkup(<MonsterCard id={m.id} size="lg" owned={false} />)).not.toContain("data-hear");
  });
});

describe("いっしょに きく 文の 声を そろえる（oneVoice）", () => {
  const load = async (have: string[], synth = true) => {
    vi.stubGlobal("window", synth ? { speechSynthesis: { getVoices: () => [], cancel() {}, speak() {} } } : {});
    if (synth) vi.stubGlobal("SpeechSynthesisUtterance", class {});
    vi.doMock("@/lib/speech/ttsAudio", () => ({
      ttsManifestReady: () => true, ttsUrlNow: (t: string) => (have.includes(t) ? `/tts/audio/${t}.mp3` : null), ttsUrlFor: async () => null,
      loadTtsManifest: async () => new Set(), playTtsUrl: () => ({ done: Promise.resolve(true) }), prefetchTts() {}, stopTtsAudio() {},
    }));
    return (await import("@/lib/speech/tts")).oneVoice;
  };

  it("1つでも エマ先生の 声が なければ ぜんぶ ブラウザの 声", async () => {
    const oneVoice = await load(["on a box", "on a bed"]);
    expect(oneVoice({ texts: ["on a box", "on a bed"] })).toBe(true);
    expect(oneVoice({ texts: ["on a box", "on a bed", "on a car"] })).toBe(false);
    expect(oneVoice(undefined)).toBe(true);
  });

  it("かいわは 8わり あれば エマ先生の 声（L27 は 4 文だけ ない）", async () => {
    const oneVoice = await load(["a", "b", "c", "d"]);
    expect(oneVoice({ texts: ["a", "b", "c", "d", "e"], share: 0.8 })).toBe(true);
    expect(oneVoice({ texts: ["a", "b", "c", "e", "f"], share: 0.8 })).toBe(false);
  });

  it("ブラウザの 声が ない ときは、ある 声だけでも ならす", async () => {
    const oneVoice = await load(["a"], false);
    expect(oneVoice({ texts: ["a", "b"] })).toBe(true);
  });
});

describe("声の 計画", () => {
  it("さきの レッスンの としょかんの 文でも、かいわで つかうなら かいわの もの（あとまわしに しない）", () => {
    const some = LESSONS.slice(0, 30);
    const extra: ExtraTtsLine[] = [{ text: "What can you do?", lessonNo: 1, kind: "yearly" }, { text: "Only in a story.", lessonNo: 1, kind: "library" }];
    const jobs = allTtsJobs(some, extra);
    const kindOf = (t: string) => jobs.find((j) => j.hash === ttsHash(speakTtsText(t, "en")))?.kind;
    expect(kindOf("What can you do?")).toBe("conversation");
    expect(kindOf("Only in a story.")).toBe("library");
    expect(jobs.map((j) => j.lessonNo)).toEqual(jobs.map((j) => j.lessonNo).sort((a, b) => a - b));
  });

  it("フリートークの あいての 文と モンスターの ことばも 入って いる", async () => {
    const { extraTtsLines } = await import("@/lib/speech/ttsExtra");
    const texts = new Set((await extraTtsLines()).map((e) => e.text));
    for (const t of await loadTalkThemes()) for (const l of conversationTtsLines(themeConversation(t), t.character, 1)) expect(texts.has(l), l).toBe(true);
    for (const m of MONSTERS) for (const w of m.words) expect(texts.has(w.en), w.en).toBe(true);
  }, 120_000);
});

describe("手元の ビルド", () => {
  it("メモリ 8 GB の PC で おちない 設定は 手元だけ（Vercel は 既定の まま）", () => {
    const src = readFileSync("next.config.ts", "utf8");
    expect(src).toMatch(/E2E_BUILD \|\| !process\.env\.VERCEL \? \{ experimental: \{ cpus: 2, webpackMemoryOptimizations: true, webpackBuildWorker: true \} \} : \{\}/);
  });
});
