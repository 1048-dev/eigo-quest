/**
 * run20 A: ワールド6（L151〜180・小1・まなびの おしろ）の ロールプレイ台本。
 * 小1 は 3〜4 ターン・みじかく。相手の セリフの あとに 子どもが こたえ、相手は その こたえに 反応する。
 * 日本語は ひらがな・カタカナ だけ（L1〜400）。
 */
import { L, T, type LessonRolePlay } from "./helpers";

export const WORLD_06: LessonRolePlay[] = [
  L(151, "kiko", [
    T("Welcome to the castle! Look at the gate. What's this letter?", "おしろへ ようこそ！ もんを みて。これは なんの もじ？", [
      ["It's a small b.", "こもじの b だよ。", "Yes! Capital B, small b!", "そう！ おおもじの B、こもじの b！"],
      ["It's a small b! B is for ball!", "こもじの b だよ！ b は ball の b！", "Yes! Good thinking!", "そう！ よく しってるね！"],
    ]),
    T("Now you ask me! Point to a letter.", "こんどは きみが きいて！ もじを ゆびさしてね。", [
      ["What's this letter?", "これは なんの もじ？", "It's a small d. It looks like b!", "こもじの d だよ。b に にてるね！"],
      ["What's this letter, Kiko?", "キコ、これは なんの もじ？", "Hmm... It's a small m! M is for moon.", "うーん… こもじの m！ m は moon の m。"],
    ]),
    T("Your turn again! Find a letter. What's this letter?", "また きみの ばん！ もじを みつけて。これは なんの もじ？", [
      ["It's a small f.", "こもじの f だよ。", "Yes! F is for fish!", "そう！ f は fish の f！"],
      ["It's a small h.", "こもじの h だよ。", "Yes! H is for hat!", "そう！ h は hat の h！"],
      ["It's a small 〇〇.", "こもじの 〇〇 だよ。", "Nice reading!", "よく よめたね！"],
    ]),
    T("Look! The gate is opening!", "みて！ もんが あいていくよ！", [
      ["Wow! Let's go in!", "わあ！ はいろう！", "Here we go!", "しゅっぱつ！"],
      ["Yay! It's open!", "やった！ あいた！", "Hooray! Come on!", "わーい！ いこう！"],
    ]),
  ], ["You know your small letters!", "こもじ、よく しってるね！"]),

  L(152, "birimo", [
    T("Look at this puzzle! Is this p or q?", "この パズルを みて！ これは p？ q？", [
      ["It's a small q.", "こもじの q だよ。", "Yes! Look at its tail!", "そう！ しっぽを みてね！"],
      ["It's q! The tail is on the right.", "q だよ！ しっぽが みぎに あるもん。", "Yes! Good eyes!", "そう！ よく みてるね！"],
    ]),
    T("Point to two letters. Now you ask me!", "もじを 2つ ゆびさして。こんどは きみが きいて！", [
      ["Is this b or d?", "これは b？ d？", "Hmm... It's a small d!", "うーん… こもじの d だ！"],
      ["Is this m or n?", "これは m？ n？", "It's a small n! Look, one bump!", "こもじの n！ ほら、やまが 1つ！"],
    ]),
    T("This letter looks like a snake. What's this letter?", "この もじは ヘビみたい。これは なんの もじ？", [
      ["It's a small s.", "こもじの s だよ。", "Yes! S is for snake! Hiss!", "そう！ s は snake の s！ シュー！"],
      ["It's s! S is for sun.", "s だよ！ s は sun の s。", "Yes! S is for snake, too! Hiss!", "そう！ snake の s でも あるよ！ シュー！"],
    ]),
    T("One more! Is this u or n?", "もう 1つ！ これは u？ n？", [
      ["It's a small u.", "こもじの u だよ。", "Yes! It looks like a cup!", "そう！ コップみたいだね！"],
      ["It's u! It's like a smile.", "u だよ！ にっこりの くちみたい。", "Ha ha! A big smile!", "あはは！ にっこり！"],
    ]),
  ], ["You know all the small letters! Cool!", "こもじ、ぜんぶ わかるね！ すごい！"]),

  L(153, "haru", [
    T("Wow, a big town! What do you see?", "わあ、おおきな まち！ なにが みえる？", [
      ["Look at the sign.", "かんばんを みて。", "Oh, a big sign!", "わあ、おおきな かんばん！"],
      ["Look at the sign! It's red.", "かんばんを みて！ あかいよ。", "Oh, a red sign!", "わあ、あかい かんばん！"],
    ]),
    T("Hmm. What's this sign?", "うーん。これは なんの かんばん？", [
      ["It's a bus stop sign.", "バスていの かんばんだよ。", "Yes! Let's wait here.", "そう！ ここで まとう。"],
      ["It's a stop sign.", "「とまれ」の ひょうしきだよ。", "Yes! Stop and look!", "そう！ とまって みよう！"],
    ]),
    T("Now you ask me! Point to a sign.", "こんどは きみが きいて！ かんばんを ゆびさしてね。", [
      ["What's this sign?", "これは なんの かんばん？", "It's an exit sign. It's the way out!", "でぐちの かんばんだよ。そとに でる みちだよ！"],
      ["What's this sign, Haru?", "ハル、これは なんの かんばん？", "It's an open sign. The shop is open!", "「あいてます」の かんばん。おみせが あいてるよ！"],
    ]),
    T("Look! It's open. It's a cake shop!", "みて！ あいてる。ケーキやさんだ！", [
      ["Yummy! Let's go!", "おいしそう！ いこう！", "Yay! Let's get some cake!", "やった！ ケーキを かおう！"],
      ["I want cake!", "ケーキが ほしい！", "Me too! Let's go in!", "ぼくも！ はいろう！"],
    ]),
  ], ["You can read town signs! Cool!", "まちの かんばんが よめるね！ すごい！"]),

  L(154, "riko", [
    T("Let's find letters on the map! What small letters do you see?", "ちずで もじを さがそう！ どんな こもじが みえる？", [
      ["I see a small k.", "こもじの k が みえる。", "Me too! It's the police box!", "わたしも！ こうばんだね！"],
      ["I see a small s.", "こもじの s が みえる。", "Yes! S is for station!", "そう！ s は station の s！"],
      ["I see a small 〇〇.", "こもじの 〇〇 が みえる。", "Oh, I see it, too!", "あ、わたしにも みえた！"],
    ]),
    T("I see a small p. What's this place?", "こもじの p が みえる。ここは どこ？", [
      ["It's the post office.", "ゆうびんきょくだよ。", "Yes! P is for post office!", "そう！ p は post office の p！"],
      ["It's the park.", "こうえんだよ。", "Yes! P is for park!", "そう！ p は park の p！"],
    ]),
    T("Now I see a small h. What's this?", "こんどは こもじの h が みえる。これは なに？", [
      ["It's the hospital.", "びょういんだよ。", "Right! H is for hospital!", "あたり！ h は hospital の h！"],
      ["It's the hotel.", "ホテルだよ。", "Right! H is for hotel!", "あたり！ h は hotel の h！"],
    ]),
    T("I have a card for Grandma. Where's the post office?", "おばあちゃんへの カードが あるの。ゆうびんきょくは どこ？", [
      ["It's next to the station.", "えきの となりだよ。", "Thanks! Let's go!", "ありがとう！ いこう！"],
      ["It's over there!", "あっちだよ！", "Oh, I see the sign! Thanks!", "あ、かんばんが みえた！ ありがとう！"],
    ]),
  ], ["We found lots of letters!", "もじを たくさん みつけたね！"]),

  L(155, "kiko", [
    T("Let's start the sign hunt! Find a sign!", "かんばん たんけんを はじめよう！ かんばんを みつけてね！", [
      ["Look at the sign!", "かんばんを みて！", "Wow! A big sign!", "わあ！ おおきな かんばん！"],
      ["Look at the sign! It's pink.", "かんばんを みて！ ピンクだよ。", "Oh, a pink sign! Cute!", "わあ、ピンクの かんばん！ かわいい！"],
    ]),
    T("What shop is it?", "なんの おみせ？", [
      ["It's a cake shop.", "ケーキやさんだよ。", "Yum! I love cake!", "おいしそう！ ケーキ だいすき！"],
      ["It's a flower shop.", "はなやさんだよ。", "Roses! So pretty!", "バラだ！ きれい！"],
      ["It's a bookstore.", "ほんやさんだよ。", "Books! I like books!", "ほんだ！ ほん、すき！"],
    ]),
    T("Look at the sign. What small letters do you see?", "かんばんを みて。どんな こもじが みえる？", [
      ["I see a small r.", "こもじの r が みえる。", "R is for roses!", "r は roses の r！"],
      ["I see a small b.", "こもじの b が みえる。", "B is for books!", "b は books の b！"],
      ["I see a small 〇〇.", "こもじの 〇〇 が みえる。", "Oh, I see it, too!", "あ、わたしにも みえた！"],
    ]),
    T("Look! We found ten letters! We win!", "みて！ もじを 10こ みつけたよ！ わたしたちの かち！", [
      ["Yay! We win!", "やった！ かった！", "High five!", "ハイタッチ！"],
      ["Hooray! Sign hunts are fun!", "わーい！ かんばん たんけん、たのしい！", "Let's play again!", "また あそぼう！"],
    ]),
  ], ["What a fun sign hunt!", "たのしい かんばん たんけんだったね！"]),

  L(156, "birimo", [
    T("I'm hungry! Here's the menu. What do you want?", "おなか すいた！ メニューだよ。なにが ほしい？", [
      ["I want a hamburger.", "ハンバーガーが ほしい。", "Yum! A big hamburger!", "おいしそう！ おおきな ハンバーガー！"],
      ["I want spaghetti.", "スパゲッティが ほしい。", "Yum! I love spaghetti!", "おいしそう！ スパゲッティ だいすき！"],
      ["I want 〇〇.", "〇〇 が ほしい。", "Sounds yummy!", "おいしそう！"],
    ]),
    T("Do you want a salad, too?", "サラダも ほしい？", [
      ["Yes! I want a salad.", "うん！ サラダが ほしい。", "Me too! Green and crunchy!", "ぼくも！ みどりで シャキシャキ！"],
      ["No, thank you.", "ううん、だいじょうぶ。", "OK! No salad!", "わかった！ サラダは なしね！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいて！", [
      ["What do you want?", "なにが ほしい？", "I want everything! Ha ha!", "ぜんぶ ほしい！ あはは！"],
      ["What do you want, Birimo?", "ビリモ、なにが ほしい？", "I want three sandwiches! Yum!", "サンドイッチ 3つ！ おいしそう！"],
    ]),
    T("Here you are! Lunch is here!", "はい、どうぞ！ おひるごはんが きたよ！", [
      ["Thank you!", "ありがとう！", "You're welcome! Let's eat!", "どういたしまして！ たべよう！"],
      ["Thanks! It looks yummy!", "ありがとう！ おいしそう！", "Yes! I'm so hungry!", "ほんとだね！ おなか ぺこぺこ！"],
    ]),
  ], ["Lunch is so yummy!", "おひるごはん、とっても おいしいね！"]),

  L(157, "haru", [
    T("It's dessert time! What do you want?", "デザートの じかんだよ！ なにが ほしい？", [
      ["I want a parfait.", "パフェが ほしい。", "Yum! A tall parfait!", "おいしそう！ せの たかい パフェ！"],
      ["I want pudding.", "プリンが ほしい。", "Pudding is so good!", "プリン、おいしいよね！"],
      ["I want 〇〇.", "〇〇 が ほしい。", "Yum! Good choice!", "おいしそう！ いいね！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいて！", [
      ["What do you want?", "なにが ほしい？", "I want pudding! Pudding is my favorite!", "プリンが ほしい！ プリン だいすき！"],
      ["What do you want, Haru?", "ハル、なにが ほしい？", "Hmm... I want pudding! With caramel!", "うーん… プリンが ほしい！ カラメルつき！"],
    ]),
    T("How many desserts? One or two?", "デザートは いくつ？ 1つ？ 2つ？", [
      ["Just one, please.", "1つだけ ください。", "OK! Just one!", "わかった！ 1つだけね！"],
      ["Two, please!", "2つ ください！", "Ha ha! Two is a lot!", "あはは！ 2つは おおいね！"],
    ]),
    T("Here you are! Your dessert!", "はい、どうぞ！ きみの デザート！", [
      ["Thank you!", "ありがとう！", "You're welcome! Yum!", "どういたしまして！ おいしそう！"],
      ["Thanks! It looks so good!", "ありがとう！ とっても おいしそう！", "Let's eat!", "たべよう！"],
    ]),
  ], ["Dessert is the best!", "デザートって さいこう！"]),

  L(158, "birimo", [
    T("I'm the parfait chef! What do you want?", "ぼくは パフェの シェフ！ なにが ほしい？", [
      ["Cherries, please.", "さくらんぼを ください。", "OK! Red cherries!", "はい！ あかい さくらんぼ！"],
      ["Bananas, please.", "バナナを ください。", "OK! Yellow bananas!", "はい！ きいろい バナナ！"],
      ["Strawberries, please.", "いちごを ください。", "OK! Sweet strawberries!", "はい！ あまい いちご！"],
    ]),
    T("How many do you want?", "いくつ ほしい？", [
      ["Three, please.", "3つ ください。", "One, two, three! Here!", "1、2、3！ はい！"],
      ["Five, please!", "5つ ください！", "Five! Wow, that's a lot!", "5つ！ わあ、たくさん！"],
    ]),
    T("My turn! I want strawberries. Ask me!", "ぼくの ばん！ いちごが ほしいな。きいてみて！", [
      ["How many strawberries?", "いちごは いくつ？", "Two, please!", "2つ ください！"],
      ["How many do you want?", "いくつ ほしい？", "Ten, please! Ha ha!", "10こ ください！ あはは！"],
    ]),
    T("Here you are! Your parfait!", "はい、どうぞ！ きみの パフェ！", [
      ["Thank you!", "ありがとう！", "You're welcome! It's so tall!", "どういたしまして！ とっても たかいね！"],
      ["Thanks! It looks yummy!", "ありがとう！ おいしそう！", "I made it just for you!", "きみの ために つくったよ！"],
    ]),
  ], ["That was fun! Come again!", "たのしかった！ また きてね！"]),

  L(159, "kiko", [
    T("Let's draw our dream parfaits! What do you want?", "ゆめの パフェを かこう！ なにが ほしい？", [
      ["I want ice cream and bananas.", "アイスと バナナが ほしい。", "Yum! Cold and sweet!", "おいしそう！ つめたくて あまい！"],
      ["I want cookies and cream.", "クッキーと クリームが ほしい。", "Crunchy cookies! Nice!", "サクサクの クッキー！ いいね！"],
      ["I want cherries and chocolate.", "さくらんぼと チョコが ほしい。", "Yum! Red and brown!", "おいしそう！ あかと ちゃいろ！"],
    ]),
    T("What do we put on top?", "いちばん うえには なにを のせる？", [
      ["Chocolate sauce!", "チョコソース！", "Yum! Drip, drip!", "おいしそう！ とろーり！"],
      ["Five cherries!", "さくらんぼ 5つ！", "Wow! Five cherries!", "わあ！ さくらんぼ 5つ！"],
    ]),
    T("Look at my parfait! It's so tall. Show me yours!", "わたしの パフェ みて！ とっても たかいよ。きみのも みせて！", [
      ["This is my dream parfait.", "これが ゆめの パフェ。", "Wow! It's so pretty!", "わあ！ とっても きれい！"],
      ["This is my parfait. It's sweet and cold.", "これが じぶんの パフェ。あまくて つめたいよ。", "It looks so yummy!", "とっても おいしそう！"],
    ]),
    T("Let's draw one more! What do you want now?", "もう 1つ かこう！ こんどは なにが ほしい？", [
      ["I want strawberries and jelly.", "いちごと ゼリーが ほしい。", "Pink and red! So cute!", "ピンクと あか！ かわいい！"],
      ["I want pudding and cream.", "プリンと クリームが ほしい。", "Yum! Soft and sweet!", "おいしそう！ やわらかくて あまい！"],
    ]),
  ], ["Our parfaits are so tall!", "わたしたちの パフェ、とっても たかいね！"]),

  L(160, "birimo", [
    T("Welcome to the parfait shop! What do you want?", "パフェやさんへ ようこそ！ なにが ほしい？", [
      ["I want a parfait, please.", "パフェを ください。", "OK! A big strawberry parfait!", "はい！ おおきな いちごパフェ！"],
      ["I want a strawberry parfait.", "いちごパフェが ほしい。", "OK! Strawberries on top!", "はい！ いちごを のせるね！"],
    ]),
    T("How many strawberries?", "いちごは いくつ？", [
      ["Two, please.", "2つ ください。", "One, two! Here!", "1、2！ はい！"],
      ["Three, please.", "3つ ください。", "Three red strawberries!", "あかい いちごが 3つ！"],
    ]),
    T("Here you are! One parfait!", "はい、どうぞ！ パフェ 1つ！", [
      ["Thank you! Here's a coin.", "ありがとう！ はい、コイン。", "Thank you! Come again!", "ありがとう！ また きてね！"],
      ["Thanks! It looks yummy!", "ありがとう！ おいしそう！", "Yum! Eat it all up!", "おいしいよ！ ぜんぶ たべてね！"],
    ]),
    T("Now I'm the customer! I want cherries!", "こんどは ぼくが おきゃくさん！ さくらんぼが ほしい！", [
      ["How many?", "いくつ？", "Ten, please! Ha ha!", "10こ ください！ あはは！"],
      ["OK! How many cherries?", "いいよ！ さくらんぼは いくつ？", "Five, please!", "5つ ください！"],
    ]),
  ], ["Playing shop is so fun!", "おみせやさんごっこ、たのしいね！"]),

  L(161, "haru", [
    T("Let's take a school tour! What's this room?", "がっこうを あんないしよう！ これは なんの へや？", [
      ["This is the library.", "ここは としょしつ。", "Yes! Lots of books!", "そう！ ほんが いっぱい！"],
      ["It's the classroom.", "きょうしつだよ。", "Yes! Our desks are here!", "そう！ ぼくたちの つくえが ある！"],
    ]),
    T("Listen! I hear music! What room is it?", "きいて！ おんがくが きこえる！ なんの へや？", [
      ["It's the music room.", "おんがくしつだよ。", "Yes! I hear a piano!", "そう！ ピアノが きこえる！"],
      ["This is the music room. I like singing!", "ここは おんがくしつ。うたうのが すき！", "Me too! La, la, la!", "ぼくも！ ラララ！"],
    ]),
    T("This room is big! We play basketball here. What's this room?", "この へやは ひろいね！ ここで バスケを するよ。これは なんの へや？", [
      ["It's the gym.", "たいいくかんだよ。", "Yes! It's so big!", "そう！ とっても ひろい！"],
      ["This is the gym! Let's play basketball!", "ここは たいいくかん！ バスケを しよう！", "OK! Catch!", "いいよ！ はい、パス！"],
    ]),
    T("Now you show me a room!", "こんどは きみが へやを あんないしてね！", [
      ["This is the science room.", "ここは りかしつ。", "Cool! I like science!", "かっこいい！ りか、すき！"],
      ["This is the 〇〇.", "ここは 〇〇。", "Wow! Nice room!", "わあ！ すてきな へや！"],
    ]),
  ], ["Thanks for the tour! Our school is great!", "あんない ありがとう！ ぼくたちの がっこう、すてきだね！"]),

  L(162, "riko", [
    T("Look! The school garden! This is my favorite place!", "みて！ がっこうの かだん！ ここが わたしの おきにいりの ばしょ！", [
      ["Wow! It's so pretty!", "わあ！ とっても きれい！", "Thank you! Look at the roses!", "ありがとう！ バラを みて！"],
      ["I like the roses!", "バラが すき！", "Me too! I like flowers!", "わたしも！ おはなが すき！"],
    ]),
    T("Show me your favorite place!", "きみの おきにいりの ばしょを おしえて！", [
      ["This is my favorite place. It's the playground.", "ここが おきにいりの ばしょ。こうていだよ。", "The playground! So fun!", "こうてい！ たのしいよね！"],
      ["This is my favorite place. It's the library.", "ここが おきにいりの ばしょ。としょしつだよ。", "The library! So quiet!", "としょしつ！ しずかで いいね！"],
    ]),
    T("Why do you like it?", "どうして すきなの？", [
      ["I like soccer.", "サッカーが すき。", "Soccer is so fun!", "サッカー、たのしいよね！"],
      ["I like books.", "ほんが すき。", "Me too! Books are fun!", "わたしも！ ほんって たのしい！"],
      ["I like 〇〇.", "〇〇 が すき。", "Oh, that's nice!", "そうなんだ、いいね！"],
    ]),
    T("Let's go see your favorite place!", "きみの おきにいりの ばしょに いってみよう！", [
      ["OK! Let's go!", "いいよ！ いこう！", "Yay! Show me!", "やった！ みせて！"],
      ["Yes! Come with me!", "うん！ ついてきて！", "Here we go!", "しゅっぱつ！"],
    ]),
  ], ["I like your favorite place, too!", "きみの おきにいりの ばしょ、わたしも すき！"]),

  L(163, "kiko", [
    T("Take me to the art room! Which way?", "ずこうしつに つれていって！ どっちに いくの？", [
      ["Go straight.", "まっすぐ いって。", "OK! Straight, straight...", "わかった！ まっすぐ、まっすぐ…"],
      ["Go straight down the hallway.", "ろうかを まっすぐ いって。", "OK! Down the hallway!", "わかった！ ろうかを まっすぐ！"],
    ]),
    T("Here are the stairs! Now what?", "かいだんに ついたよ！ つぎは？", [
      ["Go up the stairs. Turn right.", "かいだんを のぼって。みぎに まがって。", "Up, up! Right!", "のぼって、のぼって！ みぎ！"],
      ["Turn left.", "ひだりに まがって。", "Left! OK!", "ひだり！ わかった！"],
    ]),
    T("Which way now? Right or left?", "こんどは どっち？ みぎ？ ひだり？", [
      ["Turn left.", "ひだりに まがって。", "OK! Left!", "わかった！ ひだり！"],
      ["Turn right.", "みぎに まがって。", "OK! Right!", "わかった！ みぎ！"],
    ]),
    T("I see a door! Is this the art room?", "ドアが みえる！ ここが ずこうしつ？", [
      ["Yes! Stop! This is the art room.", "うん！ ストップ！ ここが ずこうしつ。", "Yay! Thank you!", "やった！ ありがとう！"],
      ["Yes! Here it is!", "うん！ ここだよ！", "We made it! Thanks!", "ついた！ ありがとう！"],
    ]),
  ], ["Thanks for the help! Let's draw!", "あんない ありがとう！ えを かこう！"]),

  L(164, "birimo", [
    T("Ouch! My knee! Where is the nurse's office?", "いたた！ ひざが！ ほけんしつは どこ？", [
      ["It's close! Go straight and turn left.", "ちかいよ！ まっすぐ いって ひだりに まがって。", "Straight and left. OK!", "まっすぐ いって ひだり。わかった！"],
      ["It's near here. Go straight and turn left.", "この ちかくだよ。まっすぐ いって ひだりに まがって。", "Near here. Straight and left. OK!", "ちかくね。まっすぐ いって ひだり。わかった！"],
    ]),
    T("Can you walk with me? I'm slow.", "いっしょに あるいて くれる？ ぼく、ゆっくりなんだ。", [
      ["Sure! Let's go together.", "いいよ！ いっしょに いこう。", "Thank you! You're so kind.", "ありがとう！ やさしいね。"],
      ["OK! Walk slowly.", "いいよ！ ゆっくり あるいてね。", "Slowly, slowly...", "ゆっくり、ゆっくり…"],
    ]),
    T("Is this the nurse's office?", "ここが ほけんしつ？", [
      ["Yes! Here it is!", "うん！ ここだよ！", "Yay! Thank you!", "やった！ ありがとう！"],
      ["Yes, it is! Look at the sign.", "うん、そうだよ！ かんばんを みて。", "Oh! It says Nurse's Office! Thank you!", "あ！ ほけんしつって かいてある！ ありがとう！"],
    ]),
    T("I feel better now. Thank you! Now you ask me!", "もう だいじょうぶ。ありがとう！ こんどは きみが きいて！", [
      ["Where is the gym?", "たいいくかんは どこ？", "Go straight and turn right!", "まっすぐ いって みぎに まがってね！"],
      ["Where is the library?", "としょしつは どこ？", "Go up the stairs. Turn left!", "かいだんを のぼって。ひだりに まがってね！"],
    ]),
  ], ["Thanks for helping me! My knee is OK!", "たすけて くれて ありがとう！ ひざ、もう だいじょうぶ！"]),

  L(165, "haru", [
    T("Welcome to our school! You're the guide today. Show me a room!", "ぼくたちの がっこうへ ようこそ！ きょうは きみが ガイドだよ。へやを あんないして！", [
      ["This is the music room.", "ここは おんがくしつ。", "I hear a piano!", "ピアノが きこえる！"],
      ["This is the library.", "ここは としょしつ。", "So many books!", "ほんが いっぱい！"],
      ["This is the 〇〇.", "ここは 〇〇。", "Wow! Nice room!", "わあ！ すてきな へや！"],
    ]),
    T("Which way now?", "つぎは どっち？", [
      ["Go straight.", "まっすぐ いって。", "OK! Straight ahead!", "わかった！ まっすぐだね！"],
      ["Go straight and turn right.", "まっすぐ いって みぎに まがって。", "OK! Right!", "わかった！ みぎ！"],
    ]),
    T("This room is big! What is it?", "この へやは ひろいね！ なんの へや？", [
      ["This is the gym.", "ここは たいいくかん。", "Let's play basketball!", "バスケを しよう！"],
      ["It's the gym! We run here.", "たいいくかんだよ！ ここで はしるの。", "Ready, set, go!", "よーい、どん！"],
    ]),
    T("Is the gym your favorite place?", "たいいくかんは きみの おきにいりの ばしょ？", [
      ["Yes! This is my favorite place!", "うん！ ここが おきにいりの ばしょ！", "Mine, too! Let's play!", "ぼくも！ あそぼう！"],
      ["No. The library is my favorite place.", "ううん。としょしつが おきにいりの ばしょ。", "Oh! You like books!", "そっか！ ほんが すきなんだね！"],
    ]),
  ], ["You're a great guide! Thank you!", "すごい ガイドさんだね！ ありがとう！"]),

  L(166, "riko", [
    T("Good morning! I wake up at six. What time do you wake up?", "おはよう！ わたしは 6じに おきるよ。きみは なんじに おきる？", [
      ["I wake up at six.", "6じに おきる。", "Me too! Six is early!", "わたしも！ 6じは はやいね！"],
      ["I wake up at seven.", "7じに おきる。", "Seven! That's a good time!", "7じ！ いい じかんだね！"],
      ["I wake up at 〇〇.", "〇〇 に おきる。", "Oh, I see!", "そうなんだ！"],
    ]),
    T("Then I wash my face. Splash! What do you do?", "それから かおを あらうよ。バシャッ！ きみは なにを する？", [
      ["I wash my face.", "かおを あらう。", "Splash, splash! Cold water!", "バシャ バシャ！ つめたい みず！"],
      ["I brush my teeth.", "はを みがく。", "Brush, brush! Nice and clean!", "ゴシゴシ！ ぴかぴか！"],
    ]),
    T("Then what?", "それから？", [
      ["I get dressed.", "ふくを きる。", "Good! Ready for school!", "いいね！ がっこうの じゅんび できた！"],
      ["I eat breakfast.", "あさごはんを たべる。", "Yum! I'm hungry, too!", "おいしそう！ わたしも おなか すいた！"],
    ]),
    T("Look! It's eight. Are you ready?", "みて！ 8じだよ。じゅんび できた？", [
      ["Yes! I'm ready!", "うん！ できたよ！", "Let's go to school!", "がっこうへ いこう！"],
      ["Yes! Let's go!", "うん！ いこう！", "Here we go!", "しゅっぱつ！"],
    ]),
  ], ["What a busy morning!", "いそがしい あさだね！"]),

  L(167, "kiko", [
    T("It's breakfast time! What do you eat?", "あさごはんの じかんだよ！ なにを たべる？", [
      ["I eat rice and miso soup.", "ごはんと みそしるを たべる。", "Yum! Warm miso soup!", "おいしそう！ あったかい みそしる！"],
      ["I eat toast and eggs.", "トーストと たまごを たべる。", "Yum! I like eggs!", "おいしそう！ たまご、すき！"],
      ["I eat 〇〇.", "〇〇 を たべる。", "Sounds good!", "いいね！"],
    ]),
    T("And what do you drink?", "それで、なにを のむ？", [
      ["I drink milk.", "ぎゅうにゅうを のむ。", "Me too! I like milk!", "わたしも！ ぎゅうにゅう、すき！"],
      ["I drink orange juice.", "オレンジジュースを のむ。", "Yum! Sweet and cold!", "おいしそう！ あまくて つめたい！"],
      ["I drink 〇〇.", "〇〇 を のむ。", "Oh, nice!", "いいね！"],
    ]),
    T("Now you ask me about breakfast!", "こんどは きみが あさごはんの ことを きいて！", [
      ["What do you eat?", "なにを たべる？", "I eat bread and bananas!", "パンと バナナを たべるよ！"],
      ["What do you drink?", "なにを のむ？", "I drink hot milk!", "あったかい ぎゅうにゅうを のむよ！"],
    ]),
    T("Do you eat breakfast every day?", "まいにち あさごはんを たべる？", [
      ["Yes! I eat breakfast every day.", "うん！ まいにち たべるよ。", "Me too! Breakfast is yummy!", "わたしも！ あさごはん、おいしいよね！"],
      ["Yes! I eat a lot!", "うん！ たくさん たべる！", "Ha ha! Me too!", "あはは！ わたしも！"],
    ]),
  ], ["Breakfast makes me happy!", "あさごはんって しあわせ！"]),

  L(168, "birimo", [
    T("It's eight o'clock! What do you do?", "8じだよ！ きみは なにを する？", [
      ["I go to school.", "がっこうへ いく。", "Oh! Time for school!", "あっ！ がっこうの じかんだ！"],
      ["I go to school with my friends.", "ともだちと がっこうへ いく。", "Fun! Friends are the best!", "たのしいね！ ともだちって さいこう！"],
    ]),
    T("Do you walk to school?", "あるいて がっこうへ いくの？", [
      ["Yes! I walk to school.", "うん！ あるいて いくよ。", "Walking is fun!", "あるくの、たのしいね！"],
      ["No. I go by bus.", "ううん。バスで いくよ。", "A bus! Cool!", "バス！ かっこいい！"],
    ]),
    T("Look! A crosswalk. What do we do?", "みて！ おうだんほどう。どう するの？", [
      ["Look both ways!", "みぎと ひだりを みて！", "Yes! Left and right. No cars!", "そうだね！ ひだりと みぎ。くるまは ない！"],
      ["Stop and look!", "とまって みて！", "Good idea! OK, let's go!", "いいね！ よし、いこう！"],
    ]),
    T("Guess! How do I go to school?", "あててみて！ ぼくは どうやって がっこうへ いく？", [
      ["You walk to school!", "あるいて いく！", "No! I fly! Whoosh!", "ちがうよ！ とんで いくの！ ビューン！"],
      ["You fly to school!", "とんで いく！", "Yes! I fly! Whoosh!", "あたり！ とんで いくの！ ビューン！"],
    ]),
  ], ["Have a fun day at school!", "がっこうで たのしんでね！"]),

  L(169, "haru", [
    T("School is over! What do you do now?", "がっこうが おわった！ これから なにを する？", [
      ["I go home.", "いえに かえる。", "Me too! Let's walk home!", "ぼくも！ いっしょに かえろう！"],
      ["I go home and play.", "いえに かえって あそぶ。", "Playing is fun!", "あそぶの、たのしいよね！"],
    ]),
    T("At home, what do you do first?", "いえで、まず なにを する？", [
      ["I do my homework.", "しゅくだいを する。", "Wow! Homework first!", "わあ！ しゅくだいが さきなんだ！"],
      ["I watch TV.", "テレビを みる。", "Ha ha! Then homework!", "あはは！ そのあと しゅくだいだね！"],
    ]),
    T("I take a bath at eight. What about you?", "ぼくは 8じに おふろに はいるよ。きみは？", [
      ["I take a bath at seven.", "7じに おふろに はいる。", "Nice and warm!", "あったかくて いいね！"],
      ["Me too! I take a bath at eight.", "おなじ！ 8じに おふろに はいる。", "Same time! Splash!", "おなじ じかんだね！ バシャッ！"],
    ]),
    T("It's nine o'clock. I'm sleepy. Are you sleepy?", "9じだよ。ねむいなあ。きみも ねむい？", [
      ["Yes. I go to bed.", "うん。もう ねる。", "Me too! Time for bed!", "ぼくも！ ねる じかんだ！"],
      ["No! I read a book.", "ううん！ ほんを よむ。", "A book before bed! Nice!", "ねる まえに ほん！ いいね！"],
    ]),
  ], ["Good night! See you tomorrow!", "おやすみ！ また あしたね！"]),

  L(170, "riko", [
    T("Let's talk about our day! What time do you wake up?", "1にちの ことを はなそう！ なんじに おきる？", [
      ["I wake up at seven.", "7じに おきる。", "Seven! Me too!", "7じ！ わたしも！"],
      ["I wake up at six.", "6じに おきる。", "Six! So early!", "6じ！ はやいね！"],
      ["I wake up at 〇〇.", "〇〇 に おきる。", "Oh, I see!", "そうなんだ！"],
    ]),
    T("Then what do you do?", "それから なにを する？", [
      ["I eat breakfast.", "あさごはんを たべる。", "Yum! Breakfast is good!", "おいしいね！ あさごはん、いいね！"],
      ["I wash my face.", "かおを あらう。", "Splash! Nice and fresh!", "バシャッ！ すっきり！"],
    ]),
    T("What do you do at eight?", "8じには なにを する？", [
      ["I go to school.", "がっこうへ いく。", "Me too! I walk with my friends.", "わたしも！ ともだちと あるいて いくの。"],
      ["I walk to school.", "あるいて がっこうへ いく。", "Walking is fun!", "あるくの、たのしいよね！"],
    ]),
    T("I go home at four. Then I do my homework. How about you?", "わたしは 4じに かえるの。それから しゅくだい。きみは？", [
      ["I go home and play.", "いえに かえって あそぶ。", "Playing is the best!", "あそぶのが いちばん！"],
      ["I do my homework, too.", "おなじ。しゅくだいを する。", "Homework buddies!", "しゅくだい なかまだね！"],
    ]),
  ], ["What a fun day! Thanks for telling me!", "たのしい 1にちだね！ おしえて くれて ありがとう！"]),

  L(171, "kiko", [
    T("Let's make sandwiches! What do we do first?", "サンドイッチを つくろう！ まず なにを する？", [
      ["First, wash your hands.", "まず、てを あらおう。", "OK! Wash, wash! Clean!", "わかった！ ゴシゴシ！ きれい！"],
      ["First, get the bread.", "まず、パンを よういしよう。", "OK! Here's the bread!", "わかった！ パンだよ！"],
    ]),
    T("Good! Then what?", "いいね！ それから？", [
      ["Then, cut the bread.", "それから、パンを きろう。", "Cut, cut! Be careful!", "きって、きって！ きを つけてね！"],
      ["Then, put on the ham.", "それから、ハムを のせよう。", "Yum! Pink ham!", "おいしそう！ ピンクの ハム！"],
    ]),
    T("And then? What's next?", "そのあとは？ つぎは なに？", [
      ["Then, put on the cheese.", "それから、チーズを のせよう。", "Yum! Yellow cheese!", "おいしそう！ きいろい チーズ！"],
      ["Then, put on the tomatoes.", "それから、トマトを のせよう。", "Red tomatoes! Yummy!", "あかい トマト！ おいしそう！"],
    ]),
    T("Look! Our sandwich is ready! What do we do now?", "みて！ サンドイッチが できた！ つぎは どう する？", [
      ["Let's eat!", "たべよう！", "Yum! It's so good!", "おいしい！ さいこう！"],
      ["Let's share it!", "わけっこ しよう！", "Good idea! Half for you!", "いいね！ はんぶん どうぞ！"],
    ]),
  ], ["Our sandwiches are yummy!", "わたしたちの サンドイッチ、おいしいね！"]),

  L(172, "birimo", [
    T("Let's make a story! I'm a hungry bear. What are you?", "おはなしを つくろう！ ぼくは はらぺこの クマ。きみは なに？", [
      ["I'm a rabbit.", "うさぎだよ。", "A rabbit! Hop, hop!", "うさぎ！ ぴょん ぴょん！"],
      ["I'm a monkey.", "さるだよ。", "A monkey! So funny!", "さる！ おもしろい！"],
      ["I'm a 〇〇.", "〇〇 だよ。", "Wow! A cool animal!", "わあ！ すてきな どうぶつ！"],
    ]),
    T("I'm hungry! What do you do first?", "おなか すいた！ まず なにを する？", [
      ["First, I eat a carrot.", "まず、にんじんを たべる。", "Crunch, crunch!", "ポリ ポリ！"],
      ["First, I eat a banana.", "まず、バナナを たべる。", "Yum! A yellow banana!", "おいしそう！ きいろい バナナ！"],
    ]),
    T("And then?", "それから？", [
      ["Then, I eat a cabbage.", "それから、キャベツを たべる。", "Wow! You're so hungry!", "わあ！ はらぺこだね！"],
      ["Then, I take a nap.", "それから、ひるねを する。", "Zzz... Me too!", "すやすや… ぼくも！"],
    ]),
    T("Are you still hungry?", "まだ おなか すいてる？", [
      ["No, I'm full!", "ううん、おなか いっぱい！", "Me too! What a big lunch!", "ぼくも！ たくさん たべたね！"],
      ["Yes! I'm still hungry!", "うん！ まだ すいてる！", "Ha ha! Let's eat more!", "あはは！ もっと たべよう！"],
    ]),
  ], ["What a fun animal story!", "たのしい どうぶつの おはなしだね！"]),

  L(173, "haru", [
    T("Welcome to the cooking show! Let's make pancakes. What do we do first?", "クッキングショーへ ようこそ！ パンケーキを つくろう。まず なにを する？", [
      ["First, mix the eggs and milk.", "まず、たまごと ぎゅうにゅうを まぜる。", "Mix, mix, mix!", "まぜ まぜ まぜ！"],
      ["First, crack the eggs.", "まず、たまごを わる。", "Crack! Two eggs!", "パカッ！ たまご 2こ！"],
    ]),
    T("OK! Then what?", "よし！ それから？", [
      ["Then, cook it in the pan.", "それから、フライパンで やく。", "Sizzle! Now flip it!", "ジュー！ ひっくりかえして！"],
      ["Then, flip it!", "それから、ひっくりかえす！", "Flip! Wow!", "くるっ！ わあ！"],
    ]),
    T("It looks yummy! What's next?", "おいしそう！ つぎは？", [
      ["Next, put on some honey.", "つぎに、はちみつを かける。", "Yum! Sweet honey!", "おいしそう！ あまい はちみつ！"],
      ["Next, put on some butter.", "つぎに、バターを のせる。", "Yum! It's melting!", "おいしそう！ とけてる！"],
    ]),
    T("The pancakes are ready! Do you want one?", "パンケーキが できた！ 1まい たべる？", [
      ["Yes, please!", "うん、ください！", "Here you are! Hot pancakes!", "はい、どうぞ！ あつあつの パンケーキ！"],
      ["Yes! I want two!", "うん！ 2まい ほしい！", "Two? OK! Here you are!", "2まい？ いいよ！ はい、どうぞ！"],
    ]),
  ], ["Thanks for watching our cooking show!", "クッキングショーを みて くれて ありがとう！"]),

  L(174, "riko", [
    T("Look! A little cloud! Let's make a story. How do we start?", "みて！ ちいさな くも！ おはなしを つくろう。どう はじめる？", [
      ["Once upon a time.", "むかし むかし。", "Ooh! A little cloud lived in the sky.", "わあ！ ちいさな くもが そらに すんでいました。"],
      ["Once upon a time, there was a cloud.", "むかし むかし、くもが いました。", "Yes! A little white cloud!", "そう！ ちいさな しろい くも！"],
    ]),
    T("What happens first?", "まず なにが おきるの？", [
      ["First, I fly over the sea.", "まず、うみの うえを とぶ。", "Whoosh! Over the blue sea!", "ビューン！ あおい うみの うえ！"],
      ["First, I fly over the town.", "まず、まちの うえを とぶ。", "Whoosh! Look at the houses!", "ビューン！ いえが みえるね！"],
    ]),
    T("Then what happens?", "それから どう なる？", [
      ["Then, I make rain.", "それから、あめを ふらせる。", "Drip, drop! Rain!", "ポツ ポツ！ あめだ！"],
      ["Then, I make a rainbow.", "それから、にじを つくる。", "A rainbow! So pretty!", "にじ！ きれい！"],
    ]),
    T("What a nice story! What's the ending?", "すてきな おはなし！ おわりは どう なる？", [
      ["The end.", "おしまい。", "Clap, clap! I love it!", "パチ パチ！ すてき！"],
      ["The cloud is happy. The end!", "くもは しあわせ。おしまい！", "Yay! A happy story!", "やった！ しあわせな おはなし！"],
    ]),
  ], ["Let's make one more story!", "もう 1つ おはなしを つくろうね！"]),

  L(175, "kiko", [
    T("Let's read your picture book! What's your story about?", "きみの えほんを よもう！ なんの おはなし？", [
      ["It's about a little cat.", "ちいさな ねこの おはなし。", "A cat! I love cats!", "ねこ！ ねこ だいすき！"],
      ["It's about a big dog.", "おおきな いぬの おはなし。", "A dog! Woof, woof!", "いぬ！ ワン ワン！"],
    ]),
    T("Turn the page! How does it start?", "ページを めくって！ さいしょは どう はじまる？", [
      ["Once upon a time.", "むかし むかし。", "Ooh! I like it!", "わあ！ いいね！"],
      ["Once upon a time, in a big park.", "むかし むかし、おおきな こうえんで。", "A park! Fun!", "こうえん！ たのしそう！"],
    ]),
    T("What happens first?", "まず なにが おきるの？", [
      ["First, I play tag.", "まず、おにごっこを する。", "Tag! You're it!", "おにごっこ！ きみが おに！"],
      ["First, I sing a song.", "まず、うたを うたう。", "La, la, la! A song!", "ラ ラ ラ！ うただ！"],
    ]),
    T("Then what? Turn the page!", "それから？ ページを めくって！", [
      ["Then, I take a nap. The end!", "それから、おひるねする。おしまい！", "What a cute story! Clap, clap!", "かわいい おはなし！ パチ パチ！"],
      ["Then, I run home. The end!", "それから、いえに はしって かえる。おしまい！", "Home again! I love your story!", "おうちに かえったね！ すてきな おはなし！"],
    ]),
  ], ["Thank you for reading! I love your book!", "よんで くれて ありがとう！ きみの えほん、だいすき！"]),

  L(176, "birimo", [
    T("Let's practice your speech! Show me your favorite place.", "スピーチの れんしゅうを しよう！ きみの すきな ばしょを しょうかいして。", [
      ["This is the music room.", "ここは おんがくしつ。", "The music room! La, la, la!", "おんがくしつ！ ラララ！"],
      ["This is the art room.", "ここは ずこうしつ。", "The art room! So colorful!", "ずこうしつ！ カラフルだね！"],
      ["This is the 〇〇.", "ここは 〇〇。", "Oh, nice place!", "いい ばしょだね！"],
    ]),
    T("Why do you like it?", "どうして すきなの？", [
      ["I like singing.", "うたうのが すき。", "Singing is fun!", "うたうの、たのしいよね！"],
      ["I like drawing.", "えを かくのが すき。", "Drawing is so fun!", "えを かくの、とっても たのしいよね！"],
      ["I like 〇〇.", "〇〇 が すき。", "Oh, I see!", "そうなんだ！"],
    ]),
    T("Good! How do you end your speech?", "いいね！ スピーチの さいごは どう する？", [
      ["This is my favorite place.", "ここが おきにいりの ばしょです。", "Wow! What a speech!", "わあ！ すてきな スピーチ！"],
      ["This is my favorite place. Thank you for listening!", "ここが おきにいりの ばしょです。きいて くれて ありがとう！", "Clap, clap, clap!", "パチ パチ パチ！"],
    ]),
    T("Listen to my speech! This is the lunchroom. I like eating!", "ぼくの スピーチを きいて！ ここは ランチルーム。たべるのが すき！", [
      ["Ha ha! That's funny!", "あはは！ おもしろい！", "Thank you! I love lunch!", "ありがとう！ ランチ だいすき！"],
      ["Great speech, Birimo!", "すてきな スピーチだね、ビリモ！", "Thank you! I'm so happy!", "ありがとう！ うれしいな！"],
    ]),
  ], ["Our speeches are ready! Hooray!", "スピーチの じゅんび できた！ ばんざい！"]),

  L(177, "haru", [
    T("Let's talk about our school day! What do you do first?", "がっこうの 1にちの ことを はなそう！ まず なにを する？", [
      ["First, I study math.", "まず、さんすうを べんきょうする。", "Math! One, two, three!", "さんすう！ 1、2、3！"],
      ["First, I study Japanese.", "まず、こくごを べんきょうする。", "Japanese! Reading and writing!", "こくご！ よんだり かいたり！"],
    ]),
    T("Then what do you do?", "それから なにを する？", [
      ["Then, I eat lunch.", "それから、きゅうしょくを たべる。", "Yum! Lunchtime!", "おいしい！ きゅうしょくの じかん！"],
      ["Then, I play on the playground.", "それから、こうていで あそぶ。", "Fun! Let's play tag!", "たのしい！ おにごっこ しよう！"],
    ]),
    T("What do you do after lunch?", "きゅうしょくの あとは なにを する？", [
      ["I go to the library.", "としょしつへ いく。", "Me too! I like books.", "ぼくも！ ほんが すき。"],
      ["I go to the gym.", "たいいくかんへ いく。", "Basketball! Cool!", "バスケ！ かっこいい！"],
    ]),
    T("I like lunchtime best! How about you?", "ぼくは きゅうしょくの じかんが いちばん すき！ きみは？", [
      ["I like P.E. best!", "たいいくが いちばん すき！", "Cool! Running is fun!", "かっこいい！ はしるの たのしいよね！"],
      ["I like lunchtime, too!", "おなじ！ きゅうしょくの じかんが すき！", "Yay! Lunch buddies!", "やった！ きゅうしょく なかま！"],
    ]),
  ], ["What a fun school day!", "たのしい がっこうの 1にちだね！"]),

  L(178, "riko", [
    T("Welcome to the quiz show! Look! A letter with a tail! What's this letter?", "クイズショーへ ようこそ！ みて！ しっぽの ある もじ！ これは なんの もじ？", [
      ["It's a small g!", "こもじの g！", "That's right! One point!", "せいかい！ 1ポイント！"],
      ["It's a small y!", "こもじの y！", "Yes! A y with a tail! One point!", "そう！ しっぽの ある y！ 1ポイント！"],
    ]),
    T("Next one! A letter with a dot! What's this letter?", "つぎ！ てんの ある もじ！ これは なんの もじ？", [
      ["It's a small i.", "こもじの i だよ。", "Yes! Two points!", "そう！ 2ポイント！"],
      ["It's a small j.", "こもじの j だよ。", "Yes! A j with a dot! Two points!", "そう！ てんの ある j！ 2ポイント！"],
    ]),
    T("Now you ask me! Show me a letter!", "こんどは きみが きいて！ もじを みせてね！", [
      ["What's this letter?", "これは なんの もじ？", "Hmm... It's a small q!", "うーん… こもじの q！"],
      ["What's this letter, Riko?", "リコ、これは なんの もじ？", "Easy! It's a small r!", "かんたん！ こもじの r！"],
    ]),
    T("Look at the points! We have two!", "ポイントを みて！ 2ポイントだよ！", [
      ["Yay! We win!", "やった！ かった！", "We're the winners!", "わたしたちの ゆうしょう！"],
      ["Hooray! High five!", "わーい！ ハイタッチ！", "High five!", "ハイタッチ！"],
    ]),
  ], ["What a fun quiz show!", "たのしい クイズショーだったね！"]),

  L(179, "kiko", [
    T("The big show is tomorrow. I'm so nervous!", "あしたは はっぴょうかい。すごく どきどきする！", [
      ["Let's practice together.", "いっしょに れんしゅうしよう。", "OK! Thank you!", "うん！ ありがとう！"],
      ["You can do it!", "きみなら できる！", "Thanks! I feel better.", "ありがとう！ げんきが でた。"],
    ]),
    T("OK! Listen to my speech!", "よし！ わたしの スピーチを きいてね！", [
      ["OK! I'm listening.", "いいよ！ きいてるよ。", "This is the art room. I like drawing!", "ここは ずこうしつ。えを かくのが すき！"],
      ["Sure! I'm ready.", "いいよ！ きく じゅんび できてる。", "This is my favorite place. I like drawing!", "ここが おきにいりの ばしょ。えを かくのが すき！"],
    ]),
    T("Was it OK? I'm scared.", "だいじょうぶだった？ こわいよ。", [
      ["Yes! You can do it!", "うん！ きみなら できる！", "Thank you! I can do it!", "ありがとう！ わたし、できる！"],
      ["Yes! Take a deep breath.", "うん！ しんこきゅう してね。", "OK... In, out. I feel better!", "うん… すって、はいて。らくに なった！"],
    ]),
    T("Now you try! Are you nervous, too?", "こんどは きみの ばん！ きみも どきどきする？", [
      ["Yes. Let's practice together.", "うん。いっしょに れんしゅうしよう。", "OK! Together!", "うん！ いっしょにね！"],
      ["No! I'm ready!", "ううん！ じゅんび できてる！", "Wow! You're so brave!", "わあ！ ゆうきが あるね！"],
    ]),
  ], ["We can do it! See you at the show!", "わたしたち、できるね！ ショーで あおうね！"]),

  L(180, "birimo", [
    T("It's showtime! Show me your favorite place!", "ショーの はじまり！ きみの おきにいりの ばしょを みせて！", [
      ["Welcome to my favorite place! It's the library.", "おきにいりの ばしょへ ようこそ！ としょしつだよ。", "The library! I like books!", "としょしつ！ ほん、すき！"],
      ["Welcome to my favorite place! It's the gym.", "おきにいりの ばしょへ ようこそ！ たいいくかんだよ。", "The gym! Let's play!", "たいいくかん！ あそぼう！"],
    ]),
    T("Wow! How do I get there?", "わあ！ どうやって いくの？", [
      ["Go straight. Then, turn left.", "まっすぐ いって。それから、ひだりに まがって。", "Straight, then left! OK!", "まっすぐ、それから ひだり！ わかった！"],
      ["Go straight and turn right.", "まっすぐ いって みぎに まがって。", "OK! Here I go!", "わかった！ いってくるね！"],
    ]),
    T("Tell me about your morning!", "きみの あさの ことを おしえて！", [
      ["First, I wake up. Then, I eat breakfast.", "まず、おきる。それから、あさごはんを たべる。", "Yum! Breakfast!", "おいしそう！ あさごはん！"],
      ["First, I wash my face. Then, I go to school.", "まず、かおを あらう。それから、がっこうへ いく。", "Splash! Then school!", "バシャッ！ それから がっこう！"],
    ]),
    T("The show is over! Let's eat. What do you want?", "ショーは おしまい！ たべよう。なにが ほしい？", [
      ["I want a parfait!", "パフェが ほしい！", "Me too! A big, big parfait!", "ぼくも！ おおきな おおきな パフェ！"],
      ["I want a hamburger!", "ハンバーガーが ほしい！", "Yum! Let's eat!", "おいしそう！ たべよう！"],
      ["I want 〇〇!", "〇〇 が ほしい！", "Sounds yummy!", "おいしそう！"],
    ]),
  ], ["What a great show! You did it!", "すてきな ショーだったね！ よく がんばったね！"]),
];
