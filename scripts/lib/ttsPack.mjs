/**
 * 改善ループ 24: エマ先生の 声（public/tts/audio の mp3 約 4万こ・1.8 GB）を 約 2 MB の パック（tts-packs/・約 900 こ）に まとめて デプロイする。
 *
 * なぜ: mp3 が 15,000 こを こえるので `--archive=tgz` で ぜんぶを 1つに して 毎回 1.8 GB（約 50分）送って いた。とちゅうで
 *   きれると さいしょから（ループ 16・18・19・20・22）。パックなら ファイルは ぜんぶで 約 2,700 こ → tgz が いらない → Vercel は 中身（SHA）が
 *   おなじ ファイルを 送りなおさない。きれても つづきから・2回め からは あたらしい パック だけ。
 *
 *  - パックは ふやす だけ（できた パックは 書きかえない）。さいごの パックが 小さい（SMALL 未満）とき だけ それを つくりなおす。
 *  - 形: [4 バイト: 見出しの ながさ][見出し JSON: [[ファイル名, バイト数], …]][mp3 を つないだ もの]。index.json に パックごとの sha256。
 *  - Vercel では scripts/vercel-build.mjs が next build の 前に ひらく。1つでも ちがえば ビルドを 失敗に する（本番は 前の まま のこる）。
 */
import { createHash } from "node:crypto";
import { closeSync, existsSync, linkSync, mkdirSync, openSync, readFileSync, readdirSync, renameSync, rmSync, statSync, writeFileSync, writeSync } from "node:fs";
import path from "node:path";

export const PACK_DIR = "tts-packs";
export const AUDIO_DIR = path.join("public", "tts", "audio");
// 40 MB では だめだった（2026-12-15）: vercel は いくつも いっしょに 送るので、この 回線（約 0.6 MB/秒）では 5分 たっても 1つも おわらず
// 「fetch failed」→ つづきから に ならない。小さい パックは つぎつぎ おわる ので、きれても おわった ぶんは のこる
export const MAX_BYTES = 2_000_000;
const SMALL = 1_000_000;
const NAME = /^[0-9a-z]+\.mp3$/;
const sha256 = (buf) => createHash("sha256").update(buf).digest("hex");

const indexFile = (root) => path.join(root, PACK_DIR, "index.json");
export function readPackIndex(root = ".") {
  return existsSync(indexFile(root)) ? JSON.parse(readFileSync(indexFile(root), "utf8")) : { version: 1, packs: [] };
}

export function encodePack(files) {
  const head = Buffer.from(JSON.stringify(files.map(([name, data]) => [name, data.length])), "utf8");
  const len = Buffer.alloc(4);
  len.writeUInt32LE(head.length);
  return Buffer.concat([len, head, ...files.map(([, data]) => data)]);
}

export function decodePack(buf) {
  const headLen = buf.readUInt32LE(0);
  let at = 4 + headLen;
  const out = JSON.parse(buf.toString("utf8", 4, at)).map(([name, size]) => {
    if (!NAME.test(name)) throw new Error(`パックの 中の おかしな 名前: ${name}`);
    const data = buf.subarray(at, (at += size));
    if (data.length !== size) throw new Error(`パックが みじかい: ${name}`);
    return [name, data];
  });
  if (at !== buf.length) throw new Error("パックの ながさが 見出しと ちがう");
  return out;
}

/** 見出しだけ よむ（パックに 入って いる 名前と 大きさ） */
function packNames(file) {
  const buf = readFileSync(file);
  return JSON.parse(buf.toString("utf8", 4, 4 + buf.readUInt32LE(0)));
}

/** まだ パックに ない mp3 を パックに 入れる。中身の 大きさが かわった mp3 が あれば、その パックを すてて 入れなおす */
export function packTts(root = ".", { maxBytes = MAX_BYTES, small = SMALL, minBytes = 500 } = {}) {
  const dir = path.join(root, AUDIO_DIR);
  const sizes = new Map(readdirSync(dir).filter((f) => NAME.test(f)).map((f) => [f, statSync(path.join(dir, f)).size]));
  // ディスクが いっぱいの とき（2026-12-14）0 バイトの mp3 が 16 こ 本番に 出て いた → デプロイの 前に とめる
  const broken = [...sizes].filter(([, s]) => s < minBytes).map(([n]) => n);
  if (broken.length) throw new Error(`こわれた mp3 が ${broken.length} こ（${broken.slice(0, 3).join("・")}…）: npm run tts:generate -- --repair`);
  mkdirSync(path.join(root, PACK_DIR), { recursive: true });
  const index = readPackIndex(root);
  const packed = new Set(), keep = [];
  index.packs.forEach((p, i) => {
    const file = path.join(root, PACK_DIR, p.file);
    const last = i === index.packs.length - 1;
    const names = existsSync(file) ? packNames(file) : null;
    const fresh = names?.every(([n, size]) => sizes.get(n) === size);
    const grow = last && names && [...sizes.keys()].length > packed.size + names.length && statSync(file).size < small;
    if (!fresh || grow) { rmSync(file, { force: true }); return; }
    names.forEach(([n]) => packed.add(n));
    keep.push(p);
  });
  const todo = [...sizes.keys()].filter((n) => !packed.has(n)).sort();
  let no = keep.reduce((m, p) => Math.max(m, Number(p.file.match(/\d+/)?.[0] ?? 0)), 0);
  let made = 0, group = [], bytes = 0;
  const flush = () => {
    if (!group.length) return;
    const buf = encodePack(group.map((n) => [n, readFileSync(path.join(dir, n))]));
    const file = `pack-${String(++no).padStart(4, "0")}.bin`;
    const tmp = path.join(root, PACK_DIR, `${file}.tmp`);
    const fd = openSync(tmp, "w");
    try { for (let o = 0; o < buf.length;) o += writeSync(fd, buf, o); } finally { closeSync(fd); }
    renameSync(tmp, path.join(root, PACK_DIR, file));
    keep.push({ file, sha256: sha256(buf), bytes: buf.length, count: group.length });
    made++; group = []; bytes = 0;
  };
  for (const n of todo) {
    if (bytes && bytes + sizes.get(n) > maxBytes) flush();
    group.push(n); bytes += sizes.get(n);
  }
  flush();
  const total = keep.reduce((a, p) => a + p.count, 0);
  writeFileSync(indexFile(root), JSON.stringify({ version: 1, files: total, packs: keep }, null, 1));
  // 見出しに ない のこりもの（とちゅうで きれた .tmp など）
  const known = new Set(["index.json", ...keep.map((p) => p.file)]);
  for (const f of readdirSync(path.join(root, PACK_DIR))) if (!known.has(f)) rmSync(path.join(root, PACK_DIR, f), { force: true });
  return { packs: keep.length, made, files: total, added: todo.length, bytes: keep.reduce((a, p) => a + p.bytes, 0) };
}

/** パックを public/tts/audio に ひらく。sha256・数・manifest の 文が ぜんぶ あるかを たしかめる（ちがえば なげる） */
export function unpackTts(root = ".", { remove = false } = {}) {
  const index = readPackIndex(root);
  const dir = path.join(root, AUDIO_DIR);
  mkdirSync(dir, { recursive: true });
  let files = 0;
  for (const p of index.packs) {
    const buf = readFileSync(path.join(root, PACK_DIR, p.file));
    if (sha256(buf) !== p.sha256) throw new Error(`${p.file}: sha256 が ちがう`);
    const list = decodePack(buf);
    if (list.length !== p.count) throw new Error(`${p.file}: 数が ちがう（${list.length} / ${p.count}）`);
    for (const [name, data] of list) writeFileSync(path.join(dir, name), data);
    files += list.length;
  }
  const manifest = path.join(root, "public", "tts", "manifest.json");
  if (existsSync(manifest)) {
    const have = new Set(readdirSync(dir));
    const missing = JSON.parse(readFileSync(manifest, "utf8")).hashes.filter((h) => !have.has(`${h}.mp3`));
    if (missing.length) throw new Error(`manifest に ある 声が ${missing.length} こ ない（${missing.slice(0, 3).join("・")}…）`);
  }
  if (remove) rmSync(path.join(root, PACK_DIR), { recursive: true, force: true });
  return { packs: index.packs.length, files };
}

/**
 * public/tts/audio の mp3 を .data/tts の おなじ 中身の ファイルへの ハードリンクに する（1.8 GB が 1回ぶんに なる）。
 * .data/tts（お金を はらった 声の 予備）には さわらない。中身が 1 バイトでも ちがえば そのまま。
 */
export function linkTtsCopies(root = ".") {
  const dir = path.join(root, AUDIO_DIR);
  let linked = 0, already = 0, skipped = 0, freed = 0;
  for (const f of readdirSync(dir)) {
    if (!NAME.test(f)) continue;
    const pub = path.join(dir, f), src = path.join(root, ".data", "tts", f);
    if (!existsSync(src)) { skipped++; continue; }
    const a = statSync(pub, { bigint: true }), b = statSync(src, { bigint: true });
    if (a.ino === b.ino && a.dev === b.dev) { already++; continue; }
    if (a.size !== b.size || !readFileSync(pub).equals(readFileSync(src))) { skipped++; continue; }
    const tmp = path.join(dir, `${f}.lnk`);
    rmSync(tmp, { force: true });
    linkSync(src, tmp);
    renameSync(tmp, pub);
    linked++; freed += Number(a.size);
  }
  return { linked, already, skipped, freed };
}
