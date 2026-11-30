/**
 * run15 C: しぜんな 速さ（ふつう 1.0・まち時間 はんぶん・ゆっくり／ふつう／はやい を 端末に おぼえる）と
 * しぜんな 声（Natural / Neural / Online …）・記号や 絵文字を 読まない こと。
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import {
  DEFAULT_SPEECH_RATE, SPEECH_RATES, SPEECH_RATE_KEY, cleanForSpeech, loadSpeechRate, nextSpeechRate, normalizeSpeechRate,
  pickNaturalVoice, rateLabelJa, saveSpeechRate, speechLangOf, speechSentences, stripSymbols, voiceScore,
} from "@/lib/speech/voice";
import { MS_SEGMENT_GAP, PLAYER_SEGMENT_GAP_MS, playerPauseMs } from "@/lib/teacher/timing";
import { buildTeacherTimeline, speakable } from "@/lib/teacher/timeline";
import { LESSONS } from "@/lib/curriculum";

const v = (name: string, lang: string) => ({ name, lang }) as SpeechSynthesisVoice;
const src = (p: string) => readFileSync(path.join(__dirname, "..", p), "utf8");

describe("速さ", () => {
  it("ゆっくり 0.85 / ふつう 1.0 / はやい 1.15。ふつうが はじめ", () => {
    expect([...SPEECH_RATES]).toEqual([0.85, 1, 1.15]);
    expect(DEFAULT_SPEECH_RATE).toBe(1);
    expect(SPEECH_RATES.map(rateLabelJa)).toEqual(["ゆっくり", "ふつう", "はやい"]);
  });
  it("いちばん 近い 速さに そろえる（むかしの 0.8 は ゆっくり）", () => {
    expect(normalizeSpeechRate(0.8)).toBe(0.85);
    expect(normalizeSpeechRate("1.15")).toBe(1.15);
    expect(normalizeSpeechRate(2)).toBe(1.15);
    expect(normalizeSpeechRate("abc")).toBe(1);
    expect(normalizeSpeechRate(undefined)).toBe(1);
    expect(nextSpeechRate(0.85)).toBe(1);
    expect(nextSpeechRate(1.15)).toBe(0.85);
  });

  describe("端末に おぼえる", () => {
    const g = globalThis as unknown as { window?: unknown };
    afterEach(() => { delete g.window; });
    it("save → load", () => {
      const store = new Map<string, string>();
      g.window = { localStorage: { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, x: string) => void store.set(k, x) } };
      expect(loadSpeechRate()).toBe(1);
      expect(saveSpeechRate(1.15)).toBe(1.15);
      expect(store.get(SPEECH_RATE_KEY)).toBe("1.15");
      expect(loadSpeechRate()).toBe(1.15);
      saveSpeechRate(0.8);
      expect(loadSpeechRate()).toBe(0.85);
    });
    it("localStorage が つかえなくても ふつう", () => {
      g.window = { localStorage: { getItem: () => { throw new Error("blocked"); }, setItem: () => { throw new Error("blocked"); } } };
      expect(loadSpeechRate()).toBe(1);
      expect(saveSpeechRate(0.85)).toBe(0.85);
      delete g.window;
      expect(loadSpeechRate()).toBe(1);
    });
  });

  it("プレイヤーの きりかえは 見つもりの はんぶん、カウントダウンも みじかく", () => {
    expect(PLAYER_SEGMENT_GAP_MS).toBe(MS_SEGMENT_GAP / 2);
    expect(playerPauseMs(0)).toBe(0);
    expect(playerPauseMs(3500)).toBeLessThan(3500);
    expect(playerPauseMs(3500)).toBeGreaterThanOrEqual(1500);
    expect(playerPauseMs(1000)).toBe(1500);
  });

  it("基準の 速さを おとさない（rate × 0.9 を しない）・0.8 の ボタンは もう ない", () => {
    for (const f of ["src/lib/speech/tts.ts", "src/components/teacher/useTeacherPlayer.ts"]) {
      expect(src(f), f).not.toMatch(/rate\s*\*\s*0\.9|\*\s*0\.9\s*:/);
    }
    expect(src("src/components/teacher/useTeacherPlayer.ts")).toContain("PLAYER_SEGMENT_GAP_MS");
    expect(src("src/components/teacher/VirtualClassroom.tsx")).not.toContain("rate === 0.8");
    expect(src("src/components/teacher/VirtualClassroom.tsx")).toContain("SpeedPicker");
  });
});

describe("しぜんな 声を えらぶ", () => {
  it("Natural / Neural / Online / Enhanced / Premium / Siri / Google を えらぶ", () => {
    const en = [v("Microsoft David - English (United States)", "en-US"), v("Microsoft Zira - English (United States)", "en-US"),
      v("Microsoft Ava Online (Natural) - English (United States)", "en-US"), v("Google US English", "en-US")];
    expect(pickNaturalVoice(en, "en")?.name).toContain("Natural");
    expect(pickNaturalVoice([v("Samantha", "en-US"), v("Samantha (Enhanced)", "en-US")], "en")?.name).toBe("Samantha (Enhanced)");
    expect(pickNaturalVoice([v("Microsoft Zira", "en-US"), v("Google US English", "en-US")], "en")?.name).toBe("Google US English");
    const ja = [v("Microsoft Haruka - Japanese (Japan)", "ja-JP"), v("Microsoft Nanami Online (Natural) - Japanese (Japan)", "ja-JP"), v("Kyoko", "ja-JP")];
    expect(pickNaturalVoice(ja, "ja")?.name).toContain("Nanami");
  });
  it("女性を 優先・ロボットっぽい 声は さげる・en-US を 優先", () => {
    expect(pickNaturalVoice([v("Microsoft Guy Online (Natural)", "en-US"), v("Microsoft Jenny Online (Natural)", "en-US")], "en")?.name).toContain("Jenny");
    expect(pickNaturalVoice([v("Zarvox", "en-US"), v("Fred", "en-US"), v("Karen", "en-AU")], "en")?.name).toBe("Karen");
    expect(pickNaturalVoice([v("Google UK English Female", "en-GB"), v("Google US English", "en-US")], "en")?.name).toBe("Google US English");
  });
  it("その 言語の 声が なければ null", () => {
    expect(pickNaturalVoice([v("Kyoko", "ja-JP")], "en")).toBeNull();
    expect(pickNaturalVoice([], "ja")).toBeNull();
    expect(voiceScore(v("Kyoko", "ja-JP"), "en")).toBe(-Infinity);
    expect(pickNaturalVoice([v("Daniel", "en_GB")], "en")?.name).toBe("Daniel");
  });
});

describe("記号・絵文字を 読まない", () => {
  it("絵文字と 記号を とる", () => {
    expect(cleanForSpeech("👋 Hello! 🎉")).toBe("Hello!");
    expect(cleanForSpeech("/s/ /s/ sun")).toBe("s s sun");
    expect(cleanForSpeech("I'm ～.")).toBe("I'm.");
    expect(cleanForSpeech("Who helps? ― A tiny breeze.")).toBe("Who helps? A tiny breeze.");
    expect(cleanForSpeech("★ Great job! ♪ #1 *")).toBe("Great job! 1");
    expect(cleanForSpeech("👨‍👩‍👧 family 🇯🇵")).toBe("family");
    expect(cleanForSpeech("きょうの ことば 📚：「hello」", "ja")).toBe("きょうの ことば ：hello");
    expect(cleanForSpeech("T-shirt, please.")).toBe("T-shirt, please.");
    expect(cleanForSpeech("🎤🎤")).toBe("");
  });
  it("stripSymbols は ことばと 区切りを かえない", () => {
    expect(stripSymbols("Hello, Ms. Emma! I'm fine.").trim()).toBe("Hello, Ms. Emma! I'm fine.");
    expect(stripSymbols("🍎 apple").trim()).toBe("apple");
  });
  it("文ごとに わける（Ms. で わけない）", () => {
    expect(speechSentences("Hello, everyone! It's me, Ms. Emma. Are you ready?")).toEqual(["Hello, everyone!", "It's me, Ms. Emma.", "Are you ready?"]);
    expect(speechSentences("こんにちは！ エマせんせい だよ。", "ja")).toEqual(["こんにちは！", "エマせんせい だよ。"]);
    expect(speechSentences("... !")).toEqual([]);
    expect(speechLangOf("Hello!")).toBe("en");
    expect(speechLangOf("こんにちは")).toBe("ja");
  });
  it("先生の 読み上げ（speak）に 絵文字・記号が 入らない（ぜんぶの レッスン）", () => {
    const bad = /[\p{Extended_Pictographic}/*#|★♪]/u;
    expect(speakable("👋 Hello!", "en")).toBe("Hello!");
    for (const lesson of LESSONS) {
      const tl = buildTeacherTimeline(lesson);
      for (const s of tl.segments) for (const u of s.units) expect(bad.test(u.speak), `L${lesson.lessonNo} ${u.speak}`).toBe(false);
    }
  });
});
