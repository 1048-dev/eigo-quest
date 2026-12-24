// ループ 209: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop209-content.mjs [--dry]
// つくりかた: node .tmp/build209.mjs（.tmp/qa209a・qa209b・qa209c の 案から）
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

/** ループ 208 の のこり: 4〜6年の こたえの だんで「Great ears!」「Super listening!」「よく きけたね」と きめつけない（51 だん・ループ 209 A の なおしを まとめた） */
export const OPS_LATER = [
  [601,"teacher.segments.20.say","Super listening!","Did you hear it?"],
  [601,"teacher.segments.20.subtitleEn","Super listening!","Did you hear it?"],
  [601,"teacher.segments.20.subtitleJa","よく きけたね！","よく きけたかな？"],
  [609,"teacher.segments.19.say","Sharp eyes!","Did you see it?"],
  [609,"teacher.segments.19.subtitleEn","Sharp eyes!","Did you see it?"],
  [609,"teacher.segments.19.subtitleJa","よく みてたね！","よく みえたかな？"],
  [614,"teacher.segments.19.say","Great listening!","Did you hear it?"],
  [614,"teacher.segments.19.subtitleEn","Great listening!","Did you hear it?"],
  [614,"teacher.segments.19.subtitleJa","よく きけたね！","よく きけたかな？"],
  [633,"teacher.segments.19.say","Great memory!","Did you remember?"],
  [633,"teacher.segments.19.subtitleEn","Great memory!","Did you remember?"],
  [633,"teacher.segments.19.subtitleJa","よく おぼえてたね！","おぼえて いたかな？"],
  [641,"teacher.segments.19.say","Great listening!","Did you hear it?"],
  [641,"teacher.segments.19.subtitleEn","Great listening!","Did you hear it?"],
  [641,"teacher.segments.19.subtitleJa","よく きいてたね！","よく きけたかな？"],
  [691,"teacher.segments.19.say","Fantastic listening!","Did you hear it?"],
  [691,"teacher.segments.19.subtitleEn","Fantastic listening!","Did you hear it?"],
  [691,"teacher.segments.19.subtitleJa","よく きけたね！","よく きけたかな？"],
  [697,"teacher.segments.19.say","Super listening!","Did you hear it?"],
  [697,"teacher.segments.19.subtitleEn","Super listening!","Did you hear it?"],
  [697,"teacher.segments.19.subtitleJa","よく きけたね！","よく きけたかな？"],
  [702,"teacher.segments.19.say","Great listening!","Did you hear it?"],
  [702,"teacher.segments.19.subtitleEn","Great listening!","Did you hear it?"],
  [702,"teacher.segments.19.subtitleJa","よく きけたね！","よく きけたかな？"],
  [710,"teacher.segments.19.say","Great listening!","Did you hear it?"],
  [710,"teacher.segments.19.subtitleEn","Great listening!","Did you hear it?"],
  [710,"teacher.segments.19.subtitleJa","よく きけたね！","よく きけたかな？"],
  [723,"teacher.segments.19.say","Sharp eyes!","Did you see it?"],
  [723,"teacher.segments.19.subtitleEn","Sharp eyes!","Did you see it?"],
  [723,"teacher.segments.19.subtitleJa","よく みてる！","よく みえたかな？"],
  [724,"teacher.segments.19.say","Great listening!","Did you hear it?"],
  [724,"teacher.segments.19.subtitleEn","Great listening!","Did you hear it?"],
  [724,"teacher.segments.19.subtitleJa","よく きいてたね！","よく きけたかな？"],
  [734,"teacher.segments.19.say","Fantastic listening!","Did you get it?"],
  [734,"teacher.segments.19.subtitleEn","Fantastic listening!","Did you get it?"],
  [741,"teacher.segments.18.say","Awesome ears!","Did you hear it?"],
  [741,"teacher.segments.18.subtitleEn","Awesome ears!","Did you hear it?"],
  [741,"teacher.segments.18.subtitleJa","すごい みみ！","よく きけたかな？"],
  [746,"teacher.segments.19.say","Super listening!","Did you hear it?"],
  [746,"teacher.segments.19.subtitleEn","Super listening!","Did you hear it?"],
  [746,"teacher.segments.19.subtitleJa","よく きけたね！","よく きけたかな？"],
  [747,"teacher.segments.19.say","Sharp eyes!","Did you see it?"],
  [747,"teacher.segments.19.subtitleEn","Sharp eyes!","Did you see it?"],
  [751,"teacher.segments.19.say","Great listening!","Did you hear it?"],
  [751,"teacher.segments.19.subtitleEn","Great listening!","Did you hear it?"],
  [751,"teacher.segments.19.subtitleJa","よく きけたね！","よく きけたかな？"],
  [768,"teacher.segments.19.say","Wow, great ears!","Did you hear it?"],
  [768,"teacher.segments.19.subtitleEn","Wow, great ears!","Did you hear it?"],
  [768,"teacher.segments.19.subtitleJa","わあ、よく きけたね！","よく きけたかな？"],
  [788,"teacher.segments.19.say","Great listening, class!","Did you hear it, class?"],
  [788,"teacher.segments.19.subtitleEn","Great listening, class!","Did you hear it, class?"],
  [788,"teacher.segments.19.subtitleJa","よく きいて いたね、みんな！","よく きけたかな、みんな？"],
  [791,"teacher.segments.19.say","Great memory!","Did you remember?"],
  [791,"teacher.segments.19.subtitleEn","Great memory!","Did you remember?"],
  [791,"teacher.segments.19.subtitleJa","よく おぼえて いたね！","おぼえて いたかな？"],
  [794,"teacher.segments.19.say","Great listening!","Did you hear it?"],
  [794,"teacher.segments.19.subtitleEn","Great listening!","Did you hear it?"],
  [794,"teacher.segments.19.subtitleJa","よく きいて いたね！","よく きけたかな？"],
  [795,"teacher.segments.19.say","Good ears!","Did you hear it?"],
  [795,"teacher.segments.19.subtitleEn","Good ears!","Did you hear it?"],
  [795,"teacher.segments.19.subtitleJa","よく きいて いたね！","よく きけたかな？"],
  [805,"teacher.segments.19.say","Great memory!","Did you remember?"],
  [805,"teacher.segments.19.subtitleEn","Great memory!","Did you remember?"],
  [805,"teacher.segments.19.subtitleJa","よく おぼえて いたね！","おぼえて いたかな？"],
  [812,"teacher.segments.19.say","Great listening!","Did you hear it?"],
  [812,"teacher.segments.19.subtitleEn","Great listening!","Did you hear it?"],
  [812,"teacher.segments.19.subtitleJa","よく きけたね！","よく きけたかな？"],
  [829,"teacher.segments.19.say","Great listening!","Did you hear it?"],
  [829,"teacher.segments.19.subtitleEn","Great listening!","Did you hear it?"],
  [829,"teacher.segments.19.subtitleJa","よく きけたね！","よく きけたかな？"],
  [837,"teacher.segments.19.say","You're a super listener.","Did you hear it?"],
  [837,"teacher.segments.19.subtitleEn","You're a super listener.","Did you hear it?"],
  [837,"teacher.segments.19.subtitleJa","きくのが じょうずだね。","きけたかな？"],
  [848,"teacher.segments.19.say","Great listening!","Did you hear it?"],
  [848,"teacher.segments.19.subtitleEn","Great listening!","Did you hear it?"],
  [848,"teacher.segments.19.subtitleJa","よく きいて いたね！","よく きけたかな？"],
  [870,"teacher.segments.19.say","You listened so well!","Did you hear it?"],
  [870,"teacher.segments.19.subtitleEn","You listened so well!","Did you hear it?"],
  [870,"teacher.segments.19.subtitleJa","よく きいて いたね！","よく きけたかな？"],
  [921,"teacher.segments.19.say","Great listening!","Did you hear it?"],
  [921,"teacher.segments.19.subtitleEn","Great listening!","Did you hear it?"],
  [921,"teacher.segments.19.subtitleJa","よく きけたね！","よく きけたかな？"],
  [969,"teacher.segments.19.say","Great listening!","Did you hear it?"],
  [969,"teacher.segments.19.subtitleEn","Great listening!","Did you hear it?"],
  [975,"teacher.segments.19.say","Great listening!","Did you hear it?"],
  [975,"teacher.segments.19.subtitleEn","Great listening!","Did you hear it?"],
  [975,"teacher.segments.19.subtitleJa","よく きいて いたね！","よく きけたかな？"],
  [992,"teacher.segments.19.say","Great ears, everyone!","Did you hear it, everyone?"],
  [992,"teacher.segments.19.subtitleEn","Great ears, everyone!","Did you hear it, everyone?"],
  [992,"teacher.segments.19.subtitleJa","よく きけたね！","よく きけたかな？"],
  [994,"teacher.segments.18.say","You listened like a pro!","Did you hear it?"],
  [994,"teacher.segments.18.subtitleEn","You listened like a pro!","Did you hear it?"],
  [1001,"teacher.segments.18.say","Great listening!","Did you hear it?"],
  [1001,"teacher.segments.18.subtitleEn","Great listening!","Did you hear it?"],
  [1001,"teacher.segments.18.subtitleJa","よく きけたね！","よく きけたかな？"],
  [1018,"teacher.segments.19.say","Great listening!","Did you hear it?"],
  [1018,"teacher.segments.19.subtitleEn","Great listening!","Did you hear it?"],
  [1018,"teacher.segments.19.subtitleJa","よく きけたね！","よく きけたかな？"],
  [1037,"teacher.segments.19.say","Great listening, brainstormers!","Did you hear it, brainstormers?"],
  [1037,"teacher.segments.19.subtitleEn","Great listening, brainstormers!","Did you hear it, brainstormers?"],
  [1037,"teacher.segments.19.subtitleJa","よく きいて いたね、アイデア名人たち！","よく きけたかな、アイデア名人たち？"],
  [1049,"teacher.segments.19.say","Great listening!","Did you hear it?"],
  [1049,"teacher.segments.19.subtitleEn","Great listening!","Did you hear it?"],
  [1049,"teacher.segments.19.subtitleJa","よく きけたね！","よく きけたかな？"],
  [1056,"teacher.segments.19.say","Super ears!","Did you hear it?"],
  [1056,"teacher.segments.19.subtitleEn","Super ears!","Did you hear it?"],
  [1056,"teacher.segments.19.subtitleJa","すばらしい みみ！","よく きけたかな？"],
  [1081,"teacher.segments.17.say","Great listening, story friends!","Did you hear it, story friends?"],
  [1081,"teacher.segments.17.subtitleEn","Great listening, story friends!","Did you hear it, story friends?"],
  [1081,"teacher.segments.17.subtitleJa","よく きけたね、ものがたりの なかまたち！","よく きけたかな、ものがたりの なかまたち？"],
  [1089,"teacher.segments.19.say","Wonderful listening!","Did you hear it?"],
  [1089,"teacher.segments.19.subtitleEn","Wonderful listening!","Did you hear it?"],
  [1089,"teacher.segments.19.subtitleJa","よく きけたね！","よく きけたかな？"],
  [1094,"teacher.segments.19.say","Great listening!","Did you hear it?"],
  [1094,"teacher.segments.19.subtitleEn","Great listening!","Did you hear it?"],
  [1094,"teacher.segments.19.subtitleJa","よく きけたね！","よく きけたかな？"],
  [1108,"teacher.segments.19.say","And you listened really well, too!","Did you listen well, too?"],
  [1108,"teacher.segments.19.subtitleEn","And you listened really well, too!","Did you listen well, too?"],
  [1108,"teacher.segments.19.subtitleJa","あなたも よく きけたね！","あなたも よく きけたかな？"],
  [1109,"teacher.segments.19.say","What a great memory!","Did you remember?"],
  [1109,"teacher.segments.19.subtitleEn","What a great memory!","Did you remember?"],
  [1109,"teacher.segments.19.subtitleJa","よく おぼえて いたね！","おぼえて いたかな？"],
  [1118,"teacher.segments.20.say","Great listening!","Did you hear it?"],
  [1118,"teacher.segments.20.subtitleEn","Great listening!","Did you hear it?"],
  [1118,"teacher.segments.20.subtitleJa","よく きけたね！","よく きけたかな？"],
  [1121,"teacher.segments.18.say","Wonderful listening!","Did you get it?"],
  [1121,"teacher.segments.18.subtitleEn","Wonderful listening!","Did you get it?"],
  [1133,"teacher.segments.19.say","Great listening!","Did you hear it?"],
  [1133,"teacher.segments.19.subtitleEn","Great listening!","Did you hear it?"],
  [1133,"teacher.segments.19.subtitleJa","よく きけたね！","よく きけたかな？"],
  [1141,"teacher.segments.18.say","Excellent listening!","Did you hear it?"],
  [1141,"teacher.segments.18.subtitleEn","Excellent listening!","Did you hear it?"],
  [1141,"teacher.segments.18.subtitleJa","よく きけたね！","よく きけたかな？"],
  [1145,"teacher.segments.19.say","Sharp eyes!","Did you see it?"],
  [1145,"teacher.segments.19.subtitleEn","Sharp eyes!","Did you see it?"],
  [1157,"teacher.segments.18.say","Great listening!","Did you get it?"],
  [1157,"teacher.segments.18.subtitleEn","Great listening!","Did you get it?"],
  [1169,"teacher.segments.18.say","Great memory!","Did you remember?"],
  [1169,"teacher.segments.18.subtitleEn","Great memory!","Did you remember?"],
  [1169,"teacher.segments.18.subtitleJa","よく おぼえて いたね！","おぼえて いたかな？"],
  [1171,"teacher.segments.19.say","Great listening!","Did you hear it?"],
  [1171,"teacher.segments.19.subtitleEn","Great listening!","Did you hear it?"],
  [1171,"teacher.segments.19.subtitleJa","よく きけたね！","よく きけたかな？"],
  [1172,"teacher.segments.18.say","What a great memory!","Did you remember?"],
  [1172,"teacher.segments.18.subtitleEn","What a great memory!","Did you remember?"],
];

/** のこりの ほめことば（Super smart!／You found it!／You're so kind! など・40 だん）・L348 こたえの 黒板 */
export const OPS_PRAISE = [
  [734,"teacher.segments.19.subtitleJa","すばらしい ききかた！","わかったかな？"],
  [747,"teacher.segments.19.subtitleJa","するどい め！","よく みえたかな？"],
  [969,"teacher.segments.19.subtitleJa","よく きけました！","よく きけたかな？"],
  [994,"teacher.segments.18.subtitleJa","プロ みたいに ききとれたね！","ききとれたかな？"],
  [1121,"teacher.segments.18.subtitleJa","すばらしい きく ちから！","わかったかな？"],
  [1145,"teacher.segments.19.subtitleJa","よく 見て いたね！","よく 見えたかな？"],
  [1157,"teacher.segments.18.subtitleJa","よく 聞けたね！","わかったかな？"],
  [1172,"teacher.segments.18.subtitleJa","すごい きおく力だね！","おぼえて いたかな？"],
  [348,"teacher.segments.19.say","It's A! Ate is the past.","It's A, I ate a little cake! Ate is the past."],
  [348,"teacher.segments.19.subtitleEn","It's A! Ate is the past.","It's A, I ate a little cake! Ate is the past."],
  [348,"teacher.segments.19.subtitleJa","こたえは A！ ate は","こたえは A、「ちいさな ケーキを たべたよ。」 ate は"],
  [348,"teacher.segments.19.slide.items",null,["I ate a little cake."]],
  [14,"teacher.segments.17.say","やさしい こたえ、できたね。","やさしい こたえだね。"],
  [103,"teacher.segments.18.say","You're so smart!","Did you get it?"],
  [103,"teacher.segments.18.subtitleEn","You're so smart!","Did you get it?"],
  [103,"teacher.segments.18.subtitleJa","かしこい！","あたったかな？"],
  [118,"teacher.segments.18.say","やさしい ことばで おうえん できたね。","やさしい ことばで おうえん できるね。"],
  [118,"teacher.segments.18.subtitleJa","やさしく おうえん できたね。","やさしく おうえん できるね。"],
  [138,"teacher.segments.19.say","You're so smart!","Did you get it?"],
  [138,"teacher.segments.19.subtitleEn","You're so smart!","Did you get it?"],
  [138,"teacher.segments.19.subtitleJa","Wake up! すごい！","Wake up! あたったかな？"],
  [190,"teacher.segments.19.say","Sunny and smart!","Sunny and fun!"],
  [190,"teacher.segments.19.subtitleEn","Sunny and smart!","Sunny and fun!"],
  [190,"teacher.segments.19.subtitleJa","あかるくて かしこい！","あかるくて たのしい！"],
  [195,"teacher.segments.19.say","You're a sound detective!","Be a sound detective!"],
  [195,"teacher.segments.19.subtitleEn","You're a sound detective!","Be a sound detective!"],
  [195,"teacher.segments.19.subtitleJa","おとの たんていさん だね！","おとの たんていさんに なろう！"],
  [243,"teacher.segments.19.say","Super smart!","Did you get it?"],
  [243,"teacher.segments.19.subtitleEn","Super smart!","Did you get it?"],
  [243,"teacher.segments.19.subtitleJa","とても かしこいね！","わかったかな？"],
  [247,"teacher.segments.19.say","You're a pro!","Did you get it?"],
  [247,"teacher.segments.19.subtitleEn","You're a pro!","Did you get it?"],
  [247,"teacher.segments.19.subtitleJa","プロだね！","わかったかな？"],
  [269,"teacher.segments.19.say","りゆうを いえたね。","りゆうを いえるね。"],
  [269,"teacher.segments.19.subtitleJa","りゆうを いえたね。","りゆうを いえるね。"],
  [293,"teacher.segments.19.say","Super smart! せいかい！","Did you get it? あたったかな？"],
  [293,"teacher.segments.19.subtitleEn","Super smart!","Did you get it?"],
  [293,"teacher.segments.19.subtitleJa","とっても かしこい！ せいかい！","あたったかな？"],
  [401,"teacher.segments.19.say","You're a real soup detective!","Did you get it, soup detective?"],
  [401,"teacher.segments.19.subtitleEn","You're a real soup detective!","Did you get it, soup detective?"],
  [401,"teacher.segments.19.subtitleJa","ほんものの スープ たんていだね！","あたったかな、スープ たんていさん？"],
  [421,"teacher.segments.19.say","You caught that answer just like Kiko caught the hat!","Did you catch the answer, just like Kiko caught the hat?"],
  [421,"teacher.segments.19.subtitleEn","You caught that answer just like Kiko caught the hat!","Did you catch the answer, just like Kiko caught the hat?"],
  [421,"teacher.segments.19.subtitleJa","こたえを つかまえたね！","こたえを つかまえたかな？"],
  [424,"teacher.segments.19.say","You're a picnic detective!","Did you get it, picnic detective?"],
  [424,"teacher.segments.19.subtitleEn","You're a picnic detective!","Did you get it, picnic detective?"],
  [424,"teacher.segments.19.subtitleJa","ピクニックの めいたんていだね！","あたったかな、ピクニックの たんていさん？"],
  [425,"teacher.segments.19.subtitleJa","はっきり わかったね！","はっきり わかるね！"],
  [439,"teacher.segments.19.say","You found it!","Did you find it?"],
  [439,"teacher.segments.19.subtitleEn","You found it!","Did you find it?"],
  [439,"teacher.segments.19.subtitleJa","みつけたね！","みつけられたかな？"],
  [465,"teacher.segments.19.say","You found the key to this quiz!","Did you find the key to this quiz?"],
  [465,"teacher.segments.19.subtitleEn","You found the key to this quiz!","Did you find the key to this quiz?"],
  [465,"teacher.segments.19.subtitleJa","この クイズの かぎも みつけたね！","この クイズの かぎも みつけられたかな？"],
  [475,"teacher.segments.19.say","You're a pro interviewer!","You can be a pro interviewer!"],
  [475,"teacher.segments.19.subtitleEn","You're a pro interviewer!","You can be a pro interviewer!"],
  [475,"teacher.segments.19.subtitleJa","もう プロの インタビュアーだね！","プロの インタビュアーに なれるね！"],
  [523,"teacher.segments.19.say","You're so kind!","Being quiet is kind!"],
  [523,"teacher.segments.19.subtitleEn","You're so kind!","Being quiet is kind!"],
  [523,"teacher.segments.19.subtitleJa","とっても やさしいね！","しずかに するのも やさしさだね！"],
  [605,"teacher.segments.19.say","So smart!","Did you get it?"],
  [605,"teacher.segments.19.subtitleEn","So smart!","Did you get it?"],
  [605,"teacher.segments.19.subtitleJa","かしこい！","わかったかな？"],
  [690,"teacher.segments.20.say","You solved the mystery!","Mystery solved!"],
  [690,"teacher.segments.20.subtitleEn","You solved the mystery!","Mystery solved!"],
  [690,"teacher.segments.20.subtitleJa","なぞを といたね！","なぞが とけたね！"],
  [701,"teacher.segments.19.say","You're so smart!","That's the smart way!"],
  [701,"teacher.segments.19.subtitleEn","You're so smart!","That's the smart way!"],
  [701,"teacher.segments.19.subtitleJa","とっても かしこいね！","それが かしこい やりかただね！"],
  [705,"teacher.segments.19.say","You're so kind!","Kind words help!"],
  [705,"teacher.segments.19.subtitleEn","You're so kind!","Kind words help!"],
  [705,"teacher.segments.19.subtitleJa","ほんとうに やさしいね！","やさしい ことばは ちからに なるね！"],
  [720,"teacher.segments.18.say","You did it, too. Amazing!","Did you get it, too?"],
  [720,"teacher.segments.18.subtitleEn","You did it, too. Amazing!","Did you get it, too?"],
  [720,"teacher.segments.18.subtitleJa","あなたも できたね。すごい！","あなたも あたったかな？"],
  [725,"teacher.segments.19.say","You read the map so well!","Did you read the map?"],
  [725,"teacher.segments.19.subtitleEn","You read the map so well!","Did you read the map?"],
  [725,"teacher.segments.19.subtitleJa","ちずを よく よめたね！","ちずが よめたかな？"],
  [733,"teacher.segments.19.say","You're a top detective!","Did you get it, detective?"],
  [733,"teacher.segments.19.subtitleEn","You're a top detective!","Did you get it, detective?"],
  [733,"teacher.segments.19.subtitleJa","あなたは すごい たんていだね！","あたったかな、たんていさん？"],
  [736,"teacher.segments.19.say","You're so clever!","Did you get it?"],
  [736,"teacher.segments.19.subtitleEn","You're so clever!","Did you get it?"],
  [736,"teacher.segments.19.subtitleJa","ほんとうに かしこいね！","あたったかな？"],
  [803,"teacher.segments.19.say","You're so smart!","Did you get it?"],
  [803,"teacher.segments.19.subtitleEn","You're so smart!","Did you get it?"],
  [803,"teacher.segments.19.subtitleJa","とても かしこいね！","あたったかな？"],
  [880,"teacher.segments.19.say","Super smart!","Did you get it?"],
  [880,"teacher.segments.19.subtitleEn","Super smart!","Did you get it?"],
  [880,"teacher.segments.19.subtitleJa","すごく かしこい！","わかったかな？"],
  [886,"teacher.segments.20.say","That's a problem. Smart!","That's a problem. Did you get it?"],
  [886,"teacher.segments.20.subtitleEn","That's a problem. Smart!","That's a problem. Did you get it?"],
  [886,"teacher.segments.20.subtitleJa","ところ。かしこい！","ところ。わかったかな？"],
  [898,"teacher.segments.18.say","That's how we learn. Smart!","That's how we learn. Did you get it?"],
  [898,"teacher.segments.18.subtitleEn","That's how we learn. Smart!","That's how we learn. Did you get it?"],
  [898,"teacher.segments.18.subtitleJa","まなぶんだね。かしこい！","まなぶんだね。わかったかな？"],
  [920,"teacher.segments.19.say","Great reading!","Did you read it?"],
  [920,"teacher.segments.19.subtitleEn","Great reading!","Did you read it?"],
  [920,"teacher.segments.19.subtitleJa","よく よめたね！","よめたかな？"],
  [934,"teacher.segments.19.say","You read the map like a pro!","Can you read the map like a pro?"],
  [934,"teacher.segments.19.subtitleEn","You read the map like a pro!","Can you read the map like a pro?"],
  [934,"teacher.segments.19.subtitleJa","プロみたいに ちずが よめたね！","プロみたいに ちずが よめたかな？"],
  [956,"teacher.segments.19.say","You have sharp eyes, just like Lina!","Did you see it, just like Lina?"],
  [956,"teacher.segments.19.subtitleEn","You have sharp eyes, just like Lina!","Did you see it, just like Lina?"],
  [956,"teacher.segments.19.subtitleJa","リナみたいに よく 見て いるね！","リナみたいに よく 見えたかな？"],
  [966,"teacher.segments.19.say","Super smart!","That's the safe way!"],
  [966,"teacher.segments.19.subtitleEn","Super smart!","That's the safe way!"],
  [966,"teacher.segments.19.subtitleJa","とっても かしこい！","それが あんぜんな やりかただね！"],
  [991,"teacher.segments.19.say","You read it like a pilot!","Can you read it like a pilot?"],
  [991,"teacher.segments.19.subtitleEn","You read it like a pilot!","Can you read it like a pilot?"],
  [991,"teacher.segments.19.subtitleJa","パイロット みたいに よめたね！","パイロット みたいに よめたかな？"],
  [1009,"teacher.segments.18.say","So smart!","That's the safe way!"],
  [1009,"teacher.segments.18.subtitleEn","So smart!","That's the safe way!"],
  [1009,"teacher.segments.18.subtitleJa","つたえようね。かしこい！","つたえようね。それが あんぜんな やりかただね！"],
  [1079,"teacher.segments.19.say","Great summary skills!","Did you get it?"],
  [1079,"teacher.segments.19.subtitleEn","Great summary skills!","Did you get it?"],
  [1079,"teacher.segments.19.subtitleJa","まとめるのが じょうずだね！","わかったかな？"],
  [1084,"teacher.segments.17.say","You're a pattern detective!","Did you get it, pattern detective?"],
  [1084,"teacher.segments.17.subtitleEn","You're a pattern detective!","Did you get it, pattern detective?"],
  [1084,"teacher.segments.17.subtitleJa","みんなは パターン たんていだね！","あたったかな、パターン たんていさん？"],
  [1095,"teacher.segments.19.say","You're so kind!","That's a kind wish!"],
  [1095,"teacher.segments.19.subtitleEn","You're so kind!","That's a kind wish!"],
  [1095,"teacher.segments.19.subtitleJa","とっても やさしいね！","やさしい ねがいだね！"],
  [1119,"teacher.segments.20.say","You're so encouraging!","Birimo is so encouraging!"],
  [1119,"teacher.segments.20.subtitleEn","You're so encouraging!","Birimo is so encouraging!"],
  [1119,"teacher.segments.20.subtitleJa","あなたも はげまし じょうずだね！","ビリモは はげまし じょうずだね！"],
];

/** ランダム 25 レッスン（こたえの だん 4・黒板と 声・L306 バトン・L878・L1019 字幕） */
export const OPS_RANDOM = [
  [156,"teacher.segments.19.say","Well done!","Did you get it?"],
  [156,"teacher.segments.19.subtitleEn","Well done!","Did you get it?"],
  [156,"teacher.segments.19.subtitleJa","よく できました！","あたったかな？"],
  [801,"teacher.segments.19.say","Super job!","Did you get it?"],
  [801,"teacher.segments.19.subtitleEn","Super job!","Did you get it?"],
  [801,"teacher.segments.19.subtitleJa","よく みて えらべたね！","えらべたかな？"],
  [912,"teacher.segments.18.say","Great job!","Did you get it?"],
  [912,"teacher.segments.18.subtitleEn","Great job!","Did you get it?"],
  [912,"teacher.segments.18.subtitleJa","よく できました！","あたったかな？"],
  [1023,"teacher.segments.19.say","You're so sharp!","Did you get it?"],
  [1023,"teacher.segments.19.subtitleEn","You're so sharp!","Did you get it?"],
  [1023,"teacher.segments.19.subtitleJa","するどいね！","わかったかな？"],
  [306,"teacher.segments.12.say","となりの ひとに バトンを わたして。","バトンを わたす まねを してね。"],
  [306,"teacher.segments.12.subtitleJa","となりの ひとに バトンを わたして。","バトンを わたす まねを してね。"],
  [393,"teacher.segments.20.slide.items",null,["Can I have some bread?","Here you go."]],
  [481,"teacher.segments.6.slide.items",null,["Look! There's a white building on the hill!","What's that big round roof?","It's a dome. This is an observatory."]],
  [627,"teacher.segments.8.slide.items",null,["I like letters by bird mail!","Everyone has a different reason, and that's OK.","because ～"]],
  [751,"teacher.segments.6.slide.items",null,["Hello! Did you hear that? The echo said hello, too.","Welcome to the theater! The show starts soon."]],
  [751,"teacher.segments.7.slide.items",null,["Really?! Where do we sit?","Sit in the front row."]],
  [829,"teacher.segments.15.slide.items",null,["I've played soccer since I was six."]],
  [895,"teacher.segments.7.slide.items",null,["And a giant cake shop! Nova, what will there be in your future city?","There will be benches and gentle hills for older people."]],
  [940,"teacher.segments.6.slide.items",null,["Here's my quiz! This animal has wide feet so that it can walk on soft sand.","Hmm. What animal is it?"]],
  [940,"teacher.segments.7.slide.items",null,["Its hump stores fat, not water.","I know! Is it a camel?","I'm playing Humphrey! Yes, it's me!"]],
  [1019,"teacher.segments.6.slide.items",null,["I can't see the check-in counter.","Stay close, everyone.","Excuse me. Would you mind helping us? Do you know where the check-in counter is?"]],
  [1019,"teacher.segments.7.slide.items",null,["Not at all. It's next to the gift shop.","Could I have a window seat, please?","Certainly. Here you are."]],
  [1023,"teacher.segments.7.slide.items",null,["I partly agree. But then school will finish later.","Why don't we make only the lunch break longer?"]],
  [1144,"teacher.segments.6.slide.items",null,["Priya's library bus visits five villages every Saturday.","Why can't some children go to school? ― Some live too far away."]],
  [1144,"teacher.segments.8.slide.items",null,["What book would you borrow? ― A book about stars.","A comic about animals!"]],
  [1157,"teacher.segments.6.slide.items",null,["Nadia's town has Dark Sky Hour. For one hour, families turn off the lights they don't need.","If everyone turned off the lights, we would save energy."]],
  [1157,"teacher.segments.7.slide.items",null,["But isn't it dangerous in the dark?","Good question! The lights on busy roads stay on.","If everyone turned off the lights, we would save energy."]],
  [878,"teacher.segments.7.say","Kiko says, Tess made many mistakes","Kiko says, She made many mistakes"],
  [878,"teacher.segments.7.subtitleEn","Kiko says, Tess made many mistakes","Kiko says, She made many mistakes"],
  [878,"teacher.segments.7.slide.items",null,["She made many mistakes, but she didn't give up.","I see your point, Birimo, but Tess says, “Mistakes help me learn.”"]],
  [1019,"teacher.segments.7.subtitleJa","「かしこまりました。どうぞ。」","ビリモ「かしこまりました。どうぞ。」"],
];

/** tpr[].action: ふたりで する うごきに「（ひとりなら …）」（90） */
export const OPS_TPR = [
  [31,"tpr.2.action","ともだちと てのひらを パチンと あわせる","ともだちと てのひらを パチンと あわせる（ひとりなら エアーで）"],
  [32,"tpr.0.action","となりの ひとと あくしゅする","となりの ひとと あくしゅする（ひとりなら エアーで）"],
  [61,"tpr.2.action","ともだちと みぎてで あくしゅする","ともだちと みぎてで あくしゅする（ひとりなら エアーで）"],
  [62,"tpr.0.action","みんなで まるく ならんで たつ","みんなで まるく ならんで たつ（ひとりなら その ばで）"],
  [64,"tpr.1.action","ともだちと みぎてで あくしゅする","ともだちと みぎてで あくしゅする（ひとりなら エアーで）"],
  [64,"tpr.3.action","ともだちと てのひらを パチンと あわせる","ともだちと てのひらを パチンと あわせる（ひとりなら エアーで）"],
  [74,"tpr.3.action","さいごに あいてと あくしゅ","さいごに あいてと あくしゅ（ひとりなら エアーで）"],
  [75,"tpr.3.action","ともだちと ハイタッチ","ともだちと ハイタッチ（ひとりなら エアーで）"],
  [85,"tpr.0.action","あるいて ともだちの ところへ いく","あるいて ともだちの ところへ いく（ひとりなら ぬいぐるみの ところへ）"],
  [88,"tpr.3.action","となりの ともだちの ほうを むく","となりの ともだちの ほうを むく（ひとりなら がめんを むく）"],
  [95,"tpr.0.action","みんなで まるく ならぶ","みんなで まるく ならぶ（ひとりなら その ばで）"],
  [95,"tpr.1.action","となりの ひとと カードを とりかえる","となりの ひとと カードを とりかえる（ひとりなら エアーで）"],
  [102,"tpr.3.action","となりの ひとに ちいさな こえで いう","となりの ひとに ちいさな こえで いう（ひとりなら ぬいぐるみに）"],
  [122,"tpr.2.action","となりの ひとと あくしゅ","となりの ひとと あくしゅ（ひとりなら エアーで）"],
  [127,"tpr.0.action","ともだちの かたに そっと タッチ","ともだちの かたに そっと タッチ（ひとりなら ぬいぐるみに）"],
  [185,"tpr.2.action","あるいて ペアを さがす","あるいて ペアを さがす（ひとりなら ぬいぐるみを さがす）"],
  [195,"tpr.2.action","ペアの ほうを むく","ペアの ほうを むく（ひとりなら がめんを むく）"],
  [200,"tpr.0.action","ペアで ならぶ","ペアで ならぶ（ひとりなら ぬいぐるみと）"],
  [256,"tpr.3.action","となりの ひとと てを つなぐ","となりの ひとと てを つなぐ（ひとりなら じぶんの てを にぎる）"],
  [301,"tpr.3.action","となりの ひとに てを さしだす","となりの ひとに てを さしだす（ひとりなら がめんに）"],
  [307,"tpr.3.action","となりの ひとと ハイタッチ","となりの ひとと ハイタッチ（ひとりなら エアーで）"],
  [310,"tpr.3.action","となりの ひとと あくしゅ","となりの ひとと あくしゅ（ひとりなら エアーで）"],
  [334,"tpr.2.action","となりを むく","となりを むく（ひとりなら がめんを むく）"],
  [354,"tpr.0.action","となりを むいて しつもん","となりを むいて しつもん（ひとりなら ビリモに）"],
  [382,"tpr.3.action","となりの ひとの ほうを むく","となりの ひとの ほうを むく（ひとりなら がめんを むく）"],
  [385,"tpr.1.action","みんなで まるく すわる","みんなで まるく すわる（ひとりなら その ばで）"],
  [389,"tpr.3.action","みんなで よって パシャッ","みんなで よって パシャッ（ひとりでも ポーズ）"],
  [395,"tpr.3.action","ともだちと ハイタッチ","ともだちと ハイタッチ（ひとりなら エアーで）"],
  [406,"tpr.3.action","となりの ひとに わたす","となりの ひとに わたす（ひとりなら まねで）"],
  [431,"tpr.3.action","ともだちと てを あわせる","ともだちと てを あわせる（ひとりなら エアーで）"],
  [491,"tpr.3.action","ともだちの まわりを ゆっくり まわる","ともだちの まわりを ゆっくり まわる（ひとりなら ぬいぐるみの まわりを）"],
  [506,"tpr.1.action","となりを むいて てを さしだす","となりを むいて てを さしだす（ひとりなら がめんに）"],
  [536,"tpr.2.action","みんなで こえを あわせる","みんなで こえを あわせる（ひとりなら せんせいと）"],
  [572,"tpr.2.action","となりの ひとと あくしゅ","となりの ひとと あくしゅ（ひとりなら エアーで）"],
  [574,"tpr.0.action","てを つないで わに なる","てを つないで わに なる（ひとりなら まねで）"],
  [589,"tpr.2.action","となりの ひとと ハイタッチ","となりの ひとと ハイタッチ（ひとりなら エアーで）"],
  [591,"tpr.0.action","となりの ひとを ゆびさす","となりの ひとを ゆびさす（ひとりなら ぬいぐるみを）"],
  [595,"tpr.0.action","となりの ひとと うでを くむ","となりの ひとと うでを くむ（ひとりなら じぶんの うでを くむ）"],
  [614,"tpr.1.action","となりの ひとの みみに てを あてる","となりの ひとの みみに てを あてる（ひとりなら ぬいぐるみに）"],
  [644,"tpr.0.action","みんなで まるく すわる","みんなで まるく すわる（ひとりなら その ばで）"],
  [655,"tpr.3.action","てを つないで おじぎ","てを つないで おじぎ（ひとりなら おじぎだけ）"],
  [657,"tpr.3.action","となりの 人に むかって はなす","となりの 人に むかって はなす（ひとりなら がめんに）"],
  [686,"tpr.3.action","となりの ひとと あくしゅ","となりの ひとと あくしゅ（ひとりなら エアーで）"],
  [743,"tpr.1.action","となりに ならぶ","となりに ならぶ（ひとりなら ぬいぐるみと）"],
  [761,"tpr.3.action","となりの ひとと ハイタッチする","となりの ひとと ハイタッチする（ひとりなら エアーで）"],
  [775,"tpr.1.action","てを つないで おじぎ する","てを つないで おじぎ する（ひとりなら おじぎだけ）"],
  [777,"tpr.3.action","かみを ともだちに みせる","かみを ともだちに みせる（ひとりなら がめんに）"],
  [778,"tpr.1.action","となりを ゆびさす","となりを ゆびさす（ひとりなら ぬいぐるみを）"],
  [793,"tpr.2.action","となりの ひとと あくしゅ する","となりの ひとと あくしゅ する（ひとりなら エアーで）"],
  [795,"tpr.2.action","おやゆびを たてて ともだちに みせる","おやゆびを たてて ともだちに みせる（ひとりなら がめんに）"],
  [803,"tpr.0.action","となりに そっと すわる","となりに そっと すわる（ひとりなら ぬいぐるみと）"],
  [823,"tpr.3.action","となりの ひとと あくしゅ する","となりの ひとと あくしゅ する（ひとりなら エアーで）"],
  [833,"tpr.1.action","となりの ひとと あくしゅ する","となりの ひとと あくしゅ する（ひとりなら エアーで）"],
  [840,"tpr.1.action","となりの ひとと てを つないで アーチを つくる","となりの ひとと てを つないで アーチを つくる（ひとりなら じぶんの りょうてで）"],
  [850,"tpr.3.action","となりの ひとと あくしゅする","となりの ひとと あくしゅする（ひとりなら エアーで）"],
  [851,"tpr.1.action","となりの ひとに てのひらを 上に して さしだす","となりの ひとに てのひらを 上に して さしだす（ひとりなら がめんに）"],
  [862,"tpr.3.action","となりの ひとを 見て うなずく","となりの ひとを 見て うなずく（ひとりなら がめんを 見て）"],
  [868,"tpr.3.action","となりの ひとに むかって かみを よむ","となりの ひとに むかって かみを よむ（ひとりなら がめんに）"],
  [882,"tpr.3.action","となりの ひとと ハイタッチする","となりの ひとと ハイタッチする（ひとりなら エアーで）"],
  [890,"tpr.0.action","みんなで わに なって すわる","みんなで わに なって すわる（ひとりなら その ばで）"],
  [922,"tpr.3.action","となりの ひとと ハイタッチ する","となりの ひとと ハイタッチ する（ひとりなら エアーで）"],
  [969,"tpr.3.action","となりを むいて おやゆびを たてる","となりを むいて おやゆびを たてる（ひとりなら がめんに）"],
  [983,"tpr.1.action","となりの 人と ならんで ゆっくり あるく","となりの 人と ならんで ゆっくり あるく（ひとりなら ぬいぐるみと）"],
  [1009,"tpr.3.action","となりの 人と てを つないで ゆっくり あるく","となりの 人と てを つないで ゆっくり あるく（ひとりなら ぬいぐるみと）"],
  [1010,"tpr.3.action","となりの 人と ハイタッチ する","となりの 人と ハイタッチ する（ひとりなら エアーで）"],
  [1011,"tpr.0.action","みんなで よこ 1れつに ならぶ","みんなで よこ 1れつに ならぶ（ひとりなら その ばで）"],
  [1013,"tpr.1.action","となりの 人と にこにこ あくしゅ する","となりの 人と にこにこ あくしゅ する（ひとりなら エアーで）"],
  [1018,"tpr.3.action","となりの 人に ノートを ひらいて 見せる","となりの 人に ノートを ひらいて 見せる（ひとりなら がめんに）"],
  [1024,"tpr.3.action","となりの 人と ばしょを いれかわる","となりの 人と ばしょを いれかわる（ひとりなら べつの ばしょへ）"],
  [1026,"tpr.3.action","となりの 人と あくしゅ する","となりの 人と あくしゅ する（ひとりなら エアーで）"],
  [1028,"tpr.2.action","となりの 人の よこに そっと ならぶ","となりの 人の よこに そっと ならぶ（ひとりなら ぬいぐるみの よこに）"],
  [1028,"tpr.3.action","となりの 人と ならんで まえへ あるく","となりの 人と ならんで まえへ あるく（ひとりなら ぬいぐるみと）"],
  [1029,"tpr.3.action","となりの 人と 手を つないで わを つくる","となりの 人と 手を つないで わを つくる（ひとりなら まねで）"],
  [1038,"tpr.3.action","となりの 人と にっこり あくしゅ する","となりの 人と にっこり あくしゅ する（ひとりなら エアーで）"],
  [1043,"tpr.0.action","ラケットを ふる まねを して となりの 人を 見る","ラケットを ふる まねを して となりの 人を 見る（ひとりなら がめんを 見る）"],
  [1043,"tpr.3.action","となりの 人と にっこり あくしゅ する","となりの 人と にっこり あくしゅ する（ひとりなら エアーで）"],
  [1049,"tpr.0.action","みんなで まるく すわる","みんなで まるく すわる（ひとりなら その ばで）"],
  [1060,"tpr.0.action","みんなで まるく すわる","みんなで まるく すわる（ひとりなら その ばで）"],
  [1075,"tpr.1.action","てのひらを 上に むけて ともだちに さしだす","てのひらを 上に むけて ともだちに さしだす（ひとりなら がめんに）"],
  [1121,"tpr.3.action","となりの 人と 手を つなぐ","となりの 人と 手を つなぐ（ひとりなら じぶんの 手を にぎる）"],
  [1124,"tpr.0.action","となりの 人と あくしゅ する","となりの 人と あくしゅ する（ひとりなら エアーで）"],
  [1138,"tpr.0.action","となりの 人に そっと ハイタッチ","となりの 人に そっと ハイタッチ（ひとりなら エアーで）"],
  [1140,"tpr.1.action","となりの 人と 手を つないで 足ぶみ","となりの 人と 手を つないで 足ぶみ（ひとりなら その ばで 足ぶみ）"],
  [1151,"tpr.3.action","となりの 人と にこっと あくしゅ","となりの 人と にこっと あくしゅ（ひとりなら エアーで）"],
  [1159,"tpr.3.action","となりの 人と ハイタッチ","となりの 人と ハイタッチ（ひとりなら エアーで）"],
  [1165,"tpr.2.action","となりの 人と あくしゅ","となりの 人と あくしゅ（ひとりなら エアーで）"],
  [1170,"tpr.2.action","となりの 人と 手を つないで 声を あわせる","となりの 人と 手を つないで 声を あわせる（ひとりなら せんせいと）"],
  [1177,"tpr.3.action","となりの 人に えがお","となりの 人に えがお（ひとりなら がめんに）"],
  [1191,"tpr.2.action","となりの 人と ハイタッチ","となりの 人と ハイタッチ（ひとりなら エアーで）"],
  [1198,"tpr.2.action","となりの 人と うでで アーチを つくる","となりの 人と うでで アーチを つくる（ひとりなら じぶんの うでで）"],
];

/** あたらしい みかた: きまった 声が 子どもの まわりを きめつける（きょうは 月よう・なつやすみ・ゆき・まど の そと） */
export const OPS_FACTS = [
  [258,"teacher.segments.0.say","It's our first day back at school. I missed you! 2がっきの はじまりだね。","Let's pretend it's our first day back at school. I missed you! 2がっきの はじまりの つもりで いこう。"],
  [258,"teacher.segments.0.subtitleEn","It's our first day back at school.","Let's pretend it's our first day back at school."],
  [258,"teacher.segments.0.subtitleJa","きょうから また がっこうが はじまるよ。あいたかったよ！ 2がっきの はじまりだね。","2がっきの さいしょの ひの つもりで いこう。あいたかったよ！"],
  [256,"teacher.segments.0.say","Summer vacation is over.","Let's pretend summer vacation is over."],
  [256,"teacher.segments.0.subtitleEn","Summer vacation is over.","Let's pretend summer vacation is over."],
  [256,"teacher.segments.0.subtitleJa","なつやすみが おわったね。","なつやすみが おわった つもりで いこう。"],
  [149,"teacher.segments.0.say","Good morning! It's Monday!","Good morning! Let's pretend it's Monday!"],
  [149,"teacher.segments.0.subtitleEn","Good morning! It's Monday!","Good morning! Let's pretend it's Monday!"],
  [149,"teacher.segments.0.subtitleJa","おはよう！ げつようびだ！","おはよう！ きょうは げつようびの つもりで いこう！"],
  [22,"teacher.segments.0.say","きょうは さむい ひ。そとは ゆきが ふって いるよ。","きょうは さむい ゆきの ひの おはなし。"],
  [22,"teacher.segments.0.subtitleJa","きょうは ゆきの ひ。","きょうは ゆきの ひの おはなし。"],
  [25,"teacher.segments.0.say","It's sunny today!","It's sunny in the park!"],
  [25,"teacher.segments.0.subtitleEn","It's sunny today!","It's sunny in the park!"],
  [25,"teacher.segments.0.subtitleJa","きょうは はれ！","こうえんは はれ！"],
  [618,"teacher.segments.0.say","Look out the window.","Look out the tower window."],
  [618,"teacher.segments.0.subtitleEn","Look out the window.","Look out the tower window."],
  [618,"teacher.segments.0.subtitleJa","まどの そとを みて。","とうの まどの そとを みて。"],
  [684,"teacher.segments.0.say","Look out the window. So sunny!","Imagine a sunny window!"],
  [684,"teacher.segments.0.subtitleEn","Look out the window. So sunny!","Imagine a sunny window!"],
  [684,"teacher.segments.0.subtitleJa","まどの そとを みて。いい てんき！","ひの あたる まどを おもいうかべてね！"],
];

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [...OPS_LATER, ...OPS_PRAISE, ...OPS_RANDOM, ...OPS_TPR, ...OPS_FACTS];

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
