// ループ 217: QA で 見つけた ないようの なおし（声が かわらない 日本語 だけ・2かい うごかしても おなじ）
// node scripts/loop217-content.mjs [--dry]  → npm run stickers:index
// つくりかた: node .tmp/build217.mjs（.tmp/qa217a・qa217b・qa217c の 案から）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [];

/** レッスン いがいの JSON: [file, from（1か所だけ）, to]（としょかんの 日本語・読みかえ） */
export const FILE_OPS = [
  ["content/library/stories-2.json","ビリモは はれを ねがう かみの にんぎょうを つくって、まどに つるします。","ビリモは てるてるぼうずを つくって、まどに つるします。"],
  ["content/library/stories-2.json","「ぼくの にんぎょうの おかげだ！」","「ぼくの てるてるぼうずの おかげだ！」"],
  ["content/library/stories-2.json","みんなを ほこりに おもうわ。","せんせいは みんなが じまんよ。"],
  ["content/library/stories-2.json","{ \"en\": \"proud\", \"ja\": \"ほこりに おもう\" }","{ \"en\": \"proud\", \"ja\": \"じまんに おもう\" }"],
  ["content/library/stories-1.json","「ぼくは おおきな めが あるよ。","「ぼくには おおきな めが あるよ。"],
  ["content/library/chants.json","なのか、やったー、やったー！","1しゅうかん、やったー、やったー！"],
  ["content/library/chants.json","本が たいくつだから、ぼくは たいくつ。","本が つまらないから、ぼくは たいくつ。"],
  ["content/library/stories-4.json","アイデアは みっつ。よむ コーナー、","アイデアは みっつ。どくしょ コーナー、"],
  ["content/library/stories-4.json","キコは、よむ コーナーが あれば","キコは、どくしょ コーナーが あれば"],
  ["content/library/stories-4.json","よむ コーナーが 11ぴょう","どくしょ コーナーが 11ぴょう"],
  ["content/library/stories-4.json","よむ コーナーを のぞむ","どくしょ コーナーを のぞむ"],
  ["content/library/stories-4.json","どうして よむ コーナーも つくれるの？","どうして どくしょ コーナーも つくれるの？"],
  ["content/library/stories-5.json","「ずるいよ」と ハルは もんくを いいました。","「ひどいよ」と ハルは もんくを いいました。"],
  ["content/library/stories-5.json","3じに しまるのは ずるく かんじた","3じに しまるのは ひどいと かんじた"],
  ["content/library/stories-4.json","ひなたの なえは みじかいけど","ひなたの なえは せが ひくいけど"],
  ["content/library/stories-4.json","10か国の ことばを はなしたり","10しゅるいの ことばを はなしたり"],
  ["content/library/stories-4.json","「わりと わるくないね！」","「おもったより わるくないね！」"],
  ["content/library/stories-2.json","「ひとつ もらえますか？」と みんなが ききます。","「わたしにも 1ぱい もらえますか？」と みんなが ききます。"],
  ["content/library/stories-2.json","とりが なんわか となりを とんでいます。","なんわかの とりが たこの となりを とんでいます。"],
  ["content/library/stories-2.json","やわらかい くさの うえに おります。","やわらかい くさの うえに おりたちます。"],
  ["content/library/stories-2.json","つぎに キコは きの うしろから くしゃみを ききます。","つぎに キコには、きの うしろから くしゃみが きこえます。"],
  ["content/library/stories-2.json","でも うみまでの バスの ほうが みじかいよ。","でも うみまでの ほうが バスに のる じかんが みじかいよ。"],
  ["content/library/stories-3.json","むっとした・うろたえた","むっとした・きげんが わるい"],
  ["content/library/stories-4.json","かわりの ものに かえる","とりかえる・かわりが ある"],
  ["content/library/stories-3.json","おきゃくさんは びっくり かんしん。","おきゃくさんは びっくりして みとれます。"],
  ["content/library/stories-2.json","{ \"en\": \"fair\", \"ja\": \"こうへいな\" }","{ \"en\": \"fair\", \"ja\": \"ずるく ない・こうへいな\" }"],
  ["content/library/stories-3.json","「さいごに、じぶんの とくいな ことを ひとつ おもいだす。」","「3つめに、じぶんの とくいな ことを ひとつ おもいだす。」"],
];

/** レッスン まるごと: [lesson, from, to] */
export const DEEP_OPS = [];

/** 会話（conversation.lines）に 1ぎょう いれる: [lesson, index, line] */
export const LINE_INSERTS = [];

/** あたらしい みかた: 小3〜6 の 読みかえで まちがって よめる ことば ＋ ループ 216 の のこり */
export const OPS_GRADE = [
  [1190,"vocab.2.ja","海・大洋","海・大きな 海"],
  [1119,"vocab.2.ja",null,"自信・じぶんを しんじる 気持ち"],
  [1108,"teacher.segments.2.subtitleJa","表に 書くよ。","おもてに 書くよ。"],
  [1104,"vocab.3.ja",null,"バージョン・（書きなおした）もの"],
  [1170,"vocab.2.ja",null,"式・とくべつな もよおし"],
  [1177,"vocab.2.ja",null,"表・チャート"],
  [1178,"tpr.2.action","L は 上の はの うらに つける","L は したの さきを 上の まえばの うしろの はぐきに つける"],
  [1200,"teacher.segments.9.subtitleJa","したは うえの まえばの うら。","したの さきは うえの まえばの うしろの はぐき。"],
];

/** ランダム 25 レッスン */
export const OPS_RANDOM = [];

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [...OPS_GRADE, ...OPS_RANDOM];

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
    JSON.parse(r.s);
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
  for (const [n, from, to] of DEEP_OPS) {
    if (to.includes(from)) throw new Error(`L${n}: to に from が ある`);
    const { file, lesson } = lessonOf(n);
    let hits = 0;
    const walk = (o) => {
      for (const k of Object.keys(o)) {
        const v = o[k];
        if (typeof v === "string" && v.includes(from)) { o[k] = v.split(from).join(to); hits++; }
        else if (v && typeof v === "object") walk(v);
      }
    };
    walk(lesson);
    if (!hits) {
      if (JSON.stringify(lesson).includes(to)) continue;
      throw new Error(`L${n}: "${from}" が ない`);
    }
    file.changed = true;
    changed += hits;
    console.log(`L${n} ${from} ×${hits}`);
  }
  for (const [n, index, line] of LINE_INSERTS) {
    const { file, lesson } = lessonOf(n);
    const lines = lesson.conversation?.lines;
    if (!lines) throw new Error(`L${n}: conversation.lines が ない`);
    if (lines.some((l) => l.en === line.en)) continue;
    lines.splice(index, 0, { ...line });
    file.changed = true;
    changed++;
    console.log(`L${n} conversation.lines +${index}`);
  }
  for (const [n, path, from, to] of OPS) {
    const { file, lesson } = lessonOf(n);
    const keys = path.split(".");
    let parent = lesson;
    for (const k of keys.slice(0, -1)) parent = parent?.[k];
    const last = keys.at(-1);
    const cur = parent?.[last];
    if (cur === undefined) throw new Error(`L${n} ${path}: not found`);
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
