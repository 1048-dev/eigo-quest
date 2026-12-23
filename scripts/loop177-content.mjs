// ループ 177: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop177-content.mjs [--dry]
// ロールプレイは scripts/roleplay/world-NN.ts を なおして から `npm run roleplay:merge -- <world>` で JSON に うつす。
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to]  ts の L(lesson, … ) の なかで ぜんぶ おきかえる */
export const RP_OPS = [
  // 8. L176: 「どの ばしょが すき？」に「ここは おんがくしつ。」→ しつもんを「すきな ばしょを しょうかいして」に
  [6, 176, `"Let's practice your speech! Which place do you like?", "スピーチの れんしゅうを しよう！ どの ばしょが すき？"`,
    `"Let's practice your speech! Show me your favorite place.", "スピーチの れんしゅうを しよう！ きみの すきな ばしょを しょうかいして。"`],
  // 8. L95: キコは C か A を わたした あと なのに「C、A、T で cat！」→「これで そろった」
  [4, 95, `"Thank you! C, A, T. Cat!", "ありがとう！ C、A、T で cat！"`,
    `"Thank you! Now we have C, A, T. Cat!", "ありがとう！ これで C、A、T が そろった。cat！"`],
];

/** レッスン まるごと: [lesson, from, to]  レッスンの すべての 文字列で ぜんぶ おきかえる（to に from を ふくめない） */
export const DEEP_OPS = [
];

/** こたえの セグメント まるごと（say ＝ subtitleEn） */
const A = (n, i, en, ja, items) => [
  [n, `teacher.segments.${i}.say`, null, en],
  [n, `teacher.segments.${i}.subtitleEn`, null, en],
  [n, `teacher.segments.${i}.subtitleJa`, null, ja],
  ...(items ? [[n, `teacher.segments.${i}.slide.items`, null, items]] : []),
];
const B = (n, i, items) => [n, `teacher.segments.${i}.slide.items`, null, items];
const S = (n, i, key, value) => [n, `teacher.segments.${i}.${key}`, null, value];

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [
  // 7. 5年の こたえ: 先生が「It's B!」だけで こたえの 文を いわない・黒板が こたえと ちがう（声 あり）
  ...A(950, 20,
    "It's A! Thank you for listening. And look! Click! The fourth sun crystal is in! Wonderful!",
    "こたえは A！「きいて くれて ありがとう。」 それに 見て！ カチッ！ 4つめの たいようの クリスタルが はまったよ！ すばらしい！",
    ["Thank you for listening.", "The fourth sun crystal is in!"]),
  ...A(825, 19,
    "It's B! Not yet. The reasons are the same. Two reasons should be different. How about this? Second, we can share them with friends! Nice job!",
    "こたえは B！「まだまだ。りゆうが おなじ。」 2つの りゆうは ちがう ほうが いいね。これは どう？「2つめ、ともだちと わけられる！」 よく できたね！",
    ["Not yet. The reasons are the same.", "Second, we can share them with friends!"]),
  ...A(896, 19,
    "It's B! I'm going to try it. We say gonna with friends, but we write going to. Sprocket says, Woof! Great job!",
    "こたえは B！ I'm going to try it。ともだちとは gonna と いうけど、かく ときは going to と かくよ。スプロケットが「ワン！ よく できたね！」",
    ["I'm going to try it.", "We say gonna with friends, but we write going to."]),
  ...A(853, 19,
    "It's B! Wait for a pause and say, Can I say something? Now the lamp shines brighter. Excellent!",
    "こたえは B！ ちょっと とまるのを まって Can I say something? と いう。ほら、ランプが もっと あかるく なったよ。すばらしい！",
    ["Wait for a pause and say, Can I say something?"]),
  ...A(985, 19,
    "It's B, on the last thing! Pack socks, gloves, and a warm hat. Down means the list is finished. Excellent!",
    "こたえは B、さいごの もの！ Pack socks, gloves, and a warm hat。こえが さがると「これで おしまい」の あいず だよ。すばらしい！",
    ["on the last thing", "Pack socks, gloves, and a warm hat."]),
  ...A(978, 19,
    "It's B! Walk down the stairs with your class. Never the elevator. You got the order right!",
    "こたえは B！ クラスの みんなと かいだんを おりる。エレベーターは つかわない。じゅんばん ばっちり！",
    ["walk down the stairs with your class", "Never the elevator."]),
  ...A(977, 19,
    "It's B! Leave it and follow your teacher. Don't go back. Your pencil case can wait. You're calm and clever!",
    "こたえは B！ おいて いって 先生に ついて いく。もどらない。ふでばこは あとで だいじょうぶ。おちついて いて、かしこいね！",
    ["leave it and follow your teacher", "Your pencil case can wait."]),
  ...A(979, 19,
    "It's B! No, not yet. We wait for an adult. Our things can wait, but our safety comes first. Great choice!",
    "こたえは B！ ううん、まだ だめ。大人を まつよ。「ものは あとで いい。あんぜんが いちばん。」 すばらしい せんたく！",
    ["no, not yet", "Our things can wait, but our safety comes first."]),
  ...A(972, 20,
    "It's A, a strap! Fix tall furniture to the wall so that it won't fall over. The strap holds it. Super!",
    "こたえは A、ベルト！「せの たかい かぐは たおれない ように かべに とめよう。」 ベルトで とめるよ。すごい！",
    ["a strap", "Fix tall furniture to the wall so that it won't fall over."]),
  ...A(910, 20,
    "It's A! It was found in the twentieth century. When goes with a time. Way to go!",
    "こたえは A！「20せいきに 見つかりました。」「いつ」には じだいで こたえるよ。やったね！",
    ["It was found in the twentieth century."]),
  // 6. L333: Is he…? の すぐ あとに「ちがう ときは No, I'm not.」（テストで きく まちがいを おしえて いた）
  S(333, 8, "say", "Here's the point. Are you ready? Yes, I am. No, I'm not. Is he your brother? Yes, he is. No, he isn't. きかれた ことばで こたえるよ。"),
  S(333, 8, "subtitleEn", "Here's the point. Are you ready? Yes, I am. No, I'm not. Is he your brother? Yes, he is. No, he isn't."),
  S(333, 8, "subtitleJa", "ポイント。Are you…? には I am / I'm not で こたえる。Is he…? には he is / he isn't で こたえる。きかれた ことばで こたえるよ。"),
  [247, "tpr.3.action", null, "ちずの うえの ほうを ゆびさす まね"],
  // 9. L247: Point north. Up, up!（きたは そら では ない）
  S(247, 12, "say", "Uh-oh, thunder! Hide from the storm. Crouch down! あたまを かかえて、しゃがんで！ Now, point north. On a map, north is up!"),
  S(247, 12, "subtitleEn", "Uh-oh, thunder! Hide from the storm. Crouch down! Now, point north. On a map, north is up!"),
  S(247, 12, "subtitleJa", "あっ、かみなり！ あらしから かくれて。あたまを かかえて、しゃがんで！ つぎは きたを ゆびさして。ちずでは きたは うえ！"),
  // 10. 字幕・黒板・よみかたの きごう（ひょうじ だけ）
  S(95, 7, "subtitleEn", "A, please. And T, please! / Here you are. / Thank you! C, A, T. Cat!"),
  [1166, "teacher.segments.10.subtitleJa", "In addition（ad・「di」・tion）、", "In addition、"],
  [658, "phonics.tipJa", "SEC・ond（よわい「ア」）", "second（ond は よわい「ア」）"],
  B(658, 7, ["What's your favorite part?", "My favorite part is the storm. Kai is so adventurous!", "How many stars?", "Five stars, of course!"]),
  B(759, 10, ["worried", "worrying", "surprised", "surprising"]),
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
