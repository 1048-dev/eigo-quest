import { describe, expect, it } from "vitest";
// @ts-expect-error 型の ない .mjs
import { fontOffline, outOfMemory } from "../scripts/local-build.mjs";

/** 改善ループ 32: 手元の ビルドの やりなおしは メモリ不足だけ（改善ループ 39: 字の ファイルを とれなかった ときも） */
describe("手元の ビルドの やりなおし", () => {
  it("メモリ不足で おちた とき", () => {
    expect(outOfMemory("Next.js build worker exited with code: 3221226505 and signal: null")).toBe(true);
    expect(outOfMemory("FATAL ERROR: Reached heap limit Allocation failed - JavaScript heap out of memory")).toBe(true);
  });
  it("字の ファイル（Google Fonts）を とれなかった とき", () => {
    expect(fontOffline("[Error: getaddrinfo ENOTFOUND fonts.googleapis.com]")).toBe(true);
    expect(fontOffline("`next/font` error:\nFailed to fetch `M PLUS Rounded 1c` from Google Fonts.")).toBe(true);
  });
  it("コードの まちがいは やりなおさない", () => {
    const log = "Failed to compile.\nType error: x\nNext.js build worker exited with code: 1 and signal: null";
    expect(outOfMemory(log)).toBe(false);
    expect(fontOffline(log)).toBe(false);
  });
});
