/**
 * FINAL Work list 4: JSON の 1つの 欄を before → after に かえる 小さな 道具（としょかん・力だめし など）。
 *   npx tsx scripts/content-json-apply.ts <patches.json> [--dry-run] [--log out.md]
 * patches.json: [{ "file": "content/library/stories-2.json", "path": "stories[3].lines[2].ja", "before": "...", "after": "...", "why": "..." }]
 * before が いまの 中身と ちがえば エラー（なにも 書かない）。ファイルの 形（2 スペース・さいごの 改行）は たもつ。
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

interface Patch { file: string; path: string; before: string; after: string; why?: string }

export function parsePath(p: string): (string | number)[] {
  const out: (string | number)[] = [];
  for (const m of p.matchAll(/([^.[\]]+)|\[(\d+)\]/g)) out.push(m[2] !== undefined ? Number(m[2]) : m[1]);
  return out;
}

export function applyPatch(root: unknown, p: Patch): string | null {
  const keys = parsePath(p.path);
  let cur: any = root;
  for (const k of keys.slice(0, -1)) {
    if (cur == null || typeof cur !== "object" || !(k in cur)) return `${p.file} ${p.path}: みつからない`;
    cur = cur[k];
  }
  const last = keys[keys.length - 1];
  if (cur == null || typeof cur !== "object" || !(last in cur)) return `${p.file} ${p.path}: みつからない`;
  if (cur[last] !== p.before) return `${p.file} ${p.path}: before が ちがう（いま: ${JSON.stringify(cur[last]).slice(0, 120)}）`;
  cur[last] = p.after;
  return null;
}

/** 文書の 順に 文字列の 値の パスを ならべる（JSON.parse の キーの 順 ＝ ファイルの 順） */
function stringPaths(o: unknown, p: string, out: { path: string; value: string }[]) {
  if (typeof o === "string") { out.push({ path: p, value: o }); return; }
  if (o && typeof o === "object") {
    if (Array.isArray(o)) o.forEach((x, i) => stringPaths(x, `${p}[${i}]`, out));
    else for (const [k, v] of Object.entries(o)) stringPaths(v, p ? `${p}.${k}` : k, out);
  }
}

/**
 * 手で ととのえた ファイルの 形を くずさない ように、生の テキストの 中で その 値だけを おきかえる。
 * おなじ 文字列が いくつも ある ときは、文書の 順で なんばんめ かを かぞえて えらぶ。
 */
export function replaceInRaw(raw: string, p: Patch): { raw: string } | { error: string } {
  const doc = JSON.parse(raw);
  const list: { path: string; value: string }[] = [];
  stringPaths(doc, "", list);
  const norm = (s: string) => parsePath(s).join(".");
  const idx = list.findIndex((x) => norm(x.path) === norm(p.path));
  if (idx < 0) return { error: `${p.file} ${p.path}: みつからない` };
  if (list[idx].value !== p.before) return { error: `${p.file} ${p.path}: before が ちがう（いま: ${JSON.stringify(list[idx].value).slice(0, 120)}）` };
  const nth = list.slice(0, idx).filter((x) => x.value === p.before).length;
  const needle = JSON.stringify(p.before);
  let at = -1;
  let seen = 0;
  for (let from = 0; ;) {
    const i = raw.indexOf(needle, from);
    if (i < 0) break;
    if (raw[i - 1] !== "\\") {
      // キー（"…":）は とばす
      const after = raw.slice(i + needle.length).match(/^\s*:/);
      if (!after) { if (seen === nth) { at = i; break; } seen++; }
    }
    from = i + 1;
  }
  if (at < 0) return { error: `${p.file} ${p.path}: 生の テキストで みつからない（エスケープの ちがい？）` };
  const next = raw.slice(0, at) + JSON.stringify(p.after) + raw.slice(at + needle.length);
  // たしかめ: 中身が applyPatch と おなじに なる
  const expect = JSON.parse(raw);
  applyPatch(expect, p);
  if (JSON.stringify(JSON.parse(next)) !== JSON.stringify(expect)) return { error: `${p.file} ${p.path}: おきかえの けっかが あわない` };
  return { raw: next };
}

function main() {
  const [file, ...rest] = process.argv.slice(2);
  if (!file) throw new Error("patches.json を わたしてください");
  const dry = rest.includes("--dry-run");
  const logAt = rest.indexOf("--log");
  const logFile = logAt >= 0 ? rest[logAt + 1] : undefined;
  const patches: Patch[] = JSON.parse(readFileSync(file, "utf8"));
  const docs = new Map<string, string>();
  const errors: string[] = [];
  for (const p of patches) {
    if (!docs.has(p.file)) docs.set(p.file, readFileSync(path.resolve(p.file), "utf8"));
    const r = replaceInRaw(docs.get(p.file)!, p);
    if ("error" in r) errors.push(r.error);
    else docs.set(p.file, r.raw);
  }
  if (errors.length) {
    for (const e of errors) console.error("✗ " + e);
    process.exit(1);
  }
  if (!dry) for (const [f, d] of docs) writeFileSync(path.resolve(f), d, "utf8");
  if (logFile) {
    const esc = (s: string) => s.replace(/\|/g, "\\|").replace(/\n/g, " ");
    const rows = patches.map((p) => `| ${path.basename(p.file)} | \`${p.path}\` | ${esc(p.before)} | ${esc(p.after)} | ${esc(p.why ?? "")} |`);
    writeFileSync(logFile, ["| ファイル | 欄 | before | after | 理由 |", "|---|---|---|---|---|", ...rows].join("\n") + "\n", "utf8");
  }
  console.log(`${dry ? "(dry-run) " : ""}${patches.length} 欄 OK（${docs.size} ファイル）`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename)) main();
