/**
 * run20 A: ワールド32（L931〜960・たいようの さばく）の ロールプレイ台本。
 * 小5（4〜6 ターン）。ほとんど 5 ターン、ふりかえり・はっぴょうの L935・L940・L944・L945・L950・L955・L959・L960 は 6 ターン。
 * 相手の セリフの あとに 子どもが こたえ、相手は その こたえに 反応する。
 * 日本語は ひらがな・カタカナ だけ（ワールド1〜22 と そろえる）。
 */
import { L, T, type LessonRolePlay } from "./helpers";

export const WORLD_32: LessonRolePlay[] = [
  L(931, "kiko", [
    T("Let's pretend I'm Fen, a little desert fox. Hi there! Welcome! Ask me something!", "わたしは さばくの ちいさな キツネ、フェンって ことに しよう。やあ！ ようこそ！ なにか きいて！", [
      ["Hi, Fen! Where are we?", "やあ、フェン！ ここは どこ？", "We're in the Desert of the Sun! It's my home.", "ここは たいようの さばくだよ！ わたしの ふるさと なの。"],
      ["Wow, it's so bright! Where are we?", "わあ、すごく まぶしい！ ここは どこ？", "We're in the Desert of the Sun. The sun is very strong here!", "ここは たいようの さばくだよ。ここの おひさまは とても つよいの！"],
    ]),
    T("Your friends just came through the door, too. Can you tell them where we are?", "きみの ともだちも いま とびらから でて きたよ。ここが どこか おしえて あげて くれる？", [
      ["Sure! We're in the Desert of the Sun.", "いいよ！ ここは たいようの さばくだよ。", "Look, they're so excited!", "みて、みんな わくわく してる！"],
      ["OK! Everyone, we're in the Desert of the Sun!", "うん！ みんな、ここは たいようの さばくだよ！", "What a big voice! They all heard you.", "おおきな こえ！ みんなに きこえたよ。"],
    ]),
    T("Look up at the sky. There are no clouds at all! Ask me about the rain!", "そらを みて。くもが ぜんぜん ないよ！ あめの こと、きいて みて！", [
      ["How often does it rain here?", "ここでは どのくらい あめが ふるの？", "Hardly ever! Maybe two or three times a year.", "ほとんど ふらないの！ 1ねんに 2、3かい くらいかな。"],
      ["No clouds? How often does it rain here?", "くもが ないの？ ここでは どのくらい あめが ふるの？", "Hardly ever. Only two or three times a year!", "ほとんど ふらないの。1ねんに たった 2、3かい！"],
    ]),
    T("Now let's switch! You're Fen, and I'm a visitor. How often does it rain here?", "こんどは こうたい！ きみが フェンで、わたしが おきゃくさん。ここでは どのくらい あめが ふるの？", [
      ["Hardly ever. Maybe two or three times a year.", "ほとんど ふらないよ。1ねんに 2、3かい くらいかな。", "Only two or three times? Wow!", "たった 2、3かい？ わあ！"],
      ["It hardly ever rains here. Maybe two or three times a year.", "ここでは あめが ほとんど ふらないの。1ねんに 2、3かい くらいかな。", "Really? Then the plants must be very strong!", "ほんと？ じゃあ ここの しょくぶつは とても つよいんだね！"],
    ]),
    T("Then we need lots of water. What should we bring on our walk?", "それなら みずが たくさん いるね。さんぽに なにを もって いけば いい？", [
      ["Lots of water! It hardly ever rains here.", "みずを たくさん！ ここでは あめが ほとんど ふらないから。", "Good thinking! Water is the most important thing.", "いい かんがえ！ みずが いちばん だいじ だね。"],
      ["A hat and lots of water!", "ぼうしと、みずを たくさん！", "Yes! The sun is very strong here.", "そうだね！ ここの おひさまは とても つよいもん。"],
      ["Let's bring 〇〇.", "〇〇 を もって いこう。", "Good idea! Let's pack it.", "いい かんがえ！ にもつに いれよう。"],
    ]),
  ], ["Let's fill our bottles and explore the desert!", "すいとうに みずを いれて、さばくを たんけん しよう！"]),

  L(932, "birimo", [
    T("Let's pretend I'm Fen. Welcome to my desert camp! It's a really hot afternoon. Ask me about the heat!", "ぼくは フェンって ことに しよう。ぼくの さばくの キャンプへ ようこそ！ きょうの ひるは ほんとうに あついよ。あつさの こと、きいて みて！", [
      ["How hot is it?", "どのくらい あついの？", "It's over forty degrees! Let's stay in the shade.", "40ど いじょう だよ！ ひかげに いよう。"],
      ["I'm melting! How hot is it?", "とけちゃいそう！ どのくらい あついの？", "Ha ha! It's over forty degrees today!", "あはは！ きょうは 40ど いじょう だよ！"],
    ]),
    T("A new camper just arrived. She wants to know, too. How hot is it?", "あたらしい キャンプの なかまが きたよ。その こも しりたいって。どのくらい あついの？", [
      ["It's over forty degrees! Let's stay in the shade.", "40ど いじょう だよ！ ひかげに いよう。", "Good idea! The shade is much cooler.", "いい かんがえ！ ひかげは ずっと すずしいね。"],
      ["It's over forty degrees! Drink lots of water.", "40ど いじょう だよ！ みずを たくさん のんでね。", "Good advice! She's drinking some now.", "いい アドバイス！ いま のんでるよ。"],
    ]),
    T("Look, the sun is going down. Brr! Now I'm shivering. What do you notice?", "みて、ひが しずんで いくよ。ブルブル！ こんどは さむくて ふるえちゃう。なにに きが ついた？", [
      ["It's very hot during the day, but cold at night.", "ひるは とても あついけど、よるは さむいんだね。", "That's right! The desert is full of surprises.", "そのとおり！ さばくは びっくりする ことが いっぱい。"],
      ["Brr! It's very hot during the day, but cold at night.", "ブルブル！ ひるは とても あついけど、よるは さむいんだね。", "Yes! Let's put on our jackets.", "そう！ ジャケットを きよう。"],
      ["It's getting cold! I need a blanket.", "さむく なって きた！ もうふが ほしいな。", "Here's a warm blanket for you.", "はい、あたたかい もうふ だよ。"],
    ]),
    T("I know a secret about desert nights. Ask me a question!", "ぼく、さばくの よるの ひみつを しってるんだ。しつもん して みて！", [
      ["Why is it so cold at night?", "どうして よるは こんなに さむいの？", "Dry air can't hold the heat. So the heat goes away fast!", "かわいた くうきは ねつを ためられないの。だから ねつが すぐ にげちゃうんだ！"],
      ["Brr! Why is it so cold at night?", "ブルブル！ どうして よるは こんなに さむいの？", "Dry air can't hold the heat. And there are no clouds!", "かわいた くうきは ねつを ためられないの。それに くもも ないんだ！"],
    ]),
    T("Now let's switch! You're Fen, and I'm a camper. Why is it so cold at night?", "こんどは こうたい！ きみが フェンで、ぼくが キャンプの おきゃくさん。どうして よるは こんなに さむいの？", [
      ["Because the dry air doesn't keep the heat in.", "かわいた くうきは あつさを とじこめて おけないから だよ。", "Oh, I see! No wonder I'm shivering.", "なるほど！ だから こんなに ふるえちゃうんだね。"],
      ["Because the dry air doesn't keep the heat in. There are no clouds, either.", "かわいた くうきは あつさを とじこめて おけないから。くもも ないしね。", "No clouds? That's why we can see so many stars!", "くもが ないの？ だから ほしが こんなに みえるんだね！"],
    ]),
  ], ["Look at all those stars! Let's watch them under our blankets.", "ほしが いっぱい！ もうふに くるまって ながめよう。"]),

  L(933, "haru", [
    T("Let's pretend I'm the oasis guide. Welcome to the desert! Feel the ground under your feet. Ask me about it!", "ぼくは オアシスの ガイドって ことに しよう。さばくへ ようこそ！ あしの したの じめんを かんじて みて。じめんの こと、きいて みて！", [
      ["Is the desert all sand?", "さばくって ぜんぶ すななの？", "Good question! Look around and guess.", "いい しつもん！ まわりを みて、あてて みて。"],
      ["It's so hard! Is the desert all sand?", "すごく かたい！ さばくって ぜんぶ すななの？", "Hard, right? Look around and guess.", "かたいでしょ？ まわりを みて、あてて みて。"],
    ]),
    T("See all those rocks and small stones? So, is the desert all sand?", "いわや ちいさい いしが たくさん みえる？ じゃあ、さばくは ぜんぶ すな かな？", [
      ["No. Most of the Sahara is rock and gravel.", "ううん。サハラさばくは ほとんどが いわと じゃり なんだ。", "That's right! Gravel means lots of small stones.", "そのとおり！ じゃりは ちいさな いしが たくさん あつまった ものだよ。"],
      ["No! Most of the Sahara is rock and gravel, not sand.", "ううん！ サハラさばくは ほとんどが すなじゃ なくて、いわと じゃり なんだ。", "Right! Sand dunes are only one part.", "あたり！ すなの おかは ほんの いちぶ なんだ。"],
    ]),
    T("Look over there! Palm trees and a pond! Do you know what this place is?", "あそこを みて！ ヤシの きと いけ！ ここが どんな ばしょか しってる？", [
      ["Yes! It's an oasis. An oasis is a place where water comes out.", "うん！ オアシスだよ。オアシスは みずが わいて くる ばしょ なんだ。", "Great! You know a lot about the desert.", "すごい！ さばくの こと、よく しってるね。"],
      ["Yes! An oasis is a place where water comes out.", "うん！ オアシスは みずが わいて くる ばしょ だよ。", "That's right! Let's go and see it.", "そのとおり！ みに いこう。"],
    ]),
    T("But it hardly ever rains here. Ask me a question about the water!", "でも ここでは あめが ほとんど ふらないんだ。みずの こと、しつもん して！", [
      ["Where does the water come from?", "みずは どこから くるの？", "From deep under the ground. Every drop is a gift!", "じめんの ずっと したから だよ。1てき 1てきが おくりもの なんだ！"],
      ["Then where does the water come from?", "じゃあ、みずは どこから くるの？", "Good question! From under the ground.", "いい しつもん！ じめんの したから だよ。"],
    ]),
    T("Now let's switch! You're the guide, and I'm a visitor. Where does the water come from?", "こんどは こうたい！ きみが ガイドで、ぼくが おきゃくさん。みずは どこから くるの？", [
      ["It comes from under the ground.", "じめんの したから くるんだよ。", "Under the ground? Wow, every drop is a gift!", "じめんの した？ わあ、1てき 1てきが おくりもの だね！"],
      ["It comes from under the ground. Every drop is a gift!", "じめんの したから くるんだよ。1てき 1てきが おくりもの なの！", "A gift! Let's keep the water clean.", "おくりもの！ みずを きれいに しておこう。"],
    ]),
  ], ["Let's drink a little and keep the water clean!", "すこし のんで、みずを きれいに しておこうね！"]),

  L(934, "riko", [
    T("Let's pretend I'm Fen. Come into my tent! This dark green part of my map is the rainforest. Ask me about it!", "わたしは フェンって ことに しよう。テントに はいって！ わたしの ちずの この こい みどりの ところは ねったいうりん だよ。きいて みて！", [
      ["What's the weather like in the rainforest?", "ねったいうりんは どんな てんき なの？", "It's hot and rainy all year.", "1ねんじゅう あつくて、あめが おおいの。"],
      ["Wow, it's so big! What's the weather like in the rainforest?", "わあ、すごく ひろい！ ねったいうりんは どんな てんき なの？", "It's hot and rainy all year. Lots of animals live there!", "1ねんじゅう あつくて、あめが おおいの。どうぶつが たくさん すんで いるよ！"],
    ]),
    T("And the yellow part is the desert, like here. What do you notice about the map?", "それから きいろの ところは ここみたいな さばく。ちずを みて、なにに きが ついた？", [
      ["Some places are rainy all year.", "1ねんじゅう あめが おおい ところも あるんだね。", "Yes! And some places are dry all year.", "そう！ それに 1ねんじゅう かわいて いる ところも あるの。"],
      ["Some places are rainy all year, and some places are dry all year.", "1ねんじゅう あめが おおい ところも、1ねんじゅう かわいて いる ところも あるんだね。", "That's right! Like the rainforest and the desert.", "そのとおり！ ねったいうりんと さばく みたいにね。"],
    ]),
    T("Here comes a new visitor. Can you tell him about the weather in the rainforest?", "あたらしい おきゃくさんが きたよ。ねったいうりんの てんきを おしえて あげて くれる？", [
      ["Sure! It's hot and rainy all year.", "いいよ！ 1ねんじゅう あつくて、あめが おおいんだよ。", "Thanks! Now he wants to visit!", "ありがとう！ その ひと、いって みたく なったって！"],
      ["OK! It's hot and rainy all year. Bring an umbrella!", "うん！ 1ねんじゅう あつくて、あめが おおいんだよ。かさを もって いってね！", "Ha ha! Good advice!", "あはは！ いい アドバイス！"],
    ]),
    T("Now, where's Japan? Oh, here! It's light green. What's special about it?", "さて、にほんは どこ？ あっ、ここだ！ うすい みどり だね。にほんの とくべつな ところは なに？", [
      ["Some places have four seasons, like Japan.", "にほん みたいに、きせつが 4つ ある ところも あるんだよ。", "Yes! Spring, summer, fall, and winter.", "そう！ はる、なつ、あき、ふゆ。"],
      ["Some places have four seasons, like Japan. I love fall!", "にほん みたいに、きせつが 4つ ある ところも あるんだよ。あきが だいすき！", "Fall is nice! The leaves turn red.", "あきは いいよね！ はっぱが あかく なるし。"],
    ]),
    T("And the white part is cold all year. Brr! Which climate do you want to live in?", "それから しろい ところは 1ねんじゅう さむいの。ブルブル！ どの きこうの ところに すみたい？", [
      ["A place with four seasons, like Japan!", "にほん みたいに、きせつが 4つ ある ところ！", "Me too! Every season is different.", "わたしも！ きせつ ごとに ちがって たのしいよね。"],
      ["The rainforest! I like hot weather.", "ねったいうりん！ あつい てんきが すきなの。", "You'll see lots of colorful birds there!", "そこでは カラフルな とりが たくさん みられるよ！"],
      ["I like 〇〇 weather.", "〇〇 てんきが すき。", "Nice! Every climate has good points.", "いいね！ どの きこうにも いい ところが あるよ。"],
    ]),
  ], ["Every place has its own weather. Great map reading!", "どの ばしょにも その ばしょの てんきが あるんだね。ちずを よむのが じょうず！"]),

  L(935, "kiko", [
    T("Let's pretend I'm Fen. Welcome to Climate Report Day! Are you ready?", "わたしは フェンって ことに しよう。きこう レポートの はっぴょうの ひへ ようこそ！ じゅんびは いい？", [
      ["Yes! I'm ready!", "うん！ じゅんび できたよ！", "Wonderful! I'm all ears.", "すばらしい！ しっかり きくよ。"],
      ["Yes! I have two deserts to talk about.", "うん！ さばくを 2つ しょうかい するよ。", "Two deserts! I can't wait.", "さばくを 2つ！ たのしみ。"],
    ]),
    T("Tell me about your first desert! Where is it, and what's it like?", "1つめの さばくを おしえて！ どこに あって、どんな ところ？", [
      ["The Sahara is located in North Africa. It's hot and dry.", "サハラさばくは きたアフリカに あります。あつくて かわいて います。", "Hot and dry! That's like my home.", "あつくて かわいてる！ わたしの ふるさと みたい。"],
      ["My first desert is the Sahara. The Sahara is located in North Africa. It's hot and dry.", "1つめは サハラさばく です。サハラさばくは きたアフリカに あります。あつくて かわいて います。", "Great start! It's the largest hot desert.", "いい スタート！ いちばん おおきな あつい さばく だね。"],
    ]),
    T("Now your second desert! Is it hot, too?", "つぎは 2つめの さばく！ そこも あついの？", [
      ["No! Antarctica is the largest desert. It's cold and dry.", "ううん！ なんきょくは いちばん おおきな さばく です。さむくて かわいて います。", "A cold desert? That's so cool!", "さむい さばく？ すごく おもしろい！"],
      ["No, it isn't! Antarctica is the largest desert. It's cold and dry.", "ううん、あつくないよ！ なんきょくは いちばん おおきな さばく です。さむくて かわいて います。", "Antarctica is a desert? Wow!", "なんきょくが さばく なの？ わあ！"],
    ]),
    T("Great report! Now ask me about another desert!", "すてきな レポート！ こんどは べつの さばくの こと、わたしに きいて！", [
      ["Where is the Gobi Desert located?", "ゴビさばくは どこに あるの？", "It's in Asia, in Mongolia and China.", "アジアの、モンゴルと ちゅうごくに あるよ。"],
      ["I have a question. Where is the Gobi Desert located?", "しつもんが あるよ。ゴビさばくは どこに あるの？", "Good question! It's in Asia, in Mongolia and China.", "いい しつもん！ アジアの、モンゴルと ちゅうごくに あるの。"],
    ]),
    T("Let's check your memory! Where is the Gobi Desert located?", "おぼえて いるか たしかめよう！ ゴビさばくは どこに ある？", [
      ["It's located in Asia, in Mongolia and China.", "アジアの、モンゴルと ちゅうごくに あります。", "Perfect! You were listening carefully.", "ばっちり！ よく きいて いたね。"],
      ["It's located in Asia, in Mongolia and China. It has very cold winters.", "アジアの、モンゴルと ちゅうごくに あります。ふゆは とても さむいです。", "Cold winters in a desert? Amazing!", "さばくなのに ふゆが さむいの？ すごい！"],
    ]),
    T("Hey, the Sun Compass is getting warm! What do you see?", "ねえ、たいようの コンパスが あたたかく なって きたよ！ なにが みえる？", [
      ["Look! The first sun crystal is in!", "みて！ 1つめの たいようの クリスタルが はまった！", "Click! Your reports did it!", "カチッ！ きみの レポートの おかげだね！"],
      ["It's shining! The first sun crystal is in!", "ひかってる！ 1つめの たいようの クリスタルが はまった！", "Hooray! What wonderful reports!", "やったあ！ すてきな レポート だったね！"],
    ]),
  ], ["One crystal down, five to go!", "クリスタルは 1つめ。あと 5つ だよ！"]),

  L(936, "birimo", [
    T("Let's pretend I'm Humphrey, a camel in the caravan. Hop on my back! We've walked for hours. Ask me something!", "ぼくは キャラバンの ラクダ、ハンフリーって ことに しよう。せなかに のって！ もう なんじかんも あるいたよ。なにか きいて！", [
      ["Aren't you thirsty?", "のどは かわいて ないの？", "Not yet! Camels can go many days without water.", "まだ だいじょうぶ！ ラクダは みずを のまずに なんにちも すごせるんだ。"],
      ["You walked so far! Aren't you thirsty?", "すごく とおくまで あるいたね！ のどは かわいて ないの？", "Not yet. I can walk for days without a drink!", "まだ だいじょうぶ。ぼくは なにも のまなくても なんにちも あるけるんだ！"],
    ]),
    T("The other riders are surprised. Why am I not thirsty? Tell them!", "ほかの のって いる ひとたちが びっくり してるよ。どうして ぼくは のどが かわかないの？ おしえて あげて！", [
      ["Because camels can go many days without water.", "ラクダは みずを のまずに なんにちも すごせるから だよ。", "That's right! I'm a strong camel.", "そのとおり！ ぼくは つよい ラクダ なんだ。"],
      ["Because camels can go many days without water. Amazing!", "ラクダは みずを のまずに なんにちも すごせるから だよ。すごいよね！", "Ha ha! Thank you!", "あはは！ ありがとう！"],
    ]),
    T("Look at my big hump! What do you think is inside?", "ぼくの おおきな こぶを みて！ なかに なにが はいって いると おもう？", [
      ["I read about camels! Their humps store fat, not water.", "ラクダの ほんを よんだよ！ こぶに ためて いるのは、みずじゃ なくて しぼうなんだ。", "That's right! You read a good book.", "そのとおり！ いい ほんを よんだね。"],
      ["I know! Their humps store fat, not water.", "しってる！ こぶに ためて いるのは、みずじゃ なくて しぼうなんだよね。", "Yes! Many people think it's water. That's a common mistake!", "そう！ みずだと おもう ひとが おおいんだ。よく ある まちがい だよ！"],
    ]),
    T("Here's the oasis! I'm thirsty now. Ask me a question!", "オアシスに ついた！ こんどは のどが かわいたよ。しつもん して！", [
      ["How much water can a camel drink?", "ラクダは どのくらい みずを のめるの？", "Watch me and see! Gulp, gulp, gulp!", "みてて！ ゴクゴク ゴクゴク！"],
      ["How much water can you drink?", "ハンフリーは どのくらい みずを のめるの？", "Let's see! Gulp, gulp, gulp!", "みてて！ ゴクゴク ゴクゴク！"],
    ]),
    T("Ahh, I feel great now! How much did I drink, do you think?", "ああ、げんきが でた！ ぼく、どのくらい のんだと おもう？", [
      ["About 100 liters at one time!", "いちどに やく 100リットル！", "That's right! That's about half a bathtub!", "そのとおり！ おふろの はんぶん くらい だよ！"],
      ["I think about 100 liters at one time!", "いちどに やく 100リットル だと おもう！", "Good guess! That's about half a bathtub!", "いい よそう！ おふろの はんぶん くらい だよ！"],
    ]),
  ], ["Now I can walk for many more days. Let's go!", "これで また なんにちも あるけるよ。しゅっぱつ！"]),

  L(937, "haru", [
    T("Let's pretend I'm Fen. Shh! We're hiding behind the rocks. Look at my big ears! Ask me about them!", "ぼくは フェンって ことに しよう。しーっ！ いわの かげに かくれて いるよ。ぼくの おおきな みみを みて！ みみの こと、きいて みて！", [
      ["Why are your ears so big?", "どうして みみが そんなに おおきいの？", "So that I can stay cool! Big ears let the heat out.", "すずしく いられる ように だよ！ おおきな みみは ねつを にがすんだ。"],
      ["Wow, your ears are huge! Why are they so big?", "わあ、みみが すごく おおきい！ どうして そんなに おおきいの？", "To stay cool! Big ears let the heat out.", "すずしく いる ため！ おおきな みみは ねつを にがすんだ。"],
    ]),
    T("Can you explain my ears to the other kids?", "ほかの こたちに ぼくの みみの こと、せつめい して くれる？", [
      ["Sure! Desert foxes have big ears so that they can stay cool.", "いいよ！ さばくの キツネは、すずしく いられるように おおきな みみを もって いるんだよ。", "Perfect! They all understand now.", "ばっちり！ みんな わかったって。"],
      ["OK! Desert foxes have big ears so that they can stay cool. Their ears let heat out.", "うん！ さばくの キツネは、すずしく いられるように おおきな みみを もって いるんだよ。みみから ねつを にがすの。", "Great explaining! You sound like a scientist.", "せつめいが じょうず！ かがくしゃ みたい。"],
    ]),
    T("Now look at my feet. They're furry! Ask me about them!", "こんどは ぼくの あしを みて。けが ふさふさ でしょ！ あしの こと、きいて みて！", [
      ["Why do fennec foxes have furry feet?", "どうして フェネックの あしは ふさふさ なの？", "So that they can walk on hot sand. No burned toes!", "あつい すなの うえを あるける ように だよ。やけどしないんだ！"],
      ["So fluffy! Why do fennec foxes have furry feet?", "ふわふわ！ どうして フェネックの あしは ふさふさ なの？", "So that we can walk on hot sand!", "あつい すなの うえを あるける ように だよ！"],
    ]),
    T("Let's check! Why do fennec foxes have furry feet?", "たしかめよう！ どうして フェネックの あしは ふさふさ なの？", [
      ["I remember! So that they can walk on hot sand.", "おぼえてる！ あつい すなの うえを あるける ように だよ。", "That's right! You have a great memory.", "そのとおり！ よく おぼえて いるね。"],
      ["So that they can walk on hot sand. It's like wearing shoes!", "あつい すなの うえを あるける ように だよ。くつを はいて いる みたいだね！", "Ha ha! Yes, fluffy shoes!", "あはは！ そう、ふわふわの くつ！"],
    ]),
    T("One more secret! You never see me hunting in the afternoon. Why, do you think?", "もう 1つ ひみつ！ ひるに ぼくが かりを して いる ところは みないでしょ。どうしてだと おもう？", [
      ["I think they sleep in burrows during the day and hunt at night.", "ひるは すあなで ねて、よるに かりを するんだと おもう。", "That's right! It's much cooler at night.", "そのとおり！ よるは ずっと すずしいからね。"],
      ["Because they sleep in burrows during the day and hunt at night.", "ひるは すあなで ねて、よるに かりを するから だよ。", "Yes! My burrow is nice and cool.", "そう！ ぼくの すあなは すずしくて きもちいいんだ。"],
      ["I think it's too hot in the afternoon.", "ひるは あつすぎるんだと おもう。", "Right! So we sleep in burrows and hunt at night.", "あたり！ だから すあなで ねて、よるに かりを するんだ。"],
    ]),
  ], ["Every part of me helps me live in the desert!", "ぼくの からだは どこも、さばくで くらす ために やくに たって いるんだ！"]),

  L(938, "riko", [
    T("Let's pretend I'm the guide of the cactus garden. Welcome! Careful, the spines are sharp! Ask me something!", "わたしは サボテンの にわの ガイドって ことに しよう。ようこそ！ きを つけて、トゲが するどいよ！ なにか きいて！", [
      ["This cactus is so tall! Where are its leaves?", "この サボテン、すごく たかい！ はっぱは どこ？", "Good question! Look closely at the spines.", "いい しつもん！ トゲを よく みて。"],
      ["Where are its leaves?", "はっぱは どこに あるの？", "Look closely at the spines. They're a hint!", "トゲを よく みて。それが ヒント だよ！"],
    ]),
    T("So, what do you think the spines are?", "じゃあ、トゲは なんだと おもう？", [
      ["Its spines are special leaves!", "トゲは とくべつな はっぱ なんだ！", "That's right! They're leaves, but very sharp.", "そのとおり！ はっぱ だけど、とても するどいの。"],
      ["I think its spines are special leaves.", "トゲは とくべつな はっぱ だと おもう。", "Good guess! You're right.", "いい よそう！ あたり だよ。"],
    ]),
    T("Now ask me about the spines!", "こんどは トゲの こと、きいて みて！", [
      ["Why does a cactus have spines?", "どうして サボテンには トゲが あるの？", "They help a cactus lose less water. And they keep animals away!", "トゲの おかげで サボテンの みずが へりにくいの。それに どうぶつも ちかづけないんだよ！"],
      ["They're so sharp! Why does a cactus have spines?", "すごく するどい！ どうして サボテンには トゲが あるの？", "They save water and keep animals away. Ouch!", "みずを へらさないし、どうぶつも ちかづけないの。いたっ！"],
    ]),
    T("Now let's switch! You're the guide, and I'm a visitor. Ouch! I touched a spine! What are these spines for?", "こんどは こうたい！ きみが ガイドで、わたしが おきゃくさん。いたっ！ トゲを さわっちゃった！ この トゲは なんの ため？", [
      ["To lose less water and to keep animals away.", "みずを にがさない ためと、どうぶつを ちかづけない ため です。", "Oh! So they keep me away, too. Ha ha!", "そっか！ だから わたしも ちかづけないんだ。あはは！"],
      ["Are you OK? They're there to lose less water and to keep animals away.", "だいじょうぶ？ みずを にがさない ためと、どうぶつを ちかづけない ために あるんです。", "I'm OK! Now I know why.", "だいじょうぶ！ これで わけが わかったよ。"],
    ]),
    T("I have one more question. Why is the stem so thick?", "もう 1つ しつもん。どうして くきは こんなに ぶあついの？", [
      ["Because a cactus stores water in its thick stem.", "サボテンは ぶあつい くきに みずを ためて いるから です。", "I see! Like a water bottle with spines!", "なるほど！ トゲの ついた すいとう みたい！"],
      ["A cactus stores water in its thick stem. It's like a water bottle!", "サボテンは ぶあつい くきに みずを ためて いるんです。すいとう みたい でしょ！", "Ha ha! A water bottle with spines!", "あはは！ トゲの ついた すいとう だね！"],
    ]),
  ], ["Thank you for the great tour, guide!", "すてきな あんないを ありがとう、ガイドさん！"]),

  L(939, "kiko", [
    T("Let's pretend I'm Fen. Brr! The Sun Compass is showing snow and ice! Look at those penguins. How do they stay warm?", "わたしは フェンって ことに しよう。ブルブル！ たいようの コンパスに ゆきと こおりが うつってる！ あの ペンギンを みて。どうやって あたたかく して いるの？", [
      ["Penguins have thick feathers to keep warm.", "ペンギンは あたたかく いる ために、ぶあつい はねが あるんだよ。", "That's right! Their feathers are like a warm coat.", "そのとおり！ はねが あたたかい コート みたいなの。"],
      ["I know! Penguins have thick feathers to keep warm.", "しってる！ ペンギンは あたたかく いる ために、ぶあつい はねが あるんだよ。", "Yes! I want some feathers, too. Brr!", "そう！ わたしも はねが ほしいな。ブルブル！"],
    ]),
    T("Look! They're standing so close together. Why, do you think?", "みて！ くっついて ならんで いるよ。どうしてだと おもう？", [
      ["I think emperor penguins huddle together in order to keep warm.", "コウテイペンギンは あたたかく いる ために、みんなで よりそうんだと おもう。", "Yes! It's like a big group hug.", "そう！ みんなで ぎゅっと だきあって いる みたい。"],
      ["Because emperor penguins huddle together in order to keep warm.", "コウテイペンギンは あたたかく いる ために、みんなで よりそうから だよ。", "That's right! They take turns in the middle.", "そのとおり！ じゅんばんに まんなかに はいるの。"],
    ]),
    T("Now look at that white fox! Its ears are tiny. Ask me about it!", "こんどは あの しろい キツネを みて！ みみが ちいさいね。きいて みて！", [
      ["What about the Arctic fox?", "ホッキョクギツネは どう なの？", "It has small ears and thick fur to keep heat in.", "ねつを にがさない ように、ちいさな みみと ぶあつい けが あるの。"],
      ["Your ears are big. What about the Arctic fox?", "フェンの みみは おおきいね。ホッキョクギツネは どう なの？", "It has small ears to keep heat in. My big ears let heat out!", "ねつを にがさない ように、みみが ちいさいの。わたしの おおきな みみは ねつを にがすんだよ！"],
    ]),
    T("My friend can't see the picture. Can you tell her about the Arctic fox?", "わたしの ともだちには えが みえないの。ホッキョクギツネの こと、おしえて あげて くれる？", [
      ["Sure! It has small ears and thick fur to keep heat in.", "いいよ！ ねつを にがさない ように、ちいさな みみと ぶあつい けが あるんだよ。", "Thank you! Now she can imagine it.", "ありがとう！ これで どんな キツネか わかったって。"],
      ["OK! It has small ears and thick fur to keep heat in. Its ears are tiny!", "うん！ ねつを にがさない ように、ちいさな みみと ぶあつい けが あるんだよ。みみが すごく ちいさいの！", "Tiny ears! She's smiling.", "ちいさな みみ！ わらって いるよ。"],
    ]),
    T("Opposite homes, opposite ears! Which animal do you like best?", "はんたいの すみか、はんたいの みみ！ どの どうぶつが いちばん すき？", [
      ["I like penguins. They huddle together to keep warm!", "ペンギンが すき。みんなで よりそって あたたまるんだもん！", "Me too! They're so cute.", "わたしも！ すごく かわいいよね。"],
      ["I like the Arctic fox. Its thick fur looks so soft.", "ホッキョクギツネが すき。ぶあつい けが すごく やわらかそう。", "It does! I want to touch it.", "そうだね！ さわって みたいな。"],
      ["I like 〇〇 best.", "〇〇 が いちばん すき。", "Nice! Every animal has its own secrets.", "いいね！ どの どうぶつにも ひみつが あるよね。"],
    ]),
  ], ["Cold places and hot places both have amazing animals!", "さむい ところにも あつい ところにも、すごい どうぶつが いるね！"]),

  L(940, "birimo", [
    T("Welcome to the Adaptation Fair! Let's play an animal quiz. I'll go first! This animal has big ears so that it can stay cool. Ask me a question!", "どうぶつの くふう フェアへ ようこそ！ どうぶつ あてクイズを しよう。ぼくから いくね！ この どうぶつは すずしく いられる ように、おおきな みみを して いるよ。しつもん して！", [
      ["What animal is it?", "それは なんの どうぶつ？", "Here's another hint. It sleeps in a burrow during the day.", "もう 1つ ヒント。ひるは すあなで ねて いるよ。"],
      ["Big ears? What animal is it?", "おおきな みみ？ それは なんの どうぶつ？", "One more hint. It hunts at night.", "もう 1つ ヒント。よるに かりを するよ。"],
    ]),
    T("Can you guess the animal now?", "もう どうぶつが わかった？", [
      ["Yes! Is it a camel?", "うん！ ラクダ？", "Good try! But camels have small ears. It's a fennec fox, like Fen!", "おしい！ でも ラクダの みみは ちいさいんだ。フェンと おなじ フェネック だよ！"],
      ["Yes! Is it a fennec fox?", "うん！ フェネック？", "That's right! It's a fennec fox, like Fen!", "そのとおり！ フェンと おなじ フェネック だよ！"],
    ]),
    T("Now it's your turn. Give me a hint about your animal!", "こんどは きみの ばん。きみの どうぶつの ヒントを ちょうだい！", [
      ["This animal has wide feet so that it can walk on soft sand.", "この どうぶつは やわらかい すなの うえを あるける ように、ひろい あしを して います。", "Wide feet? I need one more hint!", "ひろい あし？ もう 1つ ヒントが ほしいな！"],
      ["Here's my hint! This animal has wide feet so that it can walk on soft sand.", "ヒントだよ！ この どうぶつは やわらかい すなの うえを あるける ように、ひろい あしを して います。", "Soft sand? Give me one more hint!", "やわらかい すな？ もう 1つ ヒントを ちょうだい！"],
    ]),
    T("Can you give me another hint?", "もう 1つ ヒントを くれる？", [
      ["Sure! Its hump stores fat, not water.", "いいよ！ こぶには みずじゃ なくて、しぼうが はいって います。", "A hump! I think I know!", "こぶ！ わかった きが する！"],
      ["OK! It can go many days without water.", "うん！ みずが なくても なんにちも すごせます。", "Many days? I think I know!", "なんにちも？ わかった きが する！"],
    ]),
    T("Is it a camel?", "ラクダ かな？", [
      ["Yes! It's a camel!", "うん！ ラクダ だよ！", "Hooray! I got it! What a wonderful poster!", "やったあ！ あたった！ すてきな ポスター だね！"],
      ["Yes, it is! You got it!", "うん、そうだよ！ あたり！", "Yay! Your hints were so good!", "わーい！ きみの ヒント、すごく よかったよ！"],
    ]),
    T("Wide feet and humps have a special name. Do you know it?", "ひろい あしや こぶには とくべつな よびかたが あるんだ。しってる？", [
      ["Yes! These special body parts are called adaptations.", "うん！ こういう とくべつな からだの ぶぶんは てきおう って いうんだよ。", "Adaptations! What a big word! Look, the second crystal is shining!", "てきおう！ むずかしい ことば！ みて、2つめの クリスタルが ひかってる！"],
      ["Yes! They're called adaptations.", "うん！ てきおう って いうんだよ。", "That's right! Look, the second sun crystal is shining!", "そのとおり！ みて、2つめの たいようの クリスタルが ひかってる！"],
    ]),
  ], ["What a fun quiz! Let's make another one next time!", "たのしい クイズ だったね！ また こんど べつの クイズを つくろう！"]),

  L(941, "haru", [
    T("Let's pretend I'm Fen. Here's my map of the desert camp. And here's a compass. Ask me something!", "ぼくは フェンって ことに しよう。これが さばくの キャンプの ちず。それから これが コンパス。なにか きいて！", [
      ["Which way is north?", "きたは どっち？", "Look at the compass needle!", "コンパスの はりを みて！"],
      ["Cool compass! Which way is north?", "かっこいい コンパス！ きたは どっち？", "Watch the needle. It's moving!", "はりを みてて。うごいてるよ！"],
    ]),
    T("So, which way is north? Look at the compass!", "じゃあ、きたは どっち？ コンパスを みて！", [
      ["The needle points north. It's this way!", "はりは きたを さすんだよ。こっちだ！", "That's right! And north is at the top of the map.", "そのとおり！ それに ちずでは きたが うえ なんだ。"],
      ["The needle points north. So north is over there!", "はりは きたを さすんだよ。だから きたは あっちだね！", "Yes! And on the map, north is at the top.", "そう！ それに ちずでは、きたが うえ なんだ。"],
    ]),
    T("Now find the oasis on the map. Where is it?", "こんどは ちずで オアシスを さがして。どこに ある？", [
      ["Here it is! The oasis is to the east of the camp.", "ここだ！ オアシスは キャンプの ひがしに あるよ。", "Great! You found it fast.", "すごい！ はやく みつけたね。"],
      ["It's right there. The oasis is to the east of the camp.", "そこだよ。オアシスは キャンプの ひがしに あるよ。", "Yes! Not too far from here.", "そう！ ここから あまり とおくないね。"],
    ]),
    T("East? That's where the sun comes up in the morning! Do you know where it goes down?", "ひがし？ あさ おひさまが のぼって くる ほうだ！ どこに しずむか しってる？", [
      ["Yes! The sun rises in the east and sets in the west.", "うん！ おひさまは ひがしから のぼって、にしに しずむんだよ。", "That's right! So the sun can be your compass, too.", "そのとおり！ だから おひさまも コンパスに なるんだ。"],
      ["I think in the west. The sun rises in the east and sets in the west.", "にしだと おもう。おひさまは ひがしから のぼって、にしに しずむんだよ。", "Yes! Now you can use the sun like a compass.", "そう！ これで おひさまを コンパスの ように つかえるね。"],
    ]),
    T("Now let's switch! You're Fen, and I'm lost. I want to go to the oasis. Which way should I go?", "こんどは こうたい！ きみが フェンで、ぼくは みちに まよった ひと。オアシスに いきたいんだ。どっちへ いけば いい？", [
      ["Go east! The oasis is to the east of the camp.", "ひがしへ いって！ オアシスは キャンプの ひがしに あるよ。", "East! I'll walk toward the sunrise. Thanks!", "ひがし！ ひのでの ほうへ あるくね。ありがとう！"],
      ["Walk toward the sunrise. The oasis is to the east of the camp.", "ひのでの ほうへ あるいて。オアシスは キャンプの ひがしに あるよ。", "Toward the sunrise! Thank you!", "ひのでの ほうへ！ ありがとう！"],
    ]),
  ], ["Now we can find our way with the needle and the sun!", "これで はりと おひさまで みちが わかるね！"]),

  L(942, "riko", [
    T("Let's pretend I'm Fen. Wow, my map covers the whole floor! Can you explain it to me?", "わたしは フェンって ことに しよう。わあ、わたしの ちず、ゆか いっぱいに ひろがってる！ わたしに せつめい して くれる？", [
      ["Sure! Look at the top. The mountains are located in the north.", "いいよ！ うえを みて。やまは きたに あるんだよ。", "In the north! They look so tall.", "きたに あるんだ！ すごく たかそう。"],
      ["Sure! The mountains are located in the north.", "いいよ！ やまは きたに あるんだよ。", "Great! The mountains are at the top.", "いいね！ やまは うえの ほう だね。"],
    ]),
    T("I hid the river on my map. Ask me where it is!", "ちずの どこかに かわを かくしたの。どこに あるか きいて みて！", [
      ["Where is the river?", "かわは どこ？", "It's in the eastern part of the country. Look, there!", "くにの ひがしの ほうに あるの。ほら、そこ！"],
      ["OK! Where is the river?", "わかった！ かわは どこ？", "Look here! It's in the eastern part of the country.", "ここを みて！ くにの ひがしの ほうに あるよ。"],
    ]),
    T("Let's check! Now you tell me. Where is the river?", "たしかめよう！ こんどは きみが おしえて。かわは どこ？", [
      ["It's located in the eastern part of the country.", "くにの ひがしの ほうに あるよ。", "That's right! I see it now.", "そのとおり！ いま みえたよ。"],
      ["It's located in the eastern part of the country. It's long and blue!", "くにの ひがしの ほうに あるよ。ながくて あおいの！", "Long and blue! I see it.", "ながくて あおい！ みえたよ。"],
    ]),
    T("What about these yellow waves? Are they sand dunes?", "この きいろい なみみたいな ものは なに？ すなの おか かな？", [
      ["Yes! The biggest sand dunes are in the southwest.", "うん！ いちばん おおきな すなの おかは なんせいに あるんだよ。", "The southwest! They look like waves.", "なんせい！ なみ みたい だね。"],
      ["Yes, they are! The biggest sand dunes are in the southwest.", "うん、そうだよ！ いちばん おおきな すなの おかは なんせいに あるんだよ。", "Wow! Let's slide down them someday!", "わあ！ いつか すべりおりて みよう！"],
    ]),
    T("Great map reading! Wait, do we say west-south or southwest?", "ちずを よむのが じょうず！ まって、「ウエストサウス」と「サウスウエスト」、どっちで いうんだっけ？", [
      ["We say southwest, not west-south!", "サウスウエスト って いうんだよ。ウエストサウス じゃ ないよ！", "That's right! Southwest, southeast, northwest, northeast.", "そのとおり！ なんせい、なんとう、ほくせい、ほくとう。"],
      ["Southwest! The dunes are in the southwest.", "サウスウエスト！ すなの おかは なんせいに あるの。", "Yes! You remembered.", "そう！ よく おぼえて いたね。"],
    ]),
  ], ["Now I can explain my map to everyone. Thanks!", "これで みんなに ちずを せつめい できるよ。ありがとう！"]),

  L(943, "kiko", [
    T("Let's pretend I'm Fen. Spin, spin, stop! These big pieces of land are continents. How many are there?", "わたしは フェンって ことに しよう。くるくる、ストップ！ この おおきな りくの かたまりが たいりく だよ。いくつ ある？", [
      ["Let me count. There are seven continents.", "かぞえて みるね。たいりくは 7つ あるよ。", "That's right! Seven!", "そのとおり！ 7つ！"],
      ["There are seven continents!", "たいりくは 7つ あるよ！", "Yes! You counted fast.", "そう！ かぞえるのが はやいね。"],
    ]),
    T("Which continent is the biggest, do you think?", "いちばん おおきい たいりくは どれだと おもう？", [
      ["Asia is the largest continent.", "アジアが いちばん おおきい たいりく だよ。", "That's right! And Japan is in Asia.", "そのとおり！ それに にほんは アジアに あるの。"],
      ["I think Asia is the largest continent.", "アジアが いちばん おおきい たいりく だと おもう。", "Yes! Japan is right here, in East Asia.", "そう！ にほんは ここ、ひがしアジアに あるよ。"],
    ]),
    T("Look at all the blue parts! Ask me about them!", "あおい ところを ぜんぶ みて！ きいて みて！", [
      ["How many oceans are there?", "おおきな うみは いくつ あるの？", "There are five. The Pacific is the largest.", "5つ あるの。たいへいようが いちばん おおきいよ。"],
      ["So much water! How many oceans are there?", "みずが いっぱい！ おおきな うみは いくつ あるの？", "There are five! The Pacific is the biggest one.", "5つ だよ！ たいへいようが いちばん おおきいの。"],
    ]),
    T("Quiz time! How many oceans are there?", "クイズ だよ！ おおきな うみは いくつ ある？", [
      ["There are five. The Pacific is the largest.", "5つ あるよ。たいへいようが いちばん おおきいの。", "Correct! You were listening.", "せいかい！ よく きいて いたね。"],
      ["There are five. The Pacific is the largest. It's bigger than all the land!", "5つ あるよ。たいへいようが いちばん おおきいの。りくを ぜんぶ あわせた より おおきいんだよ！", "Bigger than all the land? Wow!", "りくを ぜんぶ あわせた より おおきいの？ わあ！"],
    ]),
    T("Now you spin the globe! Spin, spin, stop! Where did it stop?", "こんどは きみが ちきゅうぎを まわして！ くるくる、ストップ！ どこで とまった？", [
      ["It stopped in Africa!", "アフリカで とまった！", "Africa! The Sahara is there.", "アフリカ！ サハラさばくが あるね。"],
      ["It stopped in the Pacific Ocean!", "たいへいようで とまった！", "Splash! Lots of water there!", "ザブーン！ みずが いっぱい！"],
      ["It stopped in 〇〇!", "〇〇 で とまった！", "Great! Let's learn about that place.", "いいね！ その ばしょの こと、しらべよう。"],
    ]),
  ], ["Seven continents and five oceans. What a big world!", "たいりくが 7つと、おおきな うみが 5つ。せかいって ひろいね！"]),

  L(944, "birimo", [
    T("Let's pretend I'm Fen. Ding, ding! Welcome to my quiz show! First, a warm-up. Ask me about any country!", "ぼくは フェンって ことに しよう。ピンポーン！ ぼくの クイズショーへ ようこそ！ まずは れんしゅう もんだい。どこの くにの ことでも きいて！", [
      ["Where is Egypt?", "エジプトは どこ？", "It's in Africa. The Nile flows through it.", "アフリカに あるよ。ナイルがわが ながれて いるんだ。"],
      ["I have a question. Where is Egypt?", "しつもんが あるよ。エジプトは どこ？", "Good question! It's in Africa. The Nile flows through it.", "いい しつもん！ アフリカに あるよ。ナイルがわが ながれて いるんだ。"],
    ]),
    T("Now tell the audience! Where is Egypt?", "こんどは おきゃくさんに おしえて！ エジプトは どこ？", [
      ["It's in Africa. The Nile flows through it.", "アフリカに あるよ。ナイルがわが ながれて いるの。", "Correct! Everyone is clapping.", "せいかい！ みんな はくしゅ してるよ。"],
      ["It's in Africa. The Nile flows through it. It has pyramids, too!", "アフリカに あるよ。ナイルがわが ながれて いるの。ピラミッドも あるよ！", "Pyramids! Great extra fact!", "ピラミッド！ すてきな おまけの じょうほう！"],
    ]),
    T("Quiz one! It's the largest country on its continent. Ask me a question!", "だい 1もん！ その たいりくで いちばん おおきな くに だよ。しつもん して！", [
      ["Is it in Africa?", "アフリカに あるの？", "No, it isn't. It's in South America.", "ちがうよ。みなみアメリカに あるんだ。"],
      ["Is it in Asia?", "アジアに あるの？", "No, it isn't. It's in South America.", "ちがうよ。みなみアメリカに あるんだ。"],
    ]),
    T("Can you guess the country?", "どこの くにか わかる？", [
      ["Yes! Is it Brazil?", "うん！ ブラジル？", "Ding, ding! That's right!", "ピンポーン！ せいかい！"],
      ["Of course! Is it Brazil?", "もちろん！ ブラジル？", "Correct! You're so quick!", "せいかい！ すごく はやいね！"],
    ]),
    T("Now let's switch! You're the host. Give me a hint about Brazil. I'll pretend I don't know!", "こんどは こうたい！ きみが しかいしゃ。ブラジルの ヒントを ちょうだい。ぼくは しらない ふりを するね！", [
      ["It's a country in South America.", "みなみアメリカに ある くに です。", "South America? Is it Brazil?", "みなみアメリカ？ ブラジル かな？"],
      ["Here's a hint! It's a country in South America.", "ヒント です！ みなみアメリカに ある くに です。", "I think I know! Is it Brazil?", "わかった きが する！ ブラジル かな？"],
    ]),
    T("Am I right?", "あってる？", [
      ["Yes! It has the Amazon rainforest.", "うん！ アマゾンの ねったいうりんが あるんだよ。", "Ding, ding! I got a point!", "ピンポーン！ 1てん もらった！"],
      ["That's right! It has the Amazon rainforest.", "あたり！ アマゾンの ねったいうりんが あるんだよ。", "Hooray! Thank you, host!", "やったあ！ ありがとう、しかいしゃさん！"],
    ]),
  ], ["What a great quiz! You know so much about the world!", "すてきな クイズ だったね！ せかいの こと、よく しってるね！"]),

  L(945, "haru", [
    T("Let's pretend I'm Fen. Here's the treasure map. We're at the three palm trees. Ask me about the map!", "ぼくは フェンって ことに しよう。これが たからの ちず。いま 3ぼんの ヤシの きの ところに いるよ。ちずの こと、きいて みて！", [
      ["Where is the well?", "いどは どこ？", "Look! It's north of the big red rock. You be my guide!", "みて！ おおきな あかい いわの きたに あるよ。きみが あんない してね！"],
      ["Wow, a treasure map! Where is the well?", "わあ、たからの ちず！ いどは どこ？", "Here, north of the big red rock. Lead the way!", "ここ、おおきな あかい いわの きた だよ。あんない してね！"],
    ]),
    T("Which way do we go first?", "まず どっちへ いく？", [
      ["Walk westward until you reach a big red rock.", "おおきな あかい いわに つくまで、にしへ あるいて。", "West! Let's go!", "にし！ いこう！"],
      ["Go west until you reach a big red rock.", "おおきな あかい いわに つくまで、にしへ いって。", "OK! I'll follow you.", "わかった！ ついて いくね。"],
    ]),
    T("There it is! It looks like a sleeping camel! What now?", "あった！ ねて いる ラクダ みたい！ つぎは どう する？", [
      ["Turn north at the big red rock.", "おおきな あかい いわで きたへ まがって。", "North! Got it.", "きた！ わかった。"],
      ["Turn north at the big red rock. Then keep walking!", "おおきな あかい いわで きたへ まがって。それから まっすぐ あるいて！", "OK! Turning north now.", "わかった！ いま きたへ まがるよ。"],
    ]),
    T("How far do I walk?", "どのくらい あるけば いい？", [
      ["Go north for two kilometers. You'll see the well.", "きたへ 2キロメートル すすんで。いどが みえるよ。", "Two kilometers! That's a long walk.", "2キロメートル！ ながい みちのり だね。"],
      ["Go north for two kilometers. You'll see the well. It's near two small hills.", "きたへ 2キロメートル すすんで。いどが みえるよ。2つの ちいさな おかの ちかくだよ。", "Two small hills! I'll look for them.", "2つの ちいさな おか！ さがして みるね。"],
    ]),
    T("I see two small hills, but no well. Where is the well?", "ちいさな おかが 2つ みえるけど、いどが ない。いどは どこ？", [
      ["It's right here, between the hills!", "ここだよ、おかと おかの あいだ！", "Between the hills! There it is!", "おかの あいだ！ あった！"],
      ["It's two kilometers to the north of the big red rock. Look between the hills!", "おおきな あかい いわから きたへ 2キロメートルの ところ だよ。おかの あいだを みて！", "Between the hills! I found it!", "おかの あいだ！ みつけた！"],
    ]),
    T("Look! The compass is shining! What do you see?", "みて！ コンパスが ひかってる！ なにが みえる？", [
      ["The third sun crystal is shining!", "3つめの たいようの クリスタルが ひかってる！", "Hooray! Great guiding!", "やったあ！ あんないが じょうず！"],
      ["Wow! The third sun crystal is in the compass!", "わあ！ 3つめの たいようの クリスタルが コンパスに はまった！", "We found it together!", "いっしょに みつけたね！"],
    ]),
  ], ["Thank you for guiding me. You read maps so well!", "あんない して くれて ありがとう。ちずを よむのが すごく じょうずだね！"]),

  L(946, "riko", [
    T("Let's pretend I'm Dr. Mira, a desert weather scientist. Welcome to my weather station! I love graphs. What does this one show?", "わたしは さばくの てんきを しらべる かがくしゃ、ミラはかせって ことに しよう。わたしの かんそくじょへ ようこそ！ わたし、グラフが だいすきなの。この グラフは なにを あらわして いる？", [
      ["The graph shows the temperature in July.", "この グラフは 7がつの きおんを あらわして います。", "That's right! July is very hot here.", "そのとおり！ ここの 7がつは とても あついの。"],
      ["It says July. The graph shows the temperature in July.", "7がつって かいて ある。この グラフは 7がつの きおんを あらわして います。", "Good reading! You found the title.", "よく よめたね！ だいめいを みつけたね。"],
    ]),
    T("Now find the line on the graph. What do you see?", "こんどは グラフの せんを さがして。なにが みえる？", [
      ["Look at the red line. It goes up and down like sand dunes.", "あかい せんを みて。すなの おか みたいに あがったり さがったり してる。", "Ha ha! Yes, just like sand dunes!", "あはは！ ほんとうに すなの おか みたい！"],
      ["Look at the red line. It goes up and down like sand dunes. So fun!", "あかい せんを みて。すなの おか みたいに あがったり さがったり してる。おもしろい！", "Graphs are fun, right?", "グラフって おもしろい でしょ？"],
    ]),
    T("Ask me a question about the graph!", "グラフの こと、しつもん して！", [
      ["What was the highest temperature?", "いちばん たかい きおんは なんど だったの？", "It was forty-six degrees! Even the lizards stayed in the shade.", "46ど だったの！ トカゲも ひかげに いたのよ。"],
      ["What was the highest temperature in July?", "7がつで いちばん たかい きおんは なんど だったの？", "Forty-six degrees! Even the lizards stayed in the shade.", "46ど！ トカゲも ひかげに いたのよ。"],
    ]),
    T("Your friend just came in. Can you tell her the highest temperature?", "きみの ともだちが はいって きたよ。いちばん たかい きおんを おしえて あげて くれる？", [
      ["Sure! It was forty-six degrees.", "いいよ！ 46ど だったんだよ。", "Wow, she's so surprised!", "わあ、すごく びっくり してる！"],
      ["OK! It was forty-six degrees. Even the lizards stayed in the shade!", "うん！ 46ど だったんだよ。トカゲも ひかげに いたんだって！", "Ha ha! She loves that part.", "あはは！ その はなし、きにいった みたい。"],
    ]),
    T("What do you think about the hot weather here?", "ここの あつい てんきを どう おもう？", [
      ["I think it's too hot for me!", "わたしには あつすぎると おもう！", "Ha ha! Drink lots of water.", "あはは！ みずを たくさん のんでね。"],
      ["I think the lizards are smart to stay in the shade!", "ひかげに いる トカゲは かしこいと おもう！", "Ha ha! They know how to stay cool.", "あはは！ すずしく いる ほうほうを しって いるのね。"],
      ["I think 〇〇.", "〇〇 だと おもう。", "Thanks for sharing your idea!", "かんがえを おしえて くれて ありがとう！"],
    ]),
  ], ["Thank you for reading my graph, young scientist!", "わたしの グラフを よんで くれて ありがとう、わかい かがくしゃさん！"]),

  L(947, "kiko", [
    T("Let's pretend I'm Dr. Mira. Welcome to Sunrise Desert Park! Look at this bar graph. The bars get taller and taller. What does that mean?", "わたしは ミラはかせって ことに しよう。サンライズ さばく こうえんへ ようこそ！ この ぼうグラフを みて。ぼうが どんどん たかく なって いるね。どういう ことかな？", [
      ["The number of visitors increased.", "おとずれた ひとの かずが ふえたんだね。", "That's right! More and more people came.", "そのとおり！ どんどん ふえて いったの。"],
      ["I think the number of visitors increased.", "おとずれた ひとの かずが ふえたんだと おもう。", "Yes! The park is getting popular.", "そう！ こうえんの にんきが でて きたの。"],
    ]),
    T("But look at this bar. It's shorter. Ask me about it!", "でも この ぼうを みて。みじかいでしょ。きいて みて！", [
      ["Did it go up or down?", "ふえたの？ へったの？", "It went down. It decreased a little in the stormy year.", "へったの。あらしの おおい としに すこし へったのよ。"],
      ["It's shorter! Did it go up or down?", "みじかい！ ふえたの？ へったの？", "Down! It decreased a little in the stormy year.", "へったの！ あらしの おおい としに すこし へったのよ。"],
    ]),
    T("Here comes a reporter with the same question. Did it go up or down?", "きしゃさんが おなじ しつもんを しに きたよ。ふえたの？ へったの？", [
      ["It went down. It decreased a little in the stormy year.", "へったよ。あらしの おおい としに すこし へったんだ。", "A stormy year! That makes sense.", "あらしの とし！ なるほど。"],
      ["Down. It decreased a little in the stormy year.", "へったよ。あらしの おおい としに すこし へったの。", "Oh! People stayed home because of the storms.", "そっか！ あらしで みんな いえに いたのね。"],
    ]),
    T("Now look at the camels. Every bar is about fifty. What can you say?", "こんどは ラクダを みて。どの ぼうも だいたい 50。なんて いえる？", [
      ["The number of camels stayed the same.", "ラクダの かずは かわらなかったんだね。", "That's right! About fifty every year.", "そのとおり！ まいとし だいたい 50とう。"],
      ["The number of camels stayed the same. About fifty every year!", "ラクダの かずは かわらなかったんだね。まいとし だいたい 50とう！", "Yes! The camels like it here.", "そう！ ラクダたちは ここが すきなのね。"],
    ]),
    T("Now you can talk about almost any graph! What graph do you want to make?", "これで たいていの グラフの はなしが できるね！ どんな グラフを つくって みたい？", [
      ["A graph about my favorite foods!", "すきな たべものの グラフ！", "Yum! That sounds fun.", "おいしそう！ たのしそうだね。"],
      ["A graph about the weather in my town!", "わたしの まちの てんきの グラフ！", "Great idea! You can be a scientist, too.", "いい かんがえ！ きみも かがくしゃに なれるね。"],
      ["I want to make a graph about 〇〇.", "〇〇 の グラフを つくりたいな。", "Wonderful! I can't wait to see it.", "すてき！ みるのが たのしみ。"],
    ]),
  ], ["Increased, decreased, and stayed the same. You're a graph expert now!", "ふえた、へった、かわらない。もう グラフの はかせ だね！"]),

  L(948, "birimo", [
    T("Let's pretend I'm Dr. Mira. Here's my animal table. Goats, sixty. Camels, forty. Horses, twenty. What can you see?", "わたしは ミラはかせって ことに しよう。これが どうぶつの ひょう だよ。ヤギ 60、ラクダ 40、ウマ 20。なにが わかる？", [
      ["There are twice as many camels as horses.", "ラクダは ウマの 2ばい いるね。", "That's right! Forty is two times twenty.", "そのとおり！ 40は 20の 2ばい だね。"],
      ["Forty is two times twenty. There are twice as many camels as horses.", "40は 20の 2ばい。ラクダは ウマの 2ばい いるね。", "Great math!", "けいさんが じょうず！"],
    ]),
    T("And how many animals are there in all?", "それで、どうぶつは ぜんぶで なんとう いる？", [
      ["One hundred twenty! Half of the animals are goats.", "120とう！ どうぶつの はんぶんが ヤギ だね。", "Yes! Sixty goats out of one hundred twenty.", "そう！ 120とうの うち 60とうが ヤギ。"],
      ["There are one hundred twenty. Half of the animals are goats.", "120とう いるよ。どうぶつの はんぶんが ヤギ だね。", "Perfect! You're so fast.", "ばっちり！ すごく はやいね。"],
    ]),
    T("Some of the camels are babies. Ask me about them!", "ラクダの なかには あかちゃんも いるの。きいて みて！", [
      ["How many of the camels are babies?", "ラクダの うち、あかちゃんは どのくらい？", "Ten of them! That's one quarter of all the camels.", "10とうよ！ ラクダ ぜんぶの 4ぶんの 1ね。"],
      ["Baby camels! How many of the camels are babies?", "ラクダの あかちゃん！ ラクダの うち、あかちゃんは どのくらい？", "One quarter of them! Ten cute babies.", "4ぶんの 1！ かわいい あかちゃんが 10とう。"],
    ]),
    T("Let's check! How many of the camels are babies?", "たしかめよう！ ラクダの うち、あかちゃんは どのくらい？", [
      ["One quarter of them.", "4ぶんの 1 だよ。", "Yes! Ten little camels.", "そう！ ちいさな ラクダが 10とう。"],
      ["One quarter of them. That's ten baby camels!", "4ぶんの 1 だよ。ラクダの あかちゃんが 10とう！", "Right! So cute!", "あたり！ かわいいね！"],
    ]),
    T("What else can you find in my table?", "ひょうから ほかに なにが わかる？", [
      ["There are three times as many goats as horses!", "ヤギは ウマの 3ばい いる！", "That's right! Sixty is three times twenty.", "そのとおり！ 60は 20の 3ばい だね。"],
      ["There are more goats than camels!", "ヤギは ラクダより おおいね！", "Yes! Twenty more goats.", "そう！ ヤギの ほうが 20とう おおいの。"],
    ]),
  ], ["Twice as many, half, and one quarter. You're great with numbers!", "2ばい、はんぶん、4ぶんの 1。かずが とくい だね！"]),

  L(949, "haru", [
    T("Let's pretend I'm Dr. Mira. Look at this pie chart! The whole circle is all the land on Earth. Ask me about it!", "わたしは ミラはかせって ことに しよう。この えんグラフを みて！ まる ぜんたいが ちきゅうの りくち ぜんぶ なの。きいて みて！", [
      ["What does the yellow part show?", "きいろい ところは なにを あらわして いるの？", "Good question! Read the label and see.", "いい しつもん！ ラベルを よんで みて。"],
      ["It looks like a pizza! What does the yellow part show?", "ピザ みたい！ きいろい ところは なにを あらわして いるの？", "Ha ha! Read the label and see.", "あはは！ ラベルを よんで みて。"],
    ]),
    T("Here's the label. What does the yellow part show?", "これが ラベルよ。きいろい ところは なにを あらわして いる？", [
      ["It shows the deserts.", "さばくを あらわして いるよ。", "That's right!", "そのとおり！"],
      ["It shows the deserts. Look, it's a big part!", "さばくを あらわして いるよ。みて、おおきい ぶぶん だね！", "Yes! A big part of the land.", "そう！ りくちの おおきな ぶぶん なの。"],
    ]),
    T("How big is the yellow part? Read the number!", "きいろい ところは どのくらい？ すうじを よんで！", [
      ["About thirty percent of the land is desert.", "りくちの やく 30パーセントが さばく です。", "That's right! That's almost one third!", "そのとおり！ ほぼ 3ぶんの 1 ね！"],
      ["Wow! About thirty percent of the land is desert.", "わあ！ りくちの やく 30パーセントが さばく です。", "Yes! There are deserts all over the world.", "そう！ さばくは せかいじゅうに あるの。"],
    ]),
    T("Now look at this blue circle. The blue part shows water. Can you read the number?", "こんどは この あおい えんグラフを みて。あおい ところは みずよ。すうじを よめる？", [
      ["Sure! About seventy percent of Earth's surface is water.", "いいよ！ ちきゅうの ひょうめんの やく 70パーセントが みず です。", "That's right! So much water!", "そのとおり！ みずが いっぱい！"],
      ["Yes! About seventy percent of Earth's surface is water. That's a lot!", "うん！ ちきゅうの ひょうめんの やく 70パーセントが みず です。すごく おおいね！", "It is! Earth is a blue planet.", "そうね！ ちきゅうは あおい ほし なの。"],
    ]),
    T("But only about three percent of Earth's water is fresh water. What do you think?", "でも ちきゅうの みずの うち、まみずは やく 3パーセント だけ なの。どう おもう？", [
      ["We should never waste it!", "ぜったいに むだに しちゃ いけないね！", "That's right! Every drop counts.", "そのとおり！ 1てき 1てきが たいせつ なの。"],
      ["Only three percent? That's so little!", "たった 3パーセント？ すごく すくないね！", "Yes! So let's take care of it.", "そう！ だから たいせつに しようね。"],
      ["I think 〇〇.", "〇〇 だと おもう。", "Thanks for sharing your idea!", "かんがえを おしえて くれて ありがとう！"],
    ]),
  ], ["Let's never waste fresh water. Great chart reading!", "まみずを むだに しないようにね。グラフを よむのが じょうず！"]),

  L(950, "riko", [
    T("Let's pretend I'm Dr. Mira. Welcome to Graph Presentation Day! Are you ready?", "わたしは ミラはかせって ことに しよう。グラフの はっぴょうかいへ ようこそ！ じゅんびは いい？", [
      ["Yes! I'm ready!", "うん！ じゅんび できたよ！", "Wonderful! Go ahead.", "すばらしい！ どうぞ。"],
      ["Yes! I made a rain graph.", "うん！ あめの グラフを つくったよ。", "A rain graph! I can't wait.", "あめの グラフ！ たのしみ。"],
    ]),
    T("Start whenever you're ready!", "じゅんびが できたら はじめてね！", [
      ["This graph shows the rain in our desert town. As you can see, it hardly ever rains in summer.", "この グラフは わたしたちの さばくの まちの あめを あらわして います。みて わかる ように、なつは あめが ほとんど ふりません。", "Very clear! Summer is so dry here.", "とても わかりやすい！ ここの なつは すごく かわいて いるのね。"],
      ["Hello, everyone! This graph shows the rain in our desert town.", "みなさん、こんにちは！ この グラフは わたしたちの さばくの まちの あめを あらわして います。", "Great start!", "いい スタート！"],
    ]),
    T("I have a question. What does each bar show?", "しつもんが あります。それぞれの ぼうは なにを あらわして いるの？", [
      ["Each bar shows one month.", "ぼう 1ぽんが 1かげつ です。", "Oh, I see! Twelve bars, twelve months.", "なるほど！ ぼうが 12ほんで、12かげつ ね。"],
      ["Each bar shows one month. There are twelve bars.", "ぼう 1ぽんが 1かげつ です。ぼうは 12ほん あります。", "Twelve months! Thank you.", "12かげつ！ ありがとう。"],
    ]),
    T("Which bar is the tallest?", "いちばん たかい ぼうは どれ？", [
      ["The tallest bar is January.", "いちばん たかい ぼうは 1がつ です。", "January! So it rains in winter.", "1がつ！ じゃあ ふゆに あめが ふるのね。"],
      ["The tallest bar is January. It rains the most in winter.", "いちばん たかい ぼうは 1がつ です。ふゆに いちばん あめが ふります。", "Interesting! Winter is the rainy season here.", "おもしろい！ ここでは ふゆが あめの きせつ なのね。"],
    ]),
    T("Your presentation is almost finished. How do you want to end it?", "はっぴょうは もうすぐ おわりね。さいごは どう しめくくる？", [
      ["Thank you for listening. Do you have any questions?", "きいて くれて ありがとう ございました。なにか しつもんは ありますか？", "No more questions. What a great ending!", "もう しつもんは ないわ。すてきな しめくくり！"],
      ["That's all. Thank you for listening. Do you have any questions?", "いじょう です。きいて くれて ありがとう ございました。なにか しつもんは ありますか？", "No questions. Just a big clap!", "しつもんは なくて、おおきな はくしゅ！"],
    ]),
    T("Look! The Sun Compass is glowing! What happened?", "みて！ たいようの コンパスが ひかってる！ なにが おきたの？", [
      ["The fourth sun crystal is in!", "4つめの たいようの クリスタルが はまった！", "Hooray! Your presentation did it!", "やったあ！ きみの はっぴょうの おかげね！"],
      ["Wow! The fourth sun crystal is shining!", "わあ！ 4つめの たいようの クリスタルが ひかってる！", "Wonderful! It's so bright!", "すばらしい！ すごく あかるい！"],
    ]),
  ], ["What a wonderful presentation, young scientist!", "すばらしい はっぴょう だったわ、わかい かがくしゃさん！"]),

  L(951, "kiko", [
    T("Let's pretend I'm Fen. This is the old well in Palm Village. Look at the long line of people with buckets! What do you think?", "わたしは フェンって ことに しよう。これが パームむらの ふるい いど だよ。バケツを もった ひとの ながい れつを みて！ どう おもう？", [
      ["Wow! Water is precious in the desert.", "わあ！ さばくでは みずが とても たいせつ なんだね。", "That's right! Every drop counts here.", "そのとおり！ ここでは 1てき 1てきが たいせつ なの。"],
      ["So many buckets! Water is precious in the desert.", "バケツが いっぱい！ さばくでは みずが とても たいせつ なんだね。", "Yes! People walk a long way for it.", "そう！ みんな とおくから あるいて くるの。"],
    ]),
    T("Ask me a question about the water!", "みずの こと、しつもん して！", [
      ["Why is water so precious?", "どうして みずは そんなに たいせつ なの？", "Good question! It hardly ever rains here. The water comes from deep under the ground.", "いい しつもん！ ここでは あめが ほとんど ふらないの。みずは じめんの ずっと ふかい ところから くるの。"],
      ["Why is water so precious here?", "どうして ここでは みずが そんなに たいせつ なの？", "Because there's very little of it. It comes from deep under the ground.", "ほんの すこししか ないから。じめんの ずっと ふかい ところから くるの。"],
    ]),
    T("Now let's switch! You're Fen, and I'm a thirsty traveler. Why is water so precious?", "こんどは こうたい！ きみが フェンで、わたしは のどが かわいた たびびと。どうして みずは そんなに たいせつ なの？", [
      ["Because it hardly ever rains here.", "ここでは あめが ほとんど ふらないから だよ。", "Oh, I see! No rain, no water.", "なるほど！ あめが なければ みずも ないのね。"],
      ["Because it hardly ever rains here. The water comes from deep under the ground.", "ここでは あめが ほとんど ふらないから。みずは じめんの ずっと ふかい ところから くるんだよ。", "Deep under the ground? Wow!", "じめんの ずっと ふかい ところ？ わあ！"],
    ]),
    T("I see. Then what should we do with the water?", "わかった。じゃあ、みずを どう つかえば いい？", [
      ["Let's not waste a single drop.", "1てきも むだに しないように しよう。", "Good idea! I'll be careful.", "いい かんがえ！ きを つけるね。"],
      ["Let's not waste a single drop. Take only what you need.", "1てきも むだに しないように しよう。ひつような ぶん だけ くんでね。", "Only what I need. I will!", "ひつような ぶん だけ ね。そう するよ！"],
    ]),
    T("Oh no, someone left the lid open! What do you say?", "あっ、だれかが ふたを あけっぱなしに してる！ なんて いう？", [
      ["Let's close the lid!", "ふたを しめよう！", "Thank you! Now the water stays clean.", "ありがとう！ これで みずが きれいな ままだね。"],
      ["Oh no! I'll close it.", "たいへん！ わたしが しめるね。", "You're a great water helper!", "きみは すてきな みずの おてつだいさん だね！"],
    ]),
  ], ["Every drop counts. Thank you for helping the village!", "1てき 1てきが たいせつ。むらを てつだって くれて ありがとう！"]),

  L(952, "birimo", [
    T("Let's pretend I'm Dr. Mira. Look at this old photo of Mirror Lake. Now the water is far from the shore. Why did the lake shrink?", "わたしは ミラはかせって ことに しよう。この ミラーこの むかしの しゃしんを みて。いまは みずが きしから とおく はなれて いるね。どうして みずうみは ちいさく なったの？", [
      ["Because of the heat, the lake became smaller.", "あつさの せいで、みずうみが ちいさく なったんだよ。", "That's right! My graph shows the heat.", "そのとおり！ わたしの グラフにも あつさが でて いるの。"],
      ["I think because of the heat, the lake became smaller.", "あつさの せいで、みずうみが ちいさく なったんだと おもう。", "Good thinking! It was very hot this year.", "いい かんがえ！ ことしは とても あつかったの。"],
    ]),
    T("Good! There's another reason, too. Ask me!", "いいね！ ほかにも りゆうが あるの。きいて みて！", [
      ["What's the other reason? Why did the lake get smaller?", "もう 1つの りゆうは なに？ どうして みずうみは ちいさく なったの？", "It hardly ever rained this year.", "ことしは あめが ほとんど ふらなかったの。"],
      ["Another reason? Why did the lake get smaller?", "ほかの りゆう？ どうして みずうみは ちいさく なったの？", "There was almost no rain this year. Look at my rain graph.", "ことしは あめが ほとんど なかったの。わたしの あめの グラフを みて。"],
    ]),
    T("Let's write it in our notebook. Why did the lake get smaller?", "ノートに かいて おこう。どうして みずうみは ちいさく なったの？", [
      ["Because it hardly ever rained this year.", "ことしは あめが ほとんど ふらなかったから。", "Good! That's one big reason.", "いいね！ それが おおきな りゆうの 1つ。"],
      ["Because of the heat, and because it hardly ever rained this year.", "あつさの せいと、ことしは あめが ほとんど ふらなかったから。", "Two reasons! Perfect notes.", "りゆうが 2つ！ かんぺきな ノート。"],
    ]),
    T("Look at the plants by the shore, too. What color are they?", "きしの そばの しょくぶつも みて。なにいろ？", [
      ["Brown! Because of the dry weather, the plants turned brown.", "ちゃいろ！ かんそうした てんきの せいで、しょくぶつが ちゃいろに なったんだ。", "That's right! They need rain.", "そのとおり！ しょくぶつには あめが ひつよう なの。"],
      ["They're brown. Because of the dry weather, the plants turned brown.", "ちゃいろ だよ。かんそうした てんきの せいで、しょくぶつが ちゃいろに なったんだね。", "Yes! Poor plants.", "そう！ かわいそうな しょくぶつ。"],
    ]),
    T("Poor fish and birds, too! How do you feel?", "さかなや とりも かわいそう！ どんな きもち？", [
      ["I'm sad. I hope the rain comes back soon.", "かなしい。はやく あめが また ふると いいな。", "Me too. Let's keep checking the lake.", "わたしも。これからも みずうみを しらべつづけよう。"],
      ["I'm worried about the fish and birds.", "さかなや とりが しんぱい。", "Me too. Scientists are watching them carefully.", "わたしも。かがくしゃたちが ちゃんと みまもって いるよ。"],
    ]),
  ], ["Let's come back and measure the lake again next month!", "らいげつ また きて、みずうみを はかろうね！"]),

  L(953, "haru", [
    T("Let's pretend I'm Fen. Look down from this sand dune! There's a green valley. Forty years ago, it was brown and dusty. Guess what people did!", "ぼくは フェンって ことに しよう。この すなの おかから したを みて！ みどりの たにが あるよ。40ねん まえ、ここは ちゃいろくて ほこりっぽかったんだ。ひとびとが なにを したか あてて みて！", [
      ["People planted trees. As a result, the village became green again.", "ひとびとが きを うえたんだよ。その けっか、むらは また みどりに なったんだ。", "That's right! You know the story!", "そのとおり！ おはなしを しってるんだね！"],
      ["I think people planted trees. As a result, the village became green again.", "ひとびとが きを うえたんだと おもう。その けっか、むらは また みどりに なったんだ。", "Yes! Good guess!", "そう！ いい よそう！"],
    ]),
    T("But why do trees help? The wind blows the sand, you know. What do you think?", "でも どうして きが やくに たつの？ かぜが すなを とばすでしょ。どうしてだと おもう？", [
      ["Trees stop the wind, so the sand stays in place.", "きが かぜを とめるから、すなが とばされないんだよ。", "That's right! Trees are like a wall.", "そのとおり！ きは かべ みたい なんだ。"],
      ["I know! Trees stop the wind, so the sand stays in place.", "しってる！ きが かぜを とめるから、すなが とばされないんだよ。", "Great! You think like a scientist.", "すごい！ かがくしゃ みたいに かんがえるね。"],
    ]),
    T("Then the trees grew and grew. Ask me about the story!", "それから きは どんどん そだったんだ。おはなしの こと、きいて みて！", [
      ["What happened next?", "それから どう なったの？", "Lots of birds came back to the valley. Listen!", "とりが たくさん たにに もどって きたんだ。きいて！"],
      ["Wow! What happened next?", "わあ！ それから どう なったの？", "The birds came back! Listen!", "とりが もどって きたんだ！ きいて！"],
    ]),
    T("Now tell the story to the other kids. The trees grew. What happened next?", "こんどは ほかの こたちに おはなしを して あげて。きが そだった。それから どう なった？", [
      ["As a result, the birds came back.", "その けっか、とりが もどって きたんだよ。", "The birds! I can hear them singing.", "とり！ うたって いるのが きこえるよ。"],
      ["As a result, the birds came back. Listen! They're singing.", "その けっか、とりが もどって きたんだよ。きいて！ うたってる。", "Tweet, tweet! What a happy valley!", "ピーピー！ しあわせな たにだね！"],
    ]),
    T("What do you want to plant in your town?", "きみの まちには なにを うえたい？", [
      ["I want to plant flowers!", "はなを うえたい！", "Flowers! The bees will come, too.", "はな！ ハチも くるね。"],
      ["I want to plant trees, like the people here.", "ここの ひとたち みたいに、きを うえたいな。", "Wonderful! Your town will be green, too.", "すてき！ きみの まちも みどりに なるね。"],
      ["I want to plant 〇〇.", "〇〇 を うえたいな。", "That's a great idea!", "すてきな かんがえ だね！"],
    ]),
  ], ["Small actions can make a big change!", "ちいさな ことでも、おおきな かわりに なるんだね！"]),

  L(954, "riko", [
    T("Let's pretend I'm Dr. Mira. Let's count the water we use at home. How much water do we use in one day, do you think?", "わたしは ミラはかせって ことに しよう。いえで つかう みずを かぞえよう。1にちに どのくらい みずを つかうと おもう？", [
      ["We use about 200 liters of water a day.", "1にちに やく 200リットルの みずを つかうよ。", "That's right! That's a hundred big bottles!", "そのとおり！ おおきな ペットボトル 100ぽんぶん よ！"],
      ["I think we use about 200 liters of water a day.", "1にちに やく 200リットルの みずを つかうと おもう。", "Yes! That's a lot of water!", "そう！ すごく たくさんの みずね！"],
    ]),
    T("In the morning, you brush your teeth. Do you turn off the faucet?", "あさ、はを みがくよね。じゃぐちの みずは とめる？", [
      ["Yes, I do! Leaving the faucet running for 30 seconds wastes about 6 liters.", "うん、とめるよ！ じゃぐちを 30びょう だしっぱなしに すると、やく 6リットル むだに なるんだ。", "Wow. You know a lot!", "わあ、よく しってるね！"],
      ["Not always. Sometimes I forget.", "いつもじゃ ない。ときどき わすれちゃう。", "Leaving the faucet running for 30 seconds wastes about 6 liters. Let's turn it off!", "じゃぐちを 30びょう だしっぱなしに すると、やく 6リットル むだに なるの。とめようね！"],
    ]),
    T("Now it's bath time. Ask me about the shower!", "こんどは おふろの じかん。シャワーの こと、きいて みて！", [
      ["How much water does a shower use?", "シャワーは どのくらい みずを つかうの？", "About 12 liters every minute.", "1ぷんごとに やく 12リットルよ。"],
      ["I love showers! How much water does a shower use?", "シャワー だいすき！ シャワーは どのくらい みずを つかうの？", "About 12 liters a minute! That's a lot.", "1ぷんで やく 12リットル！ たくさんね。"],
    ]),
    T("Let's check! How much water does a shower use?", "たしかめよう！ シャワーは どのくらい みずを つかう？", [
      ["About 12 liters a minute.", "1ぷんで やく 12リットル。", "Right! So a ten-minute shower uses about 120 liters.", "あたり！ だから 10ぷんの シャワーで やく 120リットル つかうの。"],
      ["About 12 liters a minute. I'll take shorter showers!", "1ぷんで やく 12リットル。シャワーを みじかく するね！", "Great idea! Every minute counts.", "いい かんがえ！ 1ぷん 1ぷんが たいせつ よ。"],
    ]),
    T("Let's keep a water diary this week! What will you write first?", "こんしゅうは みずの にっきを つけよう！ さいしょに なにを かく？", [
      ["I'll write how long my shower is.", "シャワーの じかんを かくよ。", "Good! Let's use a timer.", "いいね！ タイマーを つかおう。"],
      ["I'll write when I turn off the faucet.", "じゃぐちを とめた ときの ことを かくよ。", "Nice! Little things add up.", "いいね！ ちいさな ことが つみかさなるの。"],
      ["I'll write about 〇〇.", "〇〇 の ことを かくよ。", "Great! I can't wait to read it.", "いいね！ よむのが たのしみ。"],
    ]),
  ], ["Let's count our water together this week!", "こんしゅうは いっしょに みずを かぞえようね！"]),

  L(955, "kiko", [
    T("Let's pretend I'm Fen. Everyone is gathering in the village square. Are you ready to start?", "わたしは フェンって ことに しよう。むらの ひろばに みんなが あつまって きたよ。はじめる じゅんびは いい？", [
      ["Yes! Welcome to our Save Water Campaign!", "うん！「みずを まもろう キャンペーン」へ ようこそ！", "Yay! I'm so excited!", "わーい！ わくわく する！"],
      ["Yes! Hello, everyone! Welcome to our Save Water Campaign!", "うん！ みなさん、こんにちは！「みずを まもろう キャンペーン」へ ようこそ！", "What a big voice! Everyone is listening.", "おおきな こえ！ みんな きいてるよ。"],
    ]),
    T("How can we save water? Tell me your first idea!", "どう したら みずを せつやく できる？ 1つめの アイデアを おしえて！", [
      ["We can save water by turning off the faucet.", "じゃぐちを しめる ことで、みずを せつやく できます。", "Turning off the faucet! That's easy.", "じゃぐちを しめる！ かんたん だね。"],
      ["We can save water by turning off the faucet when we brush our teeth.", "はを みがく ときに じゃぐちを しめる ことで、みずを せつやく できます。", "Great! Everyone can do that.", "いいね！ だれでも できるね。"],
    ]),
    T("I have an idea, too! Ask me!", "わたしにも アイデアが あるの！ きいて みて！", [
      ["How else can we save water?", "ほかには どう やって みずを せつやく できる？", "We can take shorter showers. One minute less saves about 12 liters!", "シャワーを みじかく する こと。1ぷん へらすと やく 12リットル せつやく できるの！"],
      ["Really? How else can we save water?", "ほんと？ ほかには どう やって みずを せつやく できる？", "We can take shorter showers!", "シャワーを みじかく する ことだよ！"],
    ]),
    T("Can you tell the audience my idea?", "わたしの アイデアを みんなに つたえて くれる？", [
      ["Sure! We can take shorter showers.", "いいよ！ シャワーを みじかく する ことも できます。", "Thank you! They're all nodding.", "ありがとう！ みんな うなずいてる。"],
      ["Sure! We can take shorter showers. One minute less saves about 12 liters!", "いいよ！ シャワーを みじかく する ことも できます。1ぷん へらすと やく 12リットル せつやく できます！", "Wow. Everyone is clapping!", "わあ、みんな はくしゅ してる！"],
    ]),
    T("Now finish your campaign with a big message!", "さいごに おおきな メッセージで キャンペーンを しめくくって！", [
      ["Every drop counts! Let's do it together.", "1てき 1てきが たいせつ！ いっしょに やろう。", "Yes! Let's do it!", "うん！ やろう！"],
      ["Thank you, everyone! Every drop counts! Let's do it together.", "みなさん、ありがとう！ 1てき 1てきが たいせつ！ いっしょに やろう。", "Hooray! Everyone is cheering!", "やったあ！ みんな かんせいを あげてる！"],
    ]),
    T("Look! The Sun Compass is glowing! What happened?", "みて！ たいようの コンパスが ひかってる！ なにが おきたの？", [
      ["The fifth sun crystal is in!", "5つめの たいようの クリスタルが はまった！", "Click! Great campaign!", "カチッ！ すてきな キャンペーン だったね！"],
      ["Wow! The fifth sun crystal is shining!", "わあ！ 5つめの たいようの クリスタルが ひかってる！", "Only one more to go!", "あと 1つ だけ だね！"],
    ]),
  ], ["Every drop really counts. Thank you for a wonderful campaign!", "ほんとうに 1てき 1てきが たいせつ だね。すてきな キャンペーンを ありがとう！"]),

  L(956, "birimo", [
    T("Let's pretend I'm Fen. The campfire is so warm. I have a book about a girl who found water. What should we do?", "ぼくは フェンって ことに しよう。たきびが あったかいね。みずを みつけた おんなのこの ほんを もって いるよ。なにを しよう？", [
      ["Let's read the story of a girl who found water!", "みずを みつけた おんなのこの おはなしを よもう！", "Good idea! Her name is Lina.", "いい かんがえ！ その こは リナって いうんだ。"],
      ["I want to read the story of a girl who found water!", "みずを みつけた おんなのこの おはなしを よみたい！", "OK! Her name is Lina. Let's open the book.", "いいよ！ その こは リナ。ほんを ひらこう。"],
    ]),
    T("Lina saw green plants and birds by a dry riverbed. She was sure there was water! Ask me a question!", "リナは みずの ない かわぞこの そばで、みどりの しょくぶつと とりを みたんだ。そして、きっと みずが あるって おもったんだよ！ しつもん して！", [
      ["Why did Lina think there was water?", "どうして リナは みずが あると おもったの？", "Here's a clue. Plants and birds need water.", "ヒント だよ。しょくぶつや とりには みずが いるんだ。"],
      ["Wow! Why did Lina think there was water?", "わあ！ どうして リナは みずが あると おもったの？", "Think about the plants and birds!", "しょくぶつと とりの ことを かんがえて みて！"],
    ]),
    T("So, why did Lina think there was water?", "じゃあ、どうして リナは みずが あると おもったの？", [
      ["Because she saw green plants and birds.", "みどりの しょくぶつと とりを みたから だよ。", "That's right! Plants need water.", "そのとおり！ しょくぶつには みずが いるもんね。"],
      ["Because she saw green plants and birds. They need water!", "みどりの しょくぶつと とりを みたから だよ。みずが ないと いきられないもん！", "Yes! Lina was so smart.", "そう！ リナは すごく かしこいね。"],
    ]),
    T("The villagers dug and found water. Hooray! Now ask me a big question about the story!", "むらの ひとたちが ほって、みずを みつけたんだ。やったあ！ こんどは おはなしに ついて おおきな しつもんを して！", [
      ["What is the lesson of the story?", "この おはなしから なにを まなべるの？", "Great question! You tell me first.", "いい しつもん！ まず きみの かんがえを きかせて。"],
      ["I have a question. What is the lesson of the story?", "しつもんが あるよ。この おはなしから なにを まなべるの？", "A big question! Let's think together. You go first.", "おおきな しつもん！ いっしょに かんがえよう。きみから どうぞ。"],
    ]),
    T("What is the lesson, do you think?", "なにを まなべると おもう？", [
      ["Look carefully, and you can find answers.", "よく みれば、こたえは みつかる。", "Yes! Lina looked carefully and found water.", "そう！ リナは よく みて、みずを みつけたんだ。"],
      ["I think the lesson is, look carefully, and you can find answers.", "よく みれば こたえは みつかる、って ことだと おもう。", "Wonderful! That's just what Lina did.", "すばらしい！ リナが したのと おなじ だね。"],
      ["I think the lesson is 〇〇.", "〇〇 って ことだと おもう。", "That's a nice idea!", "すてきな かんがえ だね！"],
    ]),
  ], ["Let's look carefully, just like Lina!", "リナ みたいに、よく みて みようね！"]),

  L(957, "haru", [
    T("Let's pretend I'm Fen. Station one of the Geography Quiz Rally! Here's a question. Which is the largest desert?", "ぼくは フェンって ことに しよう。ちりの クイズラリー、だい 1チェックポイント！ もんだい だよ。いちばん おおきい さばくは どれ？", [
      ["Easy! Is it the Sahara?", "かんたん！ サハラさばく？", "No, it's Antarctica. It's a cold desert!", "ちがうよ、なんきょく なんだ。さむい さばく だよ！"],
      ["Is it Antarctica?", "なんきょく？", "Yes! It's a cold desert. Great job remembering!", "そう！ さむい さばく だよ。よく おぼえて いたね！"],
    ]),
    T("Now let's switch! You're the quiz master. Ask me the same question!", "こんどは こうたい！ きみが もんだいを だす ばん。おなじ もんだいを ぼくに だして！", [
      ["Which is the largest desert?", "いちばん おおきい さばくは どれ？", "Let me think. Is it the Sahara?", "ええと。サハラさばく かな？"],
      ["OK! Which is the largest desert?", "いいよ！ いちばん おおきい さばくは どれ？", "That's a hard one! Is it the Sahara?", "むずかしいな！ サハラさばく かな？"],
    ]),
    T("Am I right?", "あってる？", [
      ["No, it's Antarctica. It's a cold desert.", "ちがうよ、なんきょく だよ。さむい さばく なんだ。", "Antarctica? Oh, I forgot!", "なんきょく？ あっ、わすれてた！"],
      ["No, it's Antarctica. It's a cold desert. It's covered in ice!", "ちがうよ、なんきょく だよ。さむい さばく なんだ。こおりで おおわれて いるの！", "A desert with ice? Amazing!", "こおりの さばく？ すごい！"],
    ]),
    T("Station two! Now ask me a question about hot deserts!", "だい 2チェックポイント！ こんどは あつい さばくの もんだいを ぼくに だして！", [
      ["Which is the largest hot desert?", "いちばん おおきい あつい さばくは どれ？", "I know this one! The Sahara!", "これは わかる！ サハラさばく！"],
      ["Then which is the largest hot desert?", "じゃあ、いちばん おおきい あつい さばくは どれ？", "The Sahara, of course!", "もちろん サハラさばく！"],
    ]),
    T("Am I right? Tell me one fact about it, too!", "あってる？ サハラさばくの ことも 1つ おしえて！", [
      ["Yes! The Sahara. It's almost as big as the United States.", "うん！ サハラさばく。アメリカがっしゅうこくと ほぼ おなじ おおきさ なんだよ。", "That big? Wow, I didn't know that!", "そんなに おおきいの？ わあ、しらなかった！"],
      ["That's right! The Sahara. It's almost as big as the United States. Most of it is rock and gravel.", "あたり！ サハラさばく。アメリカがっしゅうこくと ほぼ おなじ おおきさで、ほとんどが いわと じゃり なんだよ。", "Two facts! You're a geography star!", "2つも！ ちりの スターだね！"],
    ]),
  ], ["Great quiz! Let's run to the next station!", "すてきな クイズ！ つぎの チェックポイントへ はしろう！"]),

  L(958, "riko", [
    T("Let's pretend I'm Dr. Mira. Welcome to my weather station! Let's give graph reports. Ask me a question about this graph!", "わたしは ミラはかせって ことに しよう。わたしの かんそくじょへ ようこそ！ グラフの レポートを はっぴょう しよう。この グラフの こと、しつもん して！", [
      ["What does the graph show?", "この グラフは なにを あらわして いるの？", "It shows how many trees are in Green Valley.", "みどりの たにに きが なんぼん あるかを あらわして いるの。"],
      ["I have a question. What does the graph show?", "しつもんが あるよ。この グラフは なにを あらわして いるの？", "Good question! It shows how many trees grow in Green Valley.", "いい しつもん！ みどりの たにに きが なんぼん あるかを あらわして いるの。"],
    ]),
    T("Let's check! What does the graph show?", "たしかめよう！ この グラフは なにを あらわして いる？", [
      ["It shows the number of trees in Green Valley.", "みどりの たにの きの かずを あらわして います。", "That's right!", "そのとおり！"],
      ["It shows the number of trees in Green Valley. There are so many now!", "みどりの たにの きの かずを あらわして います。いまは すごく たくさん あります！", "Yes! The valley is full of trees.", "そう！ たにが きで いっぱい なの。"],
    ]),
    T("Now read the first part of your report!", "では、きみの レポートの さいしょの ところを よんで！", [
      ["The graph shows the number of trees in the village. It increased from 100 to 900.", "この グラフは むらの きの かずを あらわして います。100ぽんから 900ぽんに ふえました。", "From 100 to 900! That's a big change.", "100ぽんから 900ぽん！ おおきな かわりかた ね。"],
      ["Here it is! The graph shows the number of trees in the village.", "どうぞ！ この グラフは むらの きの かずを あらわして います。", "Great start! Very clear.", "いい スタート！ とても わかりやすい。"],
    ]),
    T("What happened because of the trees? Add the reason and the result!", "きの おかげで なにが おきた？ りゆうと けっかを たして！", [
      ["Because of the trees, the wind is weaker. As a result, more birds live there.", "きの おかげで、かぜが よわく なりました。その けっか、とりが たくさん すむ ように なりました。", "Perfect! Reason and result!", "かんぺき！ りゆうと けっか！"],
      ["Because of the trees, the wind is weaker.", "きの おかげで、かぜが よわく なりました。", "Good! The trees protect the valley.", "いいね！ きが たにを まもって いるのね。"],
    ]),
    T("Wonderful! What's your opinion? Add it at the end.", "すばらしい！ きみの いけんは？ さいごに たしてね。", [
      ["I think planting trees is a great idea!", "きを うえるのは すばらしい かんがえ だと おもいます！", "Me too! Trees help everyone.", "わたしも！ きは みんなを たすけて くれるの。"],
      ["I think we should plant more trees!", "もっと きを うえた ほうが いいと おもいます！", "Great opinion! Let's plant some together.", "すてきな いけん！ いっしょに うえよう。"],
      ["I think 〇〇.", "〇〇 だと おもいます。", "Thank you! That's a nice opinion.", "ありがとう！ すてきな いけん ね。"],
    ]),
  ], ["Wonderful! You gave a real scientist's report.", "すばらしい！ ほんものの かがくしゃの レポートが できたね。"]),

  L(959, "kiko", [
    T("Let's pretend I'm Humphrey. Hop on! This is our goodbye caravan through the desert. Are you ready?", "わたしは ハンフリーって ことに しよう。のって！ これは さばくの さよなら キャラバン だよ。じゅんびは いい？", [
      ["Yes! Let's go!", "うん！ いこう！", "Here we go! Step, step, step.", "しゅっぱつ！ ザッ、ザッ、ザッ。"],
      ["Yes, but I'm a little sad.", "うん、でも ちょっと さみしいな。", "Me too. But we made so many memories!", "わたしも。でも たくさん おもいでが できたね！"],
    ]),
    T("Here's a quiz from me. Do camels store water in their humps?", "わたしから クイズ だよ。ラクダは こぶに みずを ためて いる？", [
      ["No, they store fat.", "ううん、しぼうを ためて いるんだよ。", "That's right! Fat helps us keep going.", "そのとおり！ しぼうの おかげで あるきつづけられるの。"],
      ["No, they store fat. That helps them keep going when there's no food.", "ううん、しぼうを ためて いるんだよ。たべものが ない ときも、それで あるきつづけられるの。", "Perfect! You remembered.", "ばっちり！ よく おぼえて いたね。"],
    ]),
    T("Now you give me a quiz! Ask me something about camels!", "こんどは きみが クイズを だして！ ラクダの こと、なにか きいて！", [
      ["Do camels store water in their humps?", "ラクダは こぶに みずを ためて いる？", "No, no! We store fat. That's a common mistake!", "ちがう ちがう！ しぼうを ためて いるの。よく ある まちがい だよ！"],
      ["Here's my quiz! Do camels store water in their humps?", "わたしの クイズ だよ！ ラクダは こぶに みずを ためて いる？", "Ha ha! No, we store fat!", "あはは！ ちがうよ、しぼうを ためて いるの！"],
    ]),
    T("Look, there's Dr. Mira's weather station! Let's say our review sentences. You go first!", "みて、ミラはかせの かんそくじょ だよ！ ふりかえりの ぶんを いおう。きみから どうぞ！", [
      ["Camels have humps so that they can go a long time without food. The graph shows how hot it is.", "ラクダは たべものが なくても ながい あいだ すごせる ように、こぶが あります。グラフは どのくらい あついかを あらわして います。", "Wonderful! Two sentences, perfect!", "すばらしい！ 2つの ぶん、かんぺき！"],
      ["Camels have humps so that they can go a long time without food.", "ラクダは たべものが なくても ながい あいだ すごせる ように、こぶが あります。", "Great! That's so true.", "いいね！ ほんとうに そう なの。"],
    ]),
    T("Forty degrees today! I'm so thirsty. What should we remember?", "きょうは 40ど！ のどが からから。なにを わすれちゃ いけない？", [
      ["Water is precious, so let's save every drop.", "みずは たいせつ だから、1てきも むだに しないように しよう。", "Yes! Just a little sip for me, then.", "そうだね！ じゃあ、わたしは すこし だけ のむね。"],
      ["Water is precious, so let's save every drop. Let's share!", "みずは たいせつ だから、1てきも むだに しないように しよう。わけあおう！", "Good idea! Sharing is caring.", "いい かんがえ！ わけあうのは やさしさ だね。"],
    ]),
    T("Look! Fen gave me a present. It's a geode! What's inside?", "みて！ フェンが プレゼントを くれたの。ジオード だよ！ なかには なにが ある？", [
      ["It's full of crystals!", "すいしょうが いっぱい！", "So shiny! It's a gift to remember the desert.", "きらきら！ さばくの おもいでの プレゼント だね。"],
      ["Wow, crystals! It's so beautiful!", "わあ、すいしょう！ すごく きれい！", "I'll keep it forever!", "ずっと たいせつに するよ！"],
    ]),
  ], ["Thank you for riding with me. I'll miss you!", "いっしょに たびを して くれて ありがとう。さみしく なるよ！"]),

  L(960, "birimo", [
    T("Let's pretend I'm Fen. Yip, yip! Welcome to the Earth Festival at the oasis! What did you bring?", "ぼくは フェンって ことに しよう。キャン、キャン！ オアシスの ちきゅう フェスティバルへ ようこそ！ なにを もって きたの？", [
      ["Here's my climate map. Some places are rainy all year!", "これは わたしの きこう マップ。1ねんじゅう あめが おおい ところも あるんだよ！", "What a colorful map!", "カラフルな ちず だね！"],
      ["Here's my graph report about the trees in Green Valley.", "これは みどりの たにの きに ついての グラフ レポート だよ。", "Great report! The valley is so green now.", "すてきな レポート！ たには いま すごく みどり だね。"],
      ["Here's my poster about 〇〇.", "これは 〇〇 に ついての ポスター だよ。", "Wow! I want to see it!", "わあ！ みて みたいな！"],
    ]),
    T("What did you enjoy most in the Desert of the Sun?", "たいようの さばくで いちばん たのしかった ことは なに？", [
      ["I liked the camels. They have humps so that they can go without food.", "ラクダが よかった。たべものが なくても すごせる ように こぶが あるんだよ。", "Humphrey will be so happy to hear that!", "それを きいたら ハンフリーが すごく よろこぶよ！"],
      ["I liked Green Valley. Because of the trees, more birds live there.", "みどりの たにが よかった。きの おかげで、とりが たくさん すむ ように なったんだよ。", "Yes! Tweet, tweet!", "そう！ ピーピー！"],
      ["I liked 〇〇.", "〇〇 が よかった。", "Me too! That was fun.", "ぼくも！ たのしかったね。"],
    ]),
    T("So, how was the festival? Tell me what you think!", "それで、フェスティバルは どう だった？ かんそうを きかせて！", [
      ["Every place on Earth has its own amazing story.", "ちきゅうの どの ばしょにも、その ばしょ だけの すばらしい ものがたりが あるんだね。", "Yip, yip! That's beautiful!", "キャン、キャン！ すてきな ことば！"],
      ["I think every place on Earth has its own amazing story.", "ちきゅうの どの ばしょにも、その ばしょ だけの すばらしい ものがたりが あると おもう。", "I think so, too!", "ぼくも そう おもう！"],
    ]),
    T("Look at the Sun Compass! What do you see?", "たいようの コンパスを みて！ なにが みえる？", [
      ["Congratulations! All six sun crystals are shining!", "おめでとう！ 6つの たいようの クリスタルが ぜんぶ ひかってる！", "Congratulations to you, too! You found them all.", "きみも おめでとう！ ぜんぶ みつけたね。"],
      ["Wow! Congratulations! All six sun crystals are shining!", "わあ！ おめでとう！ 6つの たいようの クリスタルが ぜんぶ ひかってる！", "Thank you for finding them all!", "ぜんぶ みつけて くれて ありがとう！"],
    ]),
    T("Listen! The compass is clicking. Something is happening!", "きいて！ コンパスが カチカチ いってる。なにかが おきてる！", [
      ["Look! The needle is pointing to the sea!", "みて！ はりが うみの ほうを さしてる！", "To the sea? It wants to show us something!", "うみの ほう？ なにかを おしえたいんだね！"],
      ["Look! The needle is pointing to the sea! It's moving!", "みて！ はりが うみの ほうを さしてる！ うごいてる！", "It's moving! It wants to show us something!", "うごいてる！ なにかを おしえたいんだね！"],
    ]),
    T("Look far across the water. What can you see?", "うみの ずっと むこうを みて。なにが みえる？", [
      ["I can see smoke from a volcano!", "かざんの けむりが みえる！", "A volcano! It's the Island of Fire!", "かざん！ ほのおの かざんとうだ！"],
      ["I can see an island! I can see smoke from a volcano!", "しまが みえる！ かざんの けむりが みえる！", "Yes! It's the Island of Fire!", "そう！ ほのおの かざんとうだ！"],
    ]),
  ], ["Yip, yip! A new adventure is waiting. Let's go!", "キャン、キャン！ あたらしい ぼうけんが まってるよ。いこう！"]),
];
