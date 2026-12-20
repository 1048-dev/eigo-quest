/**
 * 改善ループ 103: vercel CLI と おなじ ように「送る ファイルの 一覧」を つくる（.vercelignore ＋ CLI の きまりの 除外）。
 * deploy-lean.mjs が つかう。本番の ファイル一覧と くらべて たしかめて から つかう（--compare）。
 */
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import path from "node:path";

// vercel CLI（@vercel/client）が いつも 送らない もの
const DEFAULT_IGNORE = [
  ".hg", ".git", ".gitmodules", ".svn", ".cache", ".next", ".now", ".vercel", ".npmignore", ".dockerignore", ".gitignore",
  ".*.swp", ".DS_Store", ".wafpicke-*", ".lock-wscript", ".env.local", ".env.*.local", ".venv", "venv", "npm-debug.log",
  "config.gypi", "node_modules", "__pycache__", "CVS",
];

function globToRe(glob) {
  let re = "";
  for (let i = 0; i < glob.length; i++) {
    const c = glob[i];
    if (c === "*") {
      if (glob[i + 1] === "*") {
        i++;
        if (glob[i + 1] === "/") { i++; re += "(?:.*/)?"; } else re += ".*";
      } else re += "[^/]*";
    } else if (c === "?") re += "[^/]";
    else if (c === "[") { const j = glob.indexOf("]", i); re += glob.slice(i, j + 1); i = j; }
    else re += c.replace(/[.+^${}()|\\]/g, "\\$&");
  }
  return re;
}

/** gitignore の かきかたの 1行 → { re, neg, dirOnly } */
export function parseRule(line) {
  let s = line.trim();
  if (!s || s.startsWith("#")) return null;
  const neg = s.startsWith("!");
  if (neg) s = s.slice(1);
  const dirOnly = s.endsWith("/");
  if (dirOnly) s = s.slice(0, -1);
  const anchored = s.includes("/");
  if (s.startsWith("/")) s = s.slice(1);
  const body = globToRe(s);
  return { re: new RegExp(anchored ? `^${body}$` : `(?:^|/)${body}$`), neg, dirOnly, src: line.trim() };
}

export function makeIgnore(root = ".") {
  const file = path.join(root, ".vercelignore");
  const lines = [...DEFAULT_IGNORE, ...(existsSync(file) ? readFileSync(file, "utf8").split(/\r?\n/) : [])];
  const rules = lines.map(parseRule).filter(Boolean);
  /** rel は "/" で つないだ 相対パス */
  return (rel, isDir) => {
    let out = false;
    for (const r of rules) {
      if (r.dirOnly && !isDir) continue;
      if (r.re.test(rel)) out = !r.neg;
    }
    return out;
  };
}

/** 送る ファイル（相対パス "/" つなぎ）。ディレクトリが 除外なら 中は 見ない（gitignore と おなじ） */
export function listDeployFiles(root = ".") {
  const ignored = makeIgnore(root);
  const out = [];
  const walk = (rel) => {
    for (const ent of readdirSync(path.join(root, rel), { withFileTypes: true })) {
      const r = rel ? `${rel}/${ent.name}` : ent.name;
      if (ent.isDirectory()) { if (!ignored(r, true)) walk(r); }
      else if (ent.isFile() && !ignored(r, false)) out.push(r);
    }
  };
  walk("");
  return out.sort();
}

export const fileSize = (root, rel) => statSync(path.join(root, rel)).size;
