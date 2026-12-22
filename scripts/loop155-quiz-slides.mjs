// loop155: ループ154 で のこした 1行の クイズの スライド（「She helps ～.」「The races were exciting.」など）も こたえが 見える
// → 声で いう A・B を ならべる。「blank」の 問いは「The races ___ exciting.」＋ A・B。こたえを ふくまない 見出し（smiled など）は のこす。
// 見せる 文 だけ（声は かわらない）。 node scripts/loop155-quiz-slides.mjs [--write]
import { readFileSync, writeFileSync, readdirSync } from "node:fs";

const dir = "content/curriculum/worlds";
const write = process.argv.includes("--write");
const norm = (s) => s.toLowerCase().replace(/[‘’]/g, "'").replace(/[^a-z0-9' ]+/g, " ").replace(/\s+/g, " ").trim();

/** say から A・B を とりだす（loop154 と おなじ。ただし 2つめの 文は 声の 選択肢の 一部なら のこす: keepAll） */
export function parseOptions(say, keepAll = false) {
  const m = /\bA, (.+?)\s+(?:Or\s+)?(?:[Cc]hoice\s+)?B, (.+?)\s*(?:Think!|どっち|Which one|Which is right|なんて|ていねい|さいごに|よく きいて|はじめに|みじかい|$)/.exec(say);
  if (!m) return null;
  const clean = (x) => {
    let t = x.trim();
    if (/^[A-Za-z"'(/]/.test(t)) t = t.replace(/\s*[\u3040-\u30ff\u4e00-\u9fff].*$/, "");
    t = t.replace(/[.,]?\s*(?:Or\s+)?[Cc]hoice$/, "").replace(/,\s*or$/i, "").trim();
    const parts = t.split(/(?<!\b(?:Mr|Ms|Mrs|Dr)\.)(?<=[.?!])\s+(?=[A-Z])/);
    // 先生の ひとこと（Careful! / Watch out for did! / Look at the board. / Which reporter is right?）だけ けす
    if (!keepAll && parts.length > 1 && /^(Careful|Watch out|Look at the board|Which|Think)/.test(parts[parts.length - 1])) t = parts.slice(0, -1).join(" ");
    t = t.replace(/^"|"$/g, "").replace(/^Is it\s+/i, "").trim();
    const words = t.split(/\s+/).length;
    if (words <= 2) t = /^(what|who|how|why|where|when|which|really)\b/i.test(t) ? t.replace(/[.,]+$/, "") : t.replace(/[.?,]+$/, "");
    else t = (/^[a-z]/.test(t) ? t[0].toUpperCase() + t.slice(1) : t).replace(/,$/, "");
    if (words >= 3 && !/[.?!]$/.test(t)) t += ".";
    return t;
  };
  let a = clean(m[1]);
  let b = clean(m[2]);
  const up = (x) => (/^[a-z]/.test(x) ? x[0].toUpperCase() + x.slice(1) : x);
  if ((/^[A-Z]/.test(a) || /^[A-Z]/.test(b)) && a.split(/\s+/).length + b.split(/\s+/).length > 2) { a = up(a); b = up(b); }
  if (!a || !b || a.length > 90 || b.length > 90 || norm(a) === norm(b)) return null;
  if (/\bB, /.test(a) || /\bA, /.test(b)) return null;
  // 2語 いじょうの 選択肢は 句点を そろえる（こたえ だけ「.」が ない、を なくす）
  const multi = (x) => x.split(/\s+/).length >= 2;
  if (multi(a) && multi(b)) {
    const end = (x) => (/[.?!]$/.test(x) ? x : `${x}.`);
    a = end(a);
    b = end(b);
  }
  return [a, b];
}

/** 「The races, blank, exciting.」→「The races ___ exciting.」（なければ null） */
export function blankTemplate(say) {
  const s = say.replace(/^.*?(?:Quiz time!|Quiz!|Final quiz!|Last quiz[^!]*!|Final question!)\s*/, "");
  const sentences = s.split(/(?<!\b(?:Mr|Ms|Mrs|Dr)\.)(?<=[.?!])\s+/);
  for (const x of sentences) {
    if (!/\bblank\b/i.test(x) || /\bA, /.test(x)) continue;
    // 先頭の 場面の 説明（「Kiko and music.」）の あとの 文 だけ
    const t = x.replace(/,?\s*\bblank\b,?\s*/i, " ___ ").replace(/\s+/g, " ").trim();
    return /^[A-Za-z_]/.test(t) ? t.replace(/[.?!]?$/, (e) => e || ".") : null;
  }
  return null;
}

/** スライドの 1行が どちらか 1つの 選択肢 だけを さす か（～ の かたちは 1つ だけに あう とき・文は 選択肢を ふくむ とき） */
export function revealsOne(item, a, b) {
  const ni = ` ${norm(item)} `;
  const has = (o) => norm(o).length > 0 && ni.includes(` ${norm(o)} `);
  if (item.includes("～")) {
    const parts = item.split(/\s*\/\s*/).map((p) => p.replace(/[.?!]+$/, ""));
    const re = parts.map((p) => new RegExp(`^${p.split("～").map((x) => norm(x)).map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join(".+")}$`.replace(/\^\.\+/, "^(?:.+ )?").replace(/\.\+\$/, "(?: .+)?$")));
    const fits = (o) => re.some((r) => r.test(norm(o)));
    return fits(a) !== fits(b);
  }
  // 1文字の 選択肢（t / d）は 見出しの 字に まざる ので みない
  if (norm(a).length < 2 || norm(b).length < 2) return false;
  return has(a) || has(b);
}

// 手で なおす: 660（courage / a green leaf）・768（文を のこして 2語）
const SKIP = new Set(["660:18", "768:18"]);
/** dry: true なら 書かない。かえす: なおす スライドの 一覧（テストでは 0 こ） */
export function run(dry = true) {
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
      if (SKIP.has(`${L.lessonNo}:${i}`)) continue;
      const items = s.slide.items ?? [];
      if (items.length !== 1) continue;
      const opts = parseOptions(s.say ?? "");
      if (!opts) continue;
      const [a, b] = opts;
      const item = items[0];
      if (!revealsOne(item, a, b)) continue;
      const bt = blankTemplate(s.say ?? "");
      let next;
      if (bt) next = [bt, a, b];
      else {
        // こたえを ふくまない 見出し（1〜2語・～ なし・どちらの 選択肢も ふくまない）は のこす
        const ni = norm(item);
        const plainHead = !item.includes("～") && ni.split(" ").length <= 2 && ![a, b].some((o) => ni.includes(norm(o)) || norm(o).includes(ni));
        next = plainHead ? [item, a, b] : [a, b];
      }
      if (JSON.stringify(next) === JSON.stringify(items)) continue;
      report.push(`${L.lessonNo}:${i} ${JSON.stringify(items)} -> ${JSON.stringify(next)}`);
      s.slide.items = next;
      touched = true;
      changed++;
    }
  }
  if (touched && !dry) {
    const eol = raw.includes("\r\n") ? "\r\n" : "\n";
    const indent = /^\{\r?\n(\s+)/.exec(raw)?.[1] ?? "  ";
    writeFileSync(path, JSON.stringify(j, null, indent).replace(/\n/g, eol) + (raw.endsWith("\n") ? eol : ""));
  }
}
return report;
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, "/").split("/").pop())) {
  const report = run(!write);
  console.log(report.join("\n"));
  console.log(`changed ${report.length}${write ? "" : " (dry run)"}`);
}
