// ループ 207: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop207-content.mjs [--dry]
// つくりかた: node .tmp/build207.mjs（.tmp/qa207a・qa207b・qa207c の 案から）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  [25,750,"The more you take, the more you leave behind. What am I?","The more you take, the more you leave behind. What are they?"],
];

/** レッスン いがいの JSON: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** レッスン まるごと: [lesson, from, to] */
export const DEEP_OPS = [];

/** 会話（conversation.lines）に 1ぎょう いれる: [lesson, index, line] */
export const LINE_INSERTS = [];

/** ループ 206 の のこり: こたえの だんで「You got it!」「You remembered!」「よく きけたね」と きめつけない（54 だん）・L1014／L1146 字幕 */
export const OPS_LEFTOVER = [
  [11,"teacher.segments.19.say","よく おぼえて いたね！","おぼえて いたかな？"],
  [11,"teacher.segments.19.subtitleJa","よく おぼえて いたね！","おぼえて いたかな？"],
  [36,"teacher.segments.17.say","せいかい、よく みてたね！","あたったかな？"],
  [36,"teacher.segments.17.subtitleJa","あるね。せいかい！","あるね。あたったかな？"],
  [45,"teacher.segments.17.say","ヒントを よく きいて いたね。","ヒントを よく きけたかな？"],
  [45,"teacher.segments.17.subtitleJa","（bird）」。せいかい！","（bird）」。せいかい！ ヒントを よく きけたかな？"],
  [65,"teacher.segments.18.say","You remembered! Fantastic!","Did you remember?"],
  [65,"teacher.segments.18.subtitleEn","You remembered! Fantastic!","Did you remember?"],
  [65,"teacher.segments.18.subtitleJa","よく おぼえてたね！","おぼえて いたかな？"],
  [68,"teacher.segments.19.say","You got it!","Did you get it?"],
  [68,"teacher.segments.19.subtitleEn","You got it!","Did you get it?"],
  [68,"teacher.segments.19.subtitleJa","Yes。せいかい！","Yes。あたったかな？"],
  [71,"teacher.segments.18.say","よく おぼえたね。","よく おぼえてね。"],
  [72,"teacher.segments.17.say","Nineteen! You got it! ","Nineteen! "],
  [72,"teacher.segments.17.say","よく きけたね。","よく きけたかな？"],
  [72,"teacher.segments.17.subtitleEn","Nineteen! You got it!","Nineteen!"],
  [72,"teacher.segments.17.subtitleJa","せいかい！ seventeen","seventeen"],
  [72,"teacher.segments.17.subtitleJa","よく きけたね。","よく きけたかな？"],
  [77,"teacher.segments.17.say","You're right!","Did you get it?"],
  [77,"teacher.segments.17.subtitleEn","You're right!","Did you get it?"],
  [77,"teacher.segments.17.subtitleJa","No, I don't. せいかい！","No, I don't. あたったかな？"],
  [87,"teacher.segments.20.say","You remembered!","Did you remember?"],
  [87,"teacher.segments.20.subtitleEn","You remembered!","Did you remember?"],
  [87,"teacher.segments.20.subtitleJa","よく おぼえて いたね！","おぼえて いたかな？"],
  [131,"teacher.segments.19.say","Wednesday! You got it! ","Wednesday! "],
  [131,"teacher.segments.19.say","よく おぼえて いたね。","おぼえて いたかな？"],
  [131,"teacher.segments.19.subtitleEn","Wednesday! You got it! ","Wednesday! "],
  [131,"teacher.segments.19.subtitleJa","よく おぼえて いたね。","おぼえて いたかな？"],
  [144,"teacher.segments.19.say","You've got it!","Did you get it?"],
  [144,"teacher.segments.19.subtitleEn","You've got it!","Did you get it?"],
  [144,"teacher.segments.19.subtitleJa","いるね。せいかい！","いるね。あたったかな？"],
  [151,"teacher.segments.19.say","You've got it!","Did you get it?"],
  [151,"teacher.segments.19.subtitleEn","You've got it!","Did you get it?"],
  [151,"teacher.segments.19.subtitleJa","せいかい！ d は","あたったかな？ d は"],
  [157,"teacher.segments.19.say","You're right!","Did you get it?"],
  [157,"teacher.segments.19.subtitleEn","You're right!","Did you get it?"],
  [157,"teacher.segments.19.subtitleJa","せいかい！ ハルくん","あたったかな？ ハルくん"],
  [192,"teacher.segments.18.say","You've got it!","Did you get it?"],
  [192,"teacher.segments.18.subtitleEn","You've got it!","Did you get it?"],
  [192,"teacher.segments.18.subtitleJa","できたね！","あたったかな？"],
  [201,"teacher.segments.19.say","You got it! よく きけたね！","よく きけたかな？"],
  [201,"teacher.segments.19.subtitleEn","She is a doctor! You got it!","She is a doctor!"],
  [201,"teacher.segments.19.subtitleJa","せいかい！ よく きけたね！","よく きけたかな？"],
  [235,"teacher.segments.19.say","Sharp eyes! よく みてたね！","よく みて いたかな？"],
  [235,"teacher.segments.19.subtitleEn"," Sharp eyes!",""],
  [235,"teacher.segments.19.subtitleJa","すごい めだね！ よく みてたね！","よく みて いたかな？"],
  [253,"teacher.segments.19.say","よく しってるね！","しって いたかな？"],
  [253,"teacher.segments.19.subtitleJa","よく しってるね！","しって いたかな？"],
  [283,"teacher.segments.19.say","Super ears! よく きけたね！","よく きけたかな？"],
  [283,"teacher.segments.19.subtitleEn"," Super ears!",""],
  [283,"teacher.segments.19.subtitleJa","すごい みみ！ よく きけたね！","よく きけたかな？"],
  [289,"teacher.segments.19.say","You've got it! ばっちり！","Did you get it? あたったら ばっちり！"],
  [289,"teacher.segments.19.subtitleEn","You've got it!","Did you get it?"],
  [289,"teacher.segments.19.subtitleJa","わかったね！ ばっちり！","わかったかな？ あたったら ばっちり！"],
  [325,"teacher.segments.19.say","Tricky word, but you got it! さすが！","Tricky word. Did you get it? あたったら さすが！"],
  [325,"teacher.segments.19.subtitleEn","Tricky word, but you got it!","Tricky word. Did you get it?"],
  [325,"teacher.segments.19.subtitleJa","むずかしい ことばだけど、できたね！ さすが！","むずかしい ことば。あたったかな？ あたったら さすが！"],
  [333,"teacher.segments.19.say","You've got it!","Did you get it?"],
  [333,"teacher.segments.19.subtitleEn","You've got it!","Did you get it?"],
  [333,"teacher.segments.19.subtitleJa","わかったね！","わかったかな？"],
  [417,"teacher.segments.19.say","You're right, not wrong!","If you got it, you're right, not wrong!"],
  [417,"teacher.segments.19.subtitleEn","You're right, not wrong!","If you got it, you're right, not wrong!"],
  [417,"teacher.segments.19.subtitleJa","せいかい、まちがい じゃ ないよ！","あたったら せいかい、まちがい じゃ ないよ！"],
  [456,"teacher.segments.19.say","Ding-dong, you're right!","Ding-dong! Did you get it?"],
  [456,"teacher.segments.19.subtitleEn","Ding-dong, you're right!","Ding-dong! Did you get it?"],
  [456,"teacher.segments.19.subtitleJa","カーン、コーン、せいかい！","カーン、コーン！ あたったかな？"],
  [467,"teacher.segments.19.say","You got the order just right!","Did you get the order right?"],
  [467,"teacher.segments.19.subtitleEn","You got the order just right!","Did you get the order right?"],
  [467,"teacher.segments.19.subtitleJa","じゅんばん ばっちり！","じゅんばん、あってたかな？"],
  [506,"teacher.segments.19.say","Bingo! You got it!","Bingo! Did you get it?"],
  [506,"teacher.segments.19.subtitleEn","Bingo! You got it!","Bingo! Did you get it?"],
  [506,"teacher.segments.19.subtitleJa","ビンゴ！ せいかい！","ビンゴ！ あたったかな？"],
  [539,"teacher.segments.18.say","Perfect! You've got it!","Perfect! Did you get it?"],
  [539,"teacher.segments.18.subtitleEn","Perfect! You've got it!","Perfect! Did you get it?"],
  [539,"teacher.segments.18.subtitleJa","かんぺき！ よく わかったね！","かんぺき！ わかったかな？"],
  [544,"teacher.segments.19.say","You got it!","Did you get it?"],
  [544,"teacher.segments.19.subtitleEn","You got it!","Did you get it?"],
  [544,"teacher.segments.19.subtitleJa","いいかた。せいかい！","いいかた。あたったかな？"],
  [583,"teacher.segments.19.say","You remembered!","Did you remember?"],
  [583,"teacher.segments.19.subtitleEn","You remembered!","Did you remember?"],
  [583,"teacher.segments.19.subtitleJa","よく おぼえてた！","おぼえて いたかな？"],
  [586,"teacher.segments.19.say","You got it!","Did you get it?"],
  [586,"teacher.segments.19.subtitleEn","You got it!","Did you get it?"],
  [586,"teacher.segments.19.subtitleJa","ぬれない。せいかい！","ぬれない。あたったかな？"],
  [602,"teacher.segments.19.say","You've got it!","Did you get it?"],
  [602,"teacher.segments.19.subtitleEn","You've got it!","Did you get it?"],
  [602,"teacher.segments.19.subtitleJa","いうよ。ばっちり！","いうよ。あたったかな？"],
  [621,"teacher.segments.19.say","You've got it!","Did you get it?"],
  [621,"teacher.segments.19.subtitleEn","You've got it!","Did you get it?"],
  [621,"teacher.segments.19.subtitleJa","むすび。ばっちり！","むすび。あたったかな？"],
  [636,"teacher.segments.19.say","You remembered!","Did you remember?"],
  [636,"teacher.segments.19.subtitleEn","You remembered!","Did you remember?"],
  [636,"teacher.segments.19.subtitleJa","よく おぼえてたね！","おぼえて いたかな？"],
  [651,"teacher.segments.18.say","You've got it!","Did you get it?"],
  [651,"teacher.segments.18.subtitleEn","You've got it!","Did you get it?"],
  [651,"teacher.segments.18.subtitleJa","わかったね！","わかったかな？"],
  [700,"teacher.segments.19.say","Bingo! You're right!","Bingo! Did you get it?"],
  [700,"teacher.segments.19.subtitleEn","Bingo! You're right!","Bingo! Did you get it?"],
  [700,"teacher.segments.19.subtitleJa","ビンゴ！ せいかい！","ビンゴ！ あたったかな？"],
  [719,"teacher.segments.19.say","You remember everything!","Did you remember?"],
  [719,"teacher.segments.19.subtitleEn","You remember everything!","Did you remember?"],
  [719,"teacher.segments.19.subtitleJa","ぜんぶ おぼえて いるね！","おぼえて いたかな？"],
  [752,"teacher.segments.19.say","You've got it, superstar!","Did you get it, superstar?"],
  [752,"teacher.segments.19.subtitleEn","You've got it, superstar!","Did you get it, superstar?"],
  [752,"teacher.segments.19.subtitleJa","わかったね、スーパースター！","わかったかな、スーパースター？"],
  [755,"teacher.segments.19.say","Congratulations, you got it!","If you got it, congratulations!"],
  [755,"teacher.segments.19.subtitleEn","Congratulations, you got it!","If you got it, congratulations!"],
  [755,"teacher.segments.19.subtitleJa","おめでとう、せいかい！","あたったら おめでとう！"],
  [763,"teacher.segments.19.say","You've got it!","Did you get it?"],
  [763,"teacher.segments.19.subtitleEn","You've got it!","Did you get it?"],
  [763,"teacher.segments.19.subtitleJa","できたね！","あたったかな？"],
  [773,"teacher.segments.18.say","You've got it!","Did you get it?"],
  [773,"teacher.segments.18.subtitleEn","You've got it!","Did you get it?"],
  [773,"teacher.segments.18.subtitleJa","がんばるね。」 ばっちり！","がんばるね。」 あたったかな？"],
  [783,"teacher.segments.19.say","You got it!","Did you get it?"],
  [783,"teacher.segments.19.subtitleEn","You got it!","Did you get it?"],
  [783,"teacher.segments.19.subtitleJa","せいかい！","あたったかな？"],
  [834,"teacher.segments.19.say","You've got it!","Did you get it?"],
  [834,"teacher.segments.19.subtitleEn","You've got it!","Did you get it?"],
  [834,"teacher.segments.19.subtitleJa","できたね！","あたったかな？"],
  [854,"teacher.segments.19.say","Hooray! You are SO right!","Did you get it? Hooray!"],
  [854,"teacher.segments.19.subtitleEn","Hooray! You are SO right!","Did you get it? Hooray!"],
  [854,"teacher.segments.19.subtitleJa","やったー！ ほんとうに そのとおり！","あたったかな？ やったー！"],
  [876,"teacher.segments.19.say","You've got it!","Did you get it?"],
  [876,"teacher.segments.19.subtitleEn","You've got it!","Did you get it?"],
  [876,"teacher.segments.19.subtitleJa","わかったね！","わかったかな？"],
  [901,"teacher.segments.20.say","You've got it!","Did you get it?"],
  [901,"teacher.segments.20.subtitleEn","You've got it!","Did you get it?"],
  [901,"teacher.segments.20.subtitleJa","よく わかったね！","わかったかな？"],
  [911,"teacher.segments.18.say","You've got it!","Did you get it?"],
  [911,"teacher.segments.18.subtitleEn","You've got it!","Did you get it?"],
  [911,"teacher.segments.18.subtitleJa","よく できました！","あたったかな？"],
  [967,"teacher.segments.19.say","You've got it!","Did you get it?"],
  [967,"teacher.segments.19.subtitleEn","You've got it!","Did you get it?"],
  [967,"teacher.segments.19.subtitleJa","せいかい！","あたったかな？"],
  [978,"teacher.segments.19.say","You got the order right!","Did you get the order right?"],
  [978,"teacher.segments.19.subtitleEn","You got the order right!","Did you get the order right?"],
  [978,"teacher.segments.19.subtitleJa","じゅんばん ばっちり！","じゅんばん、あってたかな？"],
  [1003,"teacher.segments.18.say","You've got it!","Did you get it?"],
  [1003,"teacher.segments.18.subtitleEn","You've got it!","Did you get it?"],
  [1003,"teacher.segments.18.subtitleJa","いくんだね。ばっちり！","いくんだね。あたったかな？"],
  [1017,"teacher.segments.19.say","You got it!","Did you get it?"],
  [1017,"teacher.segments.19.subtitleEn","You got it!","Did you get it?"],
  [1017,"teacher.segments.19.subtitleJa","いこうね！ せいかい！","いこうね！ あたったかな？"],
  [1019,"teacher.segments.19.say","Tricky, but you got it!","Tricky! Did you get it?"],
  [1019,"teacher.segments.19.subtitleEn","Tricky, but you got it!","Tricky! Did you get it?"],
  [1019,"teacher.segments.19.subtitleJa","むずかしいのに、よく わかったね！","むずかしいね。わかったかな？"],
  [1045,"teacher.segments.19.say","Tricky, but you got it!","Tricky! Did you get it?"],
  [1045,"teacher.segments.19.subtitleEn","Tricky, but you got it!","Tricky! Did you get it?"],
  [1045,"teacher.segments.19.subtitleJa","むずかしいけど、せいかい！","むずかしいね。あたったかな？"],
  [1112,"teacher.segments.20.say","You got it, and I'm delighted!","If you got it, I'm delighted!"],
  [1112,"teacher.segments.20.subtitleEn","You got it, and I'm delighted!","If you got it, I'm delighted!"],
  [1112,"teacher.segments.20.subtitleJa","せいかい！ わたしも とっても うれしいよ！","あたったら、わたしも とっても うれしいよ！"],
  [1153,"teacher.segments.18.say","You've got it!","Did you get it?"],
  [1153,"teacher.segments.18.subtitleEn","You've got it!","Did you get it?"],
  [1153,"teacher.segments.18.subtitleJa","わかったね！","わかったかな？"],
  [1014,"teacher.segments.7.subtitleJa","」「2かいの","」 ビリモ「2かいの"],
  [1146,"teacher.segments.7.subtitleJa","あるの。」キコちゃん","あるの。」 キコちゃん"],
];

/** ランダム 25 レッスン（L780 だれが こたえたか・L750／L1040／L1004 ほか 黒板と 声・L1040 提案の よみ・L294／L104 きめつけ） */
export const OPS_RANDOM = [
  [780,"teacher.segments.7.say","A friend asks, Did you have fun? Yes!","A friend in the audience asks, Did you have fun? Haru says, Yes!"],
  [780,"teacher.segments.7.subtitleEn","A friend asks, Did you have fun? Yes!","A friend in the audience asks, Did you have fun? Haru says, Yes!"],
  [780,"teacher.segments.7.subtitleJa","ともだちが きく。「たのしかった？」「うん！","おきゃくさんの ともだちが きく。「たのしかった？」 ハルくん「うん！"],
  [294,"teacher.segments.19.say","You've got sharp ears!","Did you hear it?"],
  [294,"teacher.segments.19.subtitleEn","You've got sharp ears!","Did you hear it?"],
  [294,"teacher.segments.19.subtitleJa","みみが いいね！","きこえたかな？"],
  [104,"teacher.segments.18.say","You're so kind!","Kind words help!"],
  [104,"teacher.segments.18.subtitleEn","You're so kind!","Kind words help!"],
  [104,"teacher.segments.18.subtitleJa","やさしいね！","やさしい ことばって いいね！"],
  [88,"teacher.segments.4.subtitleJa","すき？」「ううん","すき？」 エマせんせい「ううん"],
  [967,"teacher.segments.7.subtitleJa","できるの？」「あたたかい","できるの？」 ビリモ「あたたかい"],
  [750,"teacher.segments.8.slide.items",null,["Is it bigger than a box?","It must be the crow.","First, then, so."]],
  [1040,"teacher.segments.6.slide.items",null,["Our proposal is to make a map for visitors.","Why do you think visitors need a map?","Because many people get lost at the station."]],
  [1040,"teacher.segments.7.slide.items",null,["Why not use a phone instead?","I see your point, but not everyone has a phone. A paper map is easy for everyone."]],
  [1004,"teacher.segments.16.slide.items",null,["We love noodles!","We love curry!"]],
  [1004,"teacher.segments.7.slide.items",null,["How about the fish restaurant by the river? The fish soup is excellent!","Is there a children's menu?","Yes! Fish and chips.","That sounds perfect!"]],
  [857,"teacher.segments.7.slide.items",null,["So you mean we should get up at five?","Not quite. I mean we should finish before lunch.","Then I can eat two breakfasts!"]],
  [568,"teacher.segments.7.slide.items",null,["Finally, open the top and pour some water in.","It works! No leaks!","Your card is clear and easy to follow. Well done!"]],
  [660,"teacher.segments.6.slide.items",null,["I'll talk about The Shy Dragon.","At the end, Ember and Lulu became friends. This story is about friendship. I loved it!"]],
  [661,"teacher.segments.7.slide.items",null,["Scientists study plants here. This is Dr. Moss, the head scientist.","Nice to meet you, Dr. Moss!"]],
  [850,"teacher.segments.8.slide.items",null,["Look! The second lens is shining!","I disagree because ～. / I agree because ～. / Both ideas are good!","Kind words make the light shine."]],
  [967,"teacher.segments.8.slide.items",null,["So during a typhoon, we stay inside, away from the windows.","And we never go near rivers or the sea."]],
  [750,"teacher.segments.6.slide.items",null,["The more you take, the more you leave behind. What are they?","Footsteps! I know that one!"]],
  [1040,"vocab.0.ja","提案（あん）","提案"],
];

/** あたらしい みかた: たのみ・さそい → こたえ に 名前が ない（L1122／L1142／L992／L1005／L985／L80／L147／L463／L163） */
export const OPS_SUB = [
  [1122,"teacher.segments.6.say","Puff asks Haru,","I ask Haru,"],
  [1122,"teacher.segments.6.subtitleEn","Puff asks Haru,","I ask Haru,"],
  [1122,"teacher.segments.6.subtitleJa","パフが ハルくんに","わたしが ハルくんに"],
  [80,"teacher.segments.4.say","like? I like blue.","like? Haru says, I like blue."],
  [80,"teacher.segments.4.subtitleEn","like? I like blue.","like? Haru says, I like blue."],
  [80,"teacher.segments.4.say","please. Here you are!","please. Birimo says, Here you are!"],
  [80,"teacher.segments.4.subtitleEn","please. Here you are!","please. Birimo says, Here you are!"],
  [80,"teacher.segments.4.say","heart? A star, please!","heart? Haru says, A star, please!"],
  [80,"teacher.segments.4.subtitleEn","heart? A star, please!","heart? Haru says, A star, please!"],
  [80,"teacher.segments.4.subtitleJa","きたよ。「Tシャツ","きたよ。 ビリモ「Tシャツ"],
  [80,"teacher.segments.4.subtitleJa","すき？」「あおが","すき？」 ハルくん「あおが"],
  [80,"teacher.segments.4.subtitleJa","ください。」「はい、どうぞ！","ください。」 ビリモ「はい、どうぞ！"],
  [80,"teacher.segments.4.subtitleJa","どっち？」「ほしを","どっち？」 ハルくん「ほしを"],
  [147,"teacher.segments.7.say","Let's play soccer. Do you have a ball? Yes, I do.","Haru says, Let's play soccer. Do you have a ball? Riko says, Yes, I do."],
  [147,"teacher.segments.7.subtitleEn","Let's play soccer. Do you have a ball? Yes, I do.","Haru says, Let's play soccer. Do you have a ball? Riko says, Yes, I do."],
  [147,"teacher.segments.7.subtitleJa","「サッカーしよう。ボール もってる？」「うん、","ハルくん「サッカーしよう。ボール もってる？」 リコちゃん「うん、"],
  [163,"teacher.segments.6.subtitleEn","Go straight. Go up the stairs.","Go straight. Haru adds, Go up the stairs."],
  [463,"teacher.segments.7.say","My grandpa taught me.","I say, My grandpa taught me."],
  [463,"teacher.segments.7.subtitleEn","My grandpa taught me.","I say, My grandpa taught me."],
  [463,"teacher.segments.7.subtitleJa","「おじいちゃんが おしえて","せんせい「おじいちゃんが おしえて"],
  [985,"teacher.segments.7.say","Now, Station Three. How can we help? Please pack","Now, Station Three. Haru asks, How can we help? I say, Please pack"],
  [985,"teacher.segments.7.subtitleEn","Now, Station Three. How can we help? Please pack","Now, Station Three. Haru asks, How can we help? I say, Please pack"],
  [985,"teacher.segments.7.subtitleJa","コーナー3。「なにを てつだえる？」「くつしたと","コーナー3。 ハルくん「なにを てつだえる？」 わたし「くつしたと"],
  [992,"teacher.segments.7.say","May I see your passports, please? Here you are. How many bags","Birimo asks, May I see your passports, please? I say, Here you are. He asks, How many bags"],
  [992,"teacher.segments.7.subtitleEn","May I see your passports, please? Here you are. How many bags","Birimo asks, May I see your passports, please? I say, Here you are. He asks, How many bags"],
  [992,"teacher.segments.7.subtitleJa","「パスポートを 見せて いただけますか？」「はい、どうぞ。」「にもつは","ビリモ「パスポートを 見せて いただけますか？」 わたし「はい、どうぞ。」 ビリモ「にもつは"],
  [992,"teacher.segments.7.slide.items",null,["May I see your passports, please?","Here you are.","How many bags are you checking?","Two bags, please."]],
  [1005,"teacher.segments.7.say","Would you mind waiting a moment? Not at all. Here you are,","Mr. Lee asks, Would you mind waiting a moment? Kiko says, Not at all. Mr. Lee says, Here you are,"],
  [1005,"teacher.segments.7.subtitleEn","Would you mind waiting a moment? Not at all. Here you are,","Mr. Lee asks, Would you mind waiting a moment? Kiko says, Not at all. Mr. Lee says, Here you are,"],
  [1005,"teacher.segments.7.subtitleJa","「すこし まって いただけますか？」「ぜんぜん かまいませんよ。」「はい どうぞ、","リーさん「すこし まって いただけますか？」 キコちゃん「ぜんぜん かまいませんよ。」 リーさん「はい どうぞ、"],
  [1142,"teacher.segments.8.say","Good news! Can I have a smaller serving, please? Sure. You can come back for more. What can we do with leftovers? We can make fried rice!","Good news! Birimo asks, Can I have a smaller serving, please? Riko says, Sure. You can come back for more. Haru asks, What can we do with leftovers? Kiko says, We can make fried rice!"],
  [1142,"teacher.segments.8.subtitleEn","Good news! Can I have a smaller serving, please? Sure. You can come back for more. What can we do with leftovers? We can make fried rice!","Good news! Birimo asks, Can I have a smaller serving, please? Riko says, Sure. You can come back for more. Haru asks, What can we do with leftovers? Kiko says, We can make fried rice!"],
  [1142,"teacher.segments.8.subtitleJa",null,"いい ニュース！ ビリモ「すこし へらして もらえますか？」 リコちゃん「いいよ。おかわり しに きてね。」 ハルくん「のこりもので なにが できる？」 キコちゃん「チャーハンが つくれるよ！」"],
  [1142,"teacher.segments.8.slide.items",null,["Can I have a smaller serving, please?","Sure. You can come back for more.","What can we do with leftovers?","We can make fried rice!"]],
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
