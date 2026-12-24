// ループ 210: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop210-content.mjs [--dry]
// つくりかた: node .tmp/build210.mjs（.tmp/qa210a・qa210b・qa210c の 案から）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [];

/** レッスン いがいの JSON: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** レッスン まるごと: [lesson, from, to] */
export const DEEP_OPS = [];

/** 会話（conversation.lines）に 1ぎょう いれる: [lesson, index, line] */
export const LINE_INSERTS = [];

/** ループ 209 の のこり: こたえの だんの You got it!／せいかい！・Pat your friend・L298 wrap */
export const OPS_LEFT = [
  [294,"teacher.segments.19.say","Did you hear it? せいかい！","Did you hear it? みんな おなじ おとだね！"],
  [294,"teacher.segments.19.subtitleJa","きこえたかな？ せいかい！","きこえたかな？ みんな おなじ おとだね！"],
  [299,"teacher.segments.19.say","Did you hear it? せいかい！","Did you hear it? みんな おなじ おとだね！"],
  [299,"teacher.segments.19.subtitleJa","よく きけたかな？ せいかい！","よく きけたかな？ みんな おなじ おとだね！"],
  [298,"teacher.segments.20.say","Your voices were so clear!","Speak in a clear voice!"],
  [298,"teacher.segments.20.subtitleEn","Your voices were so clear!","Speak in a clear voice!"],
  [298,"teacher.segments.20.subtitleJa","こえが とっても はっきり していたよ！","はっきりした こえで いってね！"],
  [591,"teacher.segments.12.say","pat your friend on the back.","pat your friend on the back, or your own shoulder."],
  [591,"teacher.segments.12.subtitleEn","pat your friend on the back.","pat your friend on the back, or your own shoulder."],
  [591,"teacher.segments.12.subtitleJa","せなかを ぽんぽん。","せなかを ぽんぽん。ひとりなら じぶんの かたを。"],
  [591,"tpr.3.action","やさしく せなかを たたく","やさしく せなかを たたく（ひとりなら じぶんの かたを）"],
  [756,"teacher.segments.12.say","pat your friend on the back.","pat your friend on the back, or your own shoulder."],
  [756,"teacher.segments.12.subtitleEn","pat your friend on the back.","pat your friend on the back, or your own shoulder."],
  [756,"teacher.segments.12.subtitleJa","ぽんと たたいて。","ぽんと たたいて。ひとりなら じぶんの かたを。"],
  [756,"tpr.2.action","たたく まね","たたく まね（ひとりなら じぶんの かたを）"],
  [801,"teacher.segments.12.say","Pat your friend on the back.","Pat your friend on the back, or your own shoulder."],
  [801,"teacher.segments.12.subtitleEn","Pat your friend on the back.","Pat your friend on the back, or your own shoulder."],
  [801,"teacher.segments.12.subtitleJa","せなかを ぽんぽん。","せなかを ぽんぽん。ひとりなら じぶんの かたを。"],
  [801,"tpr.2.action","たたく まね","たたく まね（ひとりなら じぶんの かたを）"],
  [1130,"teacher.segments.13.say","with a pat on the back!","with a pat on the back, or pat your own shoulder!"],
  [1130,"teacher.segments.13.subtitleEn","with a pat on the back!","with a pat on the back, or pat your own shoulder!"],
  [1130,"teacher.segments.13.subtitleJa","はげまして！ ぽん、ぽん。","はげまして！ ひとりなら じぶんの かたを。ぽん、ぽん。"],
  [1130,"tpr.2.action","ぽんぽん","ぽんぽん（ひとりなら じぶんの かたを）"],
  [705,"tpr.1.action","かたを ぽんぽん","かたを ぽんぽん（ひとりなら じぶんの かたを）"],
  [323,"tpr.0.action","にっこり","にっこり（ひとりなら がめんに）"],
  [1019,"teacher.segments.7.subtitleJa","いただけますか？」ビリモ「","いただけますか？」 ビリモ「"],
];

/** ランダム 25 レッスン（こたえの だん 9・黒板 17） */
export const OPS_RANDOM = [
  [406,"teacher.segments.19.say","Give yourself a big thumbs-up!","Did you pick A?"],
  [406,"teacher.segments.19.subtitleEn","Give yourself a big thumbs-up!","Did you pick A?"],
  [406,"teacher.segments.19.subtitleJa","じぶんに おおきな グッドを あげよう！","A を えらべたかな？"],
  [1087,"teacher.segments.19.say","You're a real writer!","Did you pick B?"],
  [1087,"teacher.segments.19.subtitleEn","You're a real writer!","Did you pick B?"],
  [1087,"teacher.segments.19.subtitleJa","あなたは ほんものの 作家だ！","B を えらべたかな？"],
  [739,"teacher.segments.19.say","Super guessing!","Did you guess it?"],
  [739,"teacher.segments.19.subtitleEn","Super guessing!","Did you guess it?"],
  [739,"teacher.segments.19.subtitleJa","すごい すいりだね！","あてられたかな？"],
  [942,"teacher.segments.19.say","You're a map master!","Did you get it?"],
  [942,"teacher.segments.19.subtitleEn","You're a map master!","Did you get it?"],
  [942,"teacher.segments.19.subtitleJa","ちずの めいじんだね！","あたったかな？"],
  [173,"teacher.segments.19.say","You're a top chef!","Did you get it?"],
  [173,"teacher.segments.19.subtitleEn","You're a top chef!","Did you get it?"],
  [173,"teacher.segments.19.subtitleJa","トップ シェフだね！","あたったかな？"],
  [234,"teacher.segments.19.say","Great job!","Did you get it?"],
  [234,"teacher.segments.19.subtitleEn","Great job!","Did you get it?"],
  [234,"teacher.segments.19.subtitleJa","よく できました！","あたったかな？"],
  [554,"teacher.segments.19.say","Well done!","Did you get it?"],
  [554,"teacher.segments.19.subtitleEn","Well done!","Did you get it?"],
  [554,"teacher.segments.19.subtitleJa","よく できました！","あたったかな？"],
  [908,"teacher.segments.20.say","Well done!","Did you get it?"],
  [908,"teacher.segments.20.subtitleEn","Well done!","Did you get it?"],
  [908,"teacher.segments.20.subtitleJa","よく できました！","あたったかな？"],
  [1008,"teacher.segments.18.say","Amazing!","Did you get it?"],
  [1008,"teacher.segments.18.subtitleEn","Amazing!","Did you get it?"],
  [1008,"teacher.segments.18.subtitleJa","すごい！","あたったかな？"],
  [837,"teacher.segments.6.slide.items",null,["What do children in your country do for fun?","We play soccer and run races. And I love looking at the stars."]],
  [837,"teacher.segments.7.slide.items",null,["What's a popular food in your country?","Tacos are popular in Mexico.","What do you put in your tacos?"]],
  [1155,"teacher.segments.6.slide.items",null,["Yes team, please begin.","We believe that schools should have gardens.","Beep! Thank you. Now, the other team, please."]],
  [1155,"teacher.segments.7.slide.items",null,["Radishes and lettuce grow really fast.","Good point! Thank you for a great debate.","Thank you, too!"]],
  [1158,"teacher.segments.6.slide.items",null,["I'm just a kid. What can I do?","That's a normal feeling. You don't have to fix the whole world. If world news worries you, talk to a grown-up you trust."]],
  [1158,"teacher.segments.7.slide.items",null,["Small actions can make a big difference.","I could turn off the faucet when I brush my teeth.","Drip, drip, no more drips!"]],
  [1036,"teacher.segments.6.slide.items",null,["How can we make Willowford better?","I suggest that we plant flowers at the station."]],
  [1036,"teacher.segments.7.slide.items",null,["How about putting flower pots by the ticket gate? ― That's a good idea, but who will water them?","Why don't we ask the station staff to help?"]],
  [993,"teacher.segments.6.slide.items",null,["Would you like a window seat or an aisle seat?","A window seat, please. ― Sure. Your seat is 14A."]],
  [1008,"teacher.segments.6.slide.items",null,["I'm sorry, but we can't fix it until tomorrow.","Oh no! It's going to be a hot night.","Could you give us a different room instead?"]],
  [739,"teacher.segments.7.slide.items",null,["Easy! A banana!","That's correct! Hmm, it was too simple.","Make the first hint difficult."]],
  [460,"teacher.segments.7.slide.items",null,["Sounds fun! Was the fish big?","Yes, it was! It was exciting. But I let it go.","I sang songs by the river!"]],
  [908,"teacher.segments.6.slide.items",null,["This ship is so old.","This old ship was found under the sea.","It was found by divers in the 1990s."]],
  [908,"teacher.segments.8.slide.items",null,["Were the sailors OK?","Yes. They all swam to a small island."]],
  [1069,"teacher.segments.6.slide.items",null,["That's all. Bye!","What do you want your listeners to remember?"]],
  [1069,"teacher.segments.8.slide.items",null,["Because much of the deep sea has never been explored."]],
  [955,"teacher.segments.8.slide.items",null,["Look! The Sun Compass is glowing!","The fifth sun crystal is in. Great job, everyone!"]],
];

/** あたらしい みかた: つかわない どうぐを よういさせる（クレヨン・えんぴつ・のり 10）・Good morning → Hello（7）・L146 */
export const OPS_ANNOUNCE = [
  [159,"teacher.segments.0.say","Do you have your crayons? Good! ",""],
  [159,"teacher.segments.0.subtitleEn","Hello, little artists! Do you have your crayons? Good!","Hello, little artists!"],
  [159,"teacher.segments.0.subtitleJa","クレヨンは ある？ よし！ ",""],
  [222,"teacher.segments.0.say","Grab your crayons! ",""],
  [222,"teacher.segments.0.subtitleEn","Grab your crayons! ",""],
  [222,"teacher.segments.0.subtitleJa","クレヨンを もって！ ",""],
  [314,"teacher.segments.0.say","Get your pencils and some pretty paper. ",""],
  [314,"teacher.segments.0.subtitleEn","Get your pencils and some pretty paper. ",""],
  [314,"teacher.segments.0.subtitleJa","えんぴつと すてきな かみを よういして。",""],
  [314,"teacher.segments.0.say","みらいの じぶんへ てがみを かこう。","みらいの じぶんへの てがみだよ。"],
  [314,"teacher.segments.0.subtitleJa","みらいの じぶんへ てがみを かこう。","みらいの じぶんへの てがみだよ。"],
  [334,"teacher.segments.0.say","Grab your markers and your glue. ",""],
  [334,"teacher.segments.0.subtitleEn","Grab your markers and your glue. ",""],
  [334,"teacher.segments.0.subtitleJa","ペンと のりを よういして。",""],
  [320,"teacher.segments.0.say","Crayons out! ",""],
  [320,"teacher.segments.0.subtitleEn","Crayons out! ",""],
  [320,"teacher.segments.0.subtitleJa","クレヨンを だして！ ",""],
  [86,"teacher.segments.0.say","Get your crayons ready. ",""],
  [86,"teacher.segments.0.subtitleEn","Hello, artists! Get your crayons ready.","Hello, artists!"],
  [86,"teacher.segments.0.subtitleJa","クレヨンを よういしてね。",""],
  [63,"teacher.segments.0.say","Good morning, little artists! きょうは こうさくの じかん。かみと ペンを よういして、","Hello, little artists! きょうは こうさくの じかん。"],
  [63,"teacher.segments.0.subtitleEn","Good morning, little artists!","Hello, little artists!"],
  [63,"teacher.segments.0.subtitleJa","おはよう、ちいさな","こんにちは、ちいさな"],
  [502,"teacher.segments.0.say","Grab a page full of dots. Ready?","Ready?"],
  [502,"teacher.segments.0.subtitleEn","Grab a page full of dots. Ready?","Ready?"],
  [502,"teacher.segments.0.subtitleJa","てんが いっぱいの かみを もってね。いい？","いい？"],
  [724,"teacher.segments.0.say","Get a pencil and paper. I talk, you draw.","One friend talks, one friend draws."],
  [724,"teacher.segments.0.subtitleEn","Get a pencil and paper. I talk, you draw.","One friend talks, one friend draws."],
  [724,"teacher.segments.0.subtitleJa","えんぴつと かみを よういして。わたしが はなして、あなたが かく。","ひとりが はなして、ひとりが かく。"],
  [815,"teacher.segments.0.say"," Grab your pens!",""],
  [815,"teacher.segments.0.subtitleEn"," Grab your pens!",""],
  [815,"teacher.segments.0.subtitleJa","ペンを もってね！",""],
  [35,"teacher.segments.0.say","Good morning, everyone!","Hello, everyone!"],
  [35,"teacher.segments.0.subtitleEn","Good morning, everyone!","Hello, everyone!"],
  [35,"teacher.segments.0.subtitleJa","みんな、おはよう！","みんな、こんにちは！"],
  [51,"teacher.segments.0.say","Good morning, everyone!","Hello, everyone!"],
  [51,"teacher.segments.0.subtitleEn","Good morning, everyone!","Hello, everyone!"],
  [51,"teacher.segments.0.subtitleJa","みんな、おはよう！","みんな、こんにちは！"],
  [85,"teacher.segments.0.say","Good morning, class!","Hello, class!"],
  [85,"teacher.segments.0.subtitleEn","Good morning, class!","Hello, class!"],
  [85,"teacher.segments.0.subtitleJa","おはよう、みんな！","こんにちは、みんな！"],
  [131,"teacher.segments.0.say","Good morning, everyone!","Hello, everyone!"],
  [131,"teacher.segments.0.subtitleEn","Good morning, everyone!","Hello, everyone!"],
  [131,"teacher.segments.0.subtitleJa","みんな、おはよう！","みんな、こんにちは！"],
  [143,"teacher.segments.0.say","Good morning, everyone!","Hello, everyone!"],
  [143,"teacher.segments.0.subtitleEn","Good morning, everyone!","Hello, everyone!"],
  [143,"teacher.segments.0.subtitleJa","みんな、おはよう！","みんな、こんにちは！"],
  [161,"teacher.segments.0.say","Good morning, everyone!","Hello, everyone!"],
  [161,"teacher.segments.0.subtitleEn","Good morning, everyone!","Hello, everyone!"],
  [161,"teacher.segments.0.subtitleJa","みんな、おはよう！","みんな、こんにちは！"],
  [146,"teacher.segments.0.say","Did you sleep well? Are you still sleepy?","Let's pretend it's morning. Stretch and yawn!"],
  [146,"teacher.segments.0.subtitleEn","Did you sleep well? Are you still sleepy?","Let's pretend it's morning. Stretch and yawn!"],
  [146,"teacher.segments.0.subtitleJa","よく ねむれた？ まだ ねむい？","あさの つもりで いこう。のびーして、あくび！"],
];

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [...OPS_LEFT, ...OPS_RANDOM, ...OPS_ANNOUNCE];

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
