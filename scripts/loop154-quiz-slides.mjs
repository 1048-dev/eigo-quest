// loop154: クイズの スライドに こたえの 文だけ（A の 文など）が 出て いた → 声で いう A・B の 2つを ならべる（見せる 文だけ・声は かわらない）
// node scripts/loop154-quiz-slides.mjs [--write]
import { readFileSync, writeFileSync, readdirSync } from "node:fs";

const dir = "content/curriculum/worlds";
const write = process.argv.includes("--write");
const norm = (s) => s.toLowerCase().replace(/[‘’]/g, "'").replace(/[^a-z0-9' ]+/g, " ").replace(/\s+/g, " ").trim();

/** say から A・B を とりだす（とれなければ null）。item: いまの スライドの 文（あとに つづく 先生の ひとことを けす ため） */
export function parseOptions(say, item = "") {
  const m = /\bA, (.+?)\s+(?:Or\s+)?(?:[Cc]hoice\s+)?B, (.+?)\s*(?:Think!|どっち|Which one|なんて|ていねい|さいごに|よく きいて|$)/.exec(say);
  if (!m) return null;
  const clean = (x) => {
    let t = x.trim();
    // 英語の あとの 日本語（「かんがえてね。」など）を けす
    if (/^[A-Za-z"'(]/.test(t)) t = t.replace(/\s*[\u3040-\u30ff\u4e00-\u9fff].*$/, "");
    t = t.replace(/[.,]?\s*(?:Or\s+)?[Cc]hoice$/, "").replace(/,\s*or$/i, "").trim();
    // 文の あとの 先生の ひとこと（「Watch out for did!」など）は、いまの スライドに ない なら けす
    const parts = t.split(/(?<!\b(?:Mr|Ms|Mrs|Dr)\.)(?<=[.?!])\s+(?=[A-Z])/);
    // 1〜2 語だけ のこる とき（「No!」「Excuse me.」）は けさない
    if (parts.length > 1 && !norm(item).includes(norm(t)) && parts[0].split(/\s+/).length >= 3) t = parts[0];
    t = t.replace(/^"|"$/g, "").trim();
    const words = t.split(/\s+/).length;
    // 1〜2 語: 「What kind?」「Really?」の ような 問いの 文 だけ「?」を のこす（「A, a fact? Or B, an opinion?」の ? は 先生の 問いかけ）
    if (words <= 2) t = /^(what|who|how|why|where|when|which|really)\b/i.test(t) ? t.replace(/[.,]+$/, "") : t.replace(/[.?,]+$/, "");
    else t = (/^[a-z]/.test(t) ? t[0].toUpperCase() + t.slice(1) : t).replace(/,$/, "");
    if (words >= 3 && !/[.?!]$/.test(t)) t += ".";
    return t;
  };
  let a = clean(m[1]);
  let b = clean(m[2]);
  // かたほうが 大文字で はじまる なら そろえる
  const up = (x) => (/^[a-z]/.test(x) ? x[0].toUpperCase() + x.slice(1) : x);
  if (/^[A-Z]/.test(a) || /^[A-Z]/.test(b)) { a = up(a); b = up(b); }
  if (!a || !b || a.length > 90 || b.length > 90 || norm(a) === norm(b)) return null;
  if (/\bB, /.test(a) || /\bA, /.test(b)) return null;
  return [a, b];
}

const leaks = (item, opt) => {
  const i = norm(item);
  const o = norm(opt);
  if (!i || !o || o.length < 2) return false;
  return i === o || (o.split(" ").length >= 2 && (i.includes(o) || o.includes(i)));
};

let changed = 0;
const report = [];
for (const f of readdirSync(dir).filter((x) => x.endsWith(".json"))) {
  const path = `${dir}/${f}`;
  const raw = readFileSync(path, "utf8");
  const j = JSON.parse(raw);
  let touched = false;
  for (const L of j.lessons ?? j) {
    const S = L.teacher?.segments ?? [];
    for (let i = 0; i < S.length - 1; i++) {
      const s = S[i];
      if (s.kind !== "check" || !/quiz|クイズ/i.test(s.slide?.title ?? "")) continue;
      const items = s.slide.items ?? [];
      // こたえが もれて いる のは 1行 だけの スライド（～ の かたちは こたえでは ない）
      if (items.length !== 1 || items[0].includes("～")) continue;
      const opts = parseOptions(s.say ?? "", items[0]);
      if (!opts) continue;
      const hasBoth = opts.every((o) => items.some((it) => norm(it) === norm(o)));
      if (hasBoth) continue;
      if (!items.some((it) => opts.some((o) => leaks(it, o)))) continue;
      report.push(`${L.lessonNo}:${i} ${JSON.stringify(items)} -> ${JSON.stringify(opts)}`);
      s.slide.items = opts;
      touched = true;
      changed++;
    }
  }
  if (touched && write) {
    const eol = raw.includes("\r\n") ? "\r\n" : "\n";
    const indent = /^\{\r?\n(\s+)/.exec(raw)?.[1] ?? "  ";
    writeFileSync(path, JSON.stringify(j, null, indent).replace(/\n/g, eol) + (raw.endsWith("\n") ? eol : ""));
  }
}
console.log(report.join("\n"));
console.log(`changed ${changed}${write ? "" : " (dry run)"}`);
