/**
 * run20 A: ワールド19（L541〜570・からくり こうぼう）の ロールプレイ台本。
 * 小3（4〜6 ターン）。ほとんど 5 ターン、ふりかえり・はっぴょうの L545・L550・L555・L560・L565・L569・L570 は 6 ターン。
 * 相手の セリフの あとに 子どもが こたえ、相手は その こたえに 反応する。
 * 日本語は ひらがな・カタカナ だけ（ワールド1〜16 と そろえる）。
 */
import { L, T, type LessonRolePlay } from "./helpers";

export const WORLD_19: LessonRolePlay[] = [
  L(541, "haru", [
    T("Look at all these machines! Tick, tock, click! What does this one make?", "みて、きかいが いっぱい！ チク、タク、カチッ！ これは なにを つくるのかな？", [
      ["This machine makes toys!", "この きかいは おもちゃを つくるよ！", "Yes! Look, a little wooden bird!", "そう！ みて、ちいさな きの とり！"],
      ["This machine makes cookies!", "この きかいは クッキーを つくるよ！", "Cookies? Yum! I can smell them!", "クッキー？ おいしそう！ いい においが する！"],
      ["This machine makes 〇〇.", "この きかいは 〇〇 を つくるよ。", "Wow! What a fun machine!", "わあ！ たのしい きかい！"],
    ]),
    T("Listen! Ding, dong! What do you think that big machine does?", "きいて！ ディン、ドン！ あの おおきな きかいは なにを すると おもう？", [
      ["It makes music!", "おんがくを ならすんだよ！", "Yes! What a happy song!", "そう！ たのしい うた！"],
      ["It makes the bells ring!", "かねを ならすんだよ！", "Yes! The bells are so loud!", "そう！ かねの おとが すごく おおきい！"],
    ]),
    T("This next one is my favorite. Now you ask me!", "つぎの これが ぼくの おきにいり。こんどは きみが きいてみて！", [
      ["What does it do?", "これは なにを するの？", "It makes paper planes! Look, one is flying!", "かみひこうきを つくるんだ！ みて、1つ とんでる！"],
      ["Haru, what does it do?", "ハル、これは なにを するの？", "It makes paper planes! They fly out the top!", "かみひこうきを つくるんだ！ うえから とびだして くるよ！"],
    ]),
    T("Oh! This little machine is moving! Can you guess what it does?", "あっ！ この ちいさな きかいが うごいてる！ なにを するか あてられる？", [
      ["Sure! It makes ice cream!", "うん！ アイスクリームを つくるんだよ！", "Ice cream? Yum! I want some!", "アイスクリーム？ おいしそう！ たべたいな！"],
      ["OK! It makes bubbles!", "いいよ！ シャボンだまを つくるんだよ！", "Bubbles? Wow, here they come!", "シャボンだま？ わあ、でて きた！"],
    ]),
    T("Let's draw our own machines! Tell me about yours!", "じぶんの きかいを かこう！ きみのを おしえて！", [
      ["This machine makes pancakes!", "この きかいは パンケーキを つくるよ！", "Pancakes! I'm hungry now!", "パンケーキ！ おなかが すいちゃった！"],
      ["This machine makes toy cars!", "この きかいは おもちゃの くるまを つくるよ！", "Toy cars! Let's race them!", "おもちゃの くるま！ きょうそう させよう！"],
      ["This machine makes 〇〇.", "この きかいは 〇〇 を つくるよ。", "What a great idea!", "すごい アイデア！"],
    ]),
  ], ["Let's make something wonderful together!", "いっしょに すてきな ものを つくろう！"]),

  L(542, "riko", [
    T("Look at this tool shelf! Here's a saw. Do you know what it's used for?", "この どうぐだなを みて！ これは のこぎり。なにに つかうか しってる？", [
      ["Yes! It's used for cutting wood.", "うん！ きを きる ために つかうよ。", "That's right! It's very sharp!", "そのとおり！ とても するどいの！"],
      ["I think it's used for cutting trees.", "きを きる ために つかうと おもう。", "Yes! Trees and big logs!", "そう！ きや おおきな まるた！"],
    ]),
    T("Now point to a tool and ask me!", "こんどは どうぐを ゆびさして、わたしに きいてみて！", [
      ["What's this tool?", "これは なんの どうぐ？", "It's a screwdriver! It's used for turning screws.", "ドライバーだよ！ ネジを まわす ために つかうの。"],
      ["What's it used for?", "それは なにに つかうの？", "It's used for turning screws! It's a screwdriver.", "ネジを まわす ために つかうの！ ドライバーだよ。"],
    ]),
    T("Here's a big one. It's a hammer! What do you think it's used for?", "これは おおきいね。かなづちだよ！ なにに つかうと おもう？", [
      ["It's used for hitting nails.", "くぎを たたく ために つかうよ。", "Yes! Bang, bang! Be careful!", "そう！ トン、トン！ きを つけてね！"],
      ["It's used for fixing chairs.", "いすを なおす ために つかうよ。", "Yes! It can fix chairs and tables!", "そう！ いすや テーブルを なおせるね！"],
    ]),
    T("This one is tricky. It's long and flat, and it has numbers. Guess!", "これは むずかしいよ。ながくて ひらたくて、すうじが ついてる。あててみて！", [
      ["It's a ruler! It's used for drawing lines.", "じょうぎだ！ せんを ひく ために つかうよ。", "Right! It's great for straight lines!", "そのとおり！ まっすぐな せんに ぴったり！"],
      ["A ruler? It's used for measuring.", "じょうぎ？ ながさを はかる ために つかうよ。", "Yes! It's a ruler!", "そう！ じょうぎだよ！"],
    ]),
    T("Which tool do you want to use first?", "どの どうぐを さいしょに つかいたい？", [
      ["I want the brush. It's used for painting.", "ふでが いい。いろを ぬる ために つかうの。", "Painting! Let's make something pretty!", "いろぬり！ きれいな ものを つくろう！"],
      ["I want the saw. It's used for cutting wood.", "のこぎりが いい。きを きる ために つかうの。", "OK! But let's ask a grown-up to help!", "いいよ！ でも おとなの ひとに てつだって もらおうね！"],
      ["I want 〇〇.", "〇〇 が いい。", "Good choice! Let's get it!", "いい えらびかた！ とって こよう！"],
    ]),
  ], ["Tools are so useful!", "どうぐって とても べんりだね！"]),

  L(543, "kiko", [
    T("I have a new music box. But I don't know how to use it. Can you help me?", "あたらしい オルゴールが あるの。でも つかいかたが わからない。てつだって くれる？", [
      ["Sure! Push this button.", "いいよ！ この ボタンを おして。", "OK! Push... Oh, it clicked!", "よし！ おして… あっ、カチッて なった！"],
      ["Yes! First, push this button.", "うん！ まず、この ボタンを おして。", "OK! Push... Click!", "よし！ おして… カチッ！"],
    ]),
    T("What do I do next?", "つぎは どう するの？", [
      ["Then, turn it.", "それから、まわして。", "Wow! It's playing a song!", "わあ！ うたが ながれてる！"],
      ["Then, turn the handle.", "それから、ハンドルを まわして。", "Wow! Listen to the music!", "わあ！ おんがくを きいて！"],
    ]),
    T("So pretty! Look, there's a lever here, too. How do I use it?", "すごく きれい！ みて、レバーも あるよ。どう つかうの？", [
      ["Pull this lever.", "この レバーを ひいて。", "A little bird came out! It's singing!", "ちいさな とりが でて きた！ うたってる！"],
      ["Just pull this lever!", "この レバーを ひく だけ！", "Oh! A little bird! It's singing!", "あっ！ ちいさな とり！ うたってる！"],
    ]),
    T("Here's my other machine. Now you ask me!", "これは わたしの もう 1つの きかい。こんどは きみが きいてみて！", [
      ["How do you use it?", "どうやって つかうの？", "Push the red button. Then, a ball comes out!", "あかい ボタンを おすの。そうすると、ボールが でて くるよ！"],
      ["Kiko, how do you use it?", "キコ、どうやって つかうの？", "Push the red button! Look, a ball!", "あかい ボタンを おすの！ みて、ボール！"],
    ]),
    T("Can you show Birimo how to use the music box?", "ビリモに オルゴールの つかいかたを おしえて くれる？", [
      ["Sure! Push this button. Then, turn it.", "いいよ！ この ボタンを おして。それから、まわして。", "Birimo is dancing to the music!", "ビリモが おんがくに あわせて おどってる！"],
      ["OK! Push this button. Then, pull this lever.", "いいよ！ この ボタンを おして。それから、この レバーを ひいて。", "Look! The bird is singing for Birimo!", "みて！ とりが ビリモの ために うたってる！"],
    ]),
  ], ["Thank you! Now I can use my music box!", "ありがとう！ これで オルゴールが つかえる！"]),

  L(544, "riko", [
    T("Let's fix the wheel of this toy car! First, hold the screw. Show me!", "この おもちゃの くるまの タイヤを なおそう！ まず、ネジを もって。みせて！", [
      ["Like this?", "こんな かんじ？", "Yes, that's it! Hold it tight.", "うん、それ！ しっかり もってね。"],
      ["OK! Like this?", "いいよ！ こんな かんじ？", "Yes! Hold it tight.", "うん！ しっかり もってね。"],
    ]),
    T("Now turn the screwdriver this way. Try it!", "こんどは ドライバーを こっちに まわして。やってみて！", [
      ["Is this right?", "これで あってる？", "Not quite. Turn it the other way.", "ちょっと ちがう。はんたいに まわして。"],
      ["Like this? Is this right?", "こんな かんじ？ これで あってる？", "Oh, not quite. Try the other way.", "あ、ちょっと ちがう。はんたいに まわして みて。"],
    ]),
    T("Try one more time!", "もう いちど やってみて！", [
      ["Is this right now?", "これで あってる？", "Yes, that's right! It's tight now!", "うん、その とおり！ しっかり しまったよ！"],
      ["OK! How about this?", "いいよ！ これは どう？", "Perfect! It's tight now!", "ばっちり！ しっかり しまったよ！"],
    ]),
    T("My turn! I'll fix the other wheel. Like this?", "わたしの ばん！ もう 1つの タイヤを なおすね。こんな かんじ？", [
      ["Yes, that's right!", "うん、その とおり！", "Thanks! The wheel is on now!", "ありがとう！ タイヤが ついたよ！"],
      ["Not quite. Turn it the other way.", "ちょっと ちがう。はんたいに まわして。", "Oops! OK, the other way. Got it!", "おっと！ はんたいね。できた！"],
    ]),
    T("All done! Let's test our car. Ready?", "ぜんぶ できた！ くるまを ためして みよう。いい？", [
      ["Ready! Go, car, go!", "いいよ！ いけ、くるま、いけ！", "It's zooming! We did it!", "ビューンって はしってる！ やったね！"],
      ["Yes! Let's push it!", "うん！ おして みよう！", "Wow! It's so fast!", "わあ！ すごく はやい！"],
    ]),
  ], ["Great teamwork! Our car is fixed!", "すてきな チームワーク！ くるまが なおったね！"]),

  L(545, "haru", [
    T("Let's play a tool quiz! Here's my hint. It's used for opening cans. What is it?", "どうぐ あてクイズを しよう！ ヒントだよ。かんを あける ために つかうよ。なーんだ？", [
      ["A can opener!", "かんきり！", "That's right! You're quick!", "せいかい！ はやいね！"],
      ["It's a can opener!", "かんきり だよ！", "Yes! Great guess!", "そう！ よく わかったね！"],
    ]),
    T("Now you give me a quiz! Give me a hint.", "こんどは きみが クイズを だして！ ヒントを ちょうだい。", [
      ["It's used for cutting paper.", "かみを きる ために つかうよ。", "Easy! It's scissors!", "かんたん！ はさみ だね！"],
      ["It's used for drawing lines.", "せんを ひく ために つかうよ。", "I know! It's a ruler!", "わかった！ じょうぎ だね！"],
      ["It's used for 〇〇.", "〇〇 に つかうよ。", "Oh! That's a tricky one!", "わあ！ むずかしいな！"],
    ]),
    T("Here's my next quiz. It's long and thin. Ask me a question!", "つぎの クイズだよ。ながくて ほそいよ。しつもんして みて！", [
      ["Is it used for cutting?", "きる ために つかうの？", "No, it isn't! Here's another hint. It's used for writing.", "ううん、ちがうよ！ もう 1つ ヒント。かく ために つかうよ。"],
      ["Is it used for writing?", "かく ために つかうの？", "Yes, it is! It's yellow, too!", "うん、そうだよ！ きいろいよ！"],
    ]),
    T("So, what's my tool? Guess!", "じゃあ、ぼくの どうぐは なに？ あてて！", [
      ["It's a pencil!", "えんぴつ だよ！", "Right! You're a quiz master!", "せいかい！ クイズ めいじん だね！"],
      ["A pencil!", "えんぴつ！", "That's right! Well done!", "せいかい！ よく できたね！"],
    ]),
    T("Your turn again! Give me a really hard one!", "また きみの ばん！ すごく むずかしいのを ちょうだい！", [
      ["It's used for cooking eggs.", "たまごを りょうりする ために つかうよ。", "Easy! A frying pan!", "かんたん！ フライパン！"],
      ["It's used for washing dishes.", "おさらを あらう ために つかうよ。", "A sponge! I use it at home!", "スポンジ！ いえで つかってるよ！"],
    ]),
    T("That was fun! Do you want to play again?", "たのしかった！ もう いちど やりたい？", [
      ["Yes! One more time!", "うん！ もう 1かい！", "Great! Let's play after lunch!", "いいね！ おひるの あとに やろう！"],
      ["Yes! Let's play again!", "うん！ また やろう！", "OK! I'll think of a new quiz!", "よし！ あたらしい クイズを かんがえるね！"],
    ]),
  ], ["Tool quizzes are so much fun!", "どうぐ クイズって すごく たのしいね！"]),

  L(546, "riko", [
    T("I want to make a paper plane, but I forgot how. What do I do first?", "かみひこうきを つくりたいけど、つくりかたを わすれちゃった。まず なにを するの？", [
      ["First, fold the paper in half.", "まず、かみを はんぶんに おって。", "OK! Fold... Done!", "よし！ おって… できた！"],
      ["First, fold it in half like a book.", "まず、ほんみたいに はんぶんに おって。", "Like a book! Done!", "ほん みたいに！ できた！"],
    ]),
    T("What do I do next?", "つぎは どう するの？", [
      ["Then, fold the corners down.", "それから、かどを したに おって。", "OK! Now it looks pointy!", "よし！ さきが とがったよ！"],
      ["Next, fold the corners to the middle.", "つぎに、かどを まんなかに むけて おって。", "OK! Now it has a point!", "よし！ さきが とがったね！"],
    ]),
    T("Then, I fold the wings. Like this?", "それから、つばさを おるね。こんな かんじ？", [
      ["Yes, that's right!", "うん、あってるよ！", "Yay! My plane is ready!", "やった！ ひこうきが できた！"],
      ["Yes! Nice wings!", "うん！ いい つばさ！", "Thanks! It's ready!", "ありがとう！ できたよ！"],
    ]),
    T("How do I throw it?", "どうやって なげるの？", [
      ["Throw it gently.", "そっと なげてね。", "OK! Gently... It's flying!", "よし！ そっと… とんでる！"],
      ["Hold it here and throw it gently.", "ここを もって、そっと なげてね。", "OK! Whoosh! It's flying!", "よし！ ビューン！ とんでる！"],
    ]),
    T("It flew to the window! Let's make one more. What color paper do you want?", "まどまで とんだよ！ もう 1つ つくろう。なにいろの かみが いい？", [
      ["Red, please! Let's race!", "あかが いい！ きょうそう しよう！", "Here's a red one!", "はい、あかい かみ！"],
      ["Blue! I want a fast plane!", "あお！ はやい ひこうきが いい！", "Here's a blue one!", "はい、あおい かみ！"],
    ]),
  ], ["One, two, three, throw!", "いち、に、さん、なげて！"]),

  L(547, "kiko", [
    T("Let's make a paper crown! I have paper, a ruler, scissors and glue. What do we do first?", "かみの かんむりを つくろう！ かみと じょうぎと はさみと のりが あるよ。まず なにを する？", [
      ["First, draw a line with a ruler.", "まず、じょうぎで せんを ひいて。", "OK! A nice straight line!", "よし！ きれいな まっすぐの せん！"],
      ["First, draw a zigzag line.", "まず、ギザギザの せんを ひいて。", "A zigzag! It looks like a crown!", "ギザギザ！ かんむり みたい！"],
    ]),
    T("Done! What's next?", "できた！ つぎは？", [
      ["Next, cut along the line.", "つぎに、せんに そって きって。", "OK! I'm cutting it now!", "よし！ いま きってるよ！"],
      ["Next, cut it with the scissors.", "つぎに、はさみで きって。", "OK! Snip, snip!", "よし！ チョキ、チョキ！"],
    ]),
    T("Oops! I cut too fast. It's not neat! What should I do?", "あっ！ はやく きりすぎた。きれいに きれて ない！ どう したら いい？", [
      ["That's OK! Here's another piece.", "だいじょうぶ！ もう 1まい あるよ。", "Thank you! I'll try again.", "ありがとう！ もう いちど やって みる。"],
      ["Don't worry! Cut slowly this time.", "しんぱい ないよ！ こんどは ゆっくり きって。", "OK! Slowly this time.", "うん！ こんどは ゆっくりね。"],
    ]),
    T("Now I have two long parts. What do we do then?", "これで ながい パーツが 2つ。それから どう するの？", [
      ["Then, glue the parts together.", "それから、パーツを のりで くっつけて。", "OK! Now it's a circle!", "よし！ まるく なった！"],
      ["Then, glue the two ends together.", "それから、りょうはしを のりで くっつけて。", "OK! Now it's round!", "よし！ まるく なったね！"],
    ]),
    T("It's a crown! Let's decorate it. What can we put on it?", "かんむりだ！ かざりを つけよう。なにを つけようか？", [
      ["First, put on some stars!", "まず、ほしを つけよう！", "Stars! It's so shiny!", "ほし！ すごく キラキラ！"],
      ["First, draw a big jewel!", "まず、おおきな ほうせきを かこう！", "A jewel! Like a real king's crown!", "ほうせき！ ほんものの おうさまの かんむり みたい！"],
    ]),
  ], ["Our crown is so pretty! Let's wear it!", "かんむり、すごく きれい！ かぶって みよう！"]),

  L(548, "birimo", [
    T("Our karakuri doll is almost ready! What's the first step?", "ぼくたちの からくり にんぎょう、もうすぐ できるよ！ さいしょの ステップは？", [
      ["First, put the gears in.", "まず、はぐるまを いれて。", "OK! Click, click! The gears are in!", "よし！ カチッ、カチッ！ はぐるまが はいった！"],
      ["First, put the gears in here.", "まず、ここに はぐるまを いれて。", "OK! Right here! Click!", "よし！ ここだね！ カチッ！"],
    ]),
    T("Next, I put the spring in. What do we do then?", "つぎに、ばねを いれたよ。それから どう する？", [
      ["Then, wind it up.", "それから、ネジを まいて。", "OK! Turn, turn, turn...", "よし！ まわして、まわして、まわして…"],
      ["Then, turn the key three times!", "それから、かぎを 3かい まわして！", "OK! One, two, three!", "よし！ 1、2、3！"],
    ]),
    T("It's ready! What's the last step?", "じゅんび できた！ さいごの ステップは？", [
      ["Finally, let go!", "さいごに、てを はなして！", "OK! I'm letting go!", "よし！ てを はなすよ！"],
      ["Finally, put it down and let go!", "さいごに、したに おいて てを はなして！", "OK! On the floor... let go!", "よし！ ゆかに おいて… はなすよ！"],
    ]),
    T("Look! It's walking! It's carrying the tea! What do you say?", "みて！ あるいてる！ おちゃを はこんでる！ なんて いう？", [
      ["Finally, it works!", "ついに、うごいた！", "Yes! We did it!", "うん！ やったね！"],
      ["Hooray! It's walking!", "やったー！ あるいてる！", "Yes! It's so cute!", "うん！ すごく かわいい！"],
    ]),
    T("Our doll is bringing you tea! Do you want some?", "にんぎょうが おちゃを もって きたよ！ のむ？", [
      ["Yes, please! Thank you!", "うん、おねがい！ ありがとう！", "Careful, it's hot!", "きを つけて、あついよ！"],
      ["Yes! Thank you, little doll!", "うん！ ありがとう、にんぎょうさん！", "Look! It's bowing to you! So polite!", "みて！ きみに おじぎ してる！ れいぎ ただしい！"],
    ]),
  ], ["Great teamwork! Our doll works!", "すてきな チームワーク！ にんぎょうが うごいたね！"]),

  L(549, "haru", [
    T("I turned the key on my car and let it go. But it's not moving! What happened?", "くるまの ネジを まいて てを はなしたんだ。でも うごかない！ どう なったの？", [
      ["It didn't work.", "うまく いかなかったね。", "Yeah... I'm so sad.", "うん… すごく かなしい。"],
      ["Oh no! The car is stuck!", "あらら！ くるまが うごかないね！", "Yes, it's stuck. I'm sad.", "うん、うごかない。かなしいな。"],
    ]),
    T("Let's find out. Ask me something!", "しらべよう。なにか きいて！", [
      ["What went wrong?", "なにが いけなかったの？", "Well, I'm not sure.", "えーと、よく わからない。"],
      ["Haru, what went wrong?", "ハル、なにが いけなかったの？", "I don't know. Let's check!", "わからない。しらべて みよう！"],
    ]),
    T("Look at the wheels. Are they OK?", "タイヤを みて。だいじょうぶ？", [
      ["No. The wheels are too tight.", "ううん。タイヤが きつすぎるよ。", "Oh, you're right! That's the problem!", "あっ、ほんとだ！ それが げんいん だ！"],
      ["No, they're too tight!", "ううん、きつすぎる！", "Oh! You're right!", "あっ！ そのとおり！"],
    ]),
    T("Oh no. I'm not good at this. I want to stop!", "あーあ。ぼく、こういうの にがて なんだ。もう やめたい！", [
      ["Don't give up!", "あきらめないで！", "Thanks! OK, I won't give up!", "ありがとう！ よし、あきらめない！"],
      ["It's OK! Let's try again!", "だいじょうぶ！ もう いちど やろう！", "Thanks! You're right!", "ありがとう！ そうだね！"],
    ]),
    T("So, what should we do now?", "じゃあ、いま なにを したら いい？", [
      ["Let's remake it.", "つくりなおそう。", "Yes! Let's loosen the wheels!", "うん！ タイヤを ゆるめよう！"],
      ["Let's remake it together!", "いっしょに つくりなおそう！", "Yes! Together is better!", "うん！ いっしょの ほうが いいね！"],
    ]),
  ], ["Look! It's moving now! Thanks for helping me!", "みて！ うごいたよ！ てつだって くれて ありがとう！"]),

  L(550, "riko", [
    T("Welcome to the How-To Show! What will you show us today?", "つくりかた はっぴょうかいへ ようこそ！ きょうは なにを みせて くれるの？", [
      ["Today, I'll show you how to make a paper plane.", "きょうは、かみひこうきの つくりかたを みせるね。", "A paper plane! How fun!", "かみひこうき！ たのしそう！"],
      ["Today, I'll show you how to make a paper cup.", "きょうは、かみコップの つくりかたを みせるね。", "A paper cup! Great idea!", "かみコップ！ いい アイデア！"],
      ["Today, I'll show you how to make 〇〇.", "きょうは、〇〇 の つくりかたを みせるね。", "Oh, how exciting!", "わあ、わくわくする！"],
    ]),
    T("Please tell us the first steps!", "さいしょの ステップを おしえて！", [
      ["First, get some paper. Next, fold it in half.", "まず、かみを よういして。つぎに、はんぶんに おって。", "Got it! Paper, then fold!", "わかった！ かみ、それから おる！"],
      ["First, cut a square. Next, fold it in half.", "まず、しかくを きって。つぎに、はんぶんに おって。", "Got it! A square, then fold!", "わかった！ しかく、それから おる！"],
    ]),
    T("What do we do then?", "それから どう するの？", [
      ["Then, fold the corners. Finally, open it up!", "それから、かどを おって。さいごに、ひらいて！", "Wow! That's so easy!", "わあ！ すごく かんたん！"],
      ["Then, fold it again. Finally, it's done!", "それから、もう いちど おって。さいごに、できあがり！", "Wow! You make it look easy!", "わあ！ かんたんそうに みえるね！"],
    ]),
    T("Can I try it, too?", "わたしも やって いい？", [
      ["Sure! Here's some paper.", "いいよ！ はい、かみ。", "Thanks! Look, I made one!", "ありがとう！ みて、できたよ！"],
      ["Of course! Let's do it together.", "もちろん！ いっしょに やろう。", "Yay! Look, we made two!", "やった！ みて、2つ できた！"],
    ]),
    T("That was a great show! What do you say at the end?", "すてきな はっぴょう だったね！ さいごに なんて いう？", [
      ["Thank you for watching!", "みて くれて ありがとう！", "Listen! Everyone is clapping!", "きいて！ みんな はくしゅ してるよ！"],
      ["That's all! Thank you for watching!", "これで おわり！ みて くれて ありがとう！", "Yes! Everyone loved it!", "うん！ みんな とても よろこんでたよ！"],
    ]),
    T("Next, it's my turn! I'll show you how to make a pinwheel. Are you ready?", "つぎは わたしの ばん！ かざぐるまの つくりかたを みせるね。じゅんびは いい？", [
      ["Yes! I'm ready!", "うん！ じゅんび できた！", "Great! Let's start!", "よし！ はじめよう！"],
      ["Yes! I love pinwheels!", "うん！ かざぐるま だいすき！", "Me too! They spin so fast!", "わたしも！ くるくる まわるよね！"],
    ]),
  ], ["Thank you for coming to the How-To Show!", "つくりかた はっぴょうかいに きて くれて ありがとう！"]),

  L(551, "riko", [
    T("Let's pretend I'm new here. What do I have to do first?", "わたしが ここに きたばかりの ふりを するね。まず なにを しなきゃ いけない？", [
      ["You have to wear goggles.", "ゴーグルを つけなきゃ いけないよ。", "Goggles? OK! I'm putting them on.", "ゴーグル？ わかった！ いま つけるね。"],
      ["You have to wear goggles. They keep your eyes safe.", "ゴーグルを つけなきゃ いけないよ。めを まもって くれるの。", "Oh, I see! OK, goggles on!", "なるほど！ よし、ゴーグル つけた！"],
    ]),
    T("Got them on! What else?", "つけたよ！ ほかには？", [
      ["You have to wear gloves.", "てぶくろを つけなきゃ いけないよ。", "Gloves! OK, done!", "てぶくろ！ よし、できた！"],
      ["You have to tie back long hair.", "ながい かみは むすばなきゃ いけないよ。", "OK! My hair is tied back now.", "わかった！ かみを むすんだよ。"],
    ]),
    T("Now you're the master, and I'll ask you. Do I have to wear goggles all the time?", "こんどは きみが おやかた。わたしが きくね。ゴーグルは ずっと つけなきゃ いけない？", [
      ["Yes, you do.", "うん、そうだよ。", "OK! I'll keep them on!", "わかった！ ずっと つけて おくね！"],
      ["Yes! They protect your eyes.", "うん！ めを まもって くれるよ。", "OK! My eyes are safe!", "わかった！ めは あんぜん！"],
    ]),
    T("Now I'm the master. Ask me something!", "こんどは わたしが おやかた。なにか きいて！", [
      ["Do I have to wear gloves, too?", "てぶくろも つけなきゃ いけない？", "Yes, you do! Gloves keep your hands safe.", "うん、そうだよ！ てぶくろは てを まもって くれるの。"],
      ["Do I have to clean up?", "かたづけを しなきゃ いけない？", "Yes, you do! A clean workshop is safe.", "うん、そうだよ！ きれいな こうぼうは あんぜん なの。"],
    ]),
    T("Look! Birimo is a robot. Does he have to wear goggles?", "みて！ ビリモは ロボット だよ。ゴーグルを つけなきゃ いけない？", [
      ["Yes, he does! Everyone has to.", "うん、つけなきゃ！ みんな そうだよ。", "Ha ha! He looks so funny!", "あはは！ すごく おもしろい かお！"],
      ["Yes! Everyone has to wear goggles.", "うん！ みんな ゴーグルを つけなきゃ いけないよ。", "That's right! Safety first!", "そのとおり！ あんぜん だいいち！"],
    ]),
  ], ["Now we're ready to work safely!", "これで あんぜんに さぎょう できるね！"]),

  L(552, "birimo", [
    T("Oh, look! There's a hot machine on the table. A little boy wants to touch it. What should I tell him?", "あっ、みて！ テーブルに あつい きかいが ある。ちいさな おとこのこが さわりたがってる。なんて いえば いい？", [
      ["You must not touch it.", "さわっては いけないよ。", "OK! I'll tell him. Stop!", "わかった！ いって くるね。ストップ！"],
      ["Stop! You must not touch it!", "ストップ！ さわっては いけないよ！", "Good! He pulled his hand back.", "よかった！ てを ひっこめたよ。"],
    ]),
    T("He asks why. What do I say?", "どうしてって きいてるよ。なんて いう？", [
      ["It's hot.", "あついからだよ。", "Right! It's very hot!", "そうだね！ とても あついよね！"],
      ["It's hot. You can get hurt.", "あついよ。けがを するよ。", "Right! He understands now.", "そうだね！ わかって くれたよ。"],
    ]),
    T("Now he wants to use the hot parts. When can he use them?", "こんどは あつい パーツを つかいたいって。いつ つかえるの？", [
      ["You must wait.", "まって いなくちゃ いけないよ。", "OK! Let's wait together!", "わかった！ いっしょに まとう！"],
      ["You must wait until they cool down.", "さめるまで またなければ いけないよ。", "OK! He'll wait.", "わかった！ まつって。"],
    ]),
    T("Look at this sign. It says, “Danger! Hot!” What must we do?", "この かんばんを みて。きけん！ あつい！って かいて あるよ。どう しなきゃ いけない？", [
      ["We must not touch it.", "さわっては いけないね。", "Right! Hands away!", "そうだね！ てを はなして！"],
      ["We must be careful.", "きを つけなきゃ いけないね。", "Right! Very careful!", "そうだね！ よく きを つけよう！"],
    ]),
    T("Oops! Haru is running in the workshop! What do we tell him?", "あっ！ ハルが こうぼうで はしってる！ なんて いおう？", [
      ["You must not run!", "はしっては いけないよ！", "Good! He stopped running.", "よかった！ はしるのを やめたよ。"],
      ["You must walk!", "あるかなくちゃ だめだよ！", "Good! He's walking now.", "よかった！ いまは あるいてるよ。"],
    ]),
  ], ["Safety first! Thanks for helping me!", "あんぜん だいいち！ てつだって くれて ありがとう！"]),

  L(553, "haru", [
    T("I'm making a birthday card, but it's taking so long! I'm so worried!", "たんじょうびカードを つくってるけど、すごく じかんが かかるんだ！ しんぱいだよ！", [
      ["You don't have to hurry.", "いそがなくて いいよ。", "Really? Thanks. I feel better.", "ほんと？ ありがとう。ほっと した。"],
      ["It's OK. Take your time.", "だいじょうぶ。ゆっくりで いいよ。", "Thanks. OK, I'll go slowly.", "ありがとう。よし、ゆっくり やるね。"],
    ]),
    T("But look. This line isn't straight!", "でも みて。この せん、まっすぐじゃ ない！", [
      ["You don't have to be perfect.", "かんぺきじゃ なくて いいよ。", "Really? Thanks!", "ほんと？ ありがとう！"],
      ["That's OK! It looks really nice.", "だいじょうぶ！ すごく すてきだよ。", "Thanks! You're kind.", "ありがとう！ やさしいね。"],
    ]),
    T("This card is for my mom. Do you make cards, too?", "この カードは ママに あげるんだ。きみも カードを つくる？", [
      ["Yes! I made a card for my dad.", "うん！ パパに カードを つくったよ。", "Nice! Handmade cards are special!", "いいね！ てづくりの カードは とくべつ だよね！"],
      ["No, but I want to try!", "ううん、でも やって みたい！", "Let's make one together someday!", "いつか いっしょに つくろう！"],
    ]),
    T("Oh no, everyone is finished! I'm still working!", "あーあ、みんな おわってる！ ぼくは まだ やってる！", [
      ["Take your time.", "ゆっくりで いいよ。", "Thanks! You're a good friend.", "ありがとう！ いい ともだち だね。"],
      ["You don't have to hurry. We can wait.", "いそがなくて いいよ。まってるよ。", "Thanks! I'll finish soon.", "ありがとう！ もうすぐ おわるよ。"],
    ]),
    T("Done! Look! What do you think?", "できた！ みて！ どう おもう？", [
      ["It's beautiful! Your mom will love it!", "きれい！ ママ、きっと よろこぶよ！", "Thank you! I'm so happy!", "ありがとう！ すごく うれしい！"],
      ["Wow! It looks great!", "わあ！ すごく いいね！", "Thanks! I worked hard!", "ありがとう！ がんばったんだ！"],
    ]),
  ], ["Thanks for being so kind to me!", "やさしく して くれて ありがとう！"]),

  L(554, "riko", [
    T("Let's pretend I'm the workshop master. These are my tools. Do you need anything?", "わたしが こうぼうの おやかたの ふりを するね。これは わたしの どうぐ。なにか いる？", [
      ["Yes! May I use this hammer?", "はい！ この かなづちを つかっても いいですか？", "Sure!", "いいよ！"],
      ["Yes, please. May I use this saw?", "はい、おねがいします。この のこぎりを つかっても いいですか？", "Of course!", "もちろん！"],
      ["Yes! May I use this 〇〇?", "はい！ この 〇〇 を つかっても いいですか？", "OK!", "いいよ！"],
    ]),
    T("Be careful with it. Here you are.", "きを つけてね。はい、どうぞ。", [
      ["Thank you!", "ありがとう！", "You're welcome!", "どういたしまして！"],
      ["Thank you! I'll be careful.", "ありがとう！ きを つけるね。", "Good! Safety first!", "いいね！ あんぜん だいいち！"],
    ]),
    T("Now I'm making a box. I need some glue. You have glue! May I use it?", "いま はこを つくってるの。のりが いるな。きみ、のりを もってるね！ つかっても いい？", [
      ["Sure. Here you are.", "いいよ。はい、どうぞ。", "Thank you so much!", "ほんとうに ありがとう！"],
      ["Of course! Here's the glue.", "もちろん！ はい、のり。", "Thanks! You're kind!", "ありがとう！ やさしいね！"],
    ]),
    T("Oh, look. This whistle is fun! Ask me!", "あっ、みて。この ふえ、おもしろいよ！ きいてみて！", [
      ["May I use this whistle?", "この ふえを つかっても いいですか？", "Sure. But not too loud!", "いいよ。でも おおきな おとは だめ！"],
      ["May I blow the whistle?", "ふえを ふいても いいですか？", "OK! But just one time!", "いいよ！ でも 1かい だけね！"],
    ]),
    T("Oh, you're looking at my scissors! I'm using them now. You can use them after me. Sorry!", "あっ、わたしの はさみを みてるね！ いま わたしが つかってるの。わたしの あとで つかってね。ごめんね！", [
      ["That's OK. Thanks!", "だいじょうぶ。ありがとう！", "Thanks for waiting!", "まって くれて ありがとう！"],
      ["It's OK. I can wait.", "だいじょうぶ。まてるよ。", "Thanks! Here they are now.", "ありがとう！ はい、どうぞ。"],
    ]),
  ], ["You asked so nicely! Thank you!", "とても ていねいに きけたね！ ありがとう！"]),

  L(555, "kiko", [
    T("Let's make a rules poster for the workshop! What's rule number one?", "こうぼうの きまりポスターを つくろう！ きまり その1は？", [
      ["Rule number one: We must wear goggles.", "きまり その1：ゴーグルを つけなければ ならない。", "Good one! I'll write it big!", "いいね！ おおきく かくね！"],
      ["Rule number one: We must clean up.", "きまり その1：かたづけを しなければ ならない。", "Yes! A clean room is nice!", "そう！ きれいな へやは いいよね！"],
      ["Rule number one: We must 〇〇.", "きまり その1：〇〇 しなければ ならない。", "Good idea! I'll write it down!", "いい かんがえ！ かいて おくね！"],
    ]),
    T("What's rule number two?", "きまり その2は？", [
      ["Rule number two: We have to share tools.", "きまり その2：どうぐは みんなで つかわなければ ならない。", "Yes! Sharing is important!", "そう！ みんなで つかうのは だいじ！"],
      ["Rule number two: We have to be quiet.", "きまり その2：しずかに しなければ ならない。", "Yes! Then we can think!", "そう！ そうすれば よく かんがえられるね！"],
    ]),
    T("And rule number three?", "じゃあ、きまり その3は？", [
      ["We should help each other!", "たすけあう ほうが いいよ！", "I love that one!", "それ だいすき！"],
      ["We should say thank you.", "ありがとうを いう ほうが いいよ。", "Yes! Thank you is a magic word!", "そう！ ありがとうは まほうの ことば！"],
    ]),
    T("Can we run in the workshop?", "こうぼうで はしっても いい？", [
      ["No! We must not run.", "だめ！ はしっては いけないよ。", "Right! Let's add that, too!", "そうだね！ それも かこう！"],
      ["No. We have to walk.", "ううん。あるかなくちゃ いけないよ。", "Right! Walking is safe!", "そうだね！ あるくのが あんぜん！"],
    ]),
    T("I'll draw the pictures! What should I draw?", "わたしが えを かくね！ なにを かこうか？", [
      ["Goggles and a big broom!", "ゴーグルと おおきな ほうき！", "OK! Goggles and a broom!", "よし！ ゴーグルと ほうき！"],
      ["Some friends helping each other!", "たすけあう ともだち！", "OK! Happy friends!", "よし！ たのしそうな ともだち！"],
    ]),
    T("The poster is done! Where should we put it?", "ポスターが できた！ どこに はろうか？", [
      ["On the door!", "ドアに！", "Good idea! Everyone can see it!", "いい かんがえ！ みんなが みられるね！"],
      ["Next to the window!", "まどの よこに！", "Nice! It's easy to see there!", "いいね！ そこなら よく みえる！"],
    ]),
  ], ["Our poster looks great! Let's follow the rules!", "ポスター、すてき！ きまりを まもろうね！"]),

  L(556, "birimo", [
    T("I worked all day. Now my head feels heavy. How do I look?", "1にちじゅう はたらいたんだ。いま あたまが おもいの。ぼく、どう みえる？", [
      ["You look tired.", "つかれてる みたい。", "Yes, I'm so tired.", "うん、すごく つかれたよ。"],
      ["You look tired, Birimo.", "ビリモ、つかれてる みたい。", "Yes, I'm very tired.", "うん、とても つかれた。"],
    ]),
    T("What should I do?", "どう したら いい？", [
      ["You should rest.", "やすんだ ほうが いいよ。", "OK, I'll lie down.", "わかった、よこに なるね。"],
      ["You should sleep a little.", "すこし ねた ほうが いいよ。", "A little nap! Good idea!", "ちょっと おひるね！ いい かんがえ！"],
    ]),
    T("But I want to finish my toy tonight!", "でも こんや おもちゃを しあげたいんだ！", [
      ["You shouldn't work too late.", "おそくまで さぎょう しない ほうが いいよ。", "OK, you're right. I can finish it tomorrow.", "うん、そうだね。あした しあげれば いいね。"],
      ["You shouldn't stay up late.", "よふかし しない ほうが いいよ。", "OK. I'll finish it tomorrow.", "わかった。あした しあげるね。"],
    ]),
    T("My throat is dry, too!", "のども からからだよ！", [
      ["You should drink some water.", "おみずを のんだ ほうが いいよ。", "Thanks! The water is so cold!", "ありがとう！ おみず、すごく つめたい！"],
      ["Here's some water. Drink it slowly.", "はい、おみず。ゆっくり のんでね。", "Thanks! That's much better!", "ありがとう！ ずっと らくに なった！"],
    ]),
    T("I feel a little better. Can I play a game now?", "すこし よく なったよ。いま ゲームを しても いい？", [
      ["You should rest first.", "まず やすんだ ほうが いいよ。", "OK, OK! I'll go to bed.", "わかった、わかった！ ねるね。"],
      ["You shouldn't play now. Go to bed!", "いまは あそばない ほうが いいよ。ねてね！", "You're right! Bed first!", "そうだね！ まずは ねる！"],
    ]),
  ], ["Thanks for taking care of me! Good night!", "やさしく して くれて ありがとう！ おやすみ！"]),

  L(557, "haru", [
    T("I want to play your favorite game. But I don't know the rules. What do I have to do first?", "きみの すきな ゲームを したいな。でも ルールを しらないんだ。まず なにを しなきゃ いけない？", [
      ["First, you have to roll the dice.", "まず、サイコロを ふらなきゃ いけないよ。", "OK! Roll the dice. Got it!", "よし！ サイコロを ふるんだね。わかった！"],
      ["First, you have to pick a card.", "まず、カードを 1まい ひかなきゃ いけないよ。", "OK! Pick a card. Easy!", "よし！ カードを ひくんだね。かんたん！"],
      ["First, you have to 〇〇.", "まず、〇〇 しなきゃ いけないよ。", "OK! That sounds easy!", "よし！ かんたんそう！"],
    ]),
    T("What can I do then?", "それから なにが できるの？", [
      ["Then, you can move your piece.", "それから、コマを すすめられるよ。", "Great! Here I go!", "やった！ いくよ！"],
      ["Then, you can take a star.", "それから、ほしを 1つ もらえるよ。", "A star! I want lots of stars!", "ほし！ たくさん ほしいな！"],
    ]),
    T("Can I look at the cards first?", "さきに カードを みても いい？", [
      ["No! You must not look at the cards.", "だめ！ カードを みては いけないよ。", "Oops! Sorry!", "おっと！ ごめん！"],
      ["No. You must not peek!", "ううん。のぞいては いけないよ！", "OK, no peeking!", "わかった、のぞかない！"],
    ]),
    T("How do you win?", "どうやったら かてるの？", [
      ["The first player at the goal wins!", "さいしょに ゴールした ひとの かち！", "OK! I'll try hard!", "よし！ がんばるぞ！"],
      ["You have to get five stars.", "ほしを 5つ あつめなきゃ いけないよ。", "Five stars! I can do it!", "ほし 5つ！ できるよ！"],
    ]),
    T("Can I go first?", "ぼくが さきに やっても いい？", [
      ["Sure! You can go first.", "いいよ！ さきに やって いいよ。", "Yay! Let's play!", "やった！ あそぼう！"],
      ["OK! Here's the dice.", "いいよ！ はい、サイコロ。", "Thanks! Here I go!", "ありがとう！ いくよ！"],
    ]),
  ], ["This game is so fun already!", "この ゲーム、もう たのしい！"]),

  L(558, "riko", [
    T("Let's play a board game! I rolled a four. One, two, three, four. Now, whose turn is it?", "ボードゲームを しよう！ 4が でたよ。1、2、3、4。さて、だれの ばん？", [
      ["It's my turn!", "わたしの ばん！", "Go ahead! Roll the dice!", "どうぞ！ サイコロを ふって！"],
      ["Me! Let me roll!", "わたし！ ふらせて！", "OK! Roll it!", "いいよ！ ふって！"],
    ]),
    T("You rolled a five! Count the spaces!", "5が でたね！ マスを かぞえて！", [
      ["One, two, three, four, five!", "1、2、3、4、5！", "Oh! It's a squid square!", "あっ！ イカの マス だ！"],
      ["OK! Five spaces!", "よし！ 5マス！", "Oh! You're on a squid square!", "あっ！ イカの マスに とまったね！"],
    ]),
    T("What does the squid square say?", "イカの マスには なんて かいて ある？", [
      ["Go back two spaces.", "2マス もどる。", "Oops! Bad luck!", "あーあ！ ざんねん！"],
      ["It says, go back two spaces.", "2マス もどるって かいて あるよ。", "Oh no! Bad luck!", "あらら！ ざんねん！"],
    ]),
    T("Now, who's next? I forgot!", "さて、つぎは だれ？ わすれちゃった！", [
      ["It's your turn!", "きみの ばん だよ！", "Oh, it's my turn! Thanks!", "あっ、わたしの ばんか！ ありがとう！"],
      ["Whose turn is it? Let's check!", "だれの ばん かな？ たしかめよう！", "Let's see... It's my turn!", "えーと… わたしの ばん だ！"],
    ]),
    T("I rolled a six! How many spaces can I move?", "6が でた！ なんマス すすめる？", [
      ["You can move six spaces!", "6マス すすめるよ！", "One, two... six! I'm on the star!", "1、2… 6！ ほしの マスに ついた！"],
      ["Six spaces! Go, go!", "6マス！ いけ、いけ！", "Yay! I'm on the star!", "やった！ ほしの マスだ！"],
    ]),
  ], ["That was fun! Let's play again!", "たのしかった！ また やろうね！"]),

  L(559, "haru", [
    T("Let's play cards. Oh, look, I took three cards! What do you say?", "トランプを しよう。あっ、みて、カードを 3まい とっちゃった！ なんて いう？", [
      ["That's not fair!", "それは ずるいよ！", "Oops! Really?", "おっと！ そう？"],
      ["Wait! You took three!", "まって！ 3まい とったよ！", "Oops! I did!", "おっと！ ほんとだ！"],
    ]),
    T("But I think three is OK. So, what should we do?", "でも 3まいでも いいと おもうんだけど。じゃあ、どう しよう？", [
      ["Let's check the rules.", "ルールを たしかめよう。", "OK. Oh, it says two cards.", "うん。あっ、2まいって かいて ある。"],
      ["Let's read the rules together.", "いっしょに ルールを よもう。", "OK. Look, it says two.", "うん。みて、2まいって。"],
    ]),
    T("You're right. Sorry!", "きみの いうとおり だね。ごめんね！", [
      ["It's OK. It's just a game.", "いいよ。ただの ゲーム だもん。", "Thanks! You're so nice.", "ありがとう！ やさしいね。"],
      ["That's OK! Let's play again.", "だいじょうぶ！ もう いちど やろう。", "Yes! Let's start again!", "うん！ さいしょから やろう！"],
    ]),
    T("Oh no, Birimo is hiding a card! What do we say?", "あっ、ビリモが カードを かくしてる！ なんて いおう？", [
      ["That's not fair! Give it back!", "それは ずるいよ！ かえして！", "Ha ha! He's giving it back!", "あはは！ かえして くれるって！"],
      ["No hiding cards!", "カードを かくしちゃ だめ！", "Ha ha! He said sorry!", "あはは！ ごめんねって いったよ！"],
    ]),
    T("OK, everyone. Let's have fun! Are you ready?", "よし、みんな。たのしもう！ じゅんびは いい？", [
      ["Yes! Let's play!", "うん！ あそぼう！", "Here we go! Shuffle, shuffle!", "いくよ！ シャッフル、シャッフル！"],
      ["Yes! I'm ready!", "うん！ じゅんび できた！", "OK! I'll give out the cards!", "よし！ カードを くばるね！"],
    ]),
  ], ["Playing fair is more fun!", "ずるを しない ほうが たのしいね！"]),

  L(560, "birimo", [
    T("I heard you made a new game! What's it called?", "あたらしい ゲームを つくったんだって！ なんて いう なまえ？", [
      ["It's called Star Quest!", "スタークエスト って いうの！", "Star Quest! Cool name!", "スタークエスト！ かっこいい なまえ！"],
      ["It's called Treasure Hunt!", "たからさがし って いうの！", "Treasure Hunt! Exciting!", "たからさがし！ わくわくする！"],
    ]),
    T("What do players have to do?", "プレイヤーは なにを しなきゃ いけないの？", [
      ["In our game, you have to answer quizzes.", "わたしたちの ゲームでは、クイズに こたえなきゃ いけないの。", "Quizzes! I love quizzes!", "クイズ！ ぼく、クイズ だいすき！"],
      ["In our game, you have to collect stars.", "わたしたちの ゲームでは、ほしを あつめなきゃ いけないの。", "Stars! So shiny!", "ほし！ キラキラだね！"],
    ]),
    T("Do I have to be fast?", "はやく なくちゃ いけない？", [
      ["No. You don't have to be fast.", "ううん。はやく なくても いいよ。", "Good! I'm a slow robot!", "よかった！ ぼく、ゆっくりな ロボット だから！"],
      ["No! You don't have to run.", "ううん！ はしらなくて いいよ。", "Good! I can't run fast!", "よかった！ はやく はしれないんだ！"],
    ]),
    T("How do you win?", "どうやったら かてるの？", [
      ["The first player with five stars wins!", "さいしょに ほしを 5つ あつめた ひとの かち！", "Five stars! I'll try!", "ほし 5つ！ がんばる！"],
      ["The first player with ten points wins!", "さいしょに 10てん とった ひとの かち！", "Ten points! I can do it!", "10てん！ できるよ！"],
    ]),
    T("Wow, it sounds fun! Now ask everyone. Ask if they have questions!", "わあ、たのしそう！ こんどは みんなに きいて。しつもんが あるか きいてみて！", [
      ["Any questions?", "しつもんは ありますか？", "Me! I have a question!", "はい！ しつもんが あるよ！"],
      ["OK! Any questions?", "はい！ しつもんは ありますか？", "Me, me! I have one!", "はい、はい！ 1つ あるよ！"],
    ]),
    T("Can four friends play together?", "ともだち 4にんで いっしょに あそべる？", [
      ["Yes! Four friends can play.", "うん！ 4にんで あそべるよ。", "Yay! Let's play right now!", "やった！ いますぐ あそぼう！"],
      ["Yes, they can! Let's all play!", "うん、あそべるよ！ みんなで あそぼう！", "Great! Let's ask our friends!", "いいね！ ともだちを よぼう！"],
    ]),
  ], ["What a fun game! Let's play it after the show!", "たのしい ゲーム！ はっぴょうの あとで あそぼうね！"]),

  L(561, "haru", [
    T("I think inventions are amazing. What's your favorite invention?", "はつめいって すごいと おもうんだ。きみの いちばん すきな はつめいは？", [
      ["My favorite is the telephone.", "いちばん すきなのは でんわ。", "The telephone! Good choice!", "でんわ！ いい えらびかた！"],
      ["I like the light bulb.", "でんきゅうが すき。", "The light bulb! So useful!", "でんきゅう！ とても べんり！"],
    ]),
    T("Why do you like it? How does it help people?", "どうして すきなの？ どう やくに たつの？", [
      ["The telephone helps people talk.", "でんわは ひとが はなすのを たすけて くれるの。", "Yes! Even people far away!", "そう！ とおくの ひととも！"],
      ["The light bulb helps people see at night.", "でんきゅうは よるでも ものが みえるように して くれるの。", "Yes! I can read at night!", "そう！ よるでも ほんが よめる！"],
    ]),
    T("Look at this round thing. It's a wheel! What does it do?", "この まるい ものを みて。しゃりん だよ！ なにを するの？", [
      ["The wheel helps people carry heavy things.", "しゃりんは ひとが おもい ものを はこぶのを たすけて くれるの。", "Yes! Wheels are everywhere!", "そう！ しゃりんは どこにでも あるね！"],
      ["It makes carrying things easier.", "ものを はこぶのを らくに して くれるの。", "Right! Bikes and cars have wheels!", "そのとおり！ じてんしゃも くるまも しゃりんが あるね！"],
    ]),
    T("And this one? It's a lamp. Guess what it does!", "これは？ ランプ だよ。なにを するか あてて！", [
      ["It lights up dark rooms.", "くらい へやを あかるく するよ。", "Right! No more dark rooms!", "そのとおり！ もう くらい へやは ない！"],
      ["It lights up the desk.", "つくえを あかるく するよ。", "Right! Now I can do my homework!", "そのとおり！ これで しゅくだいが できる！"],
    ]),
    T("Now you ask me! Ask about my favorite.", "こんどは きみが きいてみて！ ぼくの いちばん すきな ものを きいて。", [
      ["What's your favorite invention?", "いちばん すきな はつめいは なに？", "The bike! It makes going to the park easier!", "じてんしゃ！ こうえんに いくのが らくに なるよ！"],
      ["Haru, what's your favorite invention?", "ハル、いちばん すきな はつめいは なに？", "The bike! It makes trips easier!", "じてんしゃ！ おでかけが らくに なるよ！"],
    ]),
  ], ["Inventions make life better! I want to make one, too!", "はつめいで くらしが よく なるね！ ぼくも つくりたい！"]),

  L(562, "riko", [
    T("If you could make any machine, what would it be? Tell me about your dream machine!", "どんな きかいでも つくれるなら、なにに する？ きみの ゆめの きかいを おしえて！", [
      ["My machine can clean my room.", "わたしの きかいは へやを そうじ できるよ。", "A cleaning machine! I need one!", "そうじの きかい！ わたしも ほしい！"],
      ["My machine can cook dinner.", "わたしの きかいは ばんごはんを つくれるよ。", "A cooking machine! Yum!", "りょうりの きかい！ おいしそう！"],
      ["My machine can 〇〇.", "わたしの きかいは 〇〇 が できるよ。", "Wow! What a great idea!", "わあ！ すごい アイデア！"],
    ]),
    T("What does it look like?", "どんな みため なの？", [
      ["It has two long arms.", "ながい うでが 2ほん あるよ。", "Two long arms! So strong!", "ながい うでが 2ほん！ つよそう！"],
      ["It has big wheels and a light.", "おおきな タイヤと ライトが あるよ。", "Wheels! It can move fast!", "タイヤ！ はやく うごけるね！"],
    ]),
    T("What else can it do?", "ほかに なにが できるの？", [
      ["It can also fold my clothes!", "ふくを たたむ ことも できるよ！", "Wow! So helpful!", "わあ！ すごく たすかる！"],
      ["It can also sing songs!", "うたを うたう ことも できるよ！", "Ha ha! A singing machine!", "あはは！ うたう きかい！"],
    ]),
    T("Mine can fold my clothes. Now you ask me!", "わたしのは ふくを たためるの。こんどは きみが きいてみて！", [
      ["What else can it do?", "ほかに なにが できるの？", "It can play music, too!", "おんがくも ならせるよ！"],
      ["Does it have wings?", "はねは あるの？", "Yes! It has big rainbow wings!", "うん！ おおきな にじいろの はねが あるよ！"],
    ]),
    T("Let's put our machines together! What can our big machine do?", "わたしたちの きかいを あわせよう！ おおきな きかいは なにが できる？", [
      ["It can paint. It can also cook!", "えを かけるよ。りょうりも できるよ！", "Wow! The best machine ever!", "わあ！ さいこうの きかい！"],
      ["It can clean. It can also fly!", "そうじが できるよ。とぶ ことも できるよ！", "Wow! Let's build it!", "わあ！ つくろう！"],
    ]),
  ], ["Dream machines are so fun to think about!", "ゆめの きかいを かんがえるのって たのしいね！"]),

  L(563, "kiko", [
    T("Wow, what a cool machine! I want to try it. How can I start it?", "わあ、かっこいい きかい！ ためして みたい。どうやって うごかすの？", [
      ["You can start it by pushing this button.", "この ボタンを おせば うごかせるよ。", "Push... It's moving!", "おして… うごいた！"],
      ["You can start it by turning this handle.", "この ハンドルを まわせば うごかせるよ。", "Turn... It's moving!", "まわして… うごいた！"],
    ]),
    T("And this dial? What does it do?", "この ダイヤルは？ なにを するの？", [
      ["You can make it faster by turning it.", "まわすと はやく できるよ。", "Faster, faster! Wow!", "はやく、はやく！ わあ！"],
      ["It makes the machine faster.", "きかいを はやく するんだよ。", "Oh! It's going faster!", "あっ！ はやく なってる！"],
    ]),
    T("Oh no, it's too fast! How do I stop it?", "たいへん、はやすぎる！ どうやって とめるの？", [
      ["You can stop it by pulling this lever.", "この レバーを ひけば とめられるよ。", "Pull... It stopped! Thank you!", "ひいて… とまった！ ありがとう！"],
      ["You can stop it by pushing the red button.", "あかい ボタンを おせば とめられるよ。", "Push... It stopped! Thanks!", "おして… とまった！ ありがとう！"],
    ]),
    T("That was close! Can I try again?", "あぶなかった！ もう いちど やっても いい？", [
      ["Sure! Start it again.", "いいよ！ もう いちど うごかしてね。", "OK! Here I go!", "よし！ いくよ！"],
      ["Sure! But go slowly this time.", "いいよ！ でも こんどは ゆっくりね。", "OK! Slow and easy!", "わかった！ ゆっくり、ていねいに！"],
    ]),
    T("This machine makes cookies, too! How do I get the cookies?", "この きかい、クッキーも つくれるの！ どうやって クッキーを とるの？", [
      ["You can get them by opening this door.", "この とびらを あければ とれるよ。", "Yum! Fresh cookies!", "おいしそう！ やきたての クッキー！"],
      ["By pushing this button!", "この ボタンを おせば とれるよ！", "Click! Here come the cookies!", "カチッ！ クッキーが でて きた！"],
    ]),
  ], ["Thanks! I can use this machine now!", "ありがとう！ これで この きかいが つかえる！"]),

  L(564, "birimo", [
    T("I have an old milk carton. It's empty. I want to throw it away!", "ふるい ぎゅうにゅうパックが あるんだ。からっぽ だよ。すてたいな！", [
      ["Wait! Don't throw it away.", "まって！ すてないで。", "Oh! OK, I won't!", "えっ！ わかった、すてない！"],
      ["No! We can reuse it!", "だめ！ もう いちど つかえるよ！", "Reuse it? OK!", "もう いちど つかう？ わかった！"],
    ]),
    T("What can we make with it?", "それで なにが つくれる？", [
      ["We can reuse it as a pencil case.", "ふでばこと して つかえるよ。", "A pencil case! Smart!", "ふでばこ！ かしこい！"],
      ["We can remake it into a boat.", "ふねに つくりかえられるよ。", "A boat! Let's float it!", "ふね！ うかべて みよう！"],
    ]),
    T("And look, old newspapers! What about these?", "それに みて、ふるい しんぶん！ これは どう する？", [
      ["We can make paper hats with them!", "しんぶんで ぼうしが つくれるよ！", "Paper hats! I want one!", "かみの ぼうし！ ぼく ほしい！"],
      ["We can wrap presents in them.", "しんぶんで プレゼントを つつめるよ。", "Good idea! Pretty presents!", "いい かんがえ！ すてきな プレゼント！"],
    ]),
    T("Look, bottle caps! What can they be?", "みて、ペットボトルの キャップ！ なにに なるかな？", [
      ["They can be wheels!", "タイヤに なるよ！", "Wheels! For a toy car!", "タイヤ！ おもちゃの くるまに！"],
      ["Bottle caps can be eyes!", "キャップは めに なるよ！", "Eyes! For a robot!", "め！ ロボットに！"],
    ]),
    T("I thought it was trash. But it's treasure! What should we make first?", "ごみだと おもってた。でも たからもの だね！ まず なにを つくろう？", [
      ["We can remake it into a toy car!", "おもちゃの くるまに つくりかえられるよ！", "Yes! Vroom, vroom!", "うん！ ブーン、ブーン！"],
      ["Let's make a robot! This box can be the body.", "ロボットを つくろう！ この はこが からだに なるよ。", "Yes! A recycled robot!", "うん！ リサイクル ロボット！"],
    ]),
  ], ["Reuse and remake! That's so cool!", "もう いちど つかって、つくりなおす！ すごく いいね！"]),

  L(565, "haru", [
    T("Welcome to the Invention Fair! What did you invent? Please tell me about it!", "はつめい フェアへ ようこそ！ なにを はつめいしたの？ おしえて！", [
      ["This is my invention. It's a water robot.", "これが わたしの はつめい。みずやり ロボット だよ。", "A water robot! Cool!", "みずやり ロボット！ かっこいい！"],
      ["This is my invention. It's a magic umbrella.", "これが わたしの はつめい。まほうの かさ だよ。", "A magic umbrella! Wow!", "まほうの かさ！ わあ！"],
      ["This is my invention. It's a 〇〇.", "これが わたしの はつめい。〇〇 だよ。", "Wow! It looks great!", "わあ！ すてき！"],
    ]),
    T("What's it used for?", "なにに つかうの？", [
      ["It's used for watering plants.", "しょくぶつに みずを やるのに つかうよ。", "Plants love water! Nice!", "しょくぶつは みずが だいすき！ いいね！"],
      ["It's used for keeping you dry.", "ぬれないように するのに つかうよ。", "No more wet clothes!", "もう ふくが ぬれない！"],
    ]),
    T("How do I use it?", "どうやって つかうの？", [
      ["You can use it by pulling this string.", "この ひもを ひけば つかえるよ。", "Pull... Wow, it works!", "ひいて… わあ、うごいた！"],
      ["You can use it by pushing this button.", "この ボタンを おせば つかえるよ。", "Push... Wow, it works!", "おして… わあ、うごいた！"],
    ]),
    T("Is it heavy?", "おもい？", [
      ["No, it isn't. It's made of an old bottle.", "ううん、おもく ないよ。ふるい ボトルで できてるの。", "Great! It's easy to carry!", "いいね！ はこびやすい！"],
      ["No! It's very light.", "ううん！ とても かるいよ。", "Great! Kids can use it!", "いいね！ こどもでも つかえる！"],
    ]),
    T("Wonderful! Now finish your talk. Ask everyone!", "すばらしい！ じゃあ はっぴょうを おわらせて。みんなに きいて！", [
      ["Any questions?", "しつもんは ありますか？", "Me! I have one!", "はい！ 1つ あるよ！"],
      ["Thank you! Any questions?", "ありがとう！ しつもんは ありますか？", "Yes! I have a question!", "はい！ しつもんが あるよ！"],
    ]),
    T("Can I try it again?", "もう いちど ためして いい？", [
      ["Sure! Here you are.", "いいよ！ はい、どうぞ。", "Thank you! Wow, it works!", "ありがとう！ わあ、うごいた！"],
      ["Of course! Be careful!", "もちろん！ きを つけてね！", "Thanks! It's so fun!", "ありがとう！ すごく たのしい！"],
    ]),
  ], ["What a wonderful invention! Thanks for showing me!", "すてきな はつめい！ みせて くれて ありがとう！"]),

  L(566, "riko", [
    T("I have a puzzle box, but I can't open it. Here's the hint: squeeze, turn, pull. What do I do first?", "なぞときの はこが あるけど、あけられないの。ヒントは、にぎって、まわして、ひっぱって。まず なにを する？", [
      ["Squeeze it.", "にぎって。", "OK! I'm squeezing it!", "よし！ にぎってるよ！"],
      ["Squeeze it first!", "まず にぎって！", "OK! Squeeze, squeeze!", "よし！ ぎゅっ、ぎゅっ！"],
    ]),
    T("What's next?", "つぎは？", [
      ["Turn it.", "まわして。", "OK! Turn, turn...", "よし！ くるくる…"],
      ["Turn the top.", "うえを まわして。", "OK! I'm turning the top!", "よし！ うえを まわしてるよ！"],
    ]),
    T("And then?", "それから？", [
      ["Pull it.", "ひっぱって。", "Pull... Nothing happened!", "ひっぱって… なにも おきない！"],
      ["Pull it hard!", "つよく ひっぱって！", "Pull... Oh no, nothing!", "ひっぱって… あれ、なにも おきない！"],
    ]),
    T("It's still closed! Let's think together!", "まだ しまってる！ いっしょに かんがえよう！", [
      ["What should we do next?", "つぎは どう したら いい？", "Good question! Look at the hint card.", "いい しつもん！ ヒントカードを みて。"],
      ["Let's read the hint again!", "ヒントを もう いちど よもう！", "Good idea! Look, there's small writing!", "いい かんがえ！ みて、ちいさな もじが ある！"],
    ]),
    T("It says, squeeze the sides first. Can you try?", "まず よこを にぎるって かいて ある。やって みて くれる？", [
      ["Sure! Squeeze the sides. Turn the top. Pull it!", "いいよ！ よこを にぎって。うえを まわして。ひっぱって！", "It's open! There's a piece of paper inside!", "あいた！ なかに かみが ある！"],
      ["OK! Squeeze, turn, pull!", "いいよ！ にぎって、まわして、ひっぱって！", "It's open! You did it!", "あいた！ やったね！"],
    ]),
  ], ["Look! It's a plan for a big machine!", "みて！ おおきな きかいの せっけいず だよ！"]),

  L(567, "kiko", [
    T("Oh no, my old music box stopped working. Can you look at it?", "あーあ、ふるい オルゴールが うごかなく なっちゃった。みて くれる？", [
      ["Sure! Let's see... It's broken.", "いいよ！ えーと… こわれてるね。", "Oh no! I love this music box.", "そんな！ この オルゴール だいすき なのに。"],
      ["OK. Oh, it's broken.", "いいよ。あっ、こわれてる。", "Really? Oh no!", "ほんと？ そんな！"],
    ]),
    T("My grandma gave it to me. I'm so sad!", "おばあちゃんが くれたの。すごく かなしい！", [
      ["Don't be sad. We can fix it!", "かなしまないで。なおせるよ！", "Thank you! You're so kind.", "ありがとう！ やさしいね。"],
      ["Let's think. What should we do?", "かんがえよう。どう したら いい？", "OK! Let's look at it closely.", "うん！ よく みて みよう。"],
    ]),
    T("What should we check first?", "まず なにを しらべたら いい？", [
      ["We should check the motor first.", "まず モーターを しらべた ほうが いいよ。", "OK! The motor looks fine.", "よし！ モーターは だいじょうぶ そう。"],
      ["We should open the box first.", "まず はこを あけた ほうが いいよ。", "OK! Let's look inside.", "よし！ なかを みて みよう。"],
    ]),
    T("Look! This little spring is broken. What do we need?", "みて！ この ちいさな ばねが こわれてる。なにが いる？", [
      ["We have to find a new spring.", "あたらしい ばねを さがさなきゃ いけないね。", "Yes! There are springs in the recycling corner!", "うん！ リサイクル コーナーに ばねが あるよ！"],
      ["We have to get a new one.", "あたらしいのを てに いれなきゃ いけないね。", "Right! Let's look in the recycling corner!", "そうだね！ リサイクル コーナーを さがそう！"],
    ]),
    T("I found one! Now what?", "みつけた！ つぎは？", [
      ["We should put it in carefully.", "ていねいに いれた ほうが いいよ。", "OK! Slowly... It's in!", "よし！ ゆっくり… はいった！"],
      ["We should ask for help.", "てつだって もらった ほうが いいよ。", "Good idea! Haru is good at this!", "いい かんがえ！ ハルは これが とくい なの！"],
    ]),
  ], ["Listen! The music is back! Thank you!", "きいて！ おんがくが もどった！ ありがとう！"]),

  L(568, "birimo", [
    T("I want to make something fun, but I need a how-to card. What's the title?", "たのしい ものを つくりたいけど、つくりかたカードが いるんだ。タイトルは なに？", [
      ["How to make a paper cup.", "かみコップの つくりかた。", "A paper cup! I'm thirsty!", "かみコップ！ のどが かわいた！"],
      ["How to make a paper boat.", "かみの ふねの つくりかた。", "A boat! Let's float it!", "ふね！ うかべて みよう！"],
      ["How to make 〇〇.", "〇〇 の つくりかた。", "Fun! Let's write it!", "たのしそう！ かこう！"],
    ]),
    T("Great title! What's the first step?", "いい タイトル！ さいしょの ステップは？", [
      ["First, fold the paper in half.", "まず、かみを はんぶんに おる。", "Got it! I'll write that.", "わかった！ そう かくね。"],
      ["First, get a square piece of paper.", "まず、しかくい かみを 1まい よういする。", "Got it! A square!", "わかった！ しかく だね！"],
    ]),
    T("What comes next?", "つぎは なに？", [
      ["Next, fold the corners.", "つぎに、かどを おる。", "OK! I'm folding the corners!", "よし！ かどを おってるよ！"],
      ["Next, fold it again.", "つぎに、もう いちど おる。", "OK! I'm folding it again!", "よし！ もう いちど おってるよ！"],
    ]),
    T("And the last step?", "じゃあ、さいごの ステップは？", [
      ["Finally, open it up!", "さいごに、ひらく！", "Done! Let me try it!", "できた！ ためして みるね！"],
      ["Finally, it's ready!", "さいごに、できあがり！", "Hooray! Let me try it!", "やったー！ ためして みるね！"],
    ]),
    T("It works! Should we draw pictures on the card?", "うまく いった！ カードに えも かこうか？", [
      ["Yes! Let's draw each step.", "うん！ ステップごとに えを かこう。", "Good idea! I'll draw step one!", "いい かんがえ！ ぼくが ステップ1を かくね！"],
      ["Yes! Pictures help people.", "うん！ えが あると わかりやすいよ。", "You're right! It's easy to follow!", "そうだね！ わかりやすい！"],
    ]),
  ], ["Our card is clear and easy! Well done, team!", "わかりやすい カード！ よく できたね、チーム！"]),

  L(569, "haru", [
    T("Our room is so messy after craft time! What should we do first?", "こうさくの あと、へやが ちらかってる！ まず なにを したら いい？", [
      ["First, we have to clean up.", "まず、かたづけを しなきゃ いけないね。", "OK! Let's start!", "よし！ はじめよう！"],
      ["First, we have to pick up the paper.", "まず、かみを ひろわなきゃ いけないね。", "OK! There's paper everywhere!", "よし！ かみが あちこちに ある！"],
    ]),
    T("What about the tools?", "どうぐは どう する？", [
      ["We must put the tools back.", "どうぐを もとに もどさなければ ならないよ。", "Yes! The wrench goes here.", "そう！ レンチは ここ。"],
      ["We must put them on the shelf.", "たなに おかなければ ならないよ。", "Yes! Back on the shelf!", "そう！ たなに もどそう！"],
    ]),
    T("This box is heavy. I can't carry it!", "この はこ、おもい。はこべないよ！", [
      ["You don't have to carry it alone.", "ひとりで はこばなくて いいよ。", "Thanks! Let's carry it together.", "ありがとう！ いっしょに はこぼう。"],
      ["You don't have to do it alone. I'll help!", "ひとりで やらなくて いいよ。てつだうね！", "Thanks! You're strong!", "ありがとう！ ちからもち だね！"],
    ]),
    T("What else should we do?", "ほかに なにを したら いい？", [
      ["We should say thank you.", "ありがとうを いった ほうが いいね。", "Yes! To the inventor!", "うん！ はつめいかに！"],
      ["We should write a thank-you note.", "おれいの メモを かいた ほうが いいね。", "Good idea! To the inventor!", "いい かんがえ！ はつめいかに！"],
    ]),
    T("Let's write a thank-you note! How should it start?", "おれいの メモを かこう！ どう はじめようか？", [
      ["Dear Inventor, thank you for your wonderful workshop!", "はつめいかさんへ、すてきな こうぼうを ありがとう！", "Perfect start!", "ばっちりな はじまり！"],
      ["Dear Inventor, thank you for everything!", "はつめいかさんへ、いろいろ ありがとう！", "Short and sweet!", "みじかくて すてき！"],
    ]),
    T("Look, the room is clean! How do you feel?", "みて、へやが きれいに なった！ どんな きもち？", [
      ["I'm happy! It looks great!", "うれしい！ すごく きれい！", "Me too! Great teamwork!", "ぼくも！ すてきな チームワーク！"],
      ["I feel great! We did it!", "さいこうの きもち！ やったね！", "Yes! We did it together!", "うん！ みんなで やったね！"],
    ]),
  ], ["Goodbye, workshop! Thank you!", "さようなら、こうぼう！ ありがとう！"]),

  L(570, "riko", [
    T("Welcome to the invention show! Please tell me about your machine!", "はつめい ショーへ ようこそ！ きみの きかいの ことを おしえて！", [
      ["We made a dream machine together!", "みんなで ゆめの きかいを つくったよ！", "A dream machine! Amazing!", "ゆめの きかい！ すごい！"],
      ["We made a music robot together!", "みんなで おんがく ロボットを つくったよ！", "A music robot! So cool!", "おんがく ロボット！ かっこいい！"],
    ]),
    T("What's it used for?", "なにに つかうの？", [
      ["It's used for making people smile.", "ひとを えがおに する ために つかうよ。", "Making people smile! I love that!", "ひとを えがおに！ すてき！"],
      ["It's used for painting rainbows.", "にじを かく ために つかうよ。", "Rainbows! How pretty!", "にじ！ きれい！"],
    ]),
    T("What parts does it have?", "どんな パーツが あるの？", [
      ["It has two long arms and a music box.", "ながい うでが 2ほんと、オルゴールが あるよ。", "Two arms! It can hug people!", "うでが 2ほん！ ひとを ぎゅっと できるね！"],
      ["It has a big paintbrush.", "おおきな ふでが あるよ。", "A paintbrush! Let's paint!", "ふで！ えを かこう！"],
    ]),
    T("How do you start it?", "どうやって うごかすの？", [
      ["You can start it by turning this handle.", "この ハンドルを まわす ことで うごかせるよ。", "Turn... It's moving!", "まわして… うごいた！"],
      ["You can start it by pushing this button.", "この ボタンを おす ことで うごかせるよ。", "Push... It's moving!", "おして… うごいた！"],
    ]),
    T("Can you tell us the steps?", "てじゅんを おしえて くれる？", [
      ["Sure! First, turn it on. Then, pull the lever.", "いいよ！ まず、スイッチを いれる。それから、レバーを ひく。", "Look! It's painting a rainbow!", "みて！ にじを かいてる！"],
      ["OK! First, turn it on. Then, wait a little.", "いいよ！ まず、スイッチを いれる。それから、すこし まつ。", "Look! It's playing music!", "みて！ おんがくを ならしてる！"],
    ]),
    T("Everyone is smiling! What do you want to say to them?", "みんな にこにこ してる！ みんなに なんて いいたい？", [
      ["Thank you for watching!", "みて くれて ありがとう！", "Listen! Everyone is clapping!", "きいて！ みんな はくしゅ してるよ！"],
      ["Thank you, everyone! We did it!", "みんな、ありがとう！ やったね！", "Yes! Great teamwork!", "うん！ すてきな チームワーク！"],
    ]),
  ], ["What a wonderful show! I'm so proud of our team!", "すてきな ショー だったね！ わたしたちの チーム、ほこらしいな！"]),
];
