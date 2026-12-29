// ループ 186: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop186-content.mjs [--dry]
// つくりかた: node .tmp/build186.mjs（.tmp/qa186a・qa186b・qa186c の 案から）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [];

/** レッスン まるごと: [lesson, from, to] */
export const DEEP_OPS = [];

/** 会話（conversation.lines）に 1ぎょう いれる: [lesson, index, line] */
export const LINE_INSERTS = [];

/** ループ 185 の のこり（L878・L103・L635）と 185 の 差分（L925・L1059） */
export const OPS_LEFTOVER = [
  [878,"teacher.segments.19.say","It's A! Mistakes help us learn. Oops is OK!","It's A! Mistakes help me learn. Oops is OK!"],
  [878,"teacher.segments.19.subtitleEn","It's A! Mistakes help us learn. Oops is OK!","It's A! Mistakes help me learn. Oops is OK!"],
  [878,"teacher.segments.19.subtitleJa","こたえは A！ しっぱいは まなびに なる。おっと、でも だいじょうぶ！","こたえは A！「しっぱいが まなびに なる。」 しっぱいしても だいじょうぶ！"],
  [878,"teacher.segments.19.slide.items",null,["Mistakes help me learn."]],
  [103,"conversation.lines.0.en","Something green! What's this?","Something green! Guess!"],
  [103,"conversation.lines.0.ja","これ なあに？","あててね！"],
  [103,"teacher.segments.5.say","Look! Something green! What's this?","Look! Something green! Guess!"],
  [103,"teacher.segments.5.subtitleEn","Look! Something green! What's this?","Look! Something green! Guess!"],
  [103,"teacher.segments.5.subtitleJa","これ なあに？」","あててね！」"],
  [103,"teacher.segments.5.slide.items.0",null,"Look! Something green! Guess!"],
  [635,"school.expressions.1.en",null,"My book talk is about Beep, the Lost Robot."],
  [635,"school.expressions.1.ja",null,"わたしの ブックトークは『まいごの ロボット ビープ』に ついてです。"],
  [925,"teacher.segments.19.slide.items.1",null,"Thank you for listening."],
  [1059,"teacher.segments.18.slide.items",null,["I don't think so.","No author, no date, no sources. Let's check a book, too."]],
];

/** ランダム 25 レッスン: 黒板に あるのに いわない・こたえの かたち ほか */
export const OPS_RANDOM = [
  [524,"teacher.segments.19.say","B! More colorful.","It's B! More colorful."],
  [524,"teacher.segments.19.subtitleEn","B! More colorful.","It's B! More colorful."],
  [524,"teacher.segments.19.subtitleJa","B！ more colorful。","こたえは B！ more colorful。"],
  [524,"teacher.segments.19.slide.items.0",null,"more colorful"],
  [125,"teacher.segments.18.say","See you later! Have a nice day! も","こたえは See you later! Have a nice day! も"],
  [571,"teacher.segments.7.say","Riko finds a poster with a picture of lanterns and dancers.","Riko says, Look at this poster. It has a picture of lanterns and dancers."],
  [571,"teacher.segments.7.subtitleEn","Riko finds a poster with a picture of lanterns and dancers.","Riko says, Look at this poster. It has a picture of lanterns and dancers."],
  [571,"teacher.segments.7.subtitleJa","リコちゃんは ちょうちんと おどる ひとの えの ポスターを みつけるよ。","リコちゃん「この ポスターを みて。ちょうちんと おどる ひとの えが あるよ。」"],
  [571,"teacher.segments.7.slide.items.1",null,"This is Festival Island. My aunt lives here!"],
  [1134,"teacher.segments.6.say","Riko loves it, because it shows how strong she is.","Riko says, I love that quote, because it shows how strong she is."],
  [1134,"teacher.segments.6.subtitleEn","Riko loves it, because it shows how strong she is.","Riko says, I love that quote, because it shows how strong she is."],
  [1134,"teacher.segments.6.subtitleJa","リコちゃんは だいすき。おばあさんの つよさが つたわるから。","リコちゃん「その 引用、だいすき。おばあさんの つよさが つたわるから。」"],
  [197,"teacher.segments.15.slide.items.0",null,"He can't swim. But he can jump high."],
  [384,"teacher.segments.6.slide.items.2",null,"Oh, I got it. Thank you!"],
  [524,"teacher.segments.7.slide.items.0",null,"This one is smaller, but its song is more beautiful."],
  [543,"teacher.segments.6.slide.items.3",null,"Wow! A ball came out!"],
  [549,"teacher.segments.6.slide.items.1",null,"Hmm, it's not moving."],
  [639,"teacher.segments.7.slide.items.1",null,"I like Lord Grim a little, because he's a great villain!"],
  [639,"teacher.segments.19.slide.items.0",null,"Me too!"],
  [734,"teacher.segments.6.slide.items.1",null,"Sorry, I don't know. But I saw something strange."],
  [757,"teacher.segments.7.slide.items.0",null,"Birimo, you mean, I'm excited. Exciting is for the play."] /* ループ 234: まがった 引用符 */,
  [757,"teacher.segments.8.slide.items.1",null,"Good question! Let's read and find out."],
  [829,"teacher.segments.7.slide.items.0",null,"I've never seen snow."],
  [829,"teacher.segments.7.slide.items.1",null,"You should come to Finland! There's snow all over in winter."],
  [834,"teacher.segments.7.slide.items.1",null,"Don't hurry. Take your time."],
  [834,"teacher.segments.7.slide.items.2",null,"Look at me! I'm the audience. I'm smiling!"],
  [834,"teacher.segments.18.slide.items.1",null,"Look up from your paper."],
  [959,"teacher.segments.8.slide.items.1",null,"It's full of crystals!"],
  [980,"teacher.segments.6.slide.items.0",null,"This is a drill. Please listen carefully."],
  [980,"teacher.segments.7.slide.items.0",null,"Do we walk or run?"],
  [980,"teacher.segments.8.slide.items.0",null,"Look! The fourth window is shining!"],
  [980,"teacher.segments.17.slide.items.0",null,"Good morning, everyone. This is a drill."],
  [1037,"teacher.segments.6.slide.items.0",null,"I got a little lost at the station. How about making a map for visitors?"],
  [1037,"teacher.segments.7.slide.items.0",null,"Let's put the library and the park on it."],
  [1096,"teacher.segments.6.slide.items.0",null,"Kiko, who's your hero?"],
  [1096,"teacher.segments.8.slide.items.1",null,"No problem, no adventure!"],
  [1134,"teacher.segments.7.slide.items.0",null,"Grandma Rowan, Queen of the Sheep!"],
  [1134,"teacher.segments.7.slide.items.1",null,"What about From Lambs to Legends?"],
  [1134,"teacher.segments.7.slide.items.2",null,"That's catchy!"],
  [1197,"teacher.segments.6.slide.items.2",null,"Good point! Long before that, they met in the Forest of Beginnings."],
  [1197,"teacher.segments.7.slide.items.0",null,"One of them was very sleepy! Guess who?"],
  [1197,"teacher.segments.7.slide.items.2",null,"The middle needs a problem."],
  [1197,"teacher.segments.8.slide.items.0",null,"The story isn't finished yet!"],
  [197,"teacher.segments.7.subtitleJa","He can't を いう ときは やさしく、できる ことも たそう！ ","He can't を いう ときは やさしく いおう！ "],
];

/** あたらしい みかた: 先生が「みて」と いう ものが 画面に ある か */
export const OPS_LOOK = [
  [439,"teacher.segments.3.say","two red apples","two dancers"],
  [439,"teacher.segments.3.subtitleEn","two red apples","two dancers"],
  [439,"teacher.segments.3.subtitleJa","あかい りんごが 2こ","おどる おんなのこが ふたり"],
  [812,"teacher.segments.2.say","two red apples","two dancers"],
  [812,"teacher.segments.2.subtitleEn","two red apples","two dancers"],
  [812,"teacher.segments.2.subtitleJa","あかい りんごが 2つ","おどる 女の子が 2人"],
  [175,"teacher.segments.4.say","A cat!","So pretty!"],
  [175,"teacher.segments.4.subtitleEn","A cat!","So pretty!"],
  [175,"teacher.segments.4.subtitleJa","ねこ！","きれい！"],
  [339,"teacher.segments.5.say","my drawing of a cat!","my drawing!"],
  [339,"teacher.segments.5.subtitleEn","my drawing of a cat!","my drawing!"],
  [339,"teacher.segments.5.subtitleJa","わたしの ねこの え、みて！","わたしの え、みて！"],
  [646,"teacher.segments.0.slide.emoji",null,"😢"],
  [139,"teacher.segments.0.slide.emoji",null,"🕰️"],
  [471,"teacher.segments.0.slide.emoji",null,"🎒"],
  [885,"teacher.segments.0.slide.emoji",null,"🎩"],
  [894,"teacher.segments.0.slide.emoji",null,"🏙️"],
];

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [...OPS_LEFTOVER, ...OPS_RANDOM, ...OPS_LOOK];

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
