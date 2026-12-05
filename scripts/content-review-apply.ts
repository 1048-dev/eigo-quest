/**
 * FINAL 3: 内容レビューの なおしを レッスンデータに 入れる。
 *   npx tsx scripts/content-review-apply.ts <patches.json> [--dry-run]
 * patches.json: [{ "L": 12, "path": "teacher.segments[3].say", "before": "いまの 文", "after": "あたらしい 文" }, ...]
 * before が いまの データと ちがえば その なおしは しない（エラーで おしえる）。ファイルの かたち（2 スペース・さいごの 改行）は そのまま。
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

/** before/after（欄 まるごと）か from/to（文の 一部）。why は きろく用 */
interface Patch { L: number; path: string; before?: string; after?: string; from?: string; to?: string; set?: unknown; why?: string }

const [file, ...rest] = process.argv.slice(2);
if (!file) throw new Error("patches.json を わたしてね");
const dry = rest.includes("--dry-run");
const logIdx = rest.indexOf("--log");
const logFile = logIdx >= 0 ? rest[logIdx + 1] : undefined;
const log: { L: number; path: string; before: string; after: string; why: string }[] = [];
const patches = JSON.parse(readFileSync(file, "utf8")) as Patch[];

const worldFile = (w: number) => path.join("content/curriculum/worlds", `world-${String(w).padStart(2, "0")}.json`);
const cache = new Map<number, { lessons: Record<string, unknown>[] }>();
const load = (w: number) => {
  if (!cache.has(w)) cache.set(w, JSON.parse(readFileSync(worldFile(w), "utf8")));
  return cache.get(w)!;
};

/** "a.b[2].c" → ["a","b",2,"c"] */
export function parsePath(p: string): (string | number)[] {
  const out: (string | number)[] = [];
  for (const m of p.matchAll(/([^.[\]]+)|\[(\d+)\]/g)) out.push(m[2] !== undefined ? Number(m[2]) : m[1]);
  return out;
}

let ok = 0;
const errors: string[] = [];
for (const p of patches) {
  const w = Math.ceil(p.L / 30);
  const lesson = load(w).lessons.find((l) => l.lessonNo === p.L);
  if (!lesson) { errors.push(`L${p.L}: レッスンが ない`); continue; }
  const keys = parsePath(p.path);
  let node: unknown = lesson;
  for (const k of keys.slice(0, -1)) node = (node as Record<string | number, unknown> | undefined)?.[k];
  const last = keys[keys.length - 1];
  const parent = node as Record<string | number, unknown> | undefined;
  if (p.set !== undefined) {
    // 文字 いがいの 値（"abstract": true など）。なければ たす
    if (!parent || typeof parent !== "object") { errors.push(`L${p.L} ${p.path}: 親が ない`); continue; }
    log.push({ L: p.L, path: p.path, before: JSON.stringify(parent[last] ?? null), after: JSON.stringify(p.set), why: p.why ?? "" });
    parent[last] = p.set;
    ok++;
    continue;
  }
  if (!parent || typeof parent[last] !== "string") { errors.push(`L${p.L} ${p.path}: 文字の 欄が ない`); continue; }
  const cur = parent[last] as string;
  let next: string;
  if (p.from !== undefined) {
    // 文の 一部だけ かえる（from が ちょうど 1 回 ある ときだけ）
    const count = cur.split(p.from).length - 1;
    if (count !== 1) { errors.push(`L${p.L} ${p.path}: from が ${count} 回（1 回 だけ のときに かえる）\n  いま: ${cur}\n  from: ${p.from}`); continue; }
    next = cur.replace(p.from, () => p.to ?? "");
  } else {
    if (cur !== p.before) { errors.push(`L${p.L} ${p.path}: before が ちがう\n  いま: ${cur}\n  before: ${p.before}`); continue; }
    next = p.after ?? "";
  }
  if (!next.trim()) { errors.push(`L${p.L} ${p.path}: あたらしい 文が から`); continue; }
  log.push({ L: p.L, path: p.path, before: cur, after: next, why: p.why ?? "" });
  parent[last] = next;
  ok++;
}
if (!dry) for (const [w, data] of cache) writeFileSync(worldFile(w), `${JSON.stringify(data, null, 2)}\n`);

// ロールプレイ台本は scripts/roleplay/world-NN.ts が もと（tests/run20-roleplay.test.ts が おなじかを みる）→ そちらも おなじ ように なおす
const rpSources = new Map<number, string>();
for (const r of log.filter((x) => x.path.startsWith("conversation.rolePlay"))) {
  const w = Math.ceil(r.L / 30);
  const src = path.join("scripts/roleplay", `world-${String(w).padStart(2, "0")}.ts`);
  if (!rpSources.has(w)) rpSources.set(w, readFileSync(src, "utf8"));
  const text = rpSources.get(w)!;
  const start = text.search(new RegExp(`\\n\\s*L\\(${r.L},`));
  const nextM = start >= 0 ? /\n\s*L\(\d+,/.exec(text.slice(start + 5)) : null;
  const end = nextM ? start + 5 + nextM.index : text.length;
  if (start < 0) { errors.push(`L${r.L}: ${src} に L(${r.L}, が ない`); continue; }
  const block = text.slice(start, end);
  const lit = (s: string) => JSON.stringify(s);
  const count = block.split(lit(r.before)).length - 1;
  if (count < 1) { errors.push(`L${r.L} ${r.path}: ${src} に ${lit(r.before)} が ない`); continue; }
  // おなじ 文が 2 か所 ある とき（おなじ ターンの こたえ など）は、パスの じゅんばんで えらぶ のが むずかしい ので ぜんぶ かえる（データの ほうも のちの パッチで そろえる）
  rpSources.set(w, text.slice(0, start) + block.split(lit(r.before)).join(lit(r.after)) + text.slice(end));
  if (count > 1) console.warn(`L${r.L} ${r.path}: ${src} で ${count} か所 かえた`);
}
if (!dry) for (const [w, text] of rpSources) writeFileSync(path.join("scripts/roleplay", `world-${String(w).padStart(2, "0")}.ts`), text);
// --log: markdown の 表（before → after）を 書く（docs/final/review/world-NN.md に はる）
if (logFile) {
  const esc = (s: string) => s.replace(/\|/g, "｜").replace(/\n/g, " ");
  writeFileSync(logFile, `| L | 欄 | before | after | 理由 |\n|---:|---|---|---|---|\n${log.map((r) => `| ${r.L} | \`${r.path}\` | ${esc(r.before)} | ${esc(r.after)} | ${esc(r.why)} |`).join("\n")}\n`);
}
console.log(`${dry ? "(dry-run) " : ""}なおした ${ok} / ${patches.length}`);
if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
}
