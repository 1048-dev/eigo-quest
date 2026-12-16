import { describe, expect, it } from "vitest";
// @ts-expect-error — .mjs（型なし）
import { outOfMemory } from "../scripts/local-build.mjs";

/** 改善ループ 32: 手元の ビルドの やりなおしは メモリ不足だけ */
describe("手元の ビルドの やりなおし", () => {
  it("メモリ不足で おちた とき", () => {
    expect(outOfMemory("Next.js build worker exited with code: 3221226505 and signal: null")).toBe(true);
    expect(outOfMemory("FATAL ERROR: Reached heap limit Allocation failed - JavaScript heap out of memory")).toBe(true);
  });
  it("コードの まちがいは やりなおさない", () => {
    expect(outOfMemory("Failed to compile.\nType error: x\nNext.js build worker exited with code: 1 and signal: null")).toBe(false);
  });
});
