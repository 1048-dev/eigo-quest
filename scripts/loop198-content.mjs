// ループ 198: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop198-content.mjs [--dry]
// つくりかた: node .tmp/build198.mjs（.tmp/qa198a・qa198b・qa198c の 案から）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  [11,314,"Let's write letters to our future selves! What do you want to do better?\", \"みらいの じぶんへ てがみを かこう！","Let's write letters to open when we're older! What do you want to do better?\", \"おとなに なったら あける てがみを かこう！"],
];

/** レッスン いがいの JSON: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** レッスン まるごと: [lesson, from, to] */
export const DEEP_OPS = [
  [1058, "しんかいの 光", "しんかいの ひかり"],
];

/** 会話（conversation.lines）に 1ぎょう いれる: [lesson, index, line] */
export const LINE_INSERTS = [];

/** ループ 197 の 差分は きれい ＋ のこり（L152 n〜z・L227 hero・L1058 ひかり・L76 だれが・L61／L72／L80 字幕） */
export const OPS_LEFTOVER = [
  [152,"conversation.lines.2.en","Look, a dot!","Look, a circle!"],
  [152,"conversation.lines.2.ja","みて、てんが ある！","みて、まるい！"],
  [152,"conversation.lines.3.en","It's a small j! I like j.","It's a small o! I like o."],
  [152,"conversation.lines.3.ja","こもじの j！ ぼく j が すき。","こもじの o！ ぼく o が すき。"],
  [152,"teacher.segments.7.say","What's this letter? Look, a dot! It's a small j! I like j. てんが ある こもじ。ビリモは j が だいすき みたい。","What's this letter? Look, a circle! It's a small o! I like o. まんまるの こもじ。ビリモは o が だいすき みたい。"],
  [152,"teacher.segments.7.subtitleEn",null,"What's this letter? Look, a circle! / It's a small o! I like o."],
  [152,"teacher.segments.7.subtitleJa","みて、てんが ある！」 ビリモ「こもじの j！ ぼく j が すき。」","みて、まるい！」 ビリモ「こもじの o！ ぼく o が すき。」"],
  [152,"teacher.segments.7.slide.items",null,["What's this letter? Look, a circle!","It's a small o! I like o."]],
  [152,"teacher.segments.18.say","うえに てん、したに しっぽが ある こもじ。Is it j or l?","したに しっぽが ある こもじ。Is it y or v?"],
  [152,"teacher.segments.18.subtitleEn","Is it j or l?","Is it y or v?"],
  [152,"teacher.segments.18.subtitleJa","うえに てん、したに しっぽが ある こもじ。j？ それとも l？","したに しっぽが ある こもじ。y？ それとも v？"],
  [152,"teacher.segments.18.slide.items",null,["y","v"]],
  [152,"teacher.segments.19.say",null,"It's a small y! Look at the tail! v には しっぽが ないね。Excellent!"],
  [152,"teacher.segments.19.subtitleEn",null,"It's a small y! Look at the tail! Excellent!"],
  [152,"teacher.segments.19.subtitleJa",null,"こたえは こもじの y！ しっぽを みてね！ v には しっぽが ない。すばらしい！"],
  [152,"teacher.segments.19.slide.items",null,["It's a small y!"]],
  [227,"teacher.segments.7.say","Who is your hero? ビリモは なにを かいて いるのかな？","Who is your hero? Birimo says, My hero is Ms. Emma! She is kind and cool. わあ、ありがとう、ビリモ！"],
  [227,"teacher.segments.7.subtitleEn","Who is your hero?","Who is your hero? Birimo says, My hero is Ms. Emma! She is kind and cool."],
  [227,"teacher.segments.7.subtitleJa","あなたの ヒーローは？」 ビリモは なにを かいて いるのかな？","あなたの ヒーローは？」 ビリモ「ぼくの ヒーローは エマせんせい！ やさしくて かっこいい。」 わあ、ありがとう、ビリモ！"],
  [227,"teacher.segments.7.slide.items",null,["Join us, Birimo! Who is your hero?","My hero is Ms. Emma! She is kind and cool."]],
  [227,"conversation.lines",null,[{"speaker":"Kiko","en":"My hero is a firefighter. She is brave.","ja":"わたしの ヒーローは しょうぼうし。ゆうかんなの。"},{"speaker":"Haru","en":"Wow! She is strong, too.","ja":"すごい！つよいんだね。"},{"speaker":"Kiko","en":"Yes! And she has a big voice.","ja":"そう！こえも おおきいの。"},{"speaker":"Ms. Emma","en":"Join us, Birimo! Who is your hero?","ja":"ビリモも おいで！あなたの ヒーローは？"},{"speaker":"Birimo","en":"My hero is Ms. Emma! She is kind and cool.","ja":"ぼくの ヒーローは エマせんせい！ やさしくて かっこいい。"}]],
  [1058,"conversation.lines.2.ja","しんかいの 光","しんかいの ひかり"],
  [76,"teacher.segments.6.say","Me too! Blue is cool. What color do you like, Kiko? I like purple. Blue and purple! Nice flag!","Riko says, Me too! Blue is cool. What color do you like, Kiko? Kiko says, I like purple. Birimo says, Blue and purple! Nice flag!"],
  [76,"teacher.segments.6.subtitleEn",null,"Riko says, Me too! Blue is cool. What color do you like, Kiko? / Kiko says, I like purple. / Birimo says, Blue and purple! Nice flag!"],
  [76,"teacher.segments.6.subtitleJa","「わたしも！ あおは かっこいい。キコは？」「むらさきが すき。」「すてきな はた！」","リコちゃん「わたしも！ あおは かっこいい。キコは？」 キコちゃん「むらさきが すき。」 ビリモ「すてきな はた！」 "],
  [61,"teacher.segments.6.subtitleEn",null,"Listen! Birimo is back from his trip. Hola! Ni hao! Bonjour! I'm back! Kiko is surprised. Wow! What's Hola? It's hello in Spanish!"],
  [72,"teacher.segments.5.subtitleEn",null,"Listen to our friends. Look at my stickers! Wow, so many! How many stickers? Let's count. Eighteen, nineteen, twenty! Twenty stickers! Cool!"],
  [80,"teacher.segments.4.subtitleEn",null,"Haru comes to Birimo's shop. Welcome to my T-shirt shop! What color do you like? Haru says, I like blue. A blue T-shirt, please. Birimo says, Here you are! A star or a heart? Haru says, A star, please! Thank you."],
];

/** ランダム 25 レッスン（L1187 英語・だれが いったか L637／L981／L86・字幕 L205・黒板 L1089／L739） */
export const OPS_RANDOM = [
  [1187,"conversation.lines.1.en","Riko, what do you see when you're twenty?","Riko, what would you like to do by the time you're twenty?"],
  [1187,"conversation.lines.1.ja","リコは 20 さいの 自分、どんなふうに 見える？","リコは 20 さいに なる ころには なにを したい？"],
  [1187,"teacher.segments.6.slide.items",null,["I'm playing twenty-year-old Birimo! Do you like my mustache?","Ha ha! It's very fancy. Riko, what would you like to do by the time you're twenty?"]],
  [205,"teacher.segments.6.subtitleEn","Today, I say, I'm a vet. Riko asks, Hello! What do you do? I'm a vet.","Today, I'm a vet. Riko asks, Hello! What do you do? I say, I'm a vet."],
  [637,"teacher.segments.7.say","Is she strong? No, she's small.","Is she strong? Kiko says, No, she's small."],
  [637,"teacher.segments.7.say","And Kai's cousin? He's","And Kai's cousin? Kiko says, He's"],
  [637,"teacher.segments.7.subtitleEn","Is she strong? No, she's small.","Is she strong? Kiko says, No, she's small."],
  [637,"teacher.segments.7.subtitleEn","And Kai's cousin? He's","And Kai's cousin? Kiko says, He's"],
  [637,"teacher.segments.7.subtitleJa","ちからもち なの？」「ううん、","ちからもち なの？」 キコちゃん「ううん、"],
  [637,"teacher.segments.7.subtitleJa","カイの いとこは？「ちょっと","カイの いとこは？ キコちゃん「ちょっと"],
  [981,"teacher.segments.7.say","What can I do? You can fold","What can I do? Grandma Tomo says, You can fold"],
  [981,"teacher.segments.7.subtitleEn","What can I do? You can fold","What can I do? Grandma Tomo says, You can fold"],
  [981,"teacher.segments.7.subtitleJa","なにが できる？」「もうふを","なにが できる？」 トモおばあちゃん「もうふを"],
  [86,"teacher.segments.6.say","I like chocolate. I don't like spiders! Ha ha!","Riko says, I like chocolate. I don't like spiders! Haru says, Ha ha!"],
  [86,"teacher.segments.6.subtitleEn","I like chocolate. I don't like spiders! / Ha ha!","Riko says, I like chocolate. I don't like spiders! / Haru says, Ha ha!"],
  [1089,"teacher.segments.17.slide.items",null,["Splash! I jumped into the pool."]],
  [739,"teacher.segments.17.slide.items",null,["It's white.","It's round."]],
];

/** あたらしい みかた: 先生の 英語が 学年に むずかしすぎないか（1〜3年の むずかしい ことば 14） */
export const OPS_SUB = [
  [314,"conversation.lines.0.en","Let's write letters to our future selves.","Let's write letters to open when we're older."],
  [314,"conversation.lines.0.ja","みらいの じぶんに てがみを かきましょう。","おとなに なったら あける てがみを かきましょう。"],
  [314,"teacher.segments.0.say","Today, we write letters to our future selves!","Today, we write letters to open when we're older!"],
  [314,"teacher.segments.0.subtitleEn","Today, we write letters to our future selves!","Today, we write letters to open when we're older!"],
  [314,"teacher.segments.0.subtitleJa","きょうは みらいの じぶんに てがみを かくよ！","きょうは おとなに なったら あける てがみを かくよ！"],
  [314,"teacher.segments.6.say","Let's write letters to our future selves.","Let's write letters to open when we're older."],
  [314,"teacher.segments.6.subtitleEn","Let's write letters to our future selves.","Let's write letters to open when we're older."],
  [314,"teacher.segments.6.subtitleJa","みらいの じぶんに てがみを かきましょう。","おとなに なったら あける てがみを かきましょう。"],
  [314,"teacher.segments.6.slide.items.0","Let's write letters to our future selves.","Let's write letters to open when we're older."],
  [381,"teacher.segments.1.say","Reactions keep a chat alive!","With reactions, your chat goes on and on!"],
  [381,"teacher.segments.1.subtitleEn","Reactions keep a chat alive!","With reactions, your chat goes on and on!"],
  [398,"teacher.segments.17.say","Imagine a toy you love, but it costs a lot.","Think of a toy you love. Oh no, it's five thousand yen!"],
  [398,"teacher.segments.17.subtitleEn","Imagine a toy you love, but it costs a lot.","Think of a toy you love. Oh no, it's five thousand yen!"],
  [398,"teacher.segments.17.subtitleJa","だいすきな おもちゃを そうぞうして。でも とても たかいの。","だいすきな おもちゃを おもいうかべて。えっ、5000えん！"],
  [368,"teacher.segments.19.say","You didn't fall into the spider trap.","You saw the trick!"],
  [368,"teacher.segments.19.subtitleEn","You didn't fall into the spider trap.","You saw the trick!"],
  [368,"teacher.segments.19.subtitleJa","クモの わなに ひっかからなかったね。","ひっかけに きづいたね。"],
  [300,"teacher.segments.1.say","cultures, recommendations, and saving","how people live, what you recommend, and saving"],
  [300,"teacher.segments.1.subtitleEn","cultures, recommendations, and saving","how people live, what you recommend, and saving"],
  [300,"teacher.segments.8.say","Animals, food, cultures, recommendations, then","Animals, food, how people live, what you recommend, then"],
  [300,"teacher.segments.8.subtitleEn","Animals, food, cultures, recommendations, then","Animals, food, how people live, what you recommend, then"],
  [300,"teacher.segments.20.say","sea life, food, cultures, and recommendations.","sea life, food, how people live, and what you recommend."],
  [300,"teacher.segments.20.subtitleEn","sea life, food, cultures, and recommendations.","sea life, food, how people live, and what you recommend."],
  [224,"teacher.segments.18.say","Which word fits?","Which one is right?"],
  [224,"teacher.segments.18.subtitleEn","Which word fits?","Which one is right?"],
  [224,"teacher.segments.18.subtitleJa","あう ことばは どっち？","ただしいのは どっち？"],
  [284,"teacher.segments.17.say","How do people get around?","How do people go places?"],
  [284,"teacher.segments.17.subtitleEn","How do people get around?","How do people go places?"],
  [254,"teacher.segments.1.say","Describe a country.","Talk about a country."],
  [254,"teacher.segments.1.subtitleEn","Describe a country.","Talk about a country."],
  [337,"teacher.segments.19.say","You sound like a native speaker!","You sound like a real English speaker!"],
  [337,"teacher.segments.19.subtitleEn","You sound like a native speaker!","You sound like a real English speaker!"],
  [367,"teacher.segments.11.say","Hand on your forehead, look far away.","Hand over your eyes, look far away."],
  [367,"teacher.segments.11.subtitleEn","Hand on your forehead, look far away.","Hand over your eyes, look far away."],
  [367,"teacher.segments.11.subtitleJa","てを おでこに あてて、","てを めの うえに かざして、"],
  [435,"teacher.segments.11.say","Underhand, into the basket!","Throw it into the basket!"],
  [435,"teacher.segments.11.subtitleEn","Underhand, into the basket!","Throw it into the basket!"],
  [459,"teacher.segments.12.say","Lean in and squint.","Come close and look hard."],
  [459,"teacher.segments.12.subtitleEn","Lean in and squint.","Come close and look hard."],
  [459,"teacher.segments.12.subtitleJa","ちかづいて めを ほそめて。","ちかづいて よく みて。"],
  [513,"teacher.segments.11.say","Flick your wrist!","Throw it low and fast!"],
  [513,"teacher.segments.11.subtitleEn","Flick your wrist!","Throw it low and fast!"],
  [513,"teacher.segments.11.subtitleJa","てくびを ピュッ！","ひくく、はやく なげて！"],
  [566,"teacher.segments.18.say","You're stuck. Nothing happens.","Nothing happens. You don't know what to do."],
  [566,"teacher.segments.18.subtitleEn","You're stuck. Nothing happens.","Nothing happens. You don't know what to do."],
  [566,"teacher.segments.18.subtitleJa","こまった。なにも おきない。","なにも おきない。どう したら いいか わからない。"],
];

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
