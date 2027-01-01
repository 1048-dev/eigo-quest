// ループ 269: QA の なおし（声 0・字幕 subtitleJa 8・recap 1・ownAnswer 1）
//  - ランダム 36（.tmp/qa269a〜d・ふつうの みなおし）: まちがいは ほぼ 0
//  - L5 s16: 「Kiko を あなたの なまえ、happy を いまの きもちに」なのに マイクの めあてが れいの 文だけ → ownAnswer
//  - L572 recap: 「sure ＝ ジャー」が すぐ 上の「Sure!」の よみかたに みえる → 「s ＋ ure ＝ ジャー」
//  - L5 s6・L705 s1・L732 s8／s20・L761 s1／s20・L961 s1／s21: 声の さいごに よむ 黒板の 文が 字幕に ない（ループ 267 の しぼりで おちた もの）
// node scripts/loop269-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */
export const OPS = [
  [5,"teacher.segments.16.ownAnswer",null,true],
  [5,"teacher.segments.6.subtitleJa","おわかれが つながったね。","おわかれが つながったね。 キコちゃんなら「こんにちは。キコです。うれしいな。」 きょうの ぶん「げんき？ ― げんきだよ。」"],
  [572,"recap.highlightsJa.2","（sure ＝ ジャー）・nature（ture ＝ チャー）","（s ＋ ure ＝ ジャー）・nature（t ＋ ure ＝ チャー）"],
  [705,"teacher.segments.1.subtitleJa","てつだうよ。」と いおう。","てつだうよ。」と いおう。 きょうの 文「いっしょに えきいんさんに きこう。」"],
  [732,"teacher.segments.8.subtitleJa","てを たかく！「どうくつの どこかに ある はずだよ。」","てを たかく！「どうくつの どこかに ある はずだよ。」 きょうの 文「おうかんは きのう ここに あった。いまは ない。」"],
  [732,"teacher.segments.20.subtitleJa","おはなし してね！ バイバイ！","おはなし してね！ バイバイ！ きょうの 文「おうかんは どう なったの？ ― だれも しらない。」"],
  [761,"teacher.segments.1.subtitleJa","する？」と きいて みよう。","する？」と きいて みよう。 きょうの 文「げきは なんの はなしに する？ ― ゆうかんな おひめさまの はなしが いいな。」"],
  [761,"teacher.segments.20.subtitleJa","おはなし してね！ またね！","おはなし してね！ またね！ きょうの 文「げきは なんの はなしに する？ ― ゆうかんな おひめさまの はなしが いいな。」「『げきを かこう』と リコちゃんが いった。」"],
  [961,"teacher.segments.1.subtitleJa","けむりは なに？」","けむりは なに？」 きょうの 文「あの しろい けむりは なに？ ― てっぺんから でて いる ただの ゆげだよ。」"],
  [961,"teacher.segments.21.subtitleJa","おはなし してね！ またね！","おはなし してね！ またね！ きょうの 文「あの しろい けむりは なに？ ― てっぺんから でて いる ただの ゆげだよ。」「erupt（ふんかする）」"],
];

function main() {
  let changed = 0;
  const raws = new Map();
  const readRaw = (f) => {
    if (!raws.has(f)) {
      const s = readFileSync(f, "utf8");
      raws.set(f, { s: s.replace(/\r\n/g, "\n"), crlf: s.includes("\r\n"), changed: false });
    }
    return raws.get(f);
  };
  for (const [w, n, from, to] of RP_OPS) {
    const r = readRaw(RP(w));
    const start = r.s.indexOf(`L(${n},`);
    if (start < 0) throw new Error(`L${n} が ${RP(w)} に ない`);
    let end = r.s.indexOf("\n  L(", start + 1);
    if (end < 0) end = r.s.length;
    const body = r.s.slice(start, end);
    if (!body.includes(from)) {
      if (body.includes(to)) continue;
      throw new Error(`L${n}: "${from.slice(0, 60)}" が ない`);
    }
    r.s = r.s.slice(0, start) + body.split(from).join(to) + r.s.slice(end);
    r.changed = true;
    changed++;
    console.log(`${RP(w)} L${n}`);
  }
  for (const [f, from, to] of FILE_OPS) {
    const r = readRaw(f);
    const n = r.s.split(from).length - 1;
    if (n === 0) {
      if (r.s.includes(to)) continue;
      throw new Error(`${f}: "${from.slice(0, 60)}" が ない`);
    }
    if (n > 1) throw new Error(`${f}: "${from.slice(0, 60)}" が ${n} か所`);
    r.s = r.s.replace(from, to);
    if (f.endsWith(".json")) JSON.parse(r.s);
    r.changed = true;
    changed++;
    console.log(f);
  }
  if (!DRY) for (const [f, r] of raws) if (r.changed) writeFileSync(f, r.crlf ? r.s.replace(/\n/g, "\r\n") : r.s);

  const files = new Map();
  function load(f) {
    if (!files.has(f)) {
      const raw = readFileSync(f, "utf8");
      files.set(f, { crlf: raw.includes("\r\n"), json: JSON.parse(raw), changed: false });
    }
    return files.get(f);
  }
  const lessonOf = (n) => {
    const file = load(W(Math.ceil(n / 30)));
    const lesson = file.json.lessons.find((l) => l.lessonNo === n);
    if (!lesson) throw new Error(`L${n} not found`);
    return { file, lesson };
  };
  for (const [n, path, from, to] of OPS) {
    const { file, lesson } = lessonOf(n);
    const keys = path.split(".");
    let parent = lesson;
    for (const k of keys.slice(0, -1)) parent = parent?.[k];
    const last = keys.at(-1);
    const cur = parent?.[last];
    // ループ 244: ownAnswer は まだ ない キー（あたらしく つける）
    if (cur === undefined && !(last === "ownAnswer" && to === true && parent && typeof parent.say === "string")) throw new Error(`L${n} ${path}: not found`);
    if (from === null) {
      if (JSON.stringify(cur) === JSON.stringify(to)) continue;
      parent[last] = to;
    } else {
      if (typeof cur !== "string") throw new Error(`L${n} ${path}: not a string`);
      if (!cur.includes(from) || (to.includes(from) && cur.includes(to))) {
        if (cur.includes(to)) continue;
        throw new Error(`L${n} ${path}: "${from}" が ない: ${cur}`);
      }
      parent[last] = cur.replace(from, to);
    }
    file.changed = true;
    changed++;
    console.log(`L${n} ${path}`);
  }
  if (!DRY) for (const [f, file] of files) {
    if (!file.changed) continue;
    let s = JSON.stringify(file.json, null, 2) + "\n";
    if (file.crlf) s = s.replace(/\n/g, "\r\n");
    writeFileSync(f, s);
  }
  console.log(`${DRY ? "dry: " : ""}${changed} かえた`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
