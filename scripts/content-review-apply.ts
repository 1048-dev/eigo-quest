/**
 * FINAL 3: 内容レビューの なおしを レッスンデータに 入れる。
 *   npx tsx scripts/content-review-apply.ts <patches.json> [--dry-run]
 * patches.json: [{ "L": 12, "path": "teacher.segments[3].say", "before": "いまの 文", "after": "あたらしい 文" }, ...]
 * before が いまの データと ちがえば その なおしは しない（エラーで おしえる）。ファイルの かたち（2 スペース・さいごの 改行）は そのまま。
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

interface Patch { L: number; path: string; before: string; after: string }

const [file, ...rest] = process.argv.slice(2);
if (!file) throw new Error("patches.json を わたしてね");
const dry = rest.includes("--dry-run");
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
  if (!parent || typeof parent[last] !== "string") { errors.push(`L${p.L} ${p.path}: 文字の 欄が ない`); continue; }
  if (parent[last] !== p.before) { errors.push(`L${p.L} ${p.path}: before が ちがう\n  いま: ${parent[last]}\n  before: ${p.before}`); continue; }
  if (!p.after.trim()) { errors.push(`L${p.L} ${p.path}: after が から`); continue; }
  parent[last] = p.after;
  ok++;
}
if (!dry) for (const [w, data] of cache) writeFileSync(worldFile(w), `${JSON.stringify(data, null, 2)}\n`);
console.log(`${dry ? "(dry-run) " : ""}なおした ${ok} / ${patches.length}`);
if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
}
