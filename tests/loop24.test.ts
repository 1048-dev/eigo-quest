/**
 * 改善ループ 24: PLAN「SILENT MODE」— 確認の ブラウザは ぜったいに 音を 出さない・まどを 出さない。
 */
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { ttsAudioUrl } from "@/lib/speech/ttsConfig";
import { ttsHash } from "@/lib/speech/ttsKey";
import { LAUNCH_OPTS, MUTE_ARG, silentOptions } from "../scripts/lib/browserLaunch";
// @ts-expect-error 型の ない mjs（vercel-build.mjs からも つかう）
import { linkTtsCopies, packTts, readPackIndex, unpackTts } from "../scripts/lib/ttsPack.mjs";

const files = (dir: string): string[] => readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
  const p = path.join(dir, e.name);
  return e.isDirectory() ? files(p) : /\.(ts|tsx|mjs|js)$/.test(e.name) ? [p] : [];
});

describe("確認の ブラウザは 音なし（SILENT MODE）", () => {
  it("ブラウザは scripts/lib/browserLaunch.ts から だけ 立ちあげる", () => {
    const bad = files("scripts").filter((f) => path.basename(f) !== "browserLaunch.ts").filter((f) => {
      const s = readFileSync(f, "utf8");
      return [...s.matchAll(/import\s+(type\s+)?\{([^}]*)\}\s+from\s+["'](?:playwright|playwright-core|@playwright\/test)["']/g)]
        .some((m) => !m[1] && m[2].split(",").some((n) => /^(chromium|webkit|firefox)\b/.test(n.trim())));
    });
    expect(bad).toEqual([]);
  });

  it("Chromium は --mute-audio を かならず つける（ほかの args は のこす）", () => {
    expect(LAUNCH_OPTS.args).toContain(MUTE_ARG);
    expect(silentOptions("chromium").args).toEqual([MUTE_ARG]);
    expect(silentOptions("chromium", { args: ["--autoplay-policy=no-user-gesture-required"] }).args)
      .toEqual(["--autoplay-policy=no-user-gesture-required", MUTE_ARG]);
  });

  it("まどを ひらこうと しても headless・Firefox は 音量 0", () => {
    expect(silentOptions("chromium", { headless: false }).headless).toBe(true);
    expect(silentOptions("firefox", { firefoxUserPrefs: { "media.autoplay.default": 0 } }).firefoxUserPrefs)
      .toEqual({ "media.autoplay.default": 0, "media.volume_scale": "0.0" });
  });
});

describe("つくりなおした mp3", () => {
  it("まえの こわれた ものを ブラウザの きろくから つかわない（URL が ちがう）・ほかは そのまま", () => {
    const h = ttsHash("Close your book. Close your book.");
    expect(ttsAudioUrl(h)).toBe(`/tts/audio/${h}.mp3?r=1`);
    const ok = ttsHash("hello");
    expect(ttsAudioUrl(ok)).toBe(`/tts/audio/${ok}.mp3`);
  });
});

describe("エマ先生の 声の パック（デプロイ）", () => {
  const dirs: string[] = [];
  const root = () => { const d = mkdtempSync(path.join(os.tmpdir(), "eq-pack-")); dirs.push(d); mkdirSync(path.join(d, "public", "tts", "audio"), { recursive: true }); return d; };
  const audio = (d: string, n: string) => path.join(d, "public", "tts", "audio", n);
  const add = (d: string, n: string, size: number, fill = 7) => writeFileSync(audio(d, n), Buffer.alloc(size, fill));
  const shas = (d: string) => (readPackIndex(d).packs as { file: string; sha256: string }[]).map((p) => p.file + p.sha256);
  afterEach(() => { for (const d of dirs.splice(0)) rmSync(d, { recursive: true, force: true }); });

  it("まとめて ひらくと 1 バイトも かわらない・ひらいた あと パックを けせる", () => {
    const d = root();
    for (let i = 0; i < 9; i++) add(d, `a${i}.mp3`, 300 + i, i);
    const r = packTts(d, { maxBytes: 1000, small: 10, minBytes: 1 });
    expect(r).toMatchObject({ files: 9, packs: 3 });
    const before = readdirSync(path.join(d, "public", "tts", "audio")).map((f) => [f, readFileSync(audio(d, f)).toString("hex")]);
    rmSync(path.join(d, "public", "tts", "audio"), { recursive: true });
    writeFileSync(path.join(d, "public", "tts", "manifest.json"), JSON.stringify({ hashes: ["a0", "a8"] }));
    expect(unpackTts(d, { remove: true })).toEqual({ packs: 3, files: 9 });
    expect(readdirSync(path.join(d, "public", "tts", "audio")).map((f) => [f, readFileSync(audio(d, f)).toString("hex")])).toEqual(before);
    expect(existsSync(path.join(d, "tts-packs"))).toBe(false);
  });

  it("あたらしい mp3 を 足しても まえの パックは そのまま（送りなおさない）", () => {
    const d = root();
    for (let i = 0; i < 6; i++) add(d, `m${i}.mp3`, 400);
    packTts(d, { maxBytes: 1000, small: 10, minBytes: 1 });
    const first = shas(d);
    expect(packTts(d, { maxBytes: 1000, small: 10, minBytes: 1 }).made).toBe(0);
    add(d, "a0.mp3", 400);
    expect(packTts(d, { maxBytes: 1000, small: 10, minBytes: 1 }).made).toBe(1);
    expect(shas(d).slice(0, first.length)).toEqual(first);
    expect(readPackIndex(d).files).toBe(7);
  });

  it("さいごの 小さい パックだけ つくりなおす", () => {
    const d = root();
    for (const n of ["b0", "b1", "b2"]) add(d, `${n}.mp3`, 400);
    packTts(d, { maxBytes: 1000, small: 600, minBytes: 1 });
    const first = shas(d);
    add(d, "c0.mp3", 400);
    expect(packTts(d, { maxBytes: 1000, small: 600, minBytes: 1 })).toMatchObject({ packs: 2, files: 4 });
    expect(shas(d)[0]).toBe(first[0]);
  });

  it("こわれた パック・たりない 声は ビルドを とめる", () => {
    const d = root();
    add(d, "a0.mp3", 100);
    expect(() => packTts(d)).toThrow(/こわれた mp3/);
    packTts(d, { minBytes: 1 });
    writeFileSync(path.join(d, "public", "tts", "manifest.json"), JSON.stringify({ hashes: ["a0", "zz"] }));
    expect(() => unpackTts(d)).toThrow(/1 こ ない/);
    const f = path.join(d, "tts-packs", "pack-0001.bin");
    const b = readFileSync(f); b[b.length - 1] ^= 1; writeFileSync(f, b);
    expect(() => unpackTts(d)).toThrow(/sha256/);
  });

  it("写しは おなじ 中身の ときだけ ハードリンクに（.data/tts は かわらない）", () => {
    const d = root();
    mkdirSync(path.join(d, ".data", "tts"), { recursive: true });
    add(d, "a0.mp3", 100, 1); add(d, "a1.mp3", 100, 2); add(d, "a2.mp3", 100, 3);
    writeFileSync(path.join(d, ".data", "tts", "a0.mp3"), Buffer.alloc(100, 1));
    writeFileSync(path.join(d, ".data", "tts", "a1.mp3"), Buffer.alloc(100, 9));
    expect(linkTtsCopies(d)).toMatchObject({ linked: 1, skipped: 2, already: 0 });
    expect(linkTtsCopies(d)).toMatchObject({ linked: 0, already: 1 });
    expect(statSync(audio(d, "a0.mp3")).nlink).toBe(2);
    expect(readFileSync(path.join(d, ".data", "tts", "a1.mp3"))[0]).toBe(9);
    expect(readFileSync(audio(d, "a1.mp3"))[0]).toBe(2);
  });

  it("デプロイに パックが 入り・mp3 は 1つずつ 送らない・本番の ビルドで ひらく", () => {
    const ig = readFileSync(".vercelignore", "utf8");
    expect(ig).toMatch(/^\/public\/tts\/audio$/m);
    expect(ig).not.toMatch(/tts-packs\/?$/m);
    expect(ig).not.toMatch(/^docs\/?$/m);
    expect(readFileSync("scripts/vercel-build.mjs", "utf8")).toMatch(/unpackTts\([\s\S]*run\("next build"/);
  });
});
