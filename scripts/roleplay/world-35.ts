/**
 * run20 A: ワールド35（L1021〜1050・ちえの ぎじどう）の ロールプレイ台本。
 * L1021〜1050 は 小6（ステージ4・4〜6 ターン）。ほとんど 5 ターン、
 * ふりかえり・はっぴょう・ワールドの おわりの L1025・L1030・L1035・L1040・L1045・L1049・L1050 は 6 ターン。
 * 相手の セリフの あとに こどもが こたえ、相手は その こたえに 反応する。
 * 日本語は ひらがな・カタカナ だけ（ワールド1〜34 と そろえる）。
 */
import { L, T, type LessonRolePlay } from "./helpers";

export const WORLD_35: LessonRolePlay[] = [
  L(1021, "haru", [
    T("Let's pretend I'm Olive, the chairperson. Ding! Welcome to the Hall of Wisdom!", "ぼくは ぎちょうの オリーブって ことに しよう。チリン！ ちえの ぎじどうへ ようこそ！", [
      ["Thank you for inviting us!", "まねいて くれて ありがとう！", "You're very welcome! Come on in.", "どういたしまして！ さあ、はいって。"],
      ["Thank you for inviting us! What a big round hall!", "まねいて くれて ありがとう！ おおきくて まるい ホール だね！", "Yes! This is our meeting hall.", "そう！ ここが かいぎの ホールだよ。"],
    ]),
    T("Look at the seats. Why do you think they're in a circle?", "せきを みて。どうして まるく ならんで いると おもう？", [
      ["I think everyone can see each other.", "みんなが おたがいの かおを みられるから だと おもう。", "That's right! Nobody is hiding.", "そのとおり！ だれも かくれて いないんだ。"],
      ["Because nobody has to sit at the back.", "だれも うしろに すわらなくて いいから。", "Exactly! Everyone is in the front row.", "そうなんだ！ みんなが いちばん まえの れつ なんだよ。"],
    ]),
    T("So, what do you think of the Hall of Wisdom? Why?", "それで、ちえの ぎじどうを どう おもう？ どうして？", [
      ["I think it's wonderful because the seats are in a circle.", "せきが まるく ならんで いるから、すてきだと おもう。", "Thank you! We chose a circle on purpose.", "ありがとう！ わざと まるに したんだよ。"],
      ["I think it's great because it's so bright and big.", "とても あかるくて ひろいから、すごく いいと おもう。", "I'm so glad! The big windows let in lots of light.", "うれしいな！ おおきな まどから ひかりが たくさん はいるんだ。"],
    ]),
    T("Now let's switch! You're Olive, and I'm a new visitor. Hello! Who meets in this hall?", "こんどは こうたい！ きみが オリーブで、ぼくが あたらしい おきゃくさん。こんにちは！ この ホールでは だれが あつまるの？", [
      ["Children from many places meet here to talk.", "いろんな ところの こどもたちが ここに あつまって はなしあうの。", "Children from many places? How exciting!", "いろんな ところの こどもたち？ わくわく するね！"],
      ["Welcome to the Hall of Wisdom! Children from many places meet here to talk.", "ちえの ぎじどうへ ようこそ！ いろんな ところの こどもたちが ここに あつまって はなしあうの。", "Wow! I want to join the talk, too!", "わあ！ ぼくも はなしあいに くわわりたいな！"],
    ]),
    T("But I'm a little nervous about speaking. What should I do?", "でも、はなすのが ちょっと ドキドキ するんだ。どう すれば いい？", [
      ["Every voice matters! Raise your hand when you want to speak.", "みんなの こえが たいせつ！ はなしたい ときは てを あげてね。", "Raise my hand? OK, I'll try!", "てを あげれば いいんだね？ よし、やって みる！"],
      ["Take a deep breath. Every voice matters! Raise your hand when you want to speak.", "しんこきゅう してね。みんなの こえが たいせつ！ はなしたい ときは てを あげてね。", "A deep breath. OK! I feel better now.", "しんこきゅう。よし！ おちついて きた。"],
    ]),
  ], ["You were a great Olive! Let's start our first meeting!", "すてきな オリーブ だったよ！ さいしょの かいぎを はじめよう！"]),

  L(1022, "riko", [
    T("Let's pretend I'm Priya. My school has no uniforms. What's the council's first question?", "わたしは プリヤって ことに しよう。わたしの がっこうには せいふくが ないの。こども ぎかいの さいしょの しつもんは なに？", [
      ["Should students wear uniforms?", "せいとは せいふくを きるべき？", "Ooh, that's a big question!", "わあ、おおきな しつもんね！"],
      ["Here's the first question. Should students wear uniforms?", "さいしょの しつもんは これ。せいとは せいふくを きるべき？", "Uniforms! I'm so curious about them.", "せいふく！ すごく きに なるわ。"],
    ]),
    T("What do you think? Why?", "きみは どう おもう？ どうして？", [
      ["I think uniforms are good because we feel like one team.", "みんなが 1つの チームみたいに かんじるから、せいふくは いいと おもう。", "One team! That's a nice reason.", "1つの チーム！ すてきな りゆうね。"],
      ["I think uniforms are good because mornings are quick and easy.", "あさが はやくて らくだから、せいふくは いいと おもう。", "Quick mornings! I never thought of that.", "あさが はやい！ それは かんがえた ことが なかったわ。"],
    ]),
    T("Interesting! Can you give me an example?", "おもしろい！ れいを あげて くれる？", [
      ["Sure. On sports day, we all wear the same color and cheer together.", "うん。うんどうかいでは、みんな おなじ いろを きて いっしょに おうえん するの。", "Wow, that sounds like a real team!", "わあ、ほんとうの チームみたい！"],
      ["Sure. I don't have to choose my clothes every morning.", "うん。まいあさ ふくを えらばなくて いいの。", "I see. That saves a lot of time!", "なるほど。じかんが すごく せつやく できるね！"],
    ]),
    T("Well, at my school, I wear my favorite T-shirt every day. I think choosing clothes is more fun!", "でも、わたしの がっこうでは まいにち おきにいりの Tシャツを きて いるの。ふくを えらぶ ほうが たのしいと おもう！", [
      ["I see your point, but uniforms can be comfortable, too.", "いいたい ことは わかるよ。でも、せいふくも きごこちが いい ことが あるよ。", "Comfortable? Maybe with summer uniforms!", "きごこちが いい？ なつの せいふくなら そうかもね！"],
      ["I see your point, but I still think uniforms are good.", "いいたい ことは わかるよ。でも、やっぱり せいふくは いいと おもう。", "That's OK. We can have different opinions.", "だいじょうぶ。ちがう いけんが あって いいのよ。"],
    ]),
    T("Now let's switch! You're Priya, and I'm a student with a uniform. I think uniforms are good because we feel like one team!", "こんどは こうたい！ きみが プリヤで、わたしが せいふくの ある がっこうの こ。みんなが 1つの チームみたいに かんじるから、せいふくは いいと おもう！", [
      ["I see your point, but I like choosing my own clothes.", "いいたい ことは わかるよ。でも、わたしは じぶんで ふくを えらぶのが すき。", "That's fair. Choosing clothes can be fun!", "それも そうね。ふくを えらぶのも たのしいよね！"],
      ["I see your point, but I like choosing my own clothes. It shows my personality.", "いいたい ことは わかるよ。でも、わたしは じぶんで ふくを えらぶのが すき。わたしらしさが でるから。", "Your personality! What a good reason.", "きみらしさ！ いい りゆうね。"],
    ]),
  ], ["Both sides have good reasons! You listened so well.", "どちらの がわにも いい りゆうが あるね！ とても よく きいて いたよ。"]),

  L(1023, "kiko", [
    T("Let's pretend I'm Amara. Our break time is only ten minutes. What do you think?", "わたしは アマラって ことに しよう。わたしたちの やすみじかんは たった 10ぷん なの。きみは どう おもう？", [
      ["I think we should have longer breaks because we need time to relax.", "のんびり する じかんが ひつよう だから、やすみじかんを ながく するべきだと おもう。", "Time to relax! I agree with that.", "のんびり する じかん！ それは さんせい。"],
      ["Ten minutes is too short! I think we need longer breaks.", "10ぷんは みじかすぎる！ やすみじかんは もっと ながい ほうが いいと おもう。", "Too short? I think so, too!", "みじかすぎる？ わたしも そう おもう！"],
    ]),
    T("Can you give me an example?", "れいを あげて くれる？", [
      ["Sure. For example, we can play outside and talk with our friends.", "うん。たとえば、そとで あそんだり、ともだちと はなしたり できるよ。", "Playing outside is the best!", "そとで あそぶのって さいこう！"],
      ["Sure. For example, we can read books in the library.", "うん。たとえば、としょしつで ほんを よめるよ。", "Reading is a great way to relax.", "どくしょは のんびり するのに ぴったりね。"],
    ]),
    T("Why is relaxing important?", "どうして のんびり するのが たいせつ なの？", [
      ["Because we can concentrate better after a break.", "やすんだ あとの ほうが しゅうちゅう できるから。", "That's true! A rest helps our brains.", "ほんとうね！ やすむと あたまが すっきり するもの。"],
      ["I think a tired brain can't learn well.", "つかれた あたまでは よく まなべないと おもう。", "Good point! I feel that way, too.", "いい ところに きが ついたね！ わたしも そう かんじる。"],
    ]),
    T("Now let's switch! You're Amara, and I'm a student. I think we should have a very long break, like one hour!", "こんどは こうたい！ きみが アマラで、わたしが せいと。やすみじかんは すごく ながく、1じかん くらいに するべきだと おもう！", [
      ["I partly agree. But then school will finish later.", "ぶぶんてきには さんせい。でも、それだと がっこうが おわるのが おそく なるよ。", "Oh no! I have piano lessons after school.", "あらら！ わたし、ほうかごに ピアノの レッスンが あるの。"],
      ["I partly agree. But then school will finish later. That's a problem!", "ぶぶんてきには さんせい。でも、それだと がっこうが おわるのが おそく なるよ。それは こまる！", "You're right. I didn't think about that.", "たしかに。それは かんがえて いなかったわ。"],
    ]),
    T("I see. So what can we do?", "なるほど。じゃあ どう すれば いい？", [
      ["Why don't we make the lunch break longer?", "おひるやすみを ながく するのは どう？", "Only the lunch break? That's a smart idea!", "おひるやすみ だけ？ かしこい アイデア！"],
      ["How about making the lunch break longer and the short breaks the same?", "おひるやすみを ながく して、みじかい やすみは そのままに するのは どう？", "That sounds fair for everyone!", "それなら みんなに とって こうへいね！"],
    ]),
  ], ["You listened to each other very well! What a thoughtful talk!", "おたがいに よく きけたね！ よく かんがえた はなしあい だったよ！"]),

  L(1024, "birimo", [
    T("Let's pretend I'm Priya. Here are my survey results! What do most students want?", "ぼくは プリヤって ことに しよう。これが ぼくの アンケートの けっかだよ！ ほとんどの せいとは なにを したいって？", [
      ["Most students want to choose their own seats.", "ほとんどの せいとは じぶんで せきを えらびたいんだね。", "Yes! That was the top answer.", "そう！ それが いちばん おおい こたえ だったんだ。"],
      ["Let me see. Most students want to choose their own seats.", "どれどれ。ほとんどの せいとは じぶんで せきを えらびたいんだね。", "That's right! You read it well.", "そのとおり！ よく よめたね。"],
    ]),
    T("Do you have a question about the results?", "けっかに ついて しつもんは ある？", [
      ["Yes. How many students want longer breaks?", "うん。やすみじかんを ながく したい せいとは なんにん？", "Let me check. Twelve out of twenty students do. That's more than half!", "しらべて みるね。20にん ちゅう 12にん だよ。はんぶんより おおいね！"],
      ["Yes! How many students want more homework?", "うん！ しゅくだいを ふやしたい せいとは なんにん？", "Only two! Most kids don't want more homework.", "たった 2にん！ ほとんどの こは しゅくだいを ふやしたく ないんだ。"],
    ]),
    T("Look at the homework bar. What does it show?", "しゅくだいの ぼうを みて。なにが わかる？", [
      ["Only a few students want more homework.", "しゅくだいを ふやしたい せいとは ほんの すこし だけ。", "Right! It's a very short bar.", "そう！ とても みじかい ぼうだね。"],
      ["Only a few students want more homework. That's not a surprise!", "しゅくだいを ふやしたい せいとは ほんの すこし だけ。それは おどろかないね！", "Ha ha! I'm not surprised, either.", "あはは！ ぼくも おどろかないよ。"],
    ]),
    T("Now let's switch! You're Priya, and I'm a reporter. How many students want longer breaks?", "こんどは こうたい！ きみが プリヤで、ぼくが きしゃ。やすみじかんを ながく したい せいとは なんにん？", [
      ["Twelve out of twenty.", "20にん ちゅう 12にん です。", "Twelve out of twenty. Got it!", "20にん ちゅう 12にん。わかりました！"],
      ["Twelve out of twenty. That's more than half!", "20にん ちゅう 12にん です。はんぶんより おおいです！", "More than half? That's a lot!", "はんぶんより おおい？ たくさんだね！"],
    ]),
    T("And why do most students want to choose their seats?", "それから、どうして ほとんどの せいとが せきを えらびたいの？", [
      ["Because they can sit with their friends.", "ともだちと いっしょに すわれるから です。", "That makes sense! Thank you, Priya.", "なるほど！ ありがとう、プリヤ。"],
      ["I think they want to sit somewhere new.", "あたらしい ばしょに すわって みたいんだと おもいます。", "Somewhere new! That sounds fun.", "あたらしい ばしょ！ たのしそう。"],
    ]),
  ], ["Great reporting! Surveys help us hear everyone's voice.", "すてきな ほうこく だったね！ アンケートで みんなの こえが きけるんだ。"]),

  L(1025, "haru", [
    T("Let's pretend I'm Olive. Ding! Let's look at both sides of uniforms. Who can try?", "ぼくは オリーブって ことに しよう。チリン！ せいふくの りょうほうの みかたを かんがえよう。だれか やって みる？", [
      ["I can! On the one hand, uniforms save time. On the other hand, students can't choose their clothes.", "わたし！ いっぽうでは、せいふくは じかんの せつやくに なる。もういっぽうでは、せいとが ふくを えらべない。", "Wonderful! You looked at both sides.", "すばらしい！ りょうほうの がわから みたね。"],
      ["On the one hand, uniforms save time. On the other hand, students can't choose their clothes.", "いっぽうでは、せいふくは じかんの せつやくに なる。もういっぽうでは、せいとが ふくを えらべない。", "Great! Both sides, clearly explained.", "いいね！ りょうほうが わかりやすい。"],
    ]),
    T("Uniforms save time? What do you mean by that?", "せいふくで じかんの せつやく？ それって どういう いみ？", [
      ["I mean we don't have to choose clothes every morning.", "まいあさ ふくを えらばなくて いいって いう いみ。", "Oh, I see! Mornings are faster.", "ああ、なるほど！ あさが はやく なるんだね。"],
      ["I mean mornings are quick. We just put on our uniforms.", "あさが はやいって いう いみ。せいふくを きる だけ だから。", "That's clear! Now I understand.", "わかりやすい！ これで わかったよ。"],
    ]),
    T("Now, what about break time? Can you look at both sides?", "じゃあ、やすみじかんは？ りょうほうの みかたで かんがえられる？", [
      ["Sure. On the one hand, longer breaks help us relax. On the other hand, school will finish later.", "うん。いっぽうでは、ながい やすみじかんで のんびり できる。もういっぽうでは、がっこうが おわるのが おそく なる。", "Very fair! You thought about both.", "とても こうへい！ りょうほうを かんがえたね。"],
      ["Sure. On the one hand, longer breaks are fun. On the other hand, we'll have less class time.", "うん。いっぽうでは、ながい やすみじかんは たのしい。もういっぽうでは、じゅぎょうの じかんが へる。", "Good thinking! Both sides are important.", "よく かんがえたね！ どちらの がわも たいせつだね。"],
    ]),
    T("Let's go back to uniforms. Which side do you think is more important? Why?", "せいふくの はなしに もどろう。きみは どちらの がわが たいせつだと おもう？ どうして？", [
      ["I think saving time is more important because my mornings are always busy.", "わたしは あさが いつも いそがしいから、じかんの せつやくの ほうが たいせつだと おもう。", "Busy mornings! I understand.", "いそがしい あさ！ わかるよ。"],
      ["I think choosing clothes is more important because it makes me happy.", "ふくを えらぶと うれしいから、ふくを えらぶ ほうが たいせつだと おもう。", "That's a strong reason!", "しっかりした りゆう だね！"],
      ["I think 〇〇 is more important.", "〇〇 の ほうが たいせつだと おもう。", "Thank you for sharing your opinion!", "いけんを おしえて くれて ありがとう！"],
    ]),
    T("Now let's switch! You're Olive, and I'm a council member. Uniforms save time!", "こんどは こうたい！ きみが オリーブで、ぼくが ぎかいの メンバー。せいふくは じかんの せつやくに なるよ！", [
      ["What do you mean by that?", "それって どういう いみ？", "I mean we don't have to choose clothes every morning.", "まいあさ ふくを えらばなくて いいって いう いみ だよ。"],
      ["Interesting! What do you mean by that?", "おもしろいね！ それって どういう いみ？", "I mean mornings are quick and easy.", "あさが はやくて らくって いう いみ だよ。"],
    ]),
    T("Let's switch back! I'm Olive again. Look at the Tree of Voices! What's happening?", "また こうたい！ ぼくが オリーブに もどるね。こえの きを みて！ なにが おきてる？", [
      ["A golden leaf is growing!", "きんの はっぱが はえて きてる！", "Yes! It's our first golden leaf!", "そう！ 1まいめの きんの はっぱだよ！"],
      ["Wow! A golden leaf is growing!", "わあ！ きんの はっぱが はえて きてる！", "It's shining! The tree heard your voices.", "ひかってる！ きが きみたちの こえを きいたんだね。"],
    ]),
  ], ["One golden leaf! You talked about both sides so well!", "きんの はっぱが 1まい！ りょうほうの がわを とても よく はなせたね！"]),

  L(1026, "riko", [
    T("Let's pretend I'm Amara. Some older students take the ball every day. The younger children just watch. Is that fair?", "わたしは アマラって ことに しよう。うえの がくねんの こたちが まいにち ボールを とって いくの。したの こたちは みて いる だけ。それって こうへい？", [
      ["No, I don't think so.", "ううん、そうは おもわない。", "I don't think so, either.", "わたしも そう おもわないわ。"],
      ["No, I don't think so. The ball is for everyone.", "ううん、そうは おもわない。ボールは みんなの もの だよ。", "Right! It's the school's ball.", "そう！ がっこうの ボール だものね。"],
    ]),
    T("Why not?", "どうして そう おもうの？", [
      ["Because it's not fair if only some people can play.", "いちぶの ひとしか あそべないのは こうへいじゃ ないから。", "I agree. Everyone should get a chance.", "さんせい。みんなに チャンスが あるべきよね。"],
      ["It's not fair if only some people can play. Everyone wants a turn.", "いちぶの ひとしか あそべないのは こうへいじゃ ないよ。みんな じぶんの ばんが ほしいもの。", "That's true. The little kids want to play, too.", "ほんとうね。ちいさい こたちも あそびたいもの。"],
    ]),
    T("But the older students got there first. Isn't that OK?", "でも、うえの がくねんの こたちが さきに きたのよ。それなら いいんじゃない？", [
      ["I see your point, but the ball is for the whole school.", "いいたい ことは わかるよ。でも、ボールは がっこう みんなの もの だよ。", "You're right. The whole school shares it.", "そうね。がっこう みんなで つかう ものね。"],
      ["I partly agree. But they shouldn't take it every day.", "ぶぶんてきには さんせい。でも、まいにち とるのは よくないよ。", "Every day is too much. I agree.", "まいにちは やりすぎよね。さんせい。"],
    ]),
    T("Why do you think the older students keep the ball?", "うえの がくねんの こたちは どうして ボールを ずっと つかって いると おもう？", [
      ["I think maybe they don't know that other children want to play.", "たぶん、ほかの こたちも あそびたいって しらないんだと おもう。", "Oh! Maybe nobody told them.", "あっ！ だれも つたえて いないのかも。"],
      ["Maybe they don't know that other children want to play. I think we should tell them.", "たぶん、ほかの こたちも あそびたいって しらないんだよ。つたえた ほうが いいと おもう。", "Telling them kindly is a great first step.", "やさしく つたえるのは すてきな さいしょの いっぽね。"],
    ]),
    T("Now let's switch! You're Amara. Tell me about the ball problem!", "こんどは こうたい！ きみが アマラ。ボールの もんだいを おしえて！", [
      ["Some older students take the ball every day. Is that fair?", "うえの がくねんの こたちが まいにち ボールを とって いくの。それって こうへい？", "No, I don't think so. Let's talk to them.", "ううん、そうは おもわない。はなしに いこう。"],
      ["The younger children just watch. Is that fair?", "したの こたちは みて いる だけ なの。それって こうへい？", "Not at all! They want to play, too.", "ぜんぜん！ あの こたちも あそびたいよね。"],
    ]),
  ], ["You thought about everyone's feelings. That's how a council works!", "みんなの きもちを かんがえたね。それが こども ぎかいの やりかただよ！"]),

  L(1027, "kiko", [
    T("Let's pretend I'm Leo. I love soccer! How can we make break time fair?", "わたしは レオって ことに しよう。サッカーが だいすき！ どう すれば やすみじかんを こうへいに できる？", [
      ["How about taking turns?", "じゅんばんこに するのは どう？", "Taking turns? Tell me more!", "じゅんばんこ？ もっと おしえて！"],
      ["How about taking turns? Younger kids on Monday, older kids on Tuesday.", "じゅんばんこに するのは どう？ げつようびは したの こ、かようびは うえの こ。", "Monday and Tuesday! That's easy to follow.", "げつようびと かようび！ わかりやすいね。"],
    ]),
    T("Why is taking turns a good idea?", "どうして じゅんばんこが いい かんがえ なの？", [
      ["Because everyone should have a chance to try.", "みんなに やって みる チャンスが あるべき だから。", "A chance to try! I like that.", "やって みる チャンス！ いいね。"],
      ["I think everyone should have a chance to try.", "みんなに やって みる チャンスが あるべきだと おもう。", "You're right. Soccer is more fun with everyone.", "そうだね。サッカーは みんなで やる ほうが たのしい。"],
    ]),
    T("Any other ideas?", "ほかに アイデアは ある？", [
      ["Why don't we make mixed teams?", "まぜこぜの チームを つくるのは どう？", "Mixed teams? That sounds fun!", "まぜこぜの チーム？ たのしそう！"],
      ["Why don't we make mixed teams? Big and small kids can play together.", "まぜこぜの チームを つくるのは どう？ おおきい こも ちいさい こも いっしょに あそべるよ。", "Big and small together! I love it.", "おおきい こと ちいさい こが いっしょ！ だいすき。"],
    ]),
    T("But the small kids might get nervous with big kids. What do you think?", "でも、ちいさい こは おおきい こと いっしょだと きんちょう するかも。どう おもう？", [
      ["I agree. So the older kids should be gentle.", "さんせい。だから、うえの こは やさしく するべきだよ。", "Good point! I'll play gently.", "いい ところに きが ついたね！ やさしく プレーするよ。"],
      ["Then the older kids can teach them gently.", "それなら、うえの こが やさしく おしえて あげれば いいよ。", "Great! I can teach them how to kick.", "いいね！ ボールの けりかたを おしえて あげられる。"],
    ]),
    T("Now let's switch! You're Leo, and I'm on the council. How about taking turns?", "こんどは こうたい！ きみが レオで、わたしが ぎかいの メンバー。じゅんばんこに するのは どう？", [
      ["That's a good idea.", "それは いい かんがえ だね。", "Thanks! Let's make a sign-up sheet.", "ありがとう！ もうしこみひょうを つくろう。"],
      ["That's a good idea. Everyone should have a chance to try.", "それは いい かんがえ だね。みんなに やって みる チャンスが あるべき だもの。", "Exactly! Nobody will feel left out.", "そのとおり！ だれも なかまはずれに ならないね。"],
    ]),
  ], ["Now break time is fair for everyone! Great job, everyone!", "これで やすみじかんは みんなに こうへい！ みんな、よく がんばったね！"]),

  L(1028, "birimo", [
    T("Let's pretend I'm Olive. Ding! In this picture book, some kids are teasing a boy. What can you say to them?", "ぼくは オリーブって ことに しよう。チリン！ この えほんでは、なんにんかの こが おとこの こを からかって いるんだ。その こたちに なんて いえる？", [
      ["Stop it. That's not kind.", "やめて。それは やさしく ないよ。", "Good. You said it calmly.", "いいね。おちついて いえたね。"],
      ["Stop it. That's not kind. Let's be nice.", "やめて。それは やさしく ないよ。なかよく しよう。", "Calm words are strong words!", "おちついた ことばは つよい ことば なんだ！"],
    ]),
    T("The boy looks sad. What can you say to him?", "おとこの こは かなしそう。その こに なんて いえる？", [
      ["Are you OK? I'll stay with you.", "だいじょうぶ？ そばに いるよ。", "That will help him feel better.", "それで きっと きもちが らくに なるよ。"],
      ["Are you OK? I'll stay with you. You're not alone.", "だいじょうぶ？ そばに いるよ。ひとりじゃ ないよ。", "What warm words!", "なんて あたたかい ことば！"],
    ]),
    T("Why is it important to stay with him?", "どうして そばに いる ことが たいせつ なの？", [
      ["Because he won't feel scared.", "こわい おもいを しなくて すむから。", "Yes. A friend makes you feel safe.", "そう。ともだちが いると あんしん できるね。"],
      ["I think he will feel safe with a friend.", "ともだちが いれば あんしん できると おもう。", "I think so, too. Being there really helps.", "ぼくも そう おもう。そばに いるだけで ほんとうに たすかるんだ。"],
    ]),
    T("What else can you do?", "ほかに なにが できる？", [
      ["Let's tell a teacher right away.", "すぐに せんせいに つたえよう。", "Yes! Adults can really help.", "そう！ おとなは ほんとうに たすけて くれるよ。"],
      ["Let's tell a teacher right away, together.", "すぐに、いっしょに せんせいに つたえよう。", "Together is even better!", "いっしょなら もっと いいね！"],
    ]),
    T("Should you fight the kids who are teasing?", "からかって いる こたちと けんか するべき？", [
      ["No. We should never fight.", "ううん。ぜったいに けんかは しない。", "That's right. Never fight.", "そのとおり。けんかは ぜったいに しない。"],
      ["No, never. Calm words and a trusted adult are better.", "ううん、ぜったいに しない。おちついた ことばと しんらい できる おとなの ほうが いい。", "Perfect. Calm words, a kind friend, and a trusted adult.", "かんぺき。おちついた ことば、やさしい ともだち、しんらい できる おとな。"],
    ]),
  ], ["You know how to stand up for a friend safely. I'm proud of you!", "あんぜんに ともだちを まもる ほうほうが わかったね。すごいよ！"]),

  L(1029, "haru", [
    T("Let's pretend I'm Ken. I'm new to the council, and I'm sitting on the bench alone. Oh, hi!", "ぼくは ケンって ことに しよう。こども ぎかいに はいった ばかりで、ベンチに ひとりで すわって いるんだ。あっ、こんにちは！", [
      ["Hi, Ken! Do you want to join us?", "こんにちは、ケン！ いっしょに あそばない？", "Me? Really?", "ぼく？ ほんとうに？"],
      ["Hi! We're playing tag. Do you want to join us?", "こんにちは！ おにごっこを してるの。いっしょに あそばない？", "Tag? Oh, that sounds fun.", "おにごっこ？ あっ、たのしそう。"],
    ]),
    T("But why do you want me to join?", "でも、どうして ぼくを さそって くれるの？", [
      ["Because nobody likes to feel left out.", "なかまはずれの きもちは だれでも いやだから。", "That's very kind of you.", "とても やさしいね。"],
      ["I think it's more fun with more friends.", "ともだちが おおい ほうが たのしいと おもうから。", "More friends, more fun! I like that.", "ともだちが おおいほど たのしい！ いいね。"],
    ]),
    T("Well, I'm a little tired today. Is that OK?", "えっと、きょうは ちょっと つかれて いるんだ。それでも いい？", [
      ["It's OK if you want some quiet time. Maybe next time!", "しずかに すごしたいなら それで いいよ。また こんどね！", "Thank you for understanding.", "わかって くれて ありがとう。"],
      ["Yes! It's OK if you want some quiet time. Maybe next time!", "うん！ しずかに すごしたいなら それで いいよ。また こんどね！", "Thanks. That makes me happy.", "ありがとう。うれしいな。"],
    ]),
    T("Then can I join you tomorrow?", "じゃあ、あした いっしょに あそんでも いい？", [
      ["Of course! We play here every day.", "もちろん！ まいにち ここで あそんで いるよ。", "Great! I'll come tomorrow.", "やった！ あした くるね。"],
      ["Sure! You can be on my team.", "いいよ！ わたしの チームに はいってね。", "Your team? Yay!", "きみの チーム？ やったあ！"],
    ]),
    T("Now let's switch! You're Ken, and I'm on the council. Hi! Do you want to join us?", "こんどは こうたい！ きみが ケンで、ぼくが ぎかいの メンバー。こんにちは！ いっしょに あそばない？", [
      ["Sure! Thank you for asking.", "うん！ さそって くれて ありがとう。", "Come on! Let's play together.", "おいでよ！ いっしょに あそぼう。"],
      ["Sure! Thank you for asking. What are you playing?", "うん！ さそって くれて ありがとう。なにを して あそんで いるの？", "We're playing tag! You can be it first.", "おにごっこ だよ！ さいしょの おにを やって いいよ。"],
    ]),
  ], ["You asked kindly and listened. That's what including everyone means!", "やさしく さそって、ちゃんと きいたね。それが みんなを なかまに いれる って いう ことだよ！"]),

  L(1030, "riko", [
    T("Let's pretend I'm Olive. Ding! It's your turn to present. What's your campaign?", "わたしは オリーブって ことに しよう。チリン！ きみたちの はっぴょうの ばんよ。どんな キャンペーン？", [
      ["This is our Kindness Campaign. Let's make our school a kind place.", "これが わたしたちの やさしさキャンペーン です。がっこうを やさしい ばしょに しよう。", "A kind place! What a great goal.", "やさしい ばしょ！ すてきな めあてね。"],
      ["Hello, everyone. Let's make our school a kind place.", "みなさん、こんにちは。がっこうを やさしい ばしょに しよう。", "Hello! I'm excited to hear more.", "こんにちは！ もっと ききたいわ。"],
    ]),
    T("Wonderful! What are your ideas?", "すばらしい！ どんな アイデア？", [
      ["First, say hello to everyone. Second, take turns. Finally, invite people to play.", "1つめ、みんなに あいさつ する。2つめ、じゅんばんこに する。さいごに、あそびに さそう。", "Three clear ideas! Easy to remember.", "わかりやすい 3つの アイデア！ おぼえやすいね。"],
      ["We have three ideas. First, say hello to everyone. Second, take turns. Finally, invite people to play.", "アイデアは 3つ あります。1つめ、みんなに あいさつ する。2つめ、じゅんばんこに する。さいごに、あそびに さそう。", "Great order! First, second, finally.", "じゅんばんが ばっちり！ 1つめ、2つめ、さいごに。"],
    ]),
    T("Is that the end of your presentation?", "はっぴょうは それで おわり？", [
      ["Yes. Thank you for listening. Do you have any questions?", "はい。きいて くれて ありがとう。なにか しつもんは ありますか？", "What a polite ending!", "とても ていねいな おわりかたね！"],
      ["Yes! Thank you for listening.", "はい！ きいて くれて ありがとう。", "Thank you for presenting!", "はっぴょう して くれて ありがとう！"],
    ]),
    T("I have a question. Which idea is the most important? Why?", "しつもんが あるの。どの アイデアが いちばん たいせつ？ どうして？", [
      ["I think inviting people is the most important because nobody feels left out.", "だれも なかまはずれに ならないから、さそう ことが いちばん たいせつだと おもう。", "Nobody left out. That's a strong reason.", "だれも なかまはずれに ならない。しっかりした りゆうね。"],
      ["I think saying hello is the most important because it's easy to start.", "かんたんに はじめられるから、あいさつが いちばん たいせつだと おもう。", "True! It only takes a second.", "ほんとうね！ ほんの いっしゅんで できるもの。"],
    ]),
    T("Can you give me an example?", "れいを あげて くれる？", [
      ["Sure. For example, we can invite a new student to play tag.", "うん。たとえば、てんこうせいを おにごっこに さそえるよ。", "That would make the new student so happy!", "てんこうせいは きっと すごく よろこぶわ！"],
      ["Sure. For example, we can say hello to the bus driver every morning.", "うん。たとえば、まいあさ バスの うんてんしゅさんに あいさつ できるよ。", "The bus driver will smile every morning!", "うんてんしゅさんが まいあさ にっこり するわね！"],
    ]),
    T("Look! The Tree of Voices is shining! What do you see?", "みて！ こえの きが ひかってる！ なにが みえる？", [
      ["A second golden leaf!", "2まいめの きんの はっぱ！", "Yes! Your campaign made it grow.", "そう！ きみたちの キャンペーンで はえたのよ。"],
      ["Wow! A second golden leaf is growing!", "わあ！ 2まいめの きんの はっぱが はえて きてる！", "It's so bright! Your voices reached the tree.", "すごく ぴかぴか！ きみたちの こえが きに とどいたのね。"],
    ]),
  ], ["Two golden leaves now! Let's keep making our school kind!", "これで きんの はっぱは 2まい！ これからも がっこうを やさしい ばしょに して いこう！"]),

  L(1031, "kiko", [
    T("Let's pretend I'm Olive. Ding! Look at this poster about children's rights. What does it say?", "わたしは オリーブって ことに しよう。チリン！ こどもの けんりの ポスターを みて。なんて かいて ある？", [
      ["Children have the right to learn and play.", "こどもには まなぶ けんりと あそぶ けんりが ある。", "That's right! Learning and playing are both important.", "そのとおり！ まなぶ ことも あそぶ ことも たいせつなの。"],
      ["It says, “Children have the right to learn and play.”", "「こどもには まなぶ けんりと あそぶ けんりが ある」って かいて あるよ。", "Yes! You read it clearly.", "そう！ はっきり よめたね。"],
    ]),
    T("Which right is the most important to you? Why?", "きみに とって いちばん たいせつな けんりは どれ？ どうして？", [
      ["The right to be safe, because everyone needs to feel safe.", "あんぜんで いる けんり。だれでも あんしん したい から。", "Feeling safe comes first. Good point.", "あんしん できる ことが いちばん。いい ところに きが ついたね。"],
      ["The right to play, because playing makes us happy and healthy.", "あそぶ けんり。あそぶと げんきで しあわせに なれる から。", "Happy and healthy! I love that.", "げんきで しあわせ！ すてき。"],
      ["I think the right to 〇〇 is the most important.", "〇〇 けんりが いちばん たいせつだと おもう。", "Thank you for sharing your idea!", "かんがえを おしえて くれて ありがとう！"],
    ]),
    T("The poster also talks about responsibilities. Can you ask me about that word?", "ポスターには「やくわり」の ことも かいて あるの。その ことばに ついて きいて くれる？", [
      ["Sure. What do you mean by responsibilities?", "うん。やくわりって どういう いみ？", "They're things we should do. For example, helping at home.", "しなければ ならない こと だよ。たとえば、いえの おてつだい。"],
      ["Sure. What are responsibilities?", "うん。やくわりって なに？", "Good question! They're things we should do for others.", "いい しつもん！ ほかの ひとの ために するべき こと だよ。"],
    ]),
    T("Now let's switch! You're Olive, and I'm a new member. What do you mean by responsibilities?", "こんどは こうたい！ きみが オリーブで、わたしが あたらしい メンバー。やくわりって どういう いみ？", [
      ["Things we should do, like listening to others.", "するべき こと。たとえば、ほかの ひとの はなしを きく こと。", "Listening to others! Now I understand.", "ほかの ひとの はなしを きく こと！ これで わかった。"],
      ["Things we should do, like listening to others and sharing.", "するべき こと。たとえば、ほかの ひとの はなしを きく ことや、わけあう こと。", "Listening and sharing! That makes sense.", "きく ことと わけあう こと！ なるほど。"],
    ]),
    T("Thanks! Now ask the council a question!", "ありがとう！ こんどは ぎかいの みんなに しつもん して みて！", [
      ["Which right is the most important to you?", "あなたに とって いちばん たいせつな けんりは どれ？", "The right to learn, because I love reading books!", "まなぶ けんり。ほんを よむのが だいすき だから！"],
      ["Here's my question. Which right is the most important to you?", "わたしの しつもんは これ。あなたに とって いちばん たいせつな けんりは どれ？", "The right to be healthy. Health is everything!", "けんこうで いる けんり。けんこうが いちばん！"],
    ]),
  ], ["You all listened to each other. Every voice matters!", "みんな、おたがいの はなしを よく きけたね。みんなの こえが たいせつ！"]),

  L(1032, "birimo", [
    T("Let's pretend I'm Amara. This is Biscuit, my dog, and this is Pepper, my cat. What do pet owners need to do?", "ぼくは アマラって ことに しよう。これが いぬの ビスケットで、これが ねこの ペッパー。ペットの かいぬしは なにを しなきゃ いけない？", [
      ["We are responsible for taking care of our pets.", "わたしたちには ペットの せわを する やくわりが ある。", "Yes! That's a big job.", "そう！ たいせつな しごと だよね。"],
      ["We are responsible for taking care of our pets. They need food and water.", "わたしたちには ペットの せわを する やくわりが ある。ごはんと みずが ひつようだもの。", "Right! Food and water every day.", "そのとおり！ まいにち ごはんと みず。"],
    ]),
    T("Look at my pet care chart. Ask me a question about it!", "ぼくの ペットの おせわひょうを みて。それに ついて しつもん して！", [
      ["Who is responsible for feeding the cat?", "ねこに ごはんを あげる かかりは だれ？", "I am! I feed Pepper every evening.", "ぼく だよ！ まいばん ペッパーに ごはんを あげて いるんだ。"],
      ["Who is responsible for walking the dog?", "いぬの さんぽの かかりは だれ？", "My dad and I! We walk Biscuit every morning.", "おとうさんと ぼく！ まいあさ ビスケットを さんぽに つれて いくよ。"],
    ]),
    T("Now here's a council question. Should children walk the dog every day?", "こんどは ぎかいの しつもん。こどもは まいにち いぬの さんぽを するべき？", [
      ["I think so, but an adult should come, too.", "そう おもう。でも、おとなも いっしょに くるべき だよ。", "An adult, too? Good idea. The roads can be busy.", "おとなも？ いい かんがえ。どうろは くるまが おおい ことが あるもんね。"],
      ["Yes, I think so, because dogs need exercise.", "うん、そう おもう。いぬには うんどうが ひつよう だから。", "Exercise is important for dogs. Biscuit loves his walks!", "いぬに うんどうは たいせつ だね。ビスケットは さんぽが だいすき！"],
    ]),
    T("Now let's switch! You're Amara, and I'm a council member. Ask me the council question!", "こんどは こうたい！ きみが アマラで、ぼくが ぎかいの メンバー。ぎかいの しつもんを ぼくに して！", [
      ["Should children walk the dog every day?", "こどもは まいにち いぬの さんぽを するべき？", "Yes, I think so, because dogs need exercise!", "うん、そう おもう。いぬには うんどうが ひつよう だから！"],
      ["Here's the question. Should children walk the dog every day?", "しつもんは これ。こどもは まいにち いぬの さんぽを するべき？", "I think so. But I'll go with my mom. It's safer!", "そう おもう。でも おかあさんと いっしょに いくよ。その ほうが あんぜん！"],
    ]),
    T("Now let's switch again! You're a council member, and I'm a new member. Look at Amara's chart. Who is responsible for feeding the cat?", "また こうたい！ きみが ぎかいの メンバーで、ぼくが あたらしい メンバー。アマラの おせわひょうを みて。ねこに ごはんを あげる かかりは だれ？", [
      ["Amara is. She feeds her every evening.", "アマラ だよ。まいばん ペッパーに ごはんを あげて いるの。", "Every evening! Amara is very responsible.", "まいばん！ アマラは とても せきにんかんが あるね。"],
      ["Amara is. She feeds Pepper every evening, and the water bowl is always full.", "アマラ だよ。まいばん ペッパーに ごはんを あげて いて、みずの おさらも いつも いっぱい なの。", "Wow! Pepper is a lucky cat.", "わあ！ ペッパーは しあわせな ねこ だね。"],
    ]),
  ], ["What a responsible council! Biscuit and Pepper say thank you!", "せきにんかんの ある ぎかい だね！ ビスケットと ペッパーも ありがとうって いってるよ！"]),

  L(1033, "haru", [
    T("Let's pretend I'm Priya. Let's talk about chores! What are you responsible for at home?", "ぼくは プリヤって ことに しよう。おてつだいの はなしを しよう！ きみは いえで なんの かかり？", [
      ["I'm responsible for washing the dishes.", "わたしは おさらあらいの かかり。", "Washing the dishes! That's a big help.", "おさらあらい！ すごく たすかるね。"],
      ["I'm responsible for folding the laundry.", "わたしは せんたくものを たたむ かかり。", "Folding the laundry! You must be good at it.", "せんたくものを たたむ！ きっと じょうず なんだね。"],
      ["I'm responsible for 〇〇.", "わたしは 〇〇 の かかり。", "That's an important job!", "たいせつな しごと だね！"],
    ]),
    T("Why is that job important?", "どうして その しごとが たいせつ なの？", [
      ["Because my family is a team.", "かぞくは チーム だから。", "A family is a team. I like that!", "かぞくは チーム。いいね！"],
      ["I think it helps my mom and dad a lot.", "おかあさんと おとうさんが すごく たすかると おもう。", "I'm sure they're very happy!", "きっと すごく よろこんで いるよ！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいて！", [
      ["What are you responsible for at home?", "あなたは いえで なんの かかり？", "I'm responsible for setting the table!", "ぼくは テーブルの じゅんびの かかり だよ！"],
      ["Priya, what are you responsible for at home?", "プリヤ、あなたは いえで なんの かかり？", "I feed the fish every day!", "まいにち さかなに えさを あげて いるよ！"],
    ]),
    T("Some people say children should help at home every day. What do you think?", "こどもは まいにち いえの おてつだいを するべきだと いう ひとも いるよ。きみは どう おもう？", [
      ["I partly agree. Small jobs are enough on busy days.", "ぶぶんてきには さんせい。いそがしい ひは ちいさな しごとで じゅうぶん。", "Small jobs on busy days. That's fair.", "いそがしい ひは ちいさな しごと。こうへい だね。"],
      ["I agree. A family is a team, so everyone should help.", "さんせい。かぞくは チーム だから、みんなで てつだうべき だよ。", "Teamwork at home! Good thinking.", "いえでも チームワーク！ よく かんがえたね。"],
    ]),
    T("Now let's switch! You're Priya, and I'm a council member. Ask me a question!", "こんどは こうたい！ きみが プリヤで、ぼくが ぎかいの メンバー。しつもん して！", [
      ["Should children help at home every day?", "こどもは まいにち いえの おてつだいを するべき？", "Yes, I think so. A small job every day is still teamwork.", "うん、そう おもう。まいにち ちいさな しごとでも チームワーク だよ。"],
      ["What are you responsible for at home?", "あなたは いえで なんの かかり？", "I'm responsible for feeding our fish!", "ぼくは さかなに えさを あげる かかり だよ！"],
    ]),
  ], ["Everyone helps at home in their own way. Great teamwork!", "みんな それぞれの やりかたで いえを てつだって いるね。すてきな チームワーク！"]),

  L(1034, "riko", [
    T("Let's pretend I'm the librarian in Willowford. Hello! What's the council talking about today?", "わたしは ウィローフォードの としょかんの ししょって ことに しよう。こんにちは！ きょう こども ぎかいは なにを はなしあって いるの？", [
      ["What can children do for our community?", "こどもは まちの ために なにが できる？", "What a great question!", "なんて すてきな しつもん！"],
      ["Our question is this. What can children do for our community?", "わたしたちの しつもんは これ。こどもは まちの ために なにが できる？", "Wonderful! I want to hear your answers.", "すばらしい！ こたえを ききたいわ。"],
    ]),
    T("So, what's your answer? Can you give me an example?", "それで、きみの こたえは？ れいを あげて くれる？", [
      ["Sure. We can say hello to our neighbors.", "うん。きんじょの ひとに あいさつ できるよ。", "Hello is a great start!", "あいさつは すてきな はじまりね！"],
      ["Sure. We can help at the library. Books are for everyone!", "うん。としょかんで おてつだい できるよ。ほんは みんなの もの だから！", "Oh, thank you! I'd love some help here.", "まあ、ありがとう！ ここで てつだって もらえたら うれしいわ。"],
    ]),
    T("Now let's switch! You're the librarian, and I'm a council member. We can say hello to our neighbors!", "こんどは こうたい！ きみが ししょで、わたしが ぎかいの メンバー。きんじょの ひとに あいさつ できるよ！", [
      ["That's easy, and it makes people smile.", "それは かんたんで、みんなを えがおに するね。", "Yes! A smile is the best gift.", "そう！ えがおは さいこうの プレゼント！"],
      ["Good idea! That's easy, and it makes people smile.", "いい かんがえ！ それは かんたんで、みんなを えがおに するね。", "Thanks! I'll say hello every morning.", "ありがとう！ まいあさ あいさつ するね。"],
    ]),
    T("Let's switch back! I'm the librarian again. Look at this notice. There's a park clean-up on Saturday. How about joining it?", "また こうたい！ わたしが ししょに もどるね。この おしらせを みて。どようびに こうえんの そうじが あるの。さんか するのは どう？", [
      ["Good idea, but let's go with the adults.", "いい かんがえ。でも、おとなと いっしょに いこう。", "You're right. The notice says children must come with an adult.", "そうね。おしらせにも こどもは おとなと くるように って かいて あるわ。"],
      ["Good idea, but let's go with the adults. It's safer.", "いい かんがえ。でも、おとなと いっしょに いこう。その ほうが あんぜん。", "Safety first! Ask your family to come.", "あんぜんが いちばん！ おうちの ひとと きてね。"],
    ]),
    T("So, what will you say to your friends at school?", "それで、がっこうの ともだちに なんて いう？", [
      ["Why don't we join the park clean-up?", "こうえんの そうじに さんか しない？", "Great idea! Bring an adult with you.", "いい かんがえ！ おとなと いっしょに きてね。"],
      ["Why don't we join the park clean-up with our families?", "かぞくと いっしょに こうえんの そうじに さんか しない？", "With your families! That's perfect.", "かぞくと いっしょ！ ぴったりね。"],
    ]),
  ], ["One step at a time, you can make Willowford better!", "すこしずつ、ウィローフォードを もっと よく できるね！"]),

  L(1035, "kiko", [
    T("Let's pretend I'm Olive. Ding! Who wants to speak next?", "わたしは オリーブって ことに しよう。チリン！ つぎに はなしたい ひとは だれ？", [
      ["I'd like to talk about rights and responsibilities.", "けんりと やくわりに ついて はなしたいです。", "Wonderful! We're all ears.", "すばらしい！ みんな きいてるわ。"],
      ["I'm ready! I'd like to talk about rights and responsibilities.", "じゅんび できました！ けんりと やくわりに ついて はなしたいです。", "Great! The floor is yours.", "いいわね！ どうぞ、はなして。"],
    ]),
    T("What's your first point?", "1つめの ポイントは なに？", [
      ["We have the right to speak, and we should listen to others.", "わたしたちには はなす けんりが あって、ほかの ひとの はなしを きくべき です。", "Speaking and listening! Both matter.", "はなす ことと きく こと！ どちらも たいせつね。"],
      ["We have the right to speak, and we should listen to others. Every voice matters!", "わたしたちには はなす けんりが あって、ほかの ひとの はなしを きくべき です。みんなの こえが たいせつ！", "That's our motto! Well said.", "それは わたしたちの あいことば！ よく いえたね。"],
    ]),
    T("Can you give me an example?", "れいを あげて くれる？", [
      ["Sure. For example, in a meeting, we raise our hands and wait.", "はい。たとえば、かいぎでは てを あげて まちます。", "Yes! That helps everyone feel heard.", "そう！ それで みんなが きいて もらえたと かんじるのね。"],
      ["Sure. For example, we don't talk when someone is speaking.", "はい。たとえば、だれかが はなして いる ときは しゃべりません。", "That's a kind way to listen.", "それは やさしい ききかた ね。"],
    ]),
    T("Great! Do you have a second point?", "いいね！ 2つめの ポイントは ある？", [
      ["Yes. We have the right to play, so we should share the ball.", "はい。わたしたちには あそぶ けんりが ある から、ボールを わけあうべき です。", "Sharing the ball! Just like at break time!", "ボールを わけあう！ やすみじかんの ときと おなじね！"],
      ["Yes! We have the right to learn, so we should help each other.", "はい！ わたしたちには まなぶ けんりが ある から、たすけあうべき です。", "Helping each other! What a nice point.", "たすけあう こと！ すてきな ポイント ね。"],
    ]),
    T("Now let's switch! You're Olive, and I'm a speaker. I'd like to talk about rights and responsibilities!", "こんどは こうたい！ きみが オリーブで、わたしが はっぴょうする ひと。けんりと やくわりに ついて はなしたいです！", [
      ["Go ahead. We're listening.", "どうぞ。みんな きいて いますよ。", "Thank you! Here I go.", "ありがとう！ はじめるね。"],
      ["Go ahead. We're listening. Take your time.", "どうぞ。みんな きいて いますよ。ゆっくりで いいですよ。", "Thanks! Now I feel calm.", "ありがとう！ おちついて きたわ。"],
    ]),
    T("Let's switch back! I'm Olive again. Oh, look at the Tree of Voices! What's happening?", "また こうたい！ わたしが オリーブに もどるね。あっ、こえの きを みて！ なにが おきてる？", [
      ["A third golden leaf is growing!", "3まいめの きんの はっぱが はえて きてる！", "Hooray! Your talk made it grow.", "やったあ！ きみの はっぴょうで はえたのね。"],
      ["It's glowing! A third golden leaf is growing!", "ひかってる！ 3まいめの きんの はっぱが はえて きてる！", "Three golden leaves! How beautiful!", "きんの はっぱが 3まい！ なんて きれい！"],
    ]),
  ], ["Rights and responsibilities go together. What a great talk!", "けんりと やくわりは いつも いっしょ。すばらしい はっぴょう だったね！"]),

  L(1036, "birimo", [
    T("Let's pretend I'm Mayor Hart. Hello, Children's Council! How can we make Willowford better?", "ぼくは ハート しちょうって ことに しよう。こんにちは、こども ぎかいの みなさん！ どう すれば ウィローフォードを もっと よく できますか？", [
      ["I suggest that we plant flowers at the station.", "えきに はなを うえる ことを ていあん します。", "Flowers at the station? Interesting!", "えきに はな？ おもしろいですね！"],
      ["I suggest that we plant flowers at the station. It looks a little gray.", "えきに はなを うえる ことを ていあん します。ちょっと はいいろっぽい ので。", "Gray? Yes, it does look a little gray.", "はいいろ？ たしかに ちょっと はいいろっぽいですね。"],
    ]),
    T("Why the station? And where should we put the flowers?", "どうして えき なのですか？ それに、はなは どこに おけば いいですか？", [
      ["Because many people see it every day. How about putting flower pots by the ticket gate?", "まいにち たくさんの ひとが みる から です。かいさつの そばに うえきばちを おくのは どうですか？", "By the ticket gate! People will see them every day.", "かいさつの そば！ みんなが まいにち みられますね。"],
      ["Because the station looks gray. How about putting flower pots by the ticket gate?", "えきが はいいろっぽい から です。かいさつの そばに うえきばちを おくのは どうですか？", "Colorful pots by the gate! I like it.", "かいさつの そばに カラフルな うえきばち！ いいですね。"],
    ]),
    T("Good thinking! But flowers need water every day. Any ideas?", "いい かんがえ！ でも、はなには まいにち みずが いります。なにか アイデアは？", [
      ["Why don't we ask the station staff to help?", "えきの ひとに てつだって もらうのは どうですか？", "Great idea! The staff are there all day.", "いい アイデア！ えきの ひとは いちにちじゅう いますからね。"],
      ["Why don't we ask the station staff to help? They're there every morning.", "えきの ひとに てつだって もらうのは どうですか？ まいあさ いる から です。", "Every morning! That would work well.", "まいあさ！ それなら うまく いきそうですね。"],
    ]),
    T("Now let's switch! You're Mayor Hart, and I'm on the council. How about putting flower pots by the ticket gate?", "こんどは こうたい！ きみが ハート しちょうで、ぼくが ぎかいの メンバー。かいさつの そばに うえきばちを おくのは どう？", [
      ["That's a good idea, but who will water them?", "それは いい かんがえ ですね。でも、だれが みずを あげるのですか？", "Oh, good question. Let me think.", "あっ、いい しつもん。かんがえて みるね。"],
      ["That's a good idea, but who will water them? Flowers need care every day.", "それは いい かんがえ ですね。でも、だれが みずを あげるのですか？ はなは まいにち せわが いります。", "Every day? Oh, that's true.", "まいにち？ あっ、たしかに。"],
    ]),
    T("I know! How about asking the station staff to help?", "そうだ！ えきの ひとに てつだって もらうのは どう？", [
      ["Sure. They can water them every morning.", "いいですね。まいあさ みずを あげて もらえます。", "Hooray! The station will be so colorful.", "やったあ！ えきが とても カラフルに なるね。"],
      ["Sure. They can water them every morning. Thank you for your suggestions!", "いいですね。まいあさ みずを あげて もらえます。ていあん ありがとう！", "You're welcome, Mayor! This was fun.", "どういたしまして、しちょうさん！ たのしかった。"],
    ]),
  ], ["What a great plan! Flowers will make our station bright!", "すてきな けいかく！ はなで えきが あかるく なるね！"]),

  L(1037, "haru", [
    T("Let's pretend I'm Priya. My teacher and I got a little lost at the station. Do you have any ideas?", "ぼくは プリヤって ことに しよう。せんせいと ぼく、えきで ちょっと まよっちゃったんだ。なにか アイデアは ある？", [
      ["Yes! How about making a map for visitors?", "うん！ おとずれる ひとの ための ちずを つくるのは どう？", "A map! That would really help.", "ちず！ それは ほんとうに たすかる。"],
      ["Yes. How about making a map for visitors? Many people get lost.", "うん。おとずれる ひとの ための ちずを つくるのは どう？ まよう ひとが おおいから。", "That's true. I'm not the only one!", "ほんとうだね。まよったのは ぼく だけじゃ ないんだ！"],
    ]),
    T("Great idea! Now, ask the council a question about the map!", "いい アイデア！ じゃあ、ぎかいの みんなに ちずの ことで しつもん して！", [
      ["What should we put on the map?", "ちずには なにを のせたら いい？", "Good question! Let's brainstorm.", "いい しつもん！ アイデアを たくさん だそう。"],
      ["Everyone, what should we put on the map?", "みんな、ちずには なにを のせたら いい？", "Let's write ideas on sticky notes!", "ふせんに アイデアを かこう！"],
    ]),
    T("Here's a sticky note. What do you want to put on the map?", "はい、ふせん。ちずに なにを のせたい？", [
      ["Let's put the library and the park on it.", "としょかんと こうえんを のせよう。", "The library and the park! Good landmarks.", "としょかんと こうえん！ いい めじるし だね。"],
      ["Let's put the library and the park on it. They are important landmarks.", "としょかんと こうえんを のせよう。たいせつな めじるし だから。", "Important landmarks! Visitors will find them easily.", "たいせつな めじるし！ おとずれる ひとも すぐ みつけられるね。"],
    ]),
    T("Should we make a paper map or a big map board? Why?", "かみの ちずと おおきな ちずの かんばん、どっちに する？ どうして？", [
      ["I think a paper map is better because everyone can use it.", "みんなが つかえるから、かみの ちずの ほうが いいと おもう。", "Everyone can use it. Good reason!", "みんなが つかえる。いい りゆう！"],
      ["I think a map board is better because many people can see it at once.", "たくさんの ひとが いちどに みられるから、ちずの かんばんの ほうが いいと おもう。", "At once! That's a smart point.", "いちどに！ かしこい ポイント だね。"],
    ]),
    T("Now let's switch! You're Priya, and I'm on the council. I think a paper map is better because everyone can use it!", "こんどは こうたい！ きみが プリヤで、ぼくが ぎかいの メンバー。みんなが つかえるから、かみの ちずの ほうが いいと おもう！", [
      ["I partly agree. A big map board is good, too.", "ぶぶんてきには さんせい。おおきな ちずの かんばんも いいよ。", "Then let's put both ideas on the board!", "じゃあ、りょうほうの アイデアを ボードに はろう！"],
      ["I partly agree. Visitors can take it with them, but a map board is good, too.", "ぶぶんてきには さんせい。もって あるけるけど、ちずの かんばんも いいよ。", "You see both sides! Let's use both ideas.", "りょうほうの がわが みえてるね！ どちらの アイデアも つかおう。"],
    ]),
  ], ["What a great brainstorm! Our visitor map is coming together!", "すてきな ブレインストーミング だったね！ ちずが だんだん できて きたよ！"]),

  L(1038, "riko", [
    T("Let's pretend I'm Leo. Amara and I want different things for the empty lot. Can you listen to both of us?", "わたしは レオって ことに しよう。あきちを どう するかで、アマラと ぼくの いけんが ちがうんだ。ふたりの はなしを きいて くれる？", [
      ["Sure! Tell me your ideas.", "いいよ！ ふたりの かんがえを おしえて。", "Thanks! Here's what we think.", "ありがとう！ ぼくたちの かんがえは こう だよ。"],
      ["Of course. What do you want, Leo?", "もちろん。レオは どう したいの？", "I'll tell you. And Amara's idea, too.", "おしえるね。アマラの かんがえも。"],
    ]),
    T("I want a playground, because kids love to play soccer. Amara wants a flower garden, because flowers make people happy. What should we do?", "ぼくは あそびばが いい。こどもは サッカーが だいすき だから。アマラは はなだんが いいって。はなは みんなを しあわせに する から。どう すれば いい？", [
      ["You both have good reasons. Let's find a compromise.", "ふたりとも いい りゆうが あるね。だきょうあんを みつけよう。", "A compromise? I'm listening.", "だきょうあん？ きかせて。"],
      ["Both ideas are good. Let's find a compromise.", "どちらの アイデアも いいね。だきょうあんを みつけよう。", "OK! What's your idea?", "わかった！ どんな アイデア？"],
    ]),
    T("So, what's your compromise?", "それで、どんな だきょうあん？", [
      ["What if we make a flower garden with a small playground?", "はなだんと ちいさな あそびばを いっしょに つくるのは どう？", "Both in one place! Interesting!", "1つの ばしょに りょうほう！ おもしろい！"],
      ["What if we make a garden on one side and a playground on the other?", "かたがわを はなだんに して、もう かたがわを あそびばに するのは どう？", "Two sides! That could work.", "かたがわ ずつ！ うまく いくかも。"],
    ]),
    T("Now let's switch! You're Leo, and I'm Amara. A flower garden is better, because bees need flowers, too!", "こんどは こうたい！ きみが レオで、わたしが アマラ。はなだんの ほうが いいよ。ミツバチにも はなが ひつよう だもの！", [
      ["I see your point, but children need a place to run.", "いいたい ことは わかるよ。でも、こどもには はしる ばしょが ひつよう なんだ。", "A place to run. That's fair.", "はしる ばしょ。それも そうね。"],
      ["I see your point, but children need a place to run and play soccer.", "いいたい ことは わかるよ。でも、こどもには はしったり サッカーを したり する ばしょが ひつよう なんだ。", "Soccer is important to you. I understand.", "きみには サッカーが たいせつ なのね。わかるわ。"],
    ]),
    T("Well then, what if we make a flower garden with a small playground?", "それなら、はなだんと ちいさな あそびばを いっしょに つくるのは どう？", [
      ["That sounds fair.", "それは こうへい だね。", "Great! Let's add benches for families, too.", "よかった！ かぞくの ための ベンチも おこう。"],
      ["That sounds fair. I love it!", "それは こうへい だね。すごく いい！", "Me too! Everyone wins.", "わたしも！ みんなが うれしいね。"],
    ]),
  ], ["A garden and a playground! You found a great compromise!", "はなだんと あそびば！ すてきな だきょうあんが みつかったね！"]),

  L(1039, "kiko", [
    T("Let's pretend I'm Leo. I left before the votes were counted! What were the results?", "わたしは レオって ことに しよう。ひょうを かぞえる まえに かえっちゃったんだ！ けっかは どう だった？", [
      ["Twelve people voted for the idea of a visitor map.", "12にんが おとずれる ひとの ための ちずの アイデアに とうひょう したよ。", "Twelve! That's a lot of votes.", "12にん！ たくさんの ひょうだね。"],
      ["Twelve people voted for the idea of a visitor map. That's the most!", "12にんが おとずれる ひとの ための ちずの アイデアに とうひょう したよ。いちばん おおいの！", "The most? Wow!", "いちばん おおい？ すごい！"],
    ]),
    T("How many people voted for the station flowers?", "えきの はなには なんにんが とうひょう したの？", [
      ["Five people did.", "5にん だよ。", "Five. That's not bad!", "5にん。わるく ないね！"],
      ["Five people did. And three people voted for a new bench.", "5にん だよ。それから、3にんが あたらしい ベンチに とうひょう したよ。", "So twelve, five, and three. Twenty votes in all!", "12、5、3。ぜんぶで 20ぴょう だね！"],
    ]),
    T("So which idea won? And which did you vote for?", "それで、どの アイデアが かったの？ きみは どれに とうひょう したの？", [
      ["The majority voted for the visitor map. I voted for it, too, because visitors won't get lost.", "かはんすうが ちずに とうひょう したよ。わたしも、まよう ひとが いなく なるから ちずに いれたよ。", "A great reason! The map won.", "いい りゆう！ ちずが かったんだね。"],
      ["The majority voted for the visitor map. I voted for the flowers, because the station looks gray.", "かはんすうが ちずに とうひょう したよ。わたしは、えきが はいいろっぽい から はなに いれたよ。", "That's OK! Maybe we can suggest flowers next time.", "だいじょうぶ！ はなは こんど ていあん できるかもね。"],
    ]),
    T("Now let's switch! You're Leo, and I'm a reporter. Ask me about the flowers!", "こんどは こうたい！ きみが レオで、わたしが きしゃ。はなの ことを きいて！", [
      ["How many people voted for the station flowers?", "えきの はなには なんにんが とうひょう したの？", "Five votes. Flowers are still a great idea!", "5ひょう。はなも やっぱり いい アイデアよ！"],
      ["I love flowers! How many people voted for the station flowers?", "はなが だいすき！ えきの はなには なんにんが とうひょう したの？", "Five people. Not the most, but a good start!", "5にん。いちばん じゃ ないけど、いい スタートね！"],
    ]),
    T("And the majority voted for the visitor map. Do you know what majority means?", "それから、かはんすうが ちずに とうひょう したの。かはんすうって どういう いみか しってる？", [
      ["Yes! That means more than half.", "うん！ はんぶんより おおいって いう いみ。", "That's right! Twelve out of twenty.", "そのとおり！ 20にん ちゅう 12にん！"],
      ["Yes. That means more than half. Twelve is more than ten!", "うん。はんぶんより おおいって いう いみ。12は 10より おおいね！", "Perfect math! You really get it.", "けいさんも かんぺき！ よく わかってるね。"],
    ]),
  ], ["Great reporting! Let's work on the map together!", "すてきな ほうこく！ いっしょに ちずを つくろう！"]),

  L(1040, "birimo", [
    T("Let's pretend I'm Mayor Hart. Hello, Children's Council! What is your proposal?", "ぼくは ハート しちょうって ことに しよう。こんにちは、こども ぎかいの みなさん！ ていあんは なんですか？", [
      ["Thank you for coming. Our proposal is to make a map for visitors. It will help people find their way.", "きて くださって ありがとう ございます。わたしたちの ていあんは、おとずれる ひとの ための ちずを つくる ことです。みちが わかる ように なります。", "A map for visitors! Tell me more.", "おとずれる ひとの ための ちず！ もっと きかせて ください。"],
      ["Our proposal is to make a map for visitors. It will help people find their way.", "わたしたちの ていあんは、おとずれる ひとの ための ちずを つくる ことです。みちが わかる ように なります。", "Very clear! I'm listening.", "とても わかりやすい！ きいて いますよ。"],
    ]),
    T("Why do you think visitors need a map?", "どうして おとずれる ひとに ちずが いると おもうの ですか？", [
      ["Because many people get lost at the station.", "えきで まよう ひとが たくさん いる からです。", "I see. The station is a little confusing.", "なるほど。えきは ちょっと わかりにくい ですね。"],
      ["Because many people get lost at the station. It happens every day.", "えきで まよう ひとが たくさん いる からです。まいにち ある ことです。", "Every day? That's a real problem.", "まいにち？ それは ほんとうに こまりますね。"],
    ]),
    T("Can you give me an example?", "れいを あげて くれますか？", [
      ["Sure. Priya and her teacher couldn't find the Hall of Wisdom.", "はい。プリヤと せんせいが ちえの ぎじどうを みつけられません でした。", "Oh no! That's a good example.", "あらら！ それは いい れい ですね。"],
      ["Sure. Some visitors can't find the library.", "はい。としょかんを みつけられない ひとも います。", "The library? That's too bad.", "としょかん？ それは ざんねん ですね。"],
    ]),
    T("I see. But why not use a phone instead?", "なるほど。でも、かわりに スマートフォンを つかえば いいのでは？", [
      ["I see your point, but not everyone has a phone.", "いいたい ことは わかります。でも、みんなが スマートフォンを もって いる わけでは ありません。", "That's a very good answer.", "とても いい こたえ ですね。"],
      ["I see your point, but not everyone has a phone. A paper map is easy for everyone.", "いいたい ことは わかります。でも、みんなが スマートフォンを もって いる わけでは ありません。かみの ちずなら だれでも かんたん です。", "Easy for everyone. I agree!", "だれでも かんたん。さんせい です！"],
    ]),
    T("Now let's switch! You're Mayor Hart, and I'm on the council. Our proposal is to make a map for visitors!", "こんどは こうたい！ きみが ハート しちょうで、ぼくが ぎかいの メンバー。ぼくたちの ていあんは、おとずれる ひとの ための ちずを つくる ことです！", [
      ["Why do you think visitors need a map?", "どうして おとずれる ひとに ちずが いると おもうの ですか？", "Because many people get lost at the station!", "えきで まよう ひとが たくさん いる からです！"],
      ["Why not use a phone instead?", "かわりに スマートフォンを つかえば いいのでは？", "I see your point, but not everyone has a phone!", "いいたい ことは わかります。でも、みんなが スマートフォンを もって いる わけでは ありません！"],
    ]),
    T("Let's switch back! I'm Mayor Hart again. Yes! We will make your map! Oh, look at the Tree of Voices!", "また こうたい！ ぼくが ハート しちょうに もどるね。よし！ きみたちの ちずを つくりましょう！ あっ、こえの きを みて！", [
      ["A fourth golden leaf! Every voice matters!", "4まいめの きんの はっぱ！ みんなの こえが たいせつ！", "Yes! Your voices changed the town.", "そう！ きみたちの こえが まちを かえたんだね。"],
      ["Wow! It's glowing! A fourth golden leaf!", "わあ！ ひかってる！ 4まいめの きんの はっぱ！", "Four golden leaves! How wonderful!", "きんの はっぱが 4まい！ すばらしい！"],
    ]),
  ], ["Your proposal was a big success! I'm so proud of you!", "きみたちの ていあんは だいせいこう！ ほんとうに すごいよ！"]),

  L(1041, "haru", [
    T("Let's pretend I'm Amara. I love animals! What's today's council question?", "ぼくは アマラって ことに しよう。どうぶつが だいすき！ きょうの ぎかいの しつもんは なに？", [
      ["Should people keep wild animals as pets?", "やせいの どうぶつを ペットに するべき？", "Ooh, a big question!", "わあ、おおきな しつもん！"],
      ["Here's today's question. Should people keep wild animals as pets?", "きょうの しつもんは これ。やせいの どうぶつを ペットに するべき？", "Wild animals as pets? Let's talk!", "やせいの どうぶつを ペットに？ はなしあおう！"],
    ]),
    T("I think they should, because baby foxes are so cute! What do you think?", "ぼくは ペットに した ほうが いいと おもう。キツネの あかちゃんって すごく かわいいもん！ きみは どう おもう？", [
      ["I see your point, but wild animals need lots of space and special food.", "いいたい ことは わかるよ。でも、やせいの どうぶつには ひろい ばしょと とくべつな たべものが いるよ。", "Lots of space? Tell me more.", "ひろい ばしょ？ もっと おしえて。"],
      ["On the one hand, people love animals. On the other hand, wild animals need lots of space.", "いっぽうでは、ひとは どうぶつが だいすき。もういっぽうでは、やせいの どうぶつには ひろい ばしょが いる。", "You see both sides. That's fair.", "りょうほうの がわが みえてるね。こうへい だね。"],
    ]),
    T("Why do they need so much space?", "どうして そんなに ひろい ばしょが いるの？", [
      ["Because they run and climb all day in nature.", "しぜんの なかで いちにちじゅう はしったり のぼったり する から。", "All day? Wow, they're busy!", "いちにちじゅう？ わあ、いそがしいんだね！"],
      ["I think a house is too small for a fox.", "いえは キツネには せますぎると おもう。", "Too small? I didn't think of that.", "せますぎる？ それは かんがえて いなかった。"],
    ]),
    T("I read that many places have special laws for wild animals. Is that a fact or an opinion?", "おおくの ばしょに やせいの どうぶつの ための とくべつな ほうりつが あるって よんだよ。それって じじつ？ それとも いけん？", [
      ["It's a fact. Many places have laws that protect wild animals.", "じじつ だよ。おおくの ばしょに やせいの どうぶつを まもる ほうりつが ある。", "A fact! I can check it in a book.", "じじつ！ ほんで たしかめられるね。"],
      ["It's a fact. You can check it in a book.", "じじつ だよ。ほんで たしかめられるもの。", "That's right! Facts can be checked.", "そのとおり！ じじつは たしかめられるんだ。"],
    ]),
    T("Now let's switch! You're Amara, and I'm on the council. Baby foxes are the cutest animals in the world!", "こんどは こうたい！ きみが アマラで、ぼくが ぎかいの メンバー。キツネの あかちゃんは せかいで いちばん かわいい どうぶつ だよ！", [
      ["Is that a fact or an opinion?", "それって じじつ？ それとも いけん？", "Ha ha! It's an opinion. You can't check it in a book!", "あはは！ いけん だね。ほんでは たしかめられないもん！"],
      ["Interesting! Is that a fact or an opinion?", "おもしろいね！ それって じじつ？ それとも いけん？", "Well, it's my opinion. But I really think so!", "えっと、ぼくの いけん だね。でも ほんとうに そう おもうんだ！"],
    ]),
  ], ["Let's switch back! I'm Amara again. I partly agree with you now! Maybe I can visit foxes at an animal sanctuary with an adult.", "また こうたい！ ぼくが アマラに もどるね。いまは きみの いけんに ちょっと さんせい！ おとなと いっしょに どうぶつの ほごしせつで キツネに あえるかも。"]),

  L(1042, "riko", [
    T("Let's pretend I'm Priya. I counted thirty-one plastic bottles in the recycling bin this week! What should we do?", "わたしは プリヤって ことに しよう。こんしゅう、リサイクルばこに ペットボトルが 31ぽんも あったの！ どう すれば いい？", [
      ["That's too many! I suggest that we bring our own bottles.", "おおすぎる！ じぶんの ボトルを もって くる ことを ていあん します。", "Our own bottles! Good idea.", "じぶんの ボトル！ いい かんがえ。"],
      ["I suggest that we bring our own bottles.", "じぶんの ボトルを もって くる ことを ていあん します。", "Reusable bottles! I like that.", "くりかえし つかえる ボトル！ いいわね。"],
    ]),
    T("Why is that a good idea?", "どうして それが いい かんがえ なの？", [
      ["Because plastic can take hundreds of years to break down.", "プラスチックは ぶんかい されるまでに なんびゃくねんも かかる ことが ある から。", "Hundreds of years? That's so long!", "なんびゃくねんも？ すごく ながいね！"],
      ["I think we can use them again and again.", "なんども なんども つかえると おもう から。", "Again and again! Less waste.", "なんども なんども！ ゴミが へるね。"],
    ]),
    T("But sometimes I forget my bottle. Any ideas?", "でも、ときどき ボトルを わすれちゃうの。なにか アイデアは ある？", [
      ["Why don't we put a bottle sticker on the door?", "ドアに ボトルの シールを はるのは どう？", "A reminder on the door! Smart.", "ドアに おもいだす しるし！ かしこい。"],
      ["How about putting your bottle in your bag at night?", "よるの うちに ボトルを かばんに いれて おくのは どう？", "At night! Then I won't forget.", "よるの うちに！ それなら わすれないね。"],
    ]),
    T("Good idea! What else can we do?", "いい かんがえ！ ほかに なにが できる？", [
      ["How about using reusable bags?", "くりかえし つかえる ふくろを つかうのは どう？", "Reusable bags! I have a cute one.", "くりかえし つかえる ふくろ！ かわいいのを もってるわ。"],
      ["How about using reusable bags at the store?", "おみせで くりかえし つかえる ふくろを つかうのは どう？", "At the store! No more plastic bags.", "おみせで！ もう ビニールぶくろは いらないね。"],
    ]),
    T("Now let's switch! You're Priya, and I'm on the council. How about using reusable bags?", "こんどは こうたい！ きみが プリヤで、わたしが ぎかいの メンバー。くりかえし つかえる ふくろを つかうのは どう？", [
      ["That's a good idea, because they last a long time.", "いい かんがえ だね。ながく つかえる から。", "Yes! One bag for many years.", "そう！ 1つの ふくろを なんねんも！"],
      ["That's a good idea, because they last a long time. Less plastic!", "いい かんがえ だね。ながく つかえる から。プラスチックが へるね！", "Less plastic, happier Earth!", "プラスチックが へれば、ちきゅうも にっこり！"],
    ]),
  ], ["OK, I'm in! My bottle is going in my bag tonight!", "よし、わたしも やる！ こんや ボトルを かばんに いれて おくね！"]),

  L(1043, "kiko", [
    T("Let's pretend I'm Leo. Let's play Opinion Ping-Pong! I want a pet monkey. I think a monkey can live in my room because it's big!", "わたしは レオって ことに しよう。オピニオン・ピンポンを しよう！ ぼく、ペットの サルが ほしいんだ。ぼくの へやは ひろいから サルも すめると おもう！", [
      ["I see your point, but I think wild animals should live in nature.", "いいたい ことは わかるよ。でも、やせいの どうぶつは しぜんの なかで くらすべきだと おもう。", "In nature? But my room is big!", "しぜんの なか？ でも ぼくの へやは ひろいよ！"],
      ["I see your point, but I think a monkey should live in nature, not in a room.", "いいたい ことは わかるよ。でも、サルは へやじゃ なくて しぜんの なかで くらすべきだと おもう。", "Not in a room? But my room is pretty big!", "へやじゃ なくて？ でも ぼくの へや、けっこう ひろいよ！"],
    ]),
    T("Wait, what do you mean by nature?", "まって、しぜんって どういう いみ？", [
      ["I mean forests, rivers and the sea.", "もりや かわや うみの こと。", "Forests, rivers and the sea. I see.", "もり、かわ、うみ。なるほど。"],
      ["I mean forests, rivers and the sea. Monkeys live in forests.", "もりや かわや うみの こと。サルは もりに すんで いるよ。", "In forests, not in rooms. I see.", "へやじゃ なくて、もり なんだ。なるほど。"],
    ]),
    T("Can you give me an example?", "れいを あげて くれる？", [
      ["Sure. Monkeys climb tall trees all day.", "うん。サルは いちにちじゅう たかい きに のぼるよ。", "My room doesn't have tall trees!", "ぼくの へやには たかい きが ない！"],
      ["Sure. A monkey wants to be with its family.", "うん。サルは かぞくと いっしょに いたいんだよ。", "Its family? Oh, I didn't think of that.", "かぞく？ あっ、それは かんがえて いなかった。"],
    ]),
    T("Now let's switch! You're Leo, and I'm on the council. I see your point, but I think wild animals should live in nature!", "こんどは こうたい！ きみが レオで、わたしが ぎかいの メンバー。いいたい ことは わかるよ。でも、やせいの どうぶつは しぜんの なかで くらすべきだと おもう！", [
      ["What do you mean by nature?", "しぜんって どういう いみ？", "I mean forests, rivers and the sea.", "もりや かわや うみの ことよ。"],
      ["Interesting! What do you mean by nature?", "おもしろいね！ しぜんって どういう いみ？", "Places like forests, rivers and the sea.", "もりや かわや うみの ような ばしょよ。"],
    ]),
    T("Let's switch back! I'm Leo again. OK, you got me! Maybe a monkey should live in the forest!", "また こうたい！ わたしが レオに もどるね。わかった、まいった！ サルは もりで くらす ほうが いいのかも！", [
      ["I think so, too. For example, a monkey needs tall trees and its family.", "わたしも そう おもう。たとえば、サルには たかい きと かぞくが ひつよう なんだ。", "Tall trees and its family. You're right.", "たかい きと かぞく。きみの いうとおり だね。"],
      ["I think so, too. Maybe a hamster is a better pet for your room.", "わたしも そう おもう。きみの へやには ハムスターの ほうが いい ペットかも。", "A hamster! That's a great idea!", "ハムスター！ それは いい かんがえ！"],
    ]),
  ], ["What a great game of Opinion Ping-Pong! You disagreed so politely!", "すてきな オピニオン・ピンポン だったね！ とても ていねいに はんたいの いけんが いえたよ！"]),

  L(1044, "birimo", [
    T("Let's pretend I'm Olive. Ding! Look at this bar graph on the big screen. What does it show?", "ぼくは オリーブって ことに しよう。チリン！ おおきな スクリーンの ぼうグラフを みて。なにが わかる？", [
      ["The graph shows that our class used less plastic this month.", "グラフを みると、こんげつは クラスで つかった プラスチックが へった ことが わかるよ。", "That's right! Great news!", "そのとおり！ うれしい ニュースだね！"],
      ["The graph shows that our class used less plastic this month. Hooray!", "グラフを みると、こんげつは クラスで つかった プラスチックが へった ことが わかるよ。やったあ！", "Hooray! Everyone worked hard.", "やったあ！ みんな がんばったね。"],
    ]),
    T("How many bottles did the class use?", "クラスで ペットボトルを なんぼん つかった？", [
      ["It went down from one hundred twenty to forty.", "120ぽんから 40ぽんに へったよ。", "Only forty now? Wow!", "いまは たった 40ぽん？ すごい！"],
      ["Last month, one hundred twenty. This month, only forty!", "せんげつは 120ぽん。こんげつは たった 40ぽん！", "From one hundred twenty to forty! Amazing!", "120ぽんから 40ぽん！ すごい！"],
    ]),
    T("Why did it go down?", "どうして へったの？", [
      ["I think the bottle sticker helped, because we see it every morning.", "まいあさ みるから、ボトルの シールが やくに たったと おもう。", "The sticker on the door! Good thinking.", "ドアの シール！ よく かんがえたね。"],
      ["Because Priya's poster helped everyone remember.", "プリヤの ポスターで みんなが おもいだせた から。", "The poster! That's a good reason, too.", "ポスター！ それも いい りゆう だね。"],
    ]),
    T("Now let's switch! You're Olive, and I'm on the council. It went down from one hundred twenty to forty!", "こんどは こうたい！ きみが オリーブで、ぼくが ぎかいの メンバー。120ぽんから 40ぽんに へったよ！", [
      ["That's a big difference!", "それは おおきな ちがい だね！", "Yes! Eighty fewer bottles!", "そう！ 80ぽんも へったんだ！"],
      ["Wow! That's a big difference!", "わあ！ それは おおきな ちがい だね！", "I know! I'm so proud of our class.", "でしょ！ ぼくたちの クラスが ほこらしいよ。"],
    ]),
    T("Let's switch back! I'm Olive again. Do you know where people can fill their bottles?", "また こうたい！ ぼくが オリーブに もどるね。ボトルに みずを いれられる ばしょ、どこか しってる？", [
      ["Yes! The water fountain is to the right of the stairs.", "うん！ みずのみばは かいだんの みぎがわ だよ。", "That's right! It's easy to find.", "そのとおり！ すぐ みつかるね。"],
      ["Yes. The water fountain is to the right of the stairs. It's free!", "うん。みずのみばは かいだんの みぎがわ だよ。おかねは いらないよ！", "Free water! Even better!", "むりょうの みず！ もっと いいね！"],
    ]),
  ], ["Great explaining! Graphs tell a great story!", "すばらしい せつめい！ グラフは すてきな おはなしを して くれるね！"]),

  L(1045, "haru", [
    T("Let's pretend I'm Olive. Ding! The big council meeting is tomorrow. Wow, forty chairs! What should we do?", "ぼくは オリーブって ことに しよう。チリン！ おおきな かいぎは あしただよ。わあ、いすが 40きゃく！ どう しよう？", [
      ["Would you mind helping us set up the chairs?", "いすを ならべるのを てつだって もらえる？", "Not at all! I'm happy to help.", "もちろん！ よろこんで てつだうよ。"],
      ["Olive, would you mind helping us set up the chairs?", "オリーブ、いすを ならべるのを てつだって もらえる？", "Not at all! Let's do it together.", "もちろん！ いっしょに やろう。"],
    ]),
    T("Should we put them in rows or a circle? Why?", "いすは れつに ならべる？ それとも まるく する？ どうして？", [
      ["I think a circle is better, because everyone can see each other's faces.", "みんなが おたがいの かおを みられるから、まるの ほうが いいと おもう。", "Faces! That's important in a meeting.", "かお！ かいぎでは たいせつ だね。"],
      ["I think a circle is better. In a circle, every voice matters.", "まるの ほうが いいと おもう。まるなら、みんなの こえが たいせつに される。", "Every voice matters! A circle it is.", "みんなの こえが たいせつ！ まるに しよう。"],
    ]),
    T("Good idea! Now what about the name cards?", "いい かんがえ！ じゃあ、なふだは どう する？", [
      ["Could you put a name card on each chair?", "いすの ひとつ ひとつに なふだを おいて もらえる？", "Sure! I'll start right now.", "いいよ！ いますぐ はじめるね。"],
      ["Olive, could you put a name card on each chair?", "オリーブ、いすの ひとつ ひとつに なふだを おいて もらえる？", "Of course! One card for each chair.", "もちろん！ いす 1つに なふだ 1まい だね。"],
    ]),
    T("Oops! I can't reach the banner, so I'm standing on a chair. Is that OK?", "おっと！ たれまくに てが とどかないから、いすの うえに たって いるんだ。だいじょうぶ かな？", [
      ["No, sorry. Would you mind not standing on the chair?", "ううん、ごめんね。いすの うえに たたないで もらえる？", "You're right. I'm getting down now.", "そうだね。いま おりるよ。"],
      ["No, not really. Would you mind not standing on the chair? It's not safe.", "ううん、あんまり よく ないよ。いすの うえに たたないで もらえる？ あぶないよ。", "Oh, you're right! Thanks for telling me.", "あっ、そうだね！ おしえて くれて ありがとう。"],
    ]),
    T("Now let's switch! You're Olive, and I'm a helper. Could you put a name card on each chair?", "こんどは こうたい！ きみが オリーブで、ぼくが おてつだいの ひと。いすの ひとつ ひとつに なふだを おいて もらえる？", [
      ["Sure, no problem.", "うん、いいよ。", "Thanks! You're so helpful.", "ありがとう！ すごく たすかるよ。"],
      ["Sure, no problem. I'll start with this row.", "うん、いいよ。この れつから はじめるね。", "Great! I'll do the other side.", "いいね！ ぼくは はんたいがわを やるよ。"],
    ]),
    T("Hey, now you're standing on a chair! It's wobbly. How about asking Ms. Emma to help?", "ねえ、こんどは きみが いすの うえに たってる！ ぐらぐら してるよ。エマせんせいに てつだって もらったら どう？", [
      ["Oh, sorry! Good idea.", "あっ、ごめん！ いい かんがえ。", "No problem! Safety first.", "だいじょうぶ！ あんぜんが いちばん。"],
      ["Oh, sorry! Good idea. That's safer.", "あっ、ごめん！ いい かんがえ。その ほうが あんぜん だね。", "Yes! I'll go and ask her.", "うん！ たのんで くるね。"],
    ]),
  ], ["Look at the Tree of Voices! A fifth golden leaf is growing!", "こえの きを みて！ 5まいめの きんの はっぱが はえて きたよ！"]),

  L(1046, "riko", [
    T("Let's pretend I'm Leo. My opinion piece is in the council newsletter, next to Priya's! Can you ask everyone a question about them?", "わたしは レオって ことに しよう。ぼくの いけんぶんが ぎかいの かいほうに のってるんだ。プリヤのと ならんで！ みんなに しつもん して くれる？", [
      ["Sure. Read two opinions. Which do you agree with?", "いいよ。2つの いけんを よんでね。どちらに さんせい？", "Ooh, I can't wait to hear!", "わあ、きくのが たのしみ！"],
      ["Sure! Everyone, read two opinions. Which do you agree with?", "いいよ！ みんな、2つの いけんを よんでね。どちらに さんせい？", "Great question! Everyone is reading now.", "いい しつもん！ みんな いま よんでるよ。"],
    ]),
    T("I wrote that homework is important. Priya wrote that rest is important, too. Which do you agree with? Why?", "ぼくは しゅくだいが たいせつだって かいたんだ。プリヤは やすむ ことも たいせつだって かいたよ。きみは どちらに さんせい？ どうして？", [
      ["I agree with you because practice helps us remember.", "れんしゅうすると おぼえられるから、きみに さんせい。", "Yay! Practice really helps.", "やったあ！ れんしゅうって ほんとうに やくに たつよね。"],
      ["I agree with Priya because rest is important, too.", "やすむ ことも たいせつだから、プリヤに さんせい。", "Rest is important? That's fair.", "やすむ ことも たいせつ？ それも そうだね。"],
    ]),
    T("So, what do you think about the two pieces?", "それで、2つの いけんぶんを どう おもう？", [
      ["Both writers give good reasons.", "どちらの かいた ひとも いい りゆうを あげて いるね。", "That's true. We both thought hard.", "そうだね。ふたりとも よく かんがえたんだ。"],
      ["Both writers give good reasons. Maybe the best answer is somewhere in the middle.", "どちらの かいた ひとも いい りゆうを あげて いるね。いちばん いい こたえは、その あいだの どこかに あるのかも。", "In the middle? Interesting idea!", "あいだ？ おもしろい かんがえ！"],
    ]),
    T("Now let's switch! You're a reader, and I'm Priya. Which writer do you agree with?", "こんどは こうたい！ きみが よむ ひとで、わたしが プリヤ。どちらの かいた ひとに さんせい？", [
      ["I agree with Leo because practice helps us remember.", "れんしゅうすると おぼえられるから、レオに さんせい。", "Practice? Well, that's a fair point.", "れんしゅう？ うん、それも もっともね。"],
      ["I agree with you because rest is important, too.", "やすむ ことも たいせつだから、きみに さんせい。", "Thank you! On free evenings, I read science books.", "ありがとう！ じゆうな よるは かがくの ほんを よむの。"],
    ]),
    T("Now let's switch again! You're Priya, and I'm a reader. I agree with Leo because practice helps us remember!", "また こうたい！ きみが プリヤで、わたしが よむ ひと。れんしゅうすると おぼえられるから、レオに さんせい！", [
      ["I see your point, but rest is important, too.", "いいたい ことは わかるよ。でも、やすむ ことも たいせつ。", "Rest and practice. Both matter!", "やすむ ことと れんしゅう。どちらも たいせつ！"],
      ["I see your point, but rest is important, too. Maybe the best answer is somewhere in the middle.", "いいたい ことは わかるよ。でも、やすむ ことも たいせつ。いちばん いい こたえは、その あいだの どこかに あるのかも。", "Short homework on most days, and some free days? Sounds good!", "たいていの ひは みじかい しゅくだいで、やすみの ひも ある？ いいね！"],
    ]),
  ], ["You read both sides so carefully! Great discussion!", "りょうほうの いけんを とても ていねいに よめたね！ すてきな はなしあい！"]),

  L(1047, "kiko", [
    T("Let's pretend I'm Mayor Hart. I hear you wrote me a letter! Can you read it to me?", "わたしは ハート しちょうって ことに しよう。わたしに てがみを かいて くれたんですって？ よんで くれますか？", [
      ["Sure! Dear Mayor, I suggest that we put more benches in the park.", "はい！ しちょうさまへ。こうえんに ベンチを もっと おく ことを ていあん します。", "More benches! I'm listening.", "ベンチを もっと！ きいて いますよ。"],
      ["Of course. Dear Mayor, I suggest that we put more benches in the park. Many families go there.", "もちろん。しちょうさまへ。こうえんに ベンチを もっと おく ことを ていあん します。たくさんの かぞくが いく ばしょ です。", "Many families! That's true.", "たくさんの かぞく！ そうですね。"],
    ]),
    T("More benches? Why?", "ベンチを もっと？ どうして？", [
      ["Because parents need a place to sit near the playground.", "あそびばの ちかくに、おうちの ひとが すわる ばしょが ひつよう だからです。", "Near the playground. I see.", "あそびばの ちかく。なるほど。"],
      ["I think benches under the big trees are nice, because it's cooler in summer.", "なつは すずしい ので、おおきな きの したの ベンチが いいと おもいます。", "Cool shade in summer! Good idea.", "なつに すずしい こかげ！ いい かんがえ ですね。"],
    ]),
    T("How does your letter end?", "てがみは どう おわるの ですか？", [
      ["I look forward to hearing from you.", "おへんじを たのしみに して います。", "What a polite ending!", "とても ていねいな おわりかた ですね！"],
      ["I look forward to hearing from you. Best wishes, The Children's Council.", "おへんじを たのしみに して います。こども ぎかい より。", "Very nice! I'll write back soon.", "とても すてき！ すぐに へんじを かきますね。"],
    ]),
    T("Now let's pretend I'm your teacher. Before you send the letter, do you have any questions?", "こんどは わたしが せんせいって ことに しよう。てがみを おくる まえに、なにか しつもんは ある？", [
      ["Yes. Do I write my address?", "はい。じゅうしょは かきますか？", "Good question! Your address is private, so no.", "いい しつもん！ じゅうしょは ひみつ だから、かかなくて いいよ。"],
      ["Yes. Do I write my real name?", "はい。ほんとうの なまえは かきますか？", "Not in this letter. Sign it as the council.", "この てがみには かかないよ。ぎかいの なまえで サインしてね。"],
    ]),
    T("Now let's switch! I'm writing a letter, too, and you're helping me. Do I write my address?", "こんどは こうたい！ わたしも てがみを かいて いて、きみが てつだう ひと。じゅうしょは かきますか？", [
      ["No, you don't need to. Just sign it, The Children's Council.", "ううん、かかなくて いいよ。「こども ぎかい」って サイン する だけで いいの。", "Got it! The Children's Council. Done!", "わかった！ こども ぎかい。できた！"],
      ["No, you don't need to. Just sign it, The Children's Council. That's safer.", "ううん、かかなくて いいよ。「こども ぎかい」って サイン する だけで いいの。その ほうが あんぜん。", "Safer! Thank you for helping me.", "あんぜん！ てつだって くれて ありがとう。"],
    ]),
  ], ["What a wonderful letter! I hope the mayor says yes!", "すてきな てがみ！ しちょうさんが さんせい して くれると いいね！"]),

  L(1048, "birimo", [
    T("Let's pretend I'm Priya. Debate practice! Should every school have a school garden? You're on the Yes Team. Ready? Go!", "ぼくは プリヤって ことに しよう。ディベートの れんしゅう！ どの がっこうにも がっこうの はたけが あるべき？ きみは さんせい チーム。じゅんびは いい？ はじめ！", [
      ["First, I'd like to say that school gardens teach us about nature.", "まず、がっこうの はたけは しぜんに ついて おしえて くれる と いいたいです。", "A strong start!", "つよい はじまり だね！"],
      ["First, I'd like to say that school gardens teach us about nature. We can watch plants grow.", "まず、がっこうの はたけは しぜんに ついて おしえて くれる と いいたいです。しょくぶつが そだつのを みられます。", "Watching plants grow! Nice detail.", "しょくぶつが そだつのを みる！ いい ポイント。"],
    ]),
    T("Can you give me an example?", "れいを あげて くれる？", [
      ["Sure. For example, we can watch bugs and seeds grow.", "はい。たとえば、むしや たねが そだつのを かんさつ できます。", "Bugs and seeds! That's real science.", "むしと たね！ ほんものの かがく だね。"],
      ["Sure. For example, we learn how tomatoes grow.", "はい。たとえば、トマトの そだちかたが まなべます。", "Tomatoes! And we can eat them, too.", "トマト！ しかも たべられるね。"],
    ]),
    T("OK. What's your second point?", "わかった。2つめの ポイントは？", [
      ["Second, the flowers in a school garden help bees.", "2つめに、がっこうの はたけの はなは ミツバチを たすけます。", "Bees! That's a good point.", "ミツバチ！ いい ポイント だね。"],
      ["Second, the flowers in a school garden help bees. Bees need flowers!", "2つめに、がっこうの はたけの はなは ミツバチを たすけます。ミツバチには はなが ひつよう です！", "Helping bees helps everyone!", "ミツバチを たすけると みんなが たすかるね！"],
    ]),
    T("Now let's switch! You're on the No Team, and I'm on the Yes Team. Second, the flowers in a school garden help bees!", "こんどは こうたい！ きみが はんたい チームで、ぼくが さんせい チーム。2つめに、がっこうの はたけの はなは ミツバチを たすけます！", [
      ["That's true, but who will water the plants during vacation?", "それは そう だけど、なつやすみ ちゅうは だれが みずを あげるの？", "Oh! Tough question. Maybe families can take turns during vacation.", "あっ！ むずかしい しつもん。やすみ ちゅうは かぞくで じゅんばんに できるかも。"],
      ["That's true, but some schools have no space for a garden.", "それは そう だけど、はたけの ばしょが ない がっこうも あるよ。", "No space? Then maybe a plant box in each classroom.", "ばしょが ない？ それなら、きょうしつごとに プランター かな。"],
    ]),
    T("Let's switch back! I'm Priya again. Good points! Now, can you end the debate?", "また こうたい！ ぼくが プリヤに もどるね。いい ポイント！ じゃあ、ディベートを しめくくって くれる？", [
      ["Sure. To sum up, both teams made good points.", "はい。まとめると、どちらの チームも いい ポイントを あげました。", "Well said! Let's shake hands!", "よく いえたね！ あくしゅ しよう！"],
      ["OK! To sum up, both teams made good points. Thank you, everyone!", "うん！ まとめると、どちらの チームも いい ポイントを あげました。みんな、ありがとう！", "Thank you! What a fair debate!", "ありがとう！ こうへいな ディベート だったね！"],
    ]),
  ], ["Great debating! You listened and answered so well!", "すばらしい ディベート！ よく きいて、よく こたえられたね！"]),

  L(1049, "haru", [
    T("Let's pretend I'm Olive. Ding! Let's sit under the Tree of Voices. What was your favorite part of our time here?", "ぼくは オリーブって ことに しよう。チリン！ こえの きの したに すわろう。ここで いちばん たのしかった ことは なに？", [
      ["I think the debate was the best part, because it was so much fun.", "すごく たのしかったから、ディベートが いちばん よかったと おもう。", "The debate! You were great at it.", "ディベート！ とても じょうず だったね。"],
      ["The letter was the best, because it can really change the park.", "ほんとうに こうえんを かえられるから、てがみが いちばん よかった。", "Yes! The letter can make a real change.", "そう！ てがみで ほんとうに かわるかも しれないね。"],
      ["My favorite part was 〇〇.", "いちばん たのしかったのは 〇〇。", "What a nice memory!", "すてきな おもいで だね！"],
    ]),
    T("What did we learn here?", "ここで なにを まなんだ？", [
      ["We learned to listen to both sides.", "りょうほうの いけんを きく ことを まなんだよ。", "Yes! Both sides matter.", "そう！ どちらの がわも たいせつ。"],
      ["We learned to listen to both sides. And we learned to find a compromise.", "りょうほうの いけんを きく ことを まなんだよ。それに、だきょうあんを みつける ことも まなんだ。", "Two great lessons! I'm proud of you.", "2つの すてきな まなび！ ほこらしいよ。"],
    ]),
    T("Now let's switch! You're Olive, and I'm a council member. We learned to listen to both sides!", "こんどは こうたい！ きみが オリーブで、ぼくが ぎかいの メンバー。りょうほうの いけんを きく ことを まなんだよ！", [
      ["And we learned to find a compromise.", "それに、だきょうあんを みつける ことも まなんだね。", "Like the garden and the playground!", "はなだんと あそびばの ときみたいに！"],
      ["That's right! And we learned to find a compromise.", "そのとおり！ それに、だきょうあんを みつける ことも まなんだね。", "Yes! Everyone can win with a compromise.", "うん！ だきょうあんなら みんなが うれしい。"],
    ]),
    T("Let's switch back! I'm Olive again. How do you feel about leaving the Hall of Wisdom?", "また こうたい！ ぼくが オリーブに もどるね。ちえの ぎじどうを はなれるのは どんな きもち？", [
      ["On the one hand, I'm sad to leave. On the other hand, I'm excited about our next adventure.", "いっぽうでは、はなれるのが さびしい。もういっぽうでは、つぎの ぼうけんに わくわく してる。", "Two feelings at once. I understand.", "2つの きもちが いっしょに あるんだね。わかるよ。"],
      ["I'm a little sad, but I'm excited, too.", "ちょっと さびしい けど、わくわくも してる。", "I understand. I'll miss you all!", "わかるよ。みんなが いなく なると さびしいな！"],
    ]),
    T("Why are you excited?", "どうして わくわく してるの？", [
      ["Because a new adventure is waiting for us!", "あたらしい ぼうけんが まって いる から！", "Yes! New places and new friends!", "そう！ あたらしい ばしょと あたらしい ともだち！"],
      ["I think we will meet new friends.", "あたらしい ともだちに あえると おもう から。", "I'm sure you will!", "きっと あえるよ！"],
    ]),
    T("Hey, look at that old bookshelf in the library! What do you see?", "ねえ、としょしつの ふるい ほんだなを みて！ なにが みえる？", [
      ["Look at this old map!", "この ふるい ちずを みて！", "Wow! It goes down, down to the bottom of the sea!", "わあ！ ふかく ふかく、うみの そこまで つづいてる！"],
      ["Look at this old map! It goes down, down to the bottom of the sea!", "この ふるい ちずを みて！ ふかく ふかく、うみの そこまで つづいてる！", "There are tiny shining domes. It says, “Deep Sea City!”", "ちいさな ひかる ドームが ある。「ディープシー・シティ」って かいて あるよ！"],
    ]),
  ], ["What a mystery! I can't wait to find out where this map leads!", "ふしぎだね！ この ちずが どこへ つづくのか、はやく しりたいな！"]),

  L(1050, "riko", [
    T("Let's pretend I'm Mayor Hart. Welcome to the Grand Finale! What did you learn at the Hall of Wisdom?", "わたしは ハート しちょうって ことに しよう。グランドフィナーレへ ようこそ！ ちえの ぎじどうで なにを まなびましたか？", [
      ["I learned that listening is very important.", "きく ことが とても たいせつだと まなびました。", "Listening! That's the heart of a council.", "きく こと！ それが ぎかいの いちばん たいせつな ところ ですね。"],
      ["Every voice matters, and good listeners make good speakers!", "みんなの こえが たいせつ。そして、よく きく ひとは よく はなせる ひと！", "What a wonderful message!", "なんて すてきな メッセージ！"],
      ["I learned to 〇〇.", "〇〇 ことを まなびました。", "Thank you! That's a great thing to learn.", "ありがとう！ すてきな まなび ですね。"],
    ]),
    T("Can you give me an example?", "れいを あげて くれますか？", [
      ["Sure. Our letter got four new benches for the park!", "はい。わたしたちの てがみで、こうえんに あたらしい ベンチが 4つ ふえました！", "Yes! I loved your letter.", "そう！ あなたたちの てがみ、とても よかったです。"],
      ["Sure. We made a map for visitors together.", "はい。みんなで おとずれる ひとの ための ちずを つくりました。", "The map is helping many visitors now!", "いま その ちずが たくさんの ひとの やくに たって いますよ！"],
    ]),
    T("Wonderful! What is your message for the town?", "すばらしい！ まちへの メッセージは なんですか？", [
      ["Children's voices can change the world.", "こどもの こえは せかいを かえられる。", "I believe that, too!", "わたしも そう しんじて います！"],
      ["Our message is this. Children's voices can change the world.", "わたしたちの メッセージは これ です。こどもの こえは せかいを かえられる。", "What a powerful message!", "なんて ちからづよい メッセージ！"],
    ]),
    T("Why do you think so?", "どうして そう おもうの ですか？", [
      ["Because our ideas made Willowford better.", "わたしたちの アイデアで ウィローフォードが よく なった から です。", "That's true! The whole town thanks you.", "ほんとうに！ まちじゅうが かんしゃ して いますよ。"],
      ["I think adults listen when children speak kindly.", "こどもが やさしく はなすと、おとなは きいて くれると おもいます。", "Yes, I listened to you!", "そう、わたしも ちゃんと ききましたよ！"],
    ]),
    T("Look at the Tree of Voices! What's happening?", "こえの きを みて！ なにが おきて いますか？", [
      ["The sixth golden leaf! And it's full of white flowers!", "6まいめの きんの はっぱ！ それに しろい はなで いっぱい！", "How beautiful! The tree is blooming!", "なんて きれい！ きが はなを さかせて いますね！"],
      ["Wow! The tree is full of white flowers!", "わあ！ きが しろい はなで いっぱい！", "And look, the sixth golden leaf!", "それに みて、6まいめの きんの はっぱ！"],
    ]),
    T("Oh! Something is shining in your bag! Take a look!", "あら！ かばんの なかで なにかが ひかって いますよ！ みて みて！", [
      ["Look! The map is glowing blue!", "みて！ ちずが あおく ひかってる！", "Blue like the sea! Maybe your next adventure is under the sea!", "うみみたいな あお！ つぎの ぼうけんは うみの なか かも！"],
      ["Look! The map is glowing blue! Our next adventure is under the sea!", "みて！ ちずが あおく ひかってる！ つぎの ぼうけんは うみの なか だ！", "Under the sea? How exciting! Good luck, everyone!", "うみの なか？ わくわく しますね！ みんな、がんばって！"],
    ]),
  ], ["What a grand finale! Children's voices really can change the world!", "すばらしい グランドフィナーレ！ こどもの こえは ほんとうに せかいを かえられるね！"]),
];
