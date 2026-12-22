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
import { MouthCards } from "@/components/lesson/MouthCard";
import { MOUTH_CARDS, mouthCardsFor } from "@/lib/phonics/mouthCards";
import { buildLessonFlow } from "@/lib/curriculum/questions";

const ROOT = process.cwd();
const MOUTH = path.join(ROOT, "public", "art", "characters", "mouth");
const POSES = Object.keys(EMMA_MOUTH);

describe("改善ループ 117: エマ先生の 口の 絵", () => {
  it("7 ポーズ × 口 6 の 小さな 絵が あり、大きさが 一覧の 箱と おなじ", async () => {
    // 改善ループ 118: point_up・present を たして 9 ポーズ
    expect(POSES.sort()).toEqual(["book", "goodbye", "happy", "nod", "open_hands", "picture_card", "point", "point_up", "present", "think"]); // 改善ループ 126: picture_card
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
    expect(md.match(/^- `emma-[a-z_]+-m-[a-z]+`:/gm)?.length).toBe(60); // 改善ループ 118: 42 → 54・126: → 60（picture_card）
    const state = path.join(ROOT, ".motion-art", "state.json");
    // 改善ループ 126: PLAN「Update Dec 22 Emma fix」で ＋60（120 → 180）
    if (existsSync(state)) expect(JSON.parse(readFileSync(state, "utf8")).calls).toBeLessThanOrEqual(180);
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

describe("改善ループ 117: フォニックスの 口の カード（D）", () => {
  const cardsOf = (n: number) => { const p = getLesson(n)!.phonics; return mouthCardsFor(p.focus, p.sounds).map((c) => c.key); };

  it("レッスンの 音で えらぶ（多くて 2 まい・ふりかえりの 多い focus は 出さない）", () => {
    expect(cardsOf(1)).toEqual(["s", "ae"]);
    expect(cardsOf(71)).toEqual(["th"]);
    expect(cardsOf(72)).toEqual(["dh"]);
    expect(cardsOf(74)).toEqual(["th", "dh"]);
    expect(cardsOf(16)).toEqual(["r"]);
    expect(cardsOf(21)).toEqual(["l"]);
    expect(cardsOf(86)).toEqual(["sh"]); // ch は カード なし
    expect(cardsOf(30)).toEqual([]); // 26 の 音の ふりかえり
    expect(cardsOf(441)).toEqual([]); // おわりの y（/i/）は ちがう 音
    let n = 0;
    for (let i = 1; i <= 1200; i++) if (cardsOf(i).length) n++;
    expect(n).toBeGreaterThanOrEqual(50);
  });

  it("正面の 絵が ある・小さい・ヒントは ひらがな（漢字 なし）", () => {
    for (const c of Object.values(MOUTH_CARDS)) {
      for (const f of c.frontFrames) {
        const file = path.join(ROOT, "public", "art", "phonics", "mouth", `${f}.webp`);
        expect(existsSync(file), file).toBe(true);
        expect(statSync(file).size).toBeLessThan(12000);
      }
      expect(c.hintJa, c.key).not.toMatch(/[一-龯]/);
      expect(c.hintJa.length).toBeLessThan(50);
    }
  });

  it("よこの 図の 数が 音の きまりに あう（アメリカ英語）", () => {
    const end = (k: keyof typeof MOUTH_CARDS) => MOUTH_CARDS[k].sideFrames[1];
    expect(end("th").tip[0]).toBeGreaterThan(87); // した の さきが はの まえ
    expect(end("dh")).toEqual(end("th"));
    expect(end("f").lipTeeth && end("v").lipTeeth).toBe(true);
    // 改善ループ 126（PLAN Dec 22）: /l/ の したの さきは うえの まえばの うしろの はぐき（はの うらでは ない）・はより まえに 出ない
    expect(Math.hypot(end("l").tip[0] - 78, end("l").tip[1] - 51)).toBeLessThan(1.5);
    expect(end("l").tip[0]).toBeLessThan(80.5);
    expect(MOUTH_CARDS.l.hintJa).toMatch(/はぐき/);
    expect(MOUTH_CARDS.l.hintJa).toMatch(/そとに ださない/);
    expect(end("r").curl).toBe(true);
    expect(end("r").tip[0]).toBeLessThan(end("l").tip[0]); // r は どこにも つけない（おく）
    expect(end("sh").round).toBeGreaterThan(end("s").round);
    expect(end("w").round).toBe(1);
    expect(end("a").jaw).toBeGreaterThan(end("uh").jaw);
    expect(end("ae").jaw).toBeGreaterThan(end("uh").jaw);
    expect(end("a").body[0]).toBeLessThan(end("ae").body[0]); // /ɑ/ は おく・/æ/ は まえ
    expect(end("y").body[1]).toBeLessThan(end("ae").body[1]); // /j/ は たかい
    expect(MOUTH_CARDS.b.sideFrames[0].closed && MOUTH_CARDS.p.sideFrames[0].closed).toBe(true);
    expect([MOUTH_CARDS.b.voiced, MOUTH_CARDS.p.voiced, MOUTH_CARDS.th.voiced, MOUTH_CARDS.dh.voiced, MOUTH_CARDS.s.voiced, MOUTH_CARDS.v.voiced]).toEqual([true, false, false, true, false, true]);
  });

  it("Phonics の ステップに カードが 出る（L74: 2 まい・L30: なし）・うごきを へらす CSS（ループ 119: カードは べつの チャンクの MouthCards）", () => {
    expect(readFileSync(path.join(ROOT, "src/components/lesson/LessonSteps.tsx"), "utf8")).toContain("<MouthCards focus={focus} sounds={sounds} />");
    const p74 = getLesson(74)!.phonics;
    const html = renderToStaticMarkup(createElement(MouthCards, { focus: p74.focus, sounds: p74.sounds }));
    expect(html.match(/data-testid="mouth-card"/g)?.length).toBe(2);
    expect(html).toContain("/art/phonics/mouth/th.webp");
    const p30 = getLesson(30)!.phonics;
    expect(renderToStaticMarkup(createElement(MouthCards, { focus: p30.focus, sounds: p30.sounds }))).not.toContain("mouth-card");
    const css = readFileSync(path.join(ROOT, "src", "app", "globals.css"), "utf8");
    expect(css).toMatch(/prefers-reduced-motion: reduce\) \{ \.mouthcard-from \{ animation: none; opacity: 0; \} \.mouthcard-to \{ animation: none; opacity: 1; \} /); // loop153: b・p の 1コマめ が つづく
  });

  it("フォニックスの ステップに sounds が わたる", () => {
    const steps = buildLessonFlow(getLesson(71)!);
    const ph = steps.find((s) => s.kind === "phonics") as { sounds?: string[] } | undefined;
    expect(ph?.sounds).toEqual(["/θ/"]);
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
      // 改善ループ 118: present には 口の 絵が できた → 口の 絵が ない idle で
      { gesture: "talk" as const, pool: ["idle"] as EmmaPhotoPose[], talking: true, getViseme: v },
    ]) {
      const html = renderToStaticMarkup(createElement(EmmaPhoto, { seed: 0, ...props }));
      expect(html).not.toContain("data-mouth=");
    }
  });
});
