// ループ 180: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop180-content.mjs [--dry]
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

/** こたえの セグメント まるごと（say ＝ subtitleEn） */
const A = (n, i, en, ja, items) => [
  [n, `teacher.segments.${i}.say`, null, en],
  [n, `teacher.segments.${i}.subtitleEn`, null, en],
  [n, `teacher.segments.${i}.subtitleJa`, null, ja],
  ...(items ? [[n, `teacher.segments.${i}.slide.items`, null, items]] : []),
];
const B = (n, i, items) => [n, `teacher.segments.${i}.slide.items`, null, items];
/** say と subtitleEn を おなじに かえる */
const E = (n, i, from, to) => [
  [n, `teacher.segments.${i}.say`, from, to],
  [n, `teacher.segments.${i}.subtitleEn`, from, to],
];
const J = (n, i, from, to) => [n, `teacher.segments.${i}.subtitleJa`, from, to];

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [
  // 1. L641 クイズの 黒板に A・B が ない（「Nobody knew ～.」だけ で こたえが 見える）
  B(641, 18, ["Yes, they did.", "No, nobody knew his name."]),
  // 2. L544 みぎに まわすのは ただしい のに「Oops! はんたいに」→ きつすぎ だから もどす
  ...E(544, 12, "Oops! Turn it the other way.", "Oops, too tight! Turn it the other way."),
  J(544, 12, "おっと！ はんたいに まわして。", "おっと、きつすぎ！ はんたいに まわして。"),
  // 3. L641「あたらしい ほんを ひらく」のに すぐ「Poor Ember」→ なまえを さいしょに いう
  ...E(641, 0, "Today we open a brand new book. It's called The Shy Dragon!", "Today we start reading The Shy Dragon. The dragon is Ember!"),
  J(641, 0, "きょうは あたらしい ほんを ひらくよ。『はずかしがりの ドラゴン』って いうの！", "きょうは『はずかしがりの ドラゴン』を よみはじめるよ。ドラゴンの なまえは エンバー！"),
  // 4. 2年の 字幕に おなじ 日本語が 2かい（ひょうじ だけ）
  J(214, 12, "ひっぱって、ひっぱって！ ゆびを ひっかけて ひっぱって！", "ひっぱって、ひっぱって！"),
  J(214, 1, "next to、between、in front of で ばしょを いおう。となり、あいだ、まえ を つかって ばしょを せつめい しよう。", "next to（となり）、between（あいだ）、in front of（まえ）で ばしょを せつめい しよう。"),
  J(259, 1, "「ひこうきで いった。」 だれと、なにで いったか いおう。", "「ひこうきで いった。」"),
  J(259, 11, "ふむふむ、かしこそう！ ひげを なでて。", "ふむふむ、かしこそう！"),
  J(259, 12, "まねっこで いいよ！ てを つなぐ まねで いいよ。", "まねっこで いいよ！"),
  J(259, 17, "おはなしを つくっても いい！ つくりばなしでも いいよ。", "おはなしを つくっても いい！"),
  J(322, 1, "I would like to で ていねいに ありがとうを いおう。ていねいに ありがとうを つたえよう。", "I would like to で ていねいに ありがとうを つたえよう。"),
  J(322, 10, "あなたの ばん！ くちを ちいさく まるく。", "あなたの ばん！"),
  J(296, 0, "きょうは ていあん スピーチを かくよ！ ていあん スピーチ だよ。", "きょうは ていあん スピーチを かくよ！"),
  J(296, 11, "たかく！ たかく かかげて！", "たかく！"),
  J(296, 12, "おおきな やさしい えがお！ にっこり。", "おおきな やさしい えがお！"),
  // 5. L838 声で よむと へんな 英語「In We eat lunch at school, at is …」
  ...E(838, 9, "In We eat lunch at school, at is weak and quick.", "In the sentence We eat lunch at school, at is quick."),
  // 6. L791 live の せつめいが へん
  ...E(791, 2, "I live, you live. Your home is in a place.", "Live. Your home is where you live."),
  J(791, 2, "わたしも あなたも live（すむ）。ある ばしょに いえが ある こと。", "live は「すむ」。いえの ある ばしょに いる こと。"),
  // 7. 6年の こたえ: 先生が こたえの 文を いう（声 あり）
  ...A(1007, 18, "It's B! I'm afraid it's broken. I'm afraid makes it calm and kind. Did you get it?",
    "こたえは B！「ざんねんですが、こわれて います。」 I'm afraid で おちついて、やさしく なるね。あたったかな？",
    ["I'm afraid it's broken."]),
  ...A(1036, 19, "It's A! I suggest that we plant flowers. It's soft and polite. Mayor Hart loves it. Super!",
    "こたえは A！「花を うえる ことを ていあん します。」 やわらかくて ていねい。ハート市長も 大よろこび。すごい！",
    ["I suggest that we plant flowers."]),
  ...A(1037, 19, "It's B! How about making a map? How about, plus ing. Did you hear it, brainstormers?",
    "こたえは B！「ちずを つくるのは どう？」 How about の あとは ing。よく きけたかな、アイデア名人たち？",
    ["How about making a map?"]),
  ...A(1073, 20, "It's A! I have a question about the giant squid. How big are its eyes? Great!",
    "こたえは A！「ダイオウイカに ついて しつもんが あります。目は どのくらい 大きいの？」 すごい！", null),
  ...A(1105, 19, "It's A! Once, in a land beyond the clouds. It takes us to a new place right away. Beautiful!",
    "こたえは A！「むかし、雲の むこうの くにに。」 すぐに あたらしい ばしょへ つれて いって くれるね。すてき！",
    ["Once, in a land beyond the clouds."]),
  ...A(1164, 19, "It's A! That's a great point. Kind words first, then However. So polite!",
    "こたえは A！「それは いい 点ですね。」 まず やさしい ことば、それから However。とても ていねいだね！",
    ["That's a great point."]),
  ...A(1174, 19, "It's A! Because she loved writing stories. Dumplings are Birimo's answer! Super!",
    "こたえは A！「お話を 書くのが 大すきだったから。」 ぎょうざは ビリモの こたえ だね！ すごい！",
    ["Because she loved writing stories."]),
  ...A(1200, 18, "It's A! The places will appear as we keep learning. Every new book, song and friend adds a place. Perfect!",
    "こたえは A！「まなびつづけると ばしょが あらわれる。」 あたらしい 本、うた、友だちが ふえる たびに、ばしょが ふえるよ。かんぺき！",
    ["The places will appear as we keep learning."]),
  ...A(1098, 19, "It's B! At the top of the story hill, where things change. That's the turning point. Great!",
    "こたえは B！「物語の 山の てっぺん、ものごとが かわる ところ。」 そこが 山場（turning point）だよ。すごい！",
    ["At the top of the story hill, where things change.", "turning point"]),
  ...A(1155, 18, "It's A! Nobody, it's a tie. Both teams had good points and were kind. That's fair play. Bravo!",
    "こたえは A！「だれでも ない、ひきわけ。」 どちらの チームも いい ポイントが あって、やさしかった。それが フェアプレー。ブラボー！",
    ["Nobody, it's a tie.", "fair play"]),
  // 8. 5年の こたえ: 先生が こたえの 文を いう（声 あり）
  ...A(814, 19, "It's A! That's interesting! We do it differently. Kind and friendly. Great job!",
    "こたえは A！「おもしろいね！ わたしたちは ちがう やりかたを するよ。」 やさしくて なかよしの いいかた。すばらしい！", null),
  ...A(822, 18, "It's A! In my opinion, school lunch is great. So polite. Wonderful!",
    "こたえは A！「わたしの いけんでは、きゅうしょくは すばらしいと おもう。」 in my opinion で とても ていねい。すばらしい！", null),
  ...A(823, 19, "It's B! I see your point, but I like winter better. Different, but kind. Beautiful!",
    "こたえは B！「いいたい ことは わかるよ。でも、わたしは ふゆの ほうが すき。」 ちがう いけんでも やさしい。すてき！",
    ["I see your point, but I like winter better."]),
  ...A(826, 19, "It's A! Sorry, could you say that again? Ask kindly. Super!",
    "こたえは A！「ごめんね、もう いちど いって くれる？」 やさしく きこう。すごい！", null),
  ...A(829, 19, "It's B! I've never seen snow. Never means not even once. Did you hear it?",
    "こたえは B！「ゆきを みた ことが ない。」 never は「1かいも ない」。よく きけたかな？",
    ["I've never seen snow."]),
  ...A(847, 19, "It's B! I see your point, but I think the beach is more fun. So kind!",
    "こたえは B！「いいたい ことは わかるよ。でも、うみべの ほうが たのしいと おもう。」 とても やさしいね！", null),
  ...A(872, 19, "It's A! This is a robot that cleans the streets. That comes before cleans. Great job!",
    "こたえは A！「これは みちを そうじする ロボットです。」 cleans の まえに that。よく できました！", null),
  ...A(893, 19, "It's B! It will have windows that make energy. We need that. Gimme five!",
    "こたえは B！「エネルギーを つくる まどが あるよ。」 that が いるね。ハイタッチ！", null),
  ...A(982, 19, "It's A! Can I help you carry that? Help, plus the job. Wonderful neighbor!",
    "こたえは A！「それ、はこぶのを てつだいましょうか？」 Can I help you の あとに しごと。すてきな きんじょの 人！", null),
  ...A(984, 19, "It's A! Many houses were rebuilt by volunteers. Were rebuilt by. Great job!",
    "こたえは A！「たくさんの いえが ボランティアに よって たてなおされた。」 were rebuilt by だよ。よく できました！", null),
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
