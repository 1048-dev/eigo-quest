/**
 * 改善ループ 117（PLAN「Update Dec 20 Emma motion」C）: エマ先生の 話す 口。
 */
import { describe, expect, it } from "vitest";
import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { getLesson } from "@/lib/curriculum";
import { buildTeacherTimeline, segmentDurationMs } from "@/lib/teacher/timeline";
import { EMMA_MOUTH, EMMA_MOUTH_SHAPES } from "@/lib/art/emmaMouthManifest";
import { EMMA_BLINK } from "@/lib/art/emmaBlinkManifest";
import { emmaMouthShape, hasEmmaMouth, MOUTH_SILENT, MOUTH_SOFT } from "@/lib/teacher/emmaMouth";
import { emmaPosePool, pickEmmaPose, type EmmaPhotoPose } from "@/lib/teacher/emmaPose";
import { envelopeFromSamples, levelAt } from "@/lib/speech/audioEnvelope";
import { EmmaPhoto } from "@/components/teacher/EmmaAnimated";

const ROOT = process.cwd();
const MOUTH = path.join(ROOT, "public", "art", "characters", "mouth");
const POSES = Object.keys(EMMA_MOUTH);

describe("改善ループ 117: エマ先生の 口の 絵", () => {
  it("7 ポーズ × 口 6 の 小さな 絵が あり、大きさが 一覧の 箱と おなじ", async () => {
    expect(POSES.sort()).toEqual(["book", "goodbye", "happy", "nod", "open_hands", "point", "think"]);
    expect([...EMMA_MOUTH_SHAPES]).toEqual(["small", "a", "e", "o", "u", "f"]);
    for (const pose of POSES) {
      const box = EMMA_MOUTH[pose];
      // 口は 目の 下・立ち絵の なか
      expect(box.y, pose).toBeGreaterThanOrEqual(EMMA_BLINK[pose].y + EMMA_BLINK[pose].h - 4);
      expect(box.x + box.w).toBeLessThanOrEqual(470);
      expect(box.y + box.h).toBeLessThan(260);
      for (const s of EMMA_MOUTH_SHAPES) {
        const f = path.join(MOUTH, `emma-${pose}-${s}.webp`);
        expect(existsSync(f), f).toBe(true);
        expect(statSync(f).size).toBeLessThan(4000);
        const m = await sharp(f).metadata();
        expect([m.width, m.height], f).toEqual([box.w, box.h]);
      }
    }
  });

  it("プロンプト 42 行・Gemini は 120 回 まで", () => {
    const md = readFileSync(path.join(ROOT, "docs", "final", "art", "motion-prompts.md"), "utf8");
    expect(md.match(/^- `emma-[a-z_]+-m-[a-z]+`:/gm)?.length).toBe(42);
    const state = path.join(ROOT, ".motion-art", "state.json");
    if (existsSync(state)) expect(JSON.parse(readFileSync(state, "utf8")).calls).toBeLessThanOrEqual(120);
  });

  it("口の 絵が ある ポーズで 話す 時間の 80% いじょう（L1..1200 を 40 おき）", () => {
    let on = 0, total = 0;
    for (let n = 1; n <= 1200; n += 40) {
      const tl = buildTeacherTimeline(getLesson(n)!, { partner: "haru" });
      let cur: EmmaPhotoPose | undefined; let key = "";
      const show = (pool: readonly EmmaPhotoPose[], seed: number) => { const k = `${pool.join(",")}|${seed}`; if (k !== key) { key = k; cur = pickEmmaPose(pool, seed, cur); } return cur!; };
      tl.segments.forEach((seg, i) => {
        const d = segmentDurationMs({ ...seg, pauseMs: 0 }, 1);
        const early = ["wave", "clap", "nod", "open_hands"].includes(seg.gesture);
        const a = show(emmaPosePool({ gesture: seg.gesture, kind: seg.kind, phase: "speaking" }), i * 3);
        const first = early ? Math.min(d, 3500) : d;
        total += first; if (hasEmmaMouth(a)) on += first;
        if (early && d > 3500) { const b = show(emmaPosePool({ gesture: "talk", kind: seg.kind, phase: "speaking" }), i * 3); total += d - 3500; if (hasEmmaMouth(b)) on += d - 3500; }
        if (seg.pauseMs || seg.speakTarget) show(emmaPosePool({ gesture: "open_hands", kind: seg.kind, phase: "listening" }), i * 3 + 1);
      });
    }
    expect(on / total).toBeGreaterThan(0.8);
  });
});

describe("改善ループ 117: 口の かたちを えらぶ", () => {
  it("文字の 口 ＋ 声の 大きさ", () => {
    expect(emmaMouthShape("rest", 1)).toBeNull();
    expect(emmaMouthShape("m", 1)).toBeNull();
    expect(emmaMouthShape("a", MOUTH_SILENT / 2)).toBeNull(); // しずか → とじる
    expect(emmaMouthShape("a", (MOUTH_SILENT + MOUTH_SOFT) / 2)).toBe("small");
    expect(emmaMouthShape("o", (MOUTH_SILENT + MOUTH_SOFT) / 2)).toBe("small");
    expect(emmaMouthShape("a", 0.9)).toBe("a");
    expect(emmaMouthShape("e", 0.9)).toBe("e");
    expect(emmaMouthShape("o", 0.9)).toBe("o");
    expect(emmaMouthShape("u", 0.2)).toBe("u");
    expect(emmaMouthShape("f", 0.2)).toBe("f");
    // 大きさが わからない（ブラウザの 読み上げ）→ 文字の 口だけ
    expect(emmaMouthShape("a", null)).toBe("a");
    expect(emmaMouthShape("rest", null)).toBeNull();
  });

  it("声の 大きさの 表: 無音は 0・音の ある ところは 1 ちかく・はみだしは 0", () => {
    const sr = 22050;
    const s = new Float32Array(sr); // 1 秒: 前半 無音・後半 440 Hz
    for (let i = sr / 2; i < sr; i++) s[i] = 0.5 * Math.sin((2 * Math.PI * 440 * i) / sr);
    const env = envelopeFromSamples(s, sr);
    expect(env.length).toBe(Math.ceil(sr / Math.round(sr * 0.02)));
    expect(levelAt(env, 0.1)).toBe(0);
    expect(levelAt(env, 0.8)).toBeGreaterThan(0.9);
    expect(levelAt(env, 5)).toBe(0);
    expect(levelAt(env, -1)).toBe(0);
    expect(Array.from(envelopeFromSamples(new Float32Array(1000), sr)).every((v) => v === 0)).toBe(true);
  });

  it("音を ならさない: <audio> を Web Audio に つなぎかえない（iPhone）・ほどく のは OfflineAudioContext だけ", () => {
    const env = readFileSync(path.join(ROOT, "src", "lib", "speech", "audioEnvelope.ts"), "utf8");
    const player = readFileSync(path.join(ROOT, "src", "components", "teacher", "useTeacherPlayer.ts"), "utf8");
    for (const src of [env, player]) {
      expect(src).not.toMatch(/createMediaElementSource|new AudioContext|\.connect\(/);
    }
    expect(env).toContain("OfflineAudioContext");
    expect(player).toContain("loadEnvelope(url)");
  });
});

describe("改善ループ 117: EmmaPhoto の 口", () => {
  const v = () => "a" as const;
  it("話して いて 口の 絵が ある ポーズ → 口 6 まい（はじめは ぜんぶ 見えない）", () => {
    const html = renderToStaticMarkup(createElement(EmmaPhoto, { gesture: "talk", pool: ["book"], seed: 0, talking: true, getViseme: v }));
    expect(html.match(/data-mouth=/g)?.length).toBe(6);
    expect(html).toContain("/art/characters/mouth/emma-book-a.webp");
    expect(html).not.toContain('data-on="1"');
  });
  it("話して いない・getViseme なし・口の 絵が ない ポーズ → 口は 出さない", () => {
    for (const props of [
      { gesture: "talk" as const, pool: ["book"] as EmmaPhotoPose[], talking: false, getViseme: v },
      { gesture: "talk" as const, pool: ["book"] as EmmaPhotoPose[], talking: true },
      { gesture: "talk" as const, pool: ["present"] as EmmaPhotoPose[], talking: true, getViseme: v },
    ]) {
      const html = renderToStaticMarkup(createElement(EmmaPhoto, { seed: 0, ...props }));
      expect(html).not.toContain("data-mouth=");
    }
  });
});
