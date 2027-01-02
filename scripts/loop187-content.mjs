// ループ 187: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop187-content.mjs [--dry]
// つくりかた: node .tmp/build187.mjs（.tmp/qa187a・qa187b・qa187c の 案から）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  [22,646,"\"Look at this picture. Kai is crying. Ask me about it!\"","\"Remember The Magic Stone? Kai is crying. Ask me about it!\""],
  [22,646,"\"この えを みて。カイが ないてるの。きいてみて！\"","\"『まほうの いし』、おぼえてる？ カイが ないてるの。きいてみて！\""],
  [13,370,"T(\"Tell me about your dad! What does he do at home?\", \"パパの ことを おしえて！ いえで なにを する？\"","T(\"Tell me about a dad! Real or pretend is OK. What does he do at home?\", \"おとうさんの ことを おしえて！ ほんとうでも ごっこでも いいよ。いえで なにを する？\""],
  [13,370,"T(\"Now tell me about your mom! What doesn't she like?\"","T(\"Now tell me about a mom! What doesn't she like?\""],
];

/** レッスン まるごと: [lesson, from, to] */
export const DEEP_OPS = [];

/** 会話（conversation.lines）に 1ぎょう いれる: [lesson, index, line] */
export const LINE_INSERTS = [];

/** ループ 186 の 差分と のこり（L747・L436・L533・L1087・L646・L648・L125） */
export const OPS_LEFTOVER = [
  [747,"teacher.segments.8.say","And Kiko finds one more. The girl has two left shoes!","And Kiko finds one more. In the bottom left corner, the girl has two left shoes!"],
  [747,"teacher.segments.8.subtitleEn","And Kiko finds one more. The girl has two left shoes!","And Kiko finds one more. In the bottom left corner, the girl has two left shoes!"],
  [747,"teacher.segments.8.subtitleJa","キコちゃんが もう ひとつ みつけたよ。女の子が ひだりの くつを 2つ はいてる！","キコちゃんが もう ひとつ みつけたよ。「ひだりしたの すみの 女の子は、ひだりの くつを 2つ はいてる！」"],
  [747,"teacher.segments.18.say","Quiz time! The girl with two left shoes is at the bottom, on the left. Where is she?","Quiz time! Where is the girl with two left shoes?"],
  [747,"teacher.segments.18.subtitleEn","Quiz time! The girl with two left shoes is at the bottom, on the left. Where is she?","Quiz time! Where is the girl with two left shoes?"],
  [747,"teacher.segments.18.subtitleJa","ひだりの くつを 2つ はいた 女の子は、したの ひだりがわに いるよ。どこ？","ひだりの くつを 2つ はいた 女の子は どこ？"],
  [436,"teacher.segments.11.say","Let's move! Look at the picture. Eyes wide open! Now, point to the boy. There he is, under the tree!","Let's move! Imagine a big picture on the wall. Look at the picture. Eyes wide open! Now, point to the boy. He's reading under the tree!"],
  [436,"teacher.segments.11.subtitleEn","Let's move! Look at the picture. Eyes wide open! Now, point to the boy. There he is, under the tree!","Let's move! Imagine a big picture on the wall. Look at the picture. Eyes wide open! Now, point to the boy. He's reading under the tree!"],
  [436,"teacher.segments.11.subtitleJa","からだを うごかそう！ えを みて。めを 大きく あけて！ つぎは おとこのこを ゆびさして。いた、木の したに！","からだを うごかそう！ かべに 大きな えが あると そうぞうして。えを みて。めを 大きく あけて！ つぎは おとこのこを ゆびさして。木の したで ほんを よんでいるよ！"],
  [533,"teacher.segments.11.say","Let's move! Look at picture A.","Let's move! Imagine picture A on your left and picture B on your right. Look at picture A."],
  [533,"teacher.segments.11.subtitleEn","Let's move! Look at picture A.","Let's move! Imagine picture A on your left and picture B on your right. Look at picture A."],
  [533,"teacher.segments.11.subtitleJa","からだを うごかそう！ Aの えを みて。","からだを うごかそう！ ひだりに Aの え、みぎに Bの えが あると そうぞうして。Aの えを みて。"],
  [533,"teacher.segments.4.say","Two red apples.","Two dancers."],
  [533,"teacher.segments.4.subtitleEn","Two red apples.","Two dancers."],
  [533,"teacher.segments.4.subtitleJa","あかい りんごが 2つ。","おどる おんなのこが ふたり。"],
  [1087,"teacher.segments.2.say","Look! I'm holding up my book. I'm showing you.","Show me your hands! Now I can see them."],
  [1087,"teacher.segments.2.subtitleEn","Look! I'm holding up my book. I'm showing you.","Show me your hands! Now I can see them."],
  [1087,"teacher.segments.2.subtitleJa","見て！ 本を もちあげて いるよ。あなたに 見せて いるよ。","手を 見せて！ ほら、見えたよ。"],
  [646,"conversation.aiTask.starterEn","Look at this picture. Kai is crying.","Remember The Magic Stone? Kai is crying."],
  [646,"conversation.rolePlay.turns.0.partner.en","Look at this picture. Kai is crying.","Remember The Magic Stone? Kai is crying."],
  [646,"conversation.rolePlay.turns.0.partner.ja","この えを みて。","『まほうの いし』、おぼえてる？ "],
  [648,"teacher.segments.3.say","Look, it's twelve o'clock!","At twelve o'clock, it goes dong, dong!"],
  [648,"teacher.segments.3.subtitleEn","Look, it's twelve o'clock!","At twelve o'clock, it goes dong, dong!"],
  [648,"teacher.segments.3.subtitleJa","みて、12じ！","12じに なると ボーン、ボーン！"],
  [125,"teacher.segments.18.subtitleJa","See you later. Have a nice day! も いえたら","See you later! Have a nice day! も いっしょに いえたら"],
];

/** ランダム 25 レッスン: 黒板に あるのに いわない・こたえの かたち ほか */
export const OPS_RANDOM = [
  [1051,"teacher.segments.15.say",null,"What can you see through the porthole? Everything is getting darker!"],
  [1051,"teacher.segments.15.subtitleEn",null,"What can you see through the porthole? Everything is getting darker!"],
  [1051,"teacher.segments.15.subtitleJa","見える？」","見える？ ― どんどん くらく なって いくよ！」"],
  [865,"teacher.segments.6.say","Kiko says, We counted them together.","Kiko says, We asked Captain Pell, and we counted them together."],
  [865,"teacher.segments.6.subtitleEn","Kiko says, We counted them together.","Kiko says, We asked Captain Pell, and we counted them together."],
  [865,"teacher.segments.6.subtitleJa","キコちゃん「みんなで かぞえたの。","キコちゃん「ペル船長に きいて、みんなで かぞえたの。"],
  [520,"teacher.segments.7.say","Riko counts and says, Soccer has","Riko says, And I like soccer. So soccer has"],
  [520,"teacher.segments.7.subtitleEn","Riko counts and says, Soccer has","Riko says, And I like soccer. So soccer has"],
  [520,"teacher.segments.7.subtitleJa","リコちゃんが かぞえる。「サッカーが 3ひょう","リコちゃん「わたしも サッカー。だから サッカーが 3ひょう"],
  [520,"teacher.segments.7.slide.items.2","Sure! ",""],
  [1110,"teacher.segments.6.say","Tiny lanterns glimmer above us. ","Tiny lanterns glimmer above us. I say, Welcome to the Storytelling Festival! "],
  [1110,"teacher.segments.6.subtitleEn","Tiny lanterns glimmer above us. ","Tiny lanterns glimmer above us. I say, Welcome to the Storytelling Festival! "],
  [1110,"teacher.segments.6.subtitleJa","ちらちら ひかって いるよ。","ちらちら ひかって いるよ。わたし「物語フェスティバルへ ようこそ！」"],
  [1110,"teacher.segments.6.slide.items.0",null,"Welcome to the Storytelling Festival!"],
  [110,"teacher.segments.9.say","Sound time! ","Sound time! st, sw, cl, fr, tw, str. "],
  [634,"teacher.segments.7.say","The Little Lighthouse. The pictures","The Little Lighthouse. It's really exciting. The pictures"],
  [634,"teacher.segments.7.subtitleEn","The Little Lighthouse. The pictures","The Little Lighthouse. It's really exciting. The pictures"],
  [634,"teacher.segments.7.subtitleJa","よんで みて。えも","よんで みて。すごく わくわくするよ。えも"],
  [102,"teacher.segments.9.slide.items",null,["It's yellow. It's long. It's sweet.","I know! It's a banana!"]],
  [578,"teacher.segments.7.slide.items.1","Ha ha! Maybe. Let's write a card. ",""],
  [699,"teacher.segments.17.slide.items.0",null,"I've ridden a train twice."],
  [1156,"teacher.segments.7.slide.items.2",null,"What if the food goes bad? ― Grown-ups can check it every day."],
  [1161,"teacher.segments.8.slide.items.1",null,"Then you can look up and smile."],
  [1161,"teacher.segments.7.slide.items.1"," Ready, set, go!",""],
  [802,"teacher.segments.7.slide.items.2",null,"Ahh. I feel calm now."],
];

/** あたらしい みかた: 子どもに ふさわしい か（家族の かたち・ほかの 国の たべもの） */
export const OPS_KIND = [
  [370,"conversation.rolePlay.turns.1.partner.en","Tell me about your dad! What does he do at home?","Tell me about a dad! Real or pretend is OK. What does he do at home?"],
  [370,"conversation.rolePlay.turns.1.partner.ja","おとうさんの ことを おしえて！ いえで なにを する？","おとうさんの ことを おしえて！ ほんとうでも ごっこでも いいよ。いえで なにを する？"],
  [370,"conversation.rolePlay.turns.2.partner.en","Now tell me about your mom! What doesn't she like?","Now tell me about a mom! What doesn't she like?"],
  [281,"conversation.lines.3.en","They look funny and yummy!","They look crunchy and yummy!"],
  [281,"conversation.lines.3.ja","おもしろい かたちで おいしそう！","パリパリで おいしそう！"],
  [281,"teacher.segments.7.say","They look funny and yummy!","They look crunchy and yummy!"],
  [281,"teacher.segments.7.subtitleEn","They look funny and yummy!","They look crunchy and yummy!"],
  [281,"teacher.segments.7.subtitleJa","おもしろい かたちで おいしそう！","パリパリで おいしそう！"],
  [281,"teacher.segments.7.slide.items.0","They look funny and yummy!","They look crunchy and yummy!"],
];

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [...OPS_LEFTOVER, ...OPS_RANDOM, ...OPS_KIND];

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
