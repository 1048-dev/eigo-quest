/** 改善ループ 37: 声の パック（2.4 GB）は デプロイの とき だけ 手元に おく。けしても おなじ ものに もどせる。 */
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
// @ts-expect-error 型の ない mjs（vercel-build.mjs からも つかう）
import { packTts, readPackIndex, restorePacks, slimPacks } from "../scripts/lib/ttsPack.mjs";

describe("声の パックを けして もどす", () => {
  const dirs: string[] = [];
  const opts = { maxBytes: 1000, small: 10, minBytes: 1 };
  const audio = (d: string, n: string) => path.join(d, "public", "tts", "audio", n);
  const packs = (d: string) => readdirSync(path.join(d, "tts-packs")).filter((f) => f.endsWith(".bin")).sort();
  const bytes = (d: string) => packs(d).map((f) => readFileSync(path.join(d, "tts-packs", f)).toString("hex"));
  const make = () => {
    const d = mkdtempSync(path.join(os.tmpdir(), "eq-slim-"));
    dirs.push(d);
    mkdirSync(path.join(d, "public", "tts", "audio"), { recursive: true });
    for (let i = 0; i < 6; i++) writeFileSync(audio(d, `m${i}.mp3`), Buffer.alloc(400, i + 1));
    packTts(d, opts);
    // あとから 足した ものは べつの パック（はじめから つくりなおすと じゅんばんが かわる）
    writeFileSync(audio(d, "a0.mp3"), Buffer.alloc(400, 9));
    packTts(d, opts);
    return d;
  };
  afterEach(() => { for (const d of dirs.splice(0)) rmSync(d, { recursive: true, force: true }); });

  it("もどすと 1 バイトも かわらない・mp3 と index.json は のこる", () => {
    const d = make();
    const before = bytes(d), index = JSON.stringify(readPackIndex(d));
    expect(slimPacks(d)).toMatchObject({ removed: 4, kept: 0 });
    expect(packs(d)).toEqual([]);
    expect(readdirSync(path.join(d, "public", "tts", "audio"))).toHaveLength(7);
    expect(slimPacks(d)).toMatchObject({ removed: 0, kept: 0 }); // 2回 しても 名簿は きえない
    expect(restorePacks(d, { freeBytes: 1e9 })).toEqual({ restored: 4, lost: 0 });
    expect(bytes(d)).toEqual(before);
    expect(packTts(d, opts).made).toBe(0);
    expect(JSON.stringify(readPackIndex(d))).toBe(index);
  });

  it("つくりなおせない パックは けさない", () => {
    const d = make();
    writeFileSync(audio(d, "m0.mp3"), Buffer.alloc(400, 77)); // おなじ 大きさ・ちがう 中身
    expect(slimPacks(d)).toMatchObject({ removed: 3, kept: 1 });
    expect(packs(d)).toHaveLength(1);
  });

  it("けした あとに かわった mp3 は あたらしい パックに", () => {
    const d = make();
    slimPacks(d);
    writeFileSync(audio(d, "m0.mp3"), Buffer.alloc(400, 77));
    expect(restorePacks(d, { freeBytes: 1e9 })).toEqual({ restored: 3, lost: 1 });
    expect(packTts(d, opts)).toMatchObject({ made: 1, files: 7 });
  });

  it("ディスクが たりない ときは 1つも 書かない", () => {
    const d = make();
    slimPacks(d);
    expect(() => restorePacks(d, { freeBytes: 100 })).toThrow(/ディスクが たりない/);
    expect(packs(d)).toEqual([]);
    expect(existsSync(path.join(d, "tts-packs", "index.json"))).toBe(true);
  });
});
