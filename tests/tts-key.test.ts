/**
 * run15 D: エマ先生の 声（ElevenLabs で 前もって つくる 音声）
 *  - キー（ハッシュ）は 生成スクリプトと ブラウザで 同じ
 *  - 先生の セグメント・ことば・ほめことば が 生成の 一覧に 入る
 *  - Range（iPhone の Safari）・字幕の すすめ方
 *  - ひみつを 書かない・表示しない
 */
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { LESSONS } from "@/lib/curriculum";
import { buildTeacherTimeline } from "@/lib/teacher/timeline";
import { TTS_VOICE, ttsAudioKey, ttsAudioUrl } from "@/lib/speech/ttsConfig";
import { isTtsHash, itemTtsText, normalizeTtsText, segmentTtsText, speakTtsText, ttsHash } from "@/lib/speech/ttsKey";
import { allTtsJobs, lessonTtsJobs, ttsChars } from "@/lib/speech/ttsPlan";
import { parseByteRange } from "@/lib/speech/ttsRange";
import { PRAISE_EN } from "@/lib/speech/speakCheck";
import { unitAtFraction } from "@/components/teacher/useTeacherPlayer";

const src = (p: string) => readFileSync(path.join(__dirname, "..", p), "utf8");
/** ぜんぶの レッスンの 一覧（おもいので 1 回だけ つくる） */
let allCache: ReturnType<typeof allTtsJobs> | null = null;
const allJobs = () => (allCache ??= allTtsJobs(LESSONS));

describe("ttsHash", () => {
  it("同じ 文は 同じ・ちがう 文は ちがう・形は 22 文字", () => {
    const a = ttsHash("Hello. Hello.");
    expect(a).toBe(ttsHash("Hello.   Hello. "));
    expect(a).not.toBe(ttsHash("Hello."));
    expect(isTtsHash(a)).toBe(true);
    expect(ttsHash("")).toBe("");
    expect(ttsHash("   ")).toBe("");
  });
  it("ぜんぶの 文で かさならない（47,000 文 くらい）", { timeout: 180_000 }, () => {
    const jobs = allJobs();
    const texts = new Map<string, string>();
    for (const j of jobs) {
      const prev = texts.get(j.hash);
      if (prev !== undefined) expect(prev).toBe(j.text);
      texts.set(j.hash, j.text);
      expect(isTtsHash(j.hash)).toBe(true);
    }
    expect(jobs.length).toBeGreaterThan(10_000);
  });
  it("置き場所の キー・URL", () => {
    const h = ttsHash("Hi!");
    expect(ttsAudioKey(h)).toBe(`tts/audio/${h}.mp3`);
    expect(ttsAudioUrl(h)).toBe(`/tts/audio/${h}.mp3`);
    // run15 E: URL は デプロイの しずかな ファイル（public/ + キー）。Blob の 操作を つかわない
    expect(`/${ttsAudioKey(h)}`).toBe(ttsAudioUrl(h));
  });
});

describe("生成の 一覧と ブラウザが 同じ キーを つかう", () => {
  it("L1〜L30 の 先生の セグメント（あいて 4 人 ＋ なし）は ぜんぶ 一覧に ある", { timeout: 120_000 }, () => {
    for (const lesson of LESSONS.slice(0, 30)) {
      const set = new Set(lessonTtsJobs(lesson).map((j) => j.hash));
      for (const partner of [undefined, "haru", "riko", "kiko", "birimo"]) {
        for (const seg of buildTeacherTimeline(lesson, { partner }).segments) {
          expect(set.has(ttsHash(segmentTtsText(seg))), `L${lesson.lessonNo} ${seg.index}`).toBe(true);
        }
      }
    }
  });
  it("ことば・表現・TPR は タップ（speakItem）と カード（speak）の どちらの 文も ある", () => {
    const l1 = LESSONS[0];
    const set = new Set(lessonTtsJobs(l1).map((j) => j.hash));
    for (const w of [...l1.vocab.map((v) => v.en), ...l1.school.expressions.map((e) => e.en), ...l1.tpr.map((t) => t.en)]) {
      if (/[～〜＿]|__/.test(w)) continue;
      expect(set.has(ttsHash(itemTtsText(w))), w).toBe(true);
      expect(set.has(ttsHash(speakTtsText(w, "en"))), w).toBe(true);
    }
  });
  it("ほめことばは さいしょ（L1）", () => {
    const jobs = allTtsJobs(LESSONS.slice(0, 2));
    for (const p of PRAISE_EN) expect(jobs.some((j) => j.kind === "praise" && j.text === speakTtsText(p))).toBe(true);
    expect(jobs.slice(0, PRAISE_EN.length).every((j) => j.kind === "praise")).toBe(true);
  });
  it("じゅんばんは レッスン 1 から（L1〜360 が さき）", { timeout: 180_000 }, () => {
    const jobs = allJobs();
    let last = 0;
    for (const j of jobs) { expect(j.lessonNo).toBeGreaterThanOrEqual(last); last = j.lessonNo; }
  });
  it("読む 文に 絵文字・記号が ない", () => {
    const bad = /[\p{Extended_Pictographic}/*#|★♪]/u;
    for (const j of allTtsJobs(LESSONS.slice(0, 60))) expect(bad.test(j.text), j.text).toBe(false);
  });
  it("speak() と 先生の プレイヤーは この キーで 音声を さがし、なければ ブラウザの 読み上げ", () => {
    const tts = src("src/lib/speech/tts.ts");
    expect(tts).toMatch(/speakTtsText\(text, l\)/);
    expect(tts).toMatch(/browserSpeak\(text, rate, lang\)/);
    const player = src("src/components/teacher/useTeacherPlayer.ts");
    // 改善ループ 15: さいしょの セグメントだけ まつ 時間（2つめの 引数）が つく
    expect(player).toMatch(/ttsUrlFor\(segmentTtsText\(seg\)(, [^)]*)?\)/);
    expect(player).toMatch(/if \(!spoken\)/);
  });
  it("文字数は 送る 文字の 数", () => {
    expect(ttsChars("Hello, everyone! こんにちは。エマせんせい だよ。")).toBe(33);
    expect(normalizeTtsText(" a  b ")).toBe("a b");
  });
});

describe("Range（iPhone の Safari）", () => {
  it("bytes=a-b / a- / -n / なし / こたえられない", () => {
    expect(parseByteRange(null, 100)).toBeNull();
    expect(parseByteRange("bytes=0-1", 100)).toEqual({ start: 0, end: 1 });
    expect(parseByteRange("bytes=10-", 100)).toEqual({ start: 10, end: 99 });
    expect(parseByteRange("bytes=-10", 100)).toEqual({ start: 90, end: 99 });
    expect(parseByteRange("bytes=0-1000", 100)).toEqual({ start: 0, end: 99 });
    expect(parseByteRange("bytes=200-300", 100)).toBe("invalid");
    expect(parseByteRange("bytes=0-1,5-6", 100)).toBeNull();
  });
});

describe("音声の 位置 → 字幕の 単位", () => {
  const units = [{ ms: 1000 }, { ms: 3000 }];
  it("見つもりの わりあいで わける", () => {
    expect(unitAtFraction(units, 0).index).toBe(0);
    expect(unitAtFraction(units, 0.2).index).toBe(0);
    expect(unitAtFraction(units, 0.3)).toEqual({ index: 1, start: 0.25, share: 0.75 });
    expect(unitAtFraction(units, 1.2).index).toBe(1);
  });
});

describe("ひみつ", () => {
  it("声の 設定は ひみつ では ない（キーを 書かない）", () => {
    const cfg = src("src/lib/speech/ttsConfig.ts");
    expect(cfg).not.toMatch(/sk_[A-Za-z0-9]{10,}/);
    expect(TTS_VOICE.voiceId).toMatch(/^[A-Za-z0-9]{20}$/);
    expect(TTS_VOICE.modelId).toMatch(/multilingual/);
  });
  it("生成スクリプトは キーを 表示しない・環境変数に 書かない（Vercel に 入れない）", () => {
    const s = src("scripts/tts-generate.ts");
    expect(s).not.toMatch(/console\.(log|error)\([^)]*ELEVENLABS_API_KEY\s*\]/);
    expect(s).not.toMatch(/console\.(log|error)\([^)]*process\.env\.(ELEVENLABS_API_KEY|BLOB_READ_WRITE_TOKEN)/);
    expect(s).not.toMatch(/vercel env add/);
    expect(src(".gitignore")).toMatch(/^\.data\/$/m);
  });
  it("音声の API は ハッシュの 形だけ うけつける", () => {
    const r = src("src/app/api/tts/[name]/route.ts");
    expect(r).toMatch(/\[0-9a-z\]\{22\}\)\\\.mp3/);
    expect(r).toMatch(/private, max-age=31536000, immutable/);
  });
});
