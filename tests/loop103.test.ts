/** 改善ループ 103: ディスクが すくなくても デプロイ できる（パックを ディスクに もどさない・送る 一覧は vercel CLI と おなじ）。 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
// @ts-expect-error 型の ない mjs
import { packTts, readPackIndex, slimPacks, rebuildPack, NAMES_FILE } from "../scripts/lib/ttsPack.mjs";
// @ts-expect-error 型の ない mjs
import { listDeployFiles, makeIgnore, parseRule } from "../scripts/lib/vercelFiles.mjs";

const dirs: string[] = [];
afterEach(() => { for (const d of dirs.splice(0)) rmSync(d, { recursive: true, force: true }); });
function tmp() { const d = mkdtempSync(path.join(os.tmpdir(), "eq103-")); dirs.push(d); return d; }
const mp3 = (root: string, name: string, size: number, fill = 1) => {
  mkdirSync(path.join(root, "public", "tts", "audio"), { recursive: true });
  writeFileSync(path.join(root, "public", "tts", "audio", name), Buffer.alloc(size, fill));
};

describe("けした パックを ある もの として パックを ふやす（virtual）", () => {
  it("けした パックは そのまま・あたらしい mp3 だけ あたらしい パックに 書く", () => {
    const root = tmp();
    for (let i = 0; i < 6; i++) mp3(root, `a${i}.mp3`, 600_000, i + 1);
    const first = packTts(root, { maxBytes: 1_300_000, small: 100 });
    expect(first.packs).toBe(3);
    const before = readPackIndex(root).packs;
    slimPacks(root);
    expect(readdirSync(path.join(root, "tts-packs"))).toEqual(["index.json"]);
    mp3(root, "b0.mp3", 700, 9);
    const names = JSON.parse(readFileSync(path.join(root, NAMES_FILE), "utf8"));
    const r = packTts(root, { maxBytes: 1_300_000, small: 100, virtual: names });
    expect(r).toMatchObject({ packs: 4, made: 1, files: 7 });
    const after = readPackIndex(root).packs;
    expect(after.slice(0, 3)).toEqual(before);
    // ディスクに あるのは あたらしい パック だけ
    expect(readdirSync(path.join(root, "tts-packs")).sort()).toEqual(["index.json", after[3].file]);
    // 名簿から おなじ パックが つくれる
    for (const p of before) expect(createHash("sha256").update(rebuildPack(root, names[p.sha256])).digest("hex")).toBe(p.sha256);
  });

  it("virtual なしでは いままで どおり（けした パックは 見出しから はずれる）", () => {
    const root = tmp();
    for (let i = 0; i < 3; i++) mp3(root, `a${i}.mp3`, 600_000, i + 1);
    packTts(root, { maxBytes: 700_000, small: 100 });
    slimPacks(root);
    const r = packTts(root, { maxBytes: 700_000, small: 100 });
    expect(r.made).toBe(3);
  });
});

describe("送る 一覧（.vercelignore）", () => {
  it("gitignore の かきかたを よむ", () => {
    expect(parseRule("# x")).toBeNull();
    expect(parseRule("/public/tts/audio")!.re.test("public/tts/audio")).toBe(true);
    expect(parseRule("/public/tts/audio")!.re.test("x/public/tts/audio")).toBe(false);
    expect(parseRule("docs/**/*.png")!.re.test("docs/a/b/c.png")).toBe(true);
    expect(parseRule("docs/**/*.png")!.re.test("docs/c.png")).toBe(true);
    expect(parseRule(".run[0-9]*-*/")!.re.test(".run17-art")).toBe(true);
    expect(parseRule("*.tsbuildinfo")!.re.test("a/b/x.tsbuildinfo")).toBe(true);
  });

  it("除外・とりけし（!）・ディレクトリ だけの きまり", () => {
    const root = tmp();
    writeFileSync(path.join(root, ".vercelignore"), ".env\n.env.*\n!.env.example\n.tmp/\nexports/teacher/*\n!exports/teacher/summary.csv\n/public/tts/audio\n");
    for (const f of [".env", ".env.local", ".env.example", ".tmp/a.txt", "exports/teacher/x.csv", "exports/teacher/summary.csv", "public/tts/audio/a.mp3", "public/tts/manifest.json", "node_modules/x/i.js", "src/a.ts", ".git/HEAD"]) {
      mkdirSync(path.dirname(path.join(root, f)), { recursive: true });
      writeFileSync(path.join(root, f), "x");
    }
    expect(listDeployFiles(root)).toEqual([".env.example", ".vercelignore", "exports/teacher/summary.csv", "public/tts/manifest.json", "src/a.ts"]);
    const ig = makeIgnore(root);
    expect(ig(".tmp", false)).toBe(false); // ".tmp/" は ディレクトリ だけ
    expect(ig(".tmp", true)).toBe(true);
  });

  it("この リポジトリの 一覧に ひみつの ファイル・mp3・node_modules が 入らない", () => {
    const list: string[] = listDeployFiles(".");
    expect(list.filter((f) => /^\.env(?!\.example$)|(^|\/)node_modules\/|^public\/tts\/audio\/|^\.data\/|^\.tmp\/|^\.git\/|^\.next/.test(f))).toEqual([]);
    expect(list).toContain("package.json");
    expect(list).toContain("tts-packs/index.json");
    expect(existsSync(".vercelignore")).toBe(true);
  });
});
