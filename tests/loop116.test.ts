/**
 * 改善ループ 116（PLAN「Update Dec 20 Emma motion」A）: エマ先生の ポーズ 23 まい・ばめんで えらぶ・つづけて おなじ に しない
 */
import { describe, expect, it } from "vitest";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { getLesson } from "@/lib/curriculum";
import { buildTeacherTimeline } from "@/lib/teacher/timeline";
import { EMMA_MOTION_POSES } from "@/lib/art/emmaMotionManifest";
import { emmaPoseSrc } from "@/lib/art/renderedArt";
import { EMMA_PHOTO_POSES, EMMA_POSE_FALLBACK, emmaPosePool, emmaReactionPool, pickEmmaPose, type EmmaPhotoPose } from "@/lib/teacher/emmaPose";
import { EmmaPhoto } from "@/components/teacher/EmmaAnimated";
import { EMMA_BLINK } from "@/lib/art/emmaBlinkManifest";

const ROOT = process.cwd();
const CHAR = path.join(ROOT, "public/art/characters");
const OLD7 = ["idle", "wave", "point", "nod", "clap", "think", "open_hands"];

describe("絵の ファイル", () => {
  it("40 ポーズ ぜんぶ 470×800 の WebP が あり、1 まい 40 KB いか（改善ループ 126: 23 → 40）", async () => {
    expect(EMMA_PHOTO_POSES.length).toBe(40);
    for (const p of EMMA_PHOTO_POSES) {
      const src = emmaPoseSrc(p);
      expect(src, p).toBe(`/art/characters/emma-${p}.webp`);
      const f = path.join(ROOT, "public", src!);
      const m = await sharp(f).metadata();
      expect([m.format, m.width, m.height], p).toEqual(["webp", 470, 800]);
      expect(readFileSync(f).length, p).toBeLessThan(40 * 1024);
    }
  });
  it("あたらしい ポーズの 一覧（emmaMotionManifest）が ファイルと プロンプトと おなじ", () => {
    const files = readdirSync(CHAR).filter((f) => f.startsWith("emma-")).map((f) => f.replace(/^emma-|\.webp$/g, ""));
    expect(files.filter((f) => !OLD7.includes(f)).sort()).toEqual([...EMMA_MOTION_POSES].sort());
    expect(EMMA_PHOTO_POSES.filter((p) => !OLD7.includes(p)).sort()).toEqual([...EMMA_MOTION_POSES].sort());
    const prompts = readFileSync(path.join(ROOT, "docs/final/art/motion-prompts.md"), "utf8");
    for (const p of EMMA_MOTION_POSES) expect(prompts, p).toMatch(new RegExp("`emma-" + p + "`: \\[3:4\\] \\[ref=run17:emma-idle\\]"));
  });
  it("art-generate の motion は べつの 120 回の 上限", () => {
    const s = readFileSync(path.join(ROOT, "scripts/art-generate.ts"), "utf8");
    expect(s).toContain('const CALL_CAP = MOTION ? 180'); // 改善ループ 126: PLAN Dec 22 で ＋60
    expect(s).toContain('"motion-prompts.md"');
  });
  it("ない ときの もどり先は いつもの 7 まい", () => {
    for (const p of EMMA_PHOTO_POSES) expect(OLD7).toContain(EMMA_POSE_FALLBACK[p]);
  });
});

describe("ばめんで えらぶ", () => {
  it("pickEmmaPose: きまった 数で きまり、まえと おなじ には しない", () => {
    const pool = emmaPosePool({ gesture: "clap" });
    for (let seed = 0; seed < 40; seed++) {
      const a = pickEmmaPose(pool, seed);
      expect(pickEmmaPose(pool, seed)).toBe(a);
      expect(pickEmmaPose(pool, seed, a)).not.toBe(a);
    }
    expect(pickEmmaPose(["idle"], 3, "idle")).toBe("idle");
  });
  it("ほめる と おしい！ は まざらない", () => {
    expect(emmaReactionPool(true)).not.toContain("so_close");
    expect(emmaReactionPool(false)).toContain("so_close");
    expect(emmaReactionPool(false)).not.toContain("cheer");
  });
  it("こどもの ばん（いう）は きく ポーズ・クイズは かんがえる ポーズ・おわりは さようなら", () => {
    expect(emmaPosePool({ gesture: "open_hands", kind: "repeat", phase: "listening" })).toContain("listen");
    expect(emmaPosePool({ gesture: "think", kind: "check", phase: "pausing" })).toEqual(["think", "think_hard", "head_tilt", "magnifier", "writing", "calm_smile"]);
    expect(emmaPosePool({ gesture: "rest", phase: "done" })).toEqual(["goodbye", "bow", "wink"]); // 改善ループ 126
    expect(emmaPosePool({ gesture: "rest", kind: "words", phase: "ready" })).toEqual(["idle"]);
    // 子どもが いう ばんに「しーっ」は 出さない
    for (const kind of ["words", "repeat", "phonics", "tpr", "expressions"] as const) {
      expect(emmaPosePool({ gesture: "open_hands", kind, phase: "listening" })).not.toContain("shh");
    }
  });

  it("L1・L300・L700・L1100 の 授業: ポーズが かわる たびに ちがう 絵・10 しゅるい いじょう つかう", () => {
    const used = new Set<EmmaPhotoPose>();
    for (const n of [1, 300, 700, 1100]) {
      const tl = buildTeacherTimeline(getLesson(n)!, { partner: "haru" });
      let cur: EmmaPhotoPose | undefined;
      let key = "";
      const show = (pool: readonly EmmaPhotoPose[], seed: number) => {
        const k = `${pool.join(",")}|${seed}`;
        if (k === key) return;
        key = k;
        const next = pickEmmaPose(pool, seed, cur);
        if (pool.length > 1) expect(next, `L${n} ${k}`).not.toBe(cur);
        cur = next;
        used.add(next);
      };
      tl.segments.forEach((seg, i) => {
        // gestureFor と おなじ: さいしょは パートの ジェスチャー → 3.5 秒 あとは talk
        show(emmaPosePool({ gesture: seg.gesture, kind: seg.kind, phase: "speaking" }), i * 3);
        if (["wave", "clap", "nod", "open_hands"].includes(seg.gesture)) show(emmaPosePool({ gesture: "talk", kind: seg.kind, phase: "speaking" }), i * 3);
        if (seg.pauseMs || seg.speakTarget) show(emmaPosePool({ gesture: "open_hands", kind: seg.kind, phase: "listening" }), i * 3 + 1);
      });
      show(emmaPosePool({ gesture: "clap", phase: "done" }), tl.segments.length * 3);
      show(emmaPosePool({ gesture: "rest", phase: "done" }), tl.segments.length * 3);
    }
    expect(used.size).toBeGreaterThanOrEqual(10);
  });
});

describe("まばたき（B）", () => {
  it("目を あけた ポーズ ぜんぶに 目を とじた 小さな 絵が あり、顔の 目の 高さに ある（bow・stretch・wink は はじめから 目を とじて いる）", async () => {
    const EYES_CLOSED: readonly string[] = ["bow", "stretch", "wink"];
    for (const p of EMMA_PHOTO_POSES) {
      if (EYES_CLOSED.includes(p)) { expect(EMMA_BLINK[p], p).toBeUndefined(); continue; }
      const b = EMMA_BLINK[p];
      expect(b, p).toBeTruthy();
      // 立ち絵 470×800 の 目の 高さ（あたまの てっぺんは 30 px くらい）・はばは 目 2つ ぶん だけ
      expect(b.y, p).toBeGreaterThan(90);
      expect(b.y + b.h, p).toBeLessThan(170);
      expect(b.w, p).toBeLessThan(110);
      expect(b.h, p).toBeLessThan(40);
      const f = path.join(CHAR, "blink", `emma-${p}.webp`);
      const m = await sharp(f).metadata();
      expect([m.width, m.height], p).toEqual([b.w, b.h]);
      expect(readFileSync(f).length, p).toBeLessThan(4 * 1024);
    }
  });
  it("うごきを へらす 設定では まばたき しない", () => {
    const css = readFileSync(path.join(ROOT, "src/app/globals.css"), "utf8");
    expect(css).toMatch(/@keyframes emma-pblink/);
    expect(css).toMatch(/prefers-reduced-motion: reduce\)[^\n]*\.emma-pblink \{ animation: none; opacity: 0; \}/);
  });
  it("EmmaPhoto に まばたきの 目が つく（いまの ポーズの 1 つ だけ）", () => {
    const html = renderToStaticMarkup(createElement(EmmaPhoto, { gesture: "wave", pool: ["happy"], seed: 0 }));
    expect(html.match(/data-blink=/g)?.length).toBe(1);
    expect(html).toContain("/art/characters/blink/emma-happy.webp");
  });
});

describe("EmmaPhoto", () => {
  it("よみこむ 絵は いまの 1 まいだけ（23 まい ぜんぶ では ない）・data-pose が つく", () => {
    const html = renderToStaticMarkup(createElement(EmmaPhoto, { gesture: "clap", pool: emmaReactionPool(false), seed: 0 }));
    // 立ち絵 1 まい ＋ まばたきの 目 1 まい
    expect(html.match(/<img /g)?.length).toBe(2);
    // React の SSR は <link rel="preload"> も 出すので src= だけ かぞえる
    expect(html.match(/src="\/art\/characters\/emma-[a-z_]+\.webp"/g)?.length).toBe(1);
    expect(html).toContain('data-pose="so_close"');
    expect(html).toContain("/art/characters/emma-so_close.webp");
  });
  it("pool が ない ときは ジェスチャーから（いままでと おなじ 絵）", () => {
    const html = renderToStaticMarkup(createElement(EmmaPhoto, { gesture: "think" }));
    expect(html).toContain("/art/characters/emma-think.webp");
    expect(existsSync(path.join(CHAR, "emma-think.webp"))).toBe(true);
  });
});
