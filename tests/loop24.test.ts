/**
 * 改善ループ 24: PLAN「SILENT MODE」— 確認の ブラウザは ぜったいに 音を 出さない・まどを 出さない。
 */
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { LAUNCH_OPTS, MUTE_ARG, silentOptions } from "../scripts/lib/browserLaunch";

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
