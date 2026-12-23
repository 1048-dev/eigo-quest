// ループ 191: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop191-content.mjs [--dry]
// つくりかた: node .tmp/build191.mjs（.tmp/qa191a・qa191b・qa191c の 案から）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to]（B: L294・C: ロールプレイの ながれ 10） */
export const RP_OPS = [
  [10,294,"\"Good eyes! Let's turn it off!\", \"よく みてるね！ けそう！\"","\"Good catch! Let's turn it off!\", \"よく きづいたね！ けそう！\""],
  [14,415,"T(\"Why is it healthy?\", \"どうして からだに いいの？\"","T(\"Why is a colorful lunch box healthy?\", \"どうして カラフルな おべんとうは からだに いいの？\""],
  [14,414,"T(\"Why are vegetables important?\", \"どうして やさいは だいじなの？\"","T(\"Vegetables are important. Do you know why?\", \"やさいは だいじ なんだよ。どうしてか わかる？\""],
  [14,410,"\"Yes, please! Just a little.\", \"うん、おねがい！ すこしだけ。\"","\"Yes, please! Just a little. And some dessert, too!\", \"うん、おねがい！ すこしだけ。それと デザートも！\""],
  [25,727,"T(\"Why do you think it's a key?\", \"どうして かぎ だと おもう？\"","T(\"Why does it look like a key? Tell me!\", \"どうして かぎ みたいに みえる？ おしえて！\""],
  [28,824,"T(\"Why is walking good? Give me two reasons!\", \"どうして あるくのは いいの？ りゆうを 2つ いって！\"","T(\"What's good about walking? Give me two reasons!\", \"あるくのは どこが いいの？ りゆうを 2つ いって！\""],
  [37,1097,"T(\"Why does it grab the reader?\", \"どうして よむ ひとを ひきこむの？\"","T(\"So why does the second card grab the reader?\", \"じゃあ、どうして 2まいめの カードは よむ ひとを ひきこむの？\""],
  [37,1102,"\"Ha ha! Not this cat. She's the hero!\", \"あはは！ この ねこは ちがうよ。ヒーロー なんだから！\"","\"Ha ha! Not this cat. She climbed up and fixed the light!\", \"あはは！ この ねこは ちがうよ。のぼって いって あかりを なおしたのさ！\""],
  [39,1142,"\"Great! Just try to finish it all.\", \"よかった！ ぜんぶ たべきって ね。\"","\"OK! But next time, try a smaller serving.\", \"わかった！ でも つぎは すくなめも ためして みてね。\""],
  [39,1162,"\"What a warm welcome!\", \"なんて あたたかい あいさつ！\"","\"What a warm welcome! Today's topic is food waste.\", \"なんて あたたかい あいさつ！ きょうの テーマは たべものの むだ ね。\""],
  [36,1075,"\"Good question! Let's hear the answer.\", \"いい しつもん！ こたえを きいて みよう。\"","\"The eyes! Let's ask the speaker.\", \"め ね！ はっぴょうした ひとに きいて みよう。\""],
];

/** レッスン まるごと: [lesson, from, to] */
export const DEEP_OPS = [];

/** 会話（conversation.lines）に 1ぎょう いれる: [lesson, index, line] */
export const LINE_INSERTS = [];

/** ループ 190 の 差分は きれい（L215 の すきま）＋「あなたの ばん」の 黒板と 先生の かずが ぶつかる 15（黒板だけ） */
export const OPS_LEFTOVER = [
  [215,"teacher.segments.0.subtitleJa","いるよ！きょうは","いるよ！ きょうは"],
  [994,"teacher.segments.16.slide.items",null,["Flight three eighteen is now boarding at gate fifteen."]],
  [694,"teacher.segments.17.slide.items",null,["It leaves from platform 7!"]],
  [702,"teacher.segments.17.slide.items",null,["The next one comes in ten minutes."]],
  [735,"teacher.segments.17.slide.items",null,["Clue 3: a red leaf."]],
  [685,"teacher.segments.18.slide.items",null,["On day seven, the stem was five centimeters tall!"]],
  [791,"teacher.segments.17.slide.items",null,["I've lived here for seven years!"]],
  [793,"teacher.segments.17.slide.items",null,["We've been friends for two years!"]],
  [795,"teacher.segments.17.slide.items",null,["I've practiced drawing for two years.","It's hard, but I love it!"]],
  [809,"teacher.segments.17.slide.items",null,["We've been here for one week, and I feel happy!"]],
  [906,"teacher.segments.17.slide.items",null,["This bridge was built about one hundred years ago."]],
  [920,"teacher.segments.17.slide.items",null,["In twenty ten, our town built a new park!"]],
  [946,"teacher.segments.17.slide.items",null,["The highest temperature was thirty-five degrees."]],
  [949,"teacher.segments.18.slide.items",null,["About fifty percent of my class likes soccer."]],
  [1014,"teacher.segments.16.slide.items",null,["Two adults and three children, please."]],
  [716,"teacher.segments.17.slide.items",null,["Today, I visited the zoo.","Today, I visited the beach."]],
];

/** ランダム 25 レッスン（黒板・字幕だけ） */
export const OPS_RANDOM = [
  [944,"teacher.segments.17.slide.items",null,["It's an island country in Asia."]],
  [974,"teacher.segments.18.slide.items",null,["Boots or sandals?","Boots, because they're waterproof!"]],
  [1098,"teacher.segments.17.slide.items",null,["Just then, my dog started to talk!"]],
  [844,"teacher.segments.17.slide.items",null,["One reason is that birds sing.","Another reason is that they're pretty."]],
  [816,"teacher.segments.17.slide.items",null,["Miso soup is a kind of soup!"]],
  [805,"teacher.segments.17.slide.items",null,["When I'm nervous, I sing a song."]],
  [682,"teacher.segments.17.slide.items",null,["First, I wake up.","Then, I stretch up like a stem!"]],
  [107,"teacher.segments.7.slide.items",null,["Squeak! Are you a mouse, Birimo?","Yes, I am! Squeak, squeak!","Are you a cat, Haru?","Yes, I am. Meow!"]],
  [958,"teacher.segments.15.slide.items",null,["The graph shows the number of trees in the village."]],
  [958,"teacher.segments.16.slide.items",null,["It increased from one hundred to nine hundred."]],
  [959,"teacher.segments.15.slide.items",null,["Camels have humps so that they can go a long time without food."]],
  [696,"teacher.segments.19.slide.items",null,["No, I haven't."]],
  [357,"teacher.segments.7.subtitleJa","「ぼくは いちばん おおきい ケーキ！」","「ぼくは いちばん おおきい ケーキが ほしい！」"],
  [357,"conversation.lines.4.ja","ぼくは いちばん おおきい ケーキ！","ぼくは いちばん おおきい ケーキが ほしい！"],
  [91,"teacher.segments.16.slide.items",null,["It's A."]],
];

/** あたらしい みかた: ロールプレイの ながれ（RP_OPS だけ） */
export const OPS_SUB = [];

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [...OPS_LEFTOVER, ...OPS_RANDOM, ...OPS_SUB];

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
