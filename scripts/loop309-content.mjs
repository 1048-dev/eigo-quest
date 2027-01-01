// ループ 309: 37 かいめの ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - L410／L449／L520／L547／L586／L757／L758／L915／L1003 ほか: きょうの 文を レッスンの ほかと おなじに
//  - L410／L492 s10／L667／L707: こえで よむ 英語に 日本語を ぜんぶ つける
//  - L1119 s6: キコちゃんの せりふに なまえ・ロールプレイ 日本語（L667／L699／L707／L758／L824／L1119）
// node scripts/loop309-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [

  // L667: なめちゃ vs あじみしちゃ (s7/CONV, same English sentence)
  [23, 667, "けんきゅうじょでは なにも なめちゃ だめ。", "けんきゅうじょでは なにも あじみしちゃ だめ。"],
  // L699: Cloud Bridge = クラウド・ブリッジ everywhere in the lesson
  [24, 699, "しゃしょうさんは くもの はしを", "しゃしょうさんは クラウド・ブリッジを"],
  // L707: Next to = となりに (school/s7/s16)
  [24, 707, "おしろの よこに おおきな たきが あるよ。", "おしろの となりに、おおきな たきが あるよ。"],
  // L758: The audience will be amazed. = おきゃくさんは「すごい！」って おどろくよ (school/s8/s16/CONV); whole block かんきゃく → おきゃくさん
  [26, 758, "かんきゃくは どんな きもちに", "おきゃくさんは どんな きもちに"],
  [26, 758, "かんきゃくは びっくり するよ。", "おきゃくさんは「すごい！」って おどろくよ。"],
  [26, 758, "かんきゃくに あたらしい ばめんを", "おきゃくさんに あたらしい ばめんを"],
  // L824: school sentence "Second, it's good for our health." = 2つめ、からだに いい。 everywhere in the lesson
  [28, 824, "1つめ、たのしい。2つめ、けんこうに いい。", "1つめ、たのしい。2つめ、からだに いい。"],
  // L1119: "Thanks. That helps a lot." = すごく 心強いよ in the lesson (kana in RP)
  [38, 1119, "ありがとう。すごく たすかる。", "ありがとう。すごく こころづよいよ。"],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */
const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
export const OPS = [
  // L410: Try this! read aloud but untranslated; もっと いかが vs lesson wording
  [410, S(20), "きょうの 文「おみずを どうぞ。」", "きょうの 文「これ どうぞ！」「おみずを どうぞ。」"],
  [410, S(8), "たとえば「もっと いかが？」「おみずを どうぞ。」", "たとえば「もう すこし いかがですか？」「これ どうぞ！」「おみずを どうぞ。」"],
  // L449: "Look!" in the board sentence untranslated; wording differs from s15 / school
  [449, S(8), "たとえば「はねが そらから おちてきているよ。」", "たとえば「みて！ はねが そらから おちてくる。」"],
  [449, S(20), "「はねが そらから おちてくるよ。」", "「みて！ はねが そらから おちてくる。」"],
  // L492: 大きい vs おおきい everywhere else; Birimo line read aloud with no Japanese
  [492, S(8), "「もくせいは とても 大きいよ。」", "「もくせいは とても おおきいよ。」"],
  [492, S(10), "ビリモの セリフも。She'll love this model！", "ビリモの セリフも。She'll love this model!（この もけい きっと きにいるよ！）"],
  // L496: s19 wording differs from s14 / school (うちゅうへ いきます)
  [496, S(19), "「いつか うちゅうに 行きます。」", "「いつか うちゅうへ いきます。」"],
  // L520: wrap today's sentence drops わたしたちの, differs from s15 / school
  [520, S(20), "「グループで いちばん 人気の スポーツは サッカー。」", "「サッカーが わたしたちの グループで いちばん 人気の スポーツです。」"],
  // L547: ものさし / はりあわせる vs じょうぎ / くっつける in the rest of the lesson
  [547, S(20), "「まず、ものさしで せんを ひいて。」「つぎに、せんに そって きって。」「それから、2つを のりで はりあわせて。」", "「まず、じょうぎで せんを ひいて。」「つぎに、せんに そって きって。」「それから、2つの パーツを のりで くっつけて。」"],
  [547, S(8), "「それから、パーツを のりで はりあわせる。」", "「それから、パーツを のりで くっつける。」"],
  // L586: しらべよう vs たしかめよう; 雨 vs あめ; we will = おどるよ, not おどろう
  [586, S(8), "たとえば「てんきを しらべよう。」", "たとえば「てんきを たしかめよう。」"],
  [586, S(19), "「雨が ふったら、", "「あめが ふったら、"],
  [586, S(20), "「あめなら、なかで おどろう。」「はれたら、はまべで おどろう。」", "「もし あめが ふったら、なかで おどるよ。」「はれたら、はまべで おどるよ。」"],
  // L667 s8: "The raisins went up and down." read aloud, left in English with no Japanese (owner loop265:299 for the たとえば tail)
  [667, S(8), "go → went。The raisins went up and down. たとえば「ちいさな あわを かんさつ した。」", "go → went。「レーズンが あがったり さがったり したよ。」 たとえば「ちいさな あわを かんさつしたよ。」"],
  // L667 s20: wrap quotes the three sentences in English only (original text, no owner)
  [667, S(20), "What did you observe? と きけるね。I observed small bubbles. The raisins went up and down. と いえるね。", "「なにを かんさつした？」と きけるね。「ちいさな あわを かんさつしたよ。」「レーズンが あがったり さがったり したよ。」と いえるね。"],
  // L707 s8: board/voice "Look out the window! There's a castle." glossed by half (owner loop265:320)
  [707, S(8), "たとえば「まどの そとを みて！」「おかの うえに あるよ。」「おしろの となりに おおきな たきが あるよ。」", "たとえば「まどの そとを みて！ おしろが あるよ。」「おかの うえに あるよ。」「おしろの となりに、おおきな たきが あるよ。」"],
  // L707 s20: same half translation in today's sentence (owner loop266:384)
  [707, S(20), "きょうの 文「まどの そとを 見て！」「おかの 上に あるよ。」「おしろの となりに、大きな たきが あるよ。」", "きょうの 文「まどの そとを みて！ おしろが あるよ。」「おかの うえに あるよ。」「おしろの となりに、おおきな たきが あるよ。」"],
  // L731 s1: Q and A in one 「」 without ― (s8/s15/s19/s20 have ―)
  [731, S(1), "「だれの あしあと？ モグラさんのかも しれない。」", "「だれの あしあと？ ― モグラさんのかも しれない。」"],
  // L757 s1: one board sentence split over two 「」, おはなし vs ものがたり (s8/s15/CONV/school) (owner loop265:340)
  [757, S(1), "きょうの 文「この おはなしは おもしろい。」「ドラゴンに きょうみが ある。」", "きょうの 文「この ものがたりは おもしろい。ドラゴンに きょうみが あるよ。」"],
  // L757 s20: おはなし vs ものがたり (owner loop267:152)
  [757, S(20), "「この おはなしは おもしろい。ドラゴンに", "「この ものがたりは おもしろい。ドラゴンに"],
  // L757 s16: Q and A split over two 「」
  [757, S(16), "「わくわく してる？」「うん！ まちきれない！」", "「わくわく してる？ ― うん！ まちきれない！」"],
  // L758 s15: Q and A split over two 「」
  [758, S(15), "「うたを いれるのは どう？」「それは いい かんがえ！」", "「うたを いれるのは どう？ ― それは いい かんがえ！」"],
  // L758 s20: today's sentence worded unlike s1/s8/s15/s16/school (owner loop267:153)
  [758, S(20), "「うたを いれるのは どう？ ― すごく いい アイデア！」「おきゃくさんは びっくり するよ。」", "「うたを いれるのは どう？ ― それは いい かんがえ！」「おきゃくさんは『すごい！』って おどろくよ。」"],
  // L824 s17: 「ほかの りゆうも ある？」 vs 「ほかにも りゆうは ある？」 everywhere else (owner loop264:74)
  [824, S(17), "さいごに「ほかの りゆうも ある？」", "さいごに「ほかにも りゆうは ある？」"],
  // L915 s1: polite です/ました + はっけん, unlike s6/s14/s15/CONV/school (casual, 見つけた); 3-sentence board item split into 3 「」 (owner loop265:400)
  [915, S(1), "きょうの 文「かのじょは 小さな 村で 生まれました。」「かがくしゃに なりました。」「すいせいを 見つけた ことで ゆうめいです。」「1931年に すいせいを はっけん しました。」", "きょうの 文「かのじょは 小さな むらで うまれた。かがくしゃに なった。すいせいを 見つけた ことで ゆうめいだよ。」「1931ねんに、かのじょは すいせいを 見つけたよ。」"],
  // L915 s20: のちに／子ども／星の 学校／はっけん differ from s7/s16/CONV (owner loop266:465)
  [915, S(20), "きょうの 文「小さな 村で 生まれた。」「かがくしゃに なった。」「すいせいを 見つけた ことで ゆうめい。」「1931年に すいせいを はっけん した。」「のちに、子どもの ための むりょうの 星の 学校を ひらいた。」", "きょうの 文「かのじょは 小さな むらで うまれた。かがくしゃに なった。すいせいを 見つけた ことで ゆうめいだよ。」「1931ねんに、かのじょは すいせいを 見つけたよ。」「そのあと、こどもの ための むりょうの ほしの がっこうを ひらいたよ。」"],
  // L1003 s1: いただけますか vs もらえますか (s7/s19/CONV/school) (owner loop269:190)
  [1003, S(1), "おしえて いただけますか？", "おしえて もらえますか？"],
  // L1003 s19: パンやさんの かどを vs パンやさんで (s7/s15/CONV/school) (owner loop267:334)
  [1003, S(19), "パンやさんの かどを 右に まがって", "パンやさんで 右に まがって"],
  // L1119 s6: Kiko's line (read at the end of the voice) has no speaker, so it reads as Haru's; one speaker split over two 「」 (owner loop265:462)
  [1119, S(6), "「ああ、また さいごの 音が ピーッて なった。」「こんや ふくのは やめた ほうが いいかな。」", "キコちゃん「ああ、また さいごの 音が ピーッて なった。こんや ふくのは やめた ほうが いいかな。」"],
  // L1119 s8: Q and A split over two 「」
  [1119, S(8), "「どう だった？」「すごく うまく いったよ！」", "「どう だった？ ― すごく うまく いったよ！」"],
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
