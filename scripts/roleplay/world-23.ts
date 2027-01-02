/**
 * run20 A: ワールド23（L661〜690・みどりの けんきゅうじょ）の ロールプレイ だいほん。
 * しょう4（4〜6 ターン）。ほとんど 5 ターン、ふりかえり・はっぴょうの L665・L670・L675・L680・L685・L689・L690 は 6 ターン。
 * あいての セリフの あとに こどもが こたえ、あいては その こたえに はんのうする。
 * にほんごは ひらがな・カタカナ だけ（ワールド1〜22 と そろえる）。
 */
import { L, T, type LessonRolePlay } from "./helpers";

export const WORLD_23: LessonRolePlay[] = [
  L(661, "haru", [
    T("We're at the Green Laboratory! Let's go in. How does it feel inside?", "みどりの けんきゅうじょに ついたよ！ はいって みよう。なかは どんな かんじ？", [
      ["It's warm and green inside.", "なかは あたたかくて、みどりが いっぱい。", "Yes! It feels like a jungle!", "うん！ ジャングル みたい！"],
      ["It's hot and wet in here!", "ここは あつくて、しめってるね！", "Yes! So many plants, like a jungle!", "うん！ しょくぶつが いっぱいで、ジャングル みたい！"],
    ]),
    T("Look, there's Dr. Moss, the head scientist. What should we ask?", "みて、いちばん えらい かがくしゃの モスはかせが いるよ。なにを きこうか？", [
      ["What do scientists do here?", "かがくしゃは ここで なにを するの？", "Good question! Let's listen.", "いい しつもん！ きいて みよう。"],
      ["What's in that glass box?", "あの ガラスの はこには なにが はいってるの？", "Good question! Let's ask about it later.", "いい しつもん！ あとで きいて みよう。"],
    ]),
    T("Oh no, Dr. Moss talks so fast! I missed the first part. What do scientists do here?", "あれっ、モスはかせ はやくちだね！ さいしょを ききのがしちゃった。かがくしゃは ここで なにを するの？", [
      ["Scientists study plants here.", "かがくしゃは ここで しょくぶつを けんきゅうするんだって。", "Plants! That's why it's so green!", "しょくぶつ！ だから こんなに みどりなんだね！"],
      ["They study plants. And they grow them, too!", "しょくぶつを けんきゅうするの。そだても するんだって！", "Wow! That's why it's so green!", "わあ！ だから こんなに みどりなんだね！"],
    ]),
    T("Look at that glass box! There's a big seed inside. What does the sign say?", "あの ガラスの はこを みて！ なかに おおきな たねが あるよ。かんばんには なんて かいて ある？", [
      ["It says, “Please do not touch the Sleeping Seed.”", "「ねむる たねに さわらないで ください」って かいて ある。", "A sleeping seed? How strange!", "ねむる たね？ ふしぎだね！"],
      ["Don't touch! It's the Sleeping Seed.", "さわっちゃ だめ！ ねむる たね だって。", "The Sleeping Seed? How strange!", "ねむる たね？ ふしぎだね！"],
    ]),
    T("So mysterious! Now you ask me something!", "なぞだらけ だね！ こんどは きみが なにか きいて！", [
      ["What do you want to study here?", "ここで なにを けんきゅう したい？", "I want to study the Sleeping Seed!", "ぼくは ねむる たねを けんきゅう したい！"],
      ["Do you like plants?", "しょくぶつは すき？", "Yes, I do! I love green plants.", "うん、すきだよ！ みどりの しょくぶつ だいすき。"],
    ]),
  ], ["Let's be scientists today!", "きょうは かがくしゃに なろう！"]),

  L(662, "riko", [
    T("Before we start, let's check the safety rules. What's the first rule?", "はじめる まえに、あんぜんの きまりを たしかめよう。さいしょの きまりは？", [
      ["Wear your goggles. Don't touch the hot plate.", "ゴーグルを つけて。ホットプレートに さわらないで。", "Right! Goggles on, hands away!", "そのとおり！ ゴーグルを つけて、てを はなす！"],
      ["Put on your goggles first!", "まず ゴーグルを つけてね！", "Right! Goggles on!", "そのとおり！ ゴーグルを つける！"],
    ]),
    T("Oh, look! The hot plate is on. What should we do?", "あっ、みて！ ホットプレートが ついてる。どう したら いい？", [
      ["Don't touch it! It's very hot.", "さわらないで！ すごく あついよ。", "OK. I'll keep my hands away.", "わかった。てを ちかづけないね。"],
      ["Let's stay away from it!", "ちかづかないで おこう！", "OK. I'll stay back.", "わかった。はなれて いるね。"],
    ]),
    T("I want to use these scissors. What should I do first?", "この はさみを つかいたいな。まず なにを すれば いい？", [
      ["Always ask an adult first.", "かならず さきに おとなに きいてね。", "OK! I'll ask an adult.", "わかった！ おとなに きくね。"],
      ["Ask our teacher first!", "まず せんせいに きいてね！", "OK! I'll ask our teacher.", "わかった！ せんせいに きくね。"],
    ]),
    T("Oh no! Birimo wants to taste the blue water! What do we tell him?", "たいへん！ ビリモが あおい みずを なめたがってる！ なんて いう？", [
      ["Never taste anything in the lab!", "けんきゅうじょでは なにも なめちゃ だめ！", "Yes! He stopped. That was close!", "そう！ やめたよ。あぶなかった！"],
      ["No tasting! It's not juice!", "なめちゃ だめ！ ジュースじゃ ないよ！", "Ha ha! He stopped. That was close!", "あはは！ やめたよ。あぶなかった！"],
    ]),
    T("The experiment is over. What do we need to do now?", "じっけんが おわったよ。いま なにを しないと いけない？", [
      ["We need to wash our hands.", "てを あらわないと いけないね。", "Yes! Let's go to the sink.", "そうだね！ ながしに いこう。"],
      ["We need to clean the table.", "つくえを きれいに しないと いけないね。", "Yes! Let's get a cloth.", "そうだね！ ふきんを とって こよう。"],
    ]),
  ], ["Safety first, every time!", "いつも あんぜんが いちばん！"]),

  L(663, "kiko", [
    T("Here's the microscope. I put a leaf under it. Look through it! What can you see?", "けんびきょうだよ。はっぱを したに おいたよ。のぞいて みて！ なにが みえる？", [
      ["I can see tiny circles!", "とても ちいさな まるが みえる！", "Tiny circles? Wow!", "ちいさな まる？ わあ！"],
      ["I can see lots of green dots!", "みどりの てんてんが いっぱい みえる！", "Green dots? Wow!", "みどりの てんてん？ わあ！"],
    ]),
    T("Let me see. Oh, I see them, too! What do they look like?", "みせて。あっ、わたしにも みえる！ なにに にてる？", [
      ["It looks like a green honeycomb!", "みどりの ハチの す みたい！", "Yes! A honeycomb for bees!", "ほんとだ！ ハチの すだね！"],
      ["It looks like little bubbles!", "ちいさな あわ みたい！", "Yes! Tiny bubbles in a row!", "ほんとだ！ ちいさな あわが ならんでる！"],
      ["It looks like 〇〇.", "〇〇 みたい。", "Oh, I can see that, too!", "あっ、わたしにも そう みえる！"],
    ]),
    T("Now it's my turn to look. Ask me a question!", "こんどは わたしが のぞく ばん。しつもん して！", [
      ["What can you see?", "なにが みえる？", "I can see a big black line!", "おおきな くろい せんが みえる！"],
      ["What does it look like?", "なにに みえる？", "It looks like a big black line!", "おおきな くろい せんに みえる！"],
    ]),
    T("Oh wait, it moves when I blink! What do you think it is?", "まって、まばたき すると うごくの！ なんだと おもう？", [
      ["It's your eyelash!", "それ、きみの まつげだよ！", "Ha ha! You're right! Silly me!", "あはは！ ほんとだ！ わたしったら！"],
      ["I think it's your eyelash!", "きみの まつげだと おもう！", "Ha ha! Yes! Silly me!", "あはは！ そうだね！ わたしったら！"],
    ]),
    T("Let's look at the leaf one more time. Tell me one more thing!", "もう いちど はっぱを みよう。もう 1つ おしえて！", [
      ["I can see tiny circles. It looks like a net.", "ちいさな まるが みえる。あみ みたい。", "A net! That's a good way to say it.", "あみ！ わかりやすい いいかた だね。"],
      ["I can see a thin line. It looks like a road!", "ほそい せんが みえる。みち みたい！", "A road! I see it, too!", "みち！ わたしにも みえる！"],
    ]),
  ], ["Microscopes are so much fun!", "けんびきょうって すごく たのしいね！"]),

  L(664, "birimo", [
    T("The thermometer is in the water. Ten seconds. Done! How warm is the water?", "おんどけいが みずに はいってるよ。10びょう。できた！ みずは なんど？", [
      ["The water is 20 degrees.", "みずは 20どだよ。", "20 degrees! Not too cold!", "20ど！ つめたすぎないね！"],
      ["It's 20 degrees. Not hot!", "20どだよ。あつくないね！", "Right! Not too cold, either!", "そうだね！ つめたすぎも しないね！"],
    ]),
    T("Now look at this long leaf. Use the ruler! How long is it?", "こんどは この ながい はっぱを みて。じょうぎを つかって！ どのくらいの ながさ？", [
      ["It's 15 centimeters long.", "15センチメートルだよ。", "Really? I got 16!", "ほんと？ ぼくは 16 だったよ！"],
      ["Let me see. 15 centimeters!", "ええと。15センチ！", "Really? I got 16!", "ほんと？ ぼくは 16 だったよ！"],
    ]),
    T("Which one is right? What should we do?", "どっちが ただしいの？ どう したら いい？", [
      ["Let's measure it again to check.", "たしかめる ために もう いちど はかろう。", "Good idea! Oh, it's 15! I started at one!", "いい かんがえ！ あっ、15 だ！ ぼく 1から はかってた！"],
      ["Let's start at zero this time.", "こんどは 0から はかろう。", "Oh, I see! It's 15! I started at one!", "そうか！ 15 だ！ ぼく 1から はかってた！"],
    ]),
    T("Now you measure something! Ask the question and say the answer, too!", "こんどは きみが なにか はかって！ しつもんも こたえも いってね！", [
      ["How long is it? It's 12 centimeters long.", "どのくらいの ながさ？ 12センチメートルだよ。", "12 centimeters! You're fast!", "12センチ！ はやいね！"],
      ["How long is it? It's 3 centimeters long. So short!", "どのくらいの ながさ？ 3センチメートルだよ。みじかい！", "3 centimeters! That's tiny!", "3センチ！ ちっちゃい！"],
    ]),
    T("Last one! The water is cooling down. Look at the thermometer again. How warm is it now?", "さいごだよ！ みずが ひえて きたよ。もう いちど おんどけいを みて。いまは なんど？", [
      ["The water is 18 degrees now.", "みずは いま 18どだよ。", "It's getting colder!", "だんだん つめたく なってるね！"],
      ["It's 18 degrees. It went down!", "18どだよ。さがったね！", "Yes! Two degrees down!", "うん！ 2ど さがった！"],
    ]),
  ], ["Measuring is fun! Let's do more!", "はかるのって たのしい！ もっと やろう！"]),

  L(665, "haru", [
    T("Let's talk about our lab notebooks! You go first. What did you observe today?", "けんきゅうノートの ことを はなそう！ きみから どうぞ。きょうは なにを かんさつした？", [
      ["Today, I observed a leaf.", "きょうは はっぱを かんさつしたよ。", "A leaf! Nice picture, too!", "はっぱ！ えも じょうずだね！"],
      ["Today, I observed a big green leaf.", "きょうは おおきな みどりの はっぱを かんさつしたよ。", "Wow! Nice picture, too!", "わあ！ えも じょうずだね！"],
    ]),
    T("What did you use?", "なにを つかったの？", [
      ["I used a microscope and a ruler.", "けんびきょうと じょうぎを つかったよ。", "Me too! They're so useful.", "ぼくも！ とても べんりだよね。"],
      ["I used a magnifying glass and a ruler!", "むしめがねと じょうぎを つかったよ！", "Good tools! The ruler is great for measuring.", "いい どうぐだね！ じょうぎは はかるのに ぴったり。"],
    ]),
    T("How long was it?", "ながさは どのくらい だった？", [
      ["It was 15 centimeters long.", "15センチメートル だったよ。", "That's a long leaf!", "ながい はっぱ だね！"],
      ["15 centimeters! It was big.", "15センチ！ おおきかったよ。", "That's a big one!", "おおきいね！"],
    ]),
    T("Did you write the date? Don't forget!", "ひづけは かいた？ わすれないでね！", [
      ["Yes! I wrote it at the top.", "うん！ うえに かいたよ。", "Perfect!", "かんぺき！"],
      ["Not yet! I'll write it now. Thanks!", "まだ！ いま かくね。ありがとう！", "OK! Right at the top.", "うん！ うえの ところにね。"],
    ]),
    T("Did you write a question, too?", "しつもんも かいた？", [
      ["Yes. Why are leaves green?", "うん。どうして はっぱは みどりなの？", "Interesting! Let's find out together.", "おもしろい！ いっしょに しらべよう。"],
      ["No, not yet. I'll think of one.", "ううん、まだ。かんがえて みる。", "OK! Take your time.", "うん！ ゆっくりで いいよ。"],
    ]),
    T("Now tell me about your notebook from the start!", "じゃあ、ノートの ことを さいしょから おしえて！", [
      ["Today, I observed a leaf. I used a microscope and a ruler.", "きょうは はっぱを かんさつした。けんびきょうと じょうぎを つかった。", "Clear and easy to understand!", "はっきりして いて わかりやすい！"],
      ["I observed a leaf. It was 15 centimeters long.", "はっぱを かんさつした。15センチメートル だった。", "Short and clear!", "みじかくて わかりやすい！"],
    ]),
  ], ["Let's keep writing in our notebooks!", "これからも ノートに かいて いこうね！"]),

  L(666, "riko", [
    T("Here's a tank of water and an apple. Will it float or sink?", "みずの はいった すいそうと りんごが あるよ。うく？ しずむ？", [
      ["I predict the apple will float.", "りんごは うくと よそうするよ。", "Let's see! Plop! It floats!", "みて みよう！ ポチャン！ ういた！"],
      ["I think it will sink.", "しずむと おもう。", "Let's see! Plop! Oh, it floats!", "みて みよう！ ポチャン！ あっ、ういた！"],
    ]),
    T("Now, this stone. Will it float or sink?", "つぎは この いし。うく？ しずむ？", [
      ["I think the stone will sink.", "いしは しずむと おもう。", "Let's try! Yes, it went down!", "やって みよう！ ほんとだ、しずんだ！"],
      ["I predict it will sink. It's heavy.", "しずむと よそうする。おもいから。", "Let's try! Yes, it went down fast!", "やって みよう！ ほんとだ、すぐ しずんだ！"],
    ]),
    T("Here's an egg. Now you ask me!", "たまごが あるよ。こんどは きみが きいて！", [
      ["What do you predict?", "どう よそうする？", "I predict it will sink!", "しずむと よそうするよ！"],
      ["Will the egg float or sink?", "たまごは うく？ しずむ？", "I think it will sink!", "しずむと おもう！"],
    ]),
    T("Let's check. Yes, it sank! Next, a coin. What do you predict?", "たしかめよう。うん、しずんだ！ つぎは コイン。どう よそうする？", [
      ["I predict it will sink. It's metal.", "しずむと よそうする。きんぞくだから。", "Metal is heavy. Good thinking!", "きんぞくは おもいもんね。よく かんがえたね！"],
      ["I think it will sink because it's heavy.", "おもいから しずむと おもう。", "Heavy things often sink!", "おもい ものは しずむ ことが おおいね！"],
    ]),
    T("Last one! A ping-pong ball. Will it float or sink?", "さいごだよ！ ピンポンだま。うく？ しずむ？", [
      ["I predict it will float. It's light.", "うくと よそうする。かるいから。", "Let's try! It floats like a boat!", "やって みよう！ ボートみたいに ういた！"],
      ["I think it will float because it has air inside.", "なかに くうきが あるから うくと おもう。", "Smart! It floats like a boat!", "かしこい！ ボートみたいに ういた！"],
    ]),
  ], ["Let's write our predictions in our notebooks!", "よそうを ノートに かいて おこう！"]),

  L(667, "kiko", [
    T("Look at the raisins in the soda water! Watch closely. What did you observe?", "たんさんすいの なかの レーズンを みて！ よく みてね。なにを かんさつした？", [
      ["I observed small bubbles.", "ちいさな あわを かんさつしたよ。", "Me too! Tiny bubbles everywhere!", "わたしも！ ちいさな あわが いっぱい！"],
      ["I observed small bubbles on the raisins.", "レーズンに ちいさな あわが ついてるのを かんさつしたよ。", "Yes! The bubbles stick to them!", "うん！ あわが くっついてる！"],
    ]),
    T("Then what happened to the raisins?", "それから レーズンは どう なった？", [
      ["The raisins went up and down.", "レーズンが あがったり さがったり したよ。", "Like dancers!", "ダンサー みたい！"],
      ["They went up to the top. Then they went down.", "うえまで あがって、それから さがったよ。", "Up to the top and back down!", "うえまで いって、また したへ！"],
    ]),
    T("Now ask me about what I saw!", "こんどは わたしが みた ことを きいて！", [
      ["What did you observe?", "なにを かんさつしたの？", "I observed the bubbles pop at the top!", "うえで あわが はじけるのを かんさつしたよ！"],
      ["What did you see?", "なにを みたの？", "I saw the bubbles pop at the top!", "うえで あわが はじけるのを みたよ！"],
    ]),
    T("Then the raisins sank again. Tell me in order. What happened first?", "それから レーズンは また しずんだの。じゅんばんに おしえて。さいしょに なにが おきた？", [
      ["First, bubbles stuck to the raisins. Then, they went up.", "まず、あわが レーズンに ついた。それから、うかんだ。", "That's the right order!", "ただしい じゅんばん だね！"],
      ["First, the raisins sank. Then, they went up!", "まず、レーズンが しずんだ。それから、うかんだ！", "Yes! That's how it started!", "そう！ そうやって はじまったね！"],
    ]),
    T("Oh no, Birimo is drinking his soda in the lab! What do we tell him?", "たいへん、ビリモが けんきゅうじょで じぶんの ソーダを のんでる！ なんて いう？", [
      ["No drinks in the lab!", "けんきゅうじょでは のみものは だめ！", "Right! He's putting it away.", "そうだね！ しまってるよ。"],
      ["Stop! Never taste anything in the lab.", "やめて！ けんきゅうじょでは なにも あじみしちゃ だめ。", "Right! He's putting it away.", "そうだね！ しまってるよ。"],
    ]),
  ], ["Let's write it all in our notebooks!", "ぜんぶ ノートに かいて おこう！"]),

  L(668, "birimo", [
    T("I was so busy stirring, I missed it! What happened at first?", "まぜるのに むちゅうで、みのがしちゃった！さいしょは どう なったの？", [
      ["At first, the egg sank to the bottom.", "さいしょ、たまごは そこまで しずんだよ。", "Oh, it sank!", "へえ、しずんだんだ！"],
      ["At first, it sank. It went down to the bottom.", "さいしょ、しずんだよ。そこまで いったの。", "Oh, all the way down!", "へえ、いちばん したまで！"],
    ]),
    T("Then what did you do?", "それから どう したの？", [
      ["We added salt and stirred it.", "しおを いれて まぜたよ。", "Salt! Stir, stir, stir!", "しお！ ぐるぐる まぜまぜ！"],
      ["We added lots of salt. Two spoons, three spoons!", "しおを たくさん いれたよ。2はい、3ばい！", "More salt! More salt!", "もっと しお！ もっと しお！"],
    ]),
    T("And then? What happened after that?", "それで？ その あと どう なったの？", [
      ["After we added salt, it floated.", "しおを いれたら、ういたよ。", "It floated? No way!", "ういたの？ うそ！"],
      ["The egg went up! It floated!", "たまごが あがって きた！ ういたよ！", "Up, up, up? No way!", "うえに うえに？ うそ！"],
    ]),
    T("So, how was the result?", "それで、けっかは どう だった？", [
      ["The result was surprising. The egg floated!", "けっかに びっくり。たまごが ういたんだ！", "Wow! I want to see it, too!", "わあ！ ぼくも みたい！"],
      ["It was surprising! We predicted it would sink.", "びっくりしたよ！ しずむと よそうしてたから。", "Wow! Science is full of surprises!", "わあ！ かがくって びっくりが いっぱい！"],
    ]),
    T("Why do you think it floated?", "どうして ういたと おもう？", [
      ["I think salt water is heavier.", "しおみずの ほうが おもいからだと おもう。", "Maybe! Let's check it.", "そうかも！ たしかめよう。"],
      ["I'm not sure. Let's think about it next time.", "わからない。つぎの ときに かんがえよう。", "OK! It's a good mystery.", "うん！ いい なぞだね。"],
    ]),
  ], ["I'll never miss an experiment again!", "もう じっけんは ぜったい みのがさない！"]),

  L(669, "haru", [
    T("The egg floated in salt water. But it sank in fresh water. Why did it happen?", "たまごは しおみずでは ういた。でも ふつうの みずでは しずんだ。どうして そう なったの？", [
      ["It happened because salt water is heavier.", "しおみずの ほうが おもいから そう なったんだよ。", "Good thinking! Let's check with the scale!", "いい かんがえ！ はかりで たしかめて みよう！"],
      ["Because salt water is heavier than fresh water.", "しおみずの ほうが ふつうの みずより おもいから。", "Let's check with the scale!", "はかりで たしかめて みよう！"],
    ]),
    T("I put the two cups on the scale. Look! Which one is heavier?", "2つの コップを はかりに のせたよ。みて！ どっちが おもい？", [
      ["Salt water is heavier than fresh water.", "しおみずの ほうが ふつうの みずより おもい。", "You're right! The scale says so, too.", "そのとおり！ はかりも そう いってる。"],
      ["The salt water cup is heavier!", "しおみずの コップの ほうが おもい！", "Yes! The scale goes down on that side.", "うん！ そっちが さがってる。"],
    ]),
    T("Here's another mystery. People float easily in the Dead Sea. Why do people float there?", "もう 1つ なぞが あるよ。しかいでは ひとが かんたんに うくんだ。どうして うくの？", [
      ["They float because the water is very salty.", "みずが とても しおからいから うくんだよ。", "Yes! Salty water helps people float.", "そう！ しおからい みずは ひとを うかせるんだ。"],
      ["Because salty water is heavier.", "しおからい みずの ほうが おもいから。", "Yes! That's the same reason as the egg.", "そう！ たまごと おなじ りゆう だね。"],
    ]),
    T("Now look at my juice. The ice is floating! Ask me about it!", "こんどは ぼくの ジュースを みて。こおりが ういてる！ きいて みて！", [
      ["Why did it happen?", "どうして そう なったの？", "Ice is lighter than water. That's why!", "こおりは みずより かるいんだ。だからだよ！"],
      ["Why does the ice float?", "どうして こおりは うくの？", "Because ice is lighter than water!", "こおりは みずより かるいから！"],
    ]),
    T("Birimo wants to float in the bath. What does he need?", "ビリモが おふろで うきたいんだって。なにが いる？", [
      ["He needs a lot of salt!", "しおが たくさん いるね！", "Ha ha! A whole bag of salt!", "あはは！ ふくろ ごと だね！"],
      ["Lots of salt, like the Dead Sea!", "しかい みたいに しおが たくさん！", "Ha ha! A bath like the Dead Sea!", "あはは！ しかい みたいな おふろ！"],
    ]),
  ], ["Solving mysteries is fun!", "なぞときって たのしいね！"]),

  L(670, "riko", [
    T("It's report time! Please start. What was your experiment about?", "はっぴょうの じかんだよ！ どうぞ はじめて。どんな じっけん だった？", [
      ["Our experiment was about floating and sinking.", "わたしたちの じっけんは うく ことと しずむ ことに ついて です。", "Floating and sinking! Go on.", "うく ことと しずむ こと！ つづけて。"],
      ["Our experiment was about an egg in salt water.", "わたしたちの じっけんは しおみずの なかの たまごに ついて です。", "An egg in salt water! Go on.", "しおみずの なかの たまご！ つづけて。"],
    ]),
    T("What did you predict?", "どう よそうしたの？", [
      ["We predicted the egg would sink. The result was different.", "たまごは しずむと よそうしました。けっかは ちがいました。", "Different? So the egg floated!", "ちがったの？ じゃあ たまごは ういたんだね！"],
      ["We predicted the egg would sink. But it floated!", "たまごは しずむと よそうしました。でも ういたんです！", "It floated? Surprising!", "ういたの？ びっくり！"],
    ]),
    T("Why did it float?", "どうして ういたの？", [
      ["It happened because salt water is heavier.", "しおみずの ほうが おもいから そう なりました。", "I see! That makes sense.", "なるほど！ よく わかる。"],
      ["It happened because we added salt.", "しおを いれたから そう なりました。", "I see! Salt is the key.", "なるほど！ しおが だいじ なんだね。"],
    ]),
    T("I have a question. How many spoons of salt did you use?", "しつもんです。しおは スプーン なんばい つかったの？", [
      ["We used twelve spoons.", "じゅうにはい つかいました。", "Twelve? That's a lot!", "じゅうにはい？ たくさんだね！"],
      ["Twelve spoons! It took a long time.", "じゅうにはい！ じかんが かかりました。", "Twelve? Wow!", "じゅうにはい？ わあ！"],
    ]),
    T("Did you try a carrot, too?", "にんじんも ためした？", [
      ["Yes! We predicted it would float. It sank.", "うん！ うくと よそうしたけど、しずんだよ。", "Ha ha! Goodbye, carrot!", "あはは！ にんじん、ばいばーい！"],
      ["No, we didn't. Birimo's team did!", "ううん、しなかった。ビリモの チームが したよ！", "Ha ha! Their carrot sank!", "あはは！ あの チームの にんじんは しずんだね！"],
    ]),
    T("That was a great report! Any last words for the audience?", "すてきな はっぴょう だったよ！ さいごに みんなに ひとこと ある？", [
      ["Thank you for listening!", "きいて くれて ありがとう！", "Wow, everyone is clapping!", "わあ、みんな はくしゅ してる！"],
      ["Do you have any questions?", "なにか しつもんは ありますか？", "Look! Lots of hands are up!", "みて！ たくさん てが あがってる！"],
    ]),
  ], ["I'm proud of our report!", "わたしたちの はっぴょう、じまんだよ！"]),

  L(671, "kiko", [
    T("Look at the ice in the pan. It's getting smaller! Quiz time! What happens if you heat ice?", "なべの なかの こおりを みて。ちいさく なってる！ クイズの じかん！ こおりを あたためると どう なる？", [
      ["If you heat ice, it melts.", "こおりを あたためると、とけるよ。", "Correct! It turns into water.", "せいかい！ みずに なるね。"],
      ["It melts! It turns into water.", "とける！ みずに なるよ。", "Correct! Look, it's all water now.", "せいかい！ みて、ぜんぶ みずに なった。"],
    ]),
    T("Now the water is bubbling. Next question! What happens if you heat water?", "こんどは みずが ぶくぶく してる。つぎの もんだい！ みずを あたためると どう なる？", [
      ["If you heat water, it turns into steam.", "みずを あたためると、ゆげに なるよ。", "Correct! Look at the steam!", "せいかい！ ゆげを みて！"],
      ["It turns into steam! Look!", "ゆげに なる！ みて！", "Correct! So much steam!", "せいかい！ ゆげが いっぱい！"],
    ]),
    T("Look at the cold lid! There are drops on it. What happens if you cool steam?", "つめたい ふたを みて！ しずくが ついてる。ゆげを ひやすと どう なる？", [
      ["If you cool steam, it turns back into water.", "ゆげを ひやすと、みずに もどるよ。", "Correct! The drops are water.", "せいかい！ しずくは みず なんだ。"],
      ["It turns back into water drops.", "みずの しずくに もどるよ。", "Correct! Water again!", "せいかい！ また みずだね！"],
    ]),
    T("Birimo says the lid is crying! Is it?", "ビリモが「ふたが ないてる」って いうの！ そうなの？", [
      ["No, it isn't! It's just water.", "ううん、ないて ないよ！ ただの みずの しずくだよ。", "Ha ha! I'll tell him.", "あはは！ ビリモに おしえて あげる。"],
      ["No! The steam turned back into water.", "ちがうよ！ ゆげが みずに もどったんだよ。", "Ha ha! I'll tell him.", "あはは！ ビリモに おしえて あげる。"],
    ]),
    T("Now it's your turn. Give me a quiz!", "こんどは きみの ばん。クイズを だして！", [
      ["What happens if you heat chocolate?", "チョコレートを あたためると どう なる？", "If you heat chocolate, it melts! Yummy!", "チョコレートを あたためると、とける！ おいしそう！"],
      ["What happens if you put water in the freezer?", "みずを れいとうこに いれると どう なる？", "It turns into ice!", "こおりに なる！"],
    ]),
  ], ["Science quizzes are so much fun!", "かがくの クイズって すごく たのしいね！"]),

  L(672, "birimo", [
    T("Let's open the freezer. It's so cold! Look at the bottle! Why is the ice coming out of the top?", "れいとうこを あけよう。すごく つめたい！ ボトルを みて！ どうして こおりが うえから でて きてるの？", [
      ["Because when water freezes, it gets bigger.", "みずは こおると おおきく なるから。", "Bigger? Wow!", "おおきく なるの？ わあ！"],
      ["It's because water gets bigger when it freezes.", "みずは こおると おおきく なる からだよ。", "Really? Wow!", "ほんと？ わあ！"],
    ]),
    T("Can I freeze my juice in this glass bottle?", "この ガラスの びんで ジュースを こおらせて いい？", [
      ["No! Don't put a glass bottle in the freezer.", "だめ！ ガラスの びんを れいとうこに いれないで。", "Oh! It can break, right?", "そうか！ われちゃうんだね？"],
      ["No, it can break! Use a plastic bottle.", "だめ、われちゃうよ！ プラスチックの ボトルを つかって。", "Oh! Plastic is safer!", "そうか！ プラスチックの ほうが あんぜんだね！"],
    ]),
    T("OK! Now this ice cube is in the sun. What will happen?", "わかった！ こんどは この こおりが ひなたに あるよ。どう なる？", [
      ["When ice melts, it turns into water.", "こおりは とけると みずに なるよ。", "Look, it's a little puddle!", "みて、ちいさな みずたまりに なった！"],
      ["It will melt and turn into water.", "とけて みずに なるよ。", "Look, it's getting smaller!", "みて、ちいさく なって きた！"],
    ]),
    T("What happens when snow melts?", "ゆきが とけると どう なる？", [
      ["When snow melts, it turns into water.", "ゆきは とけると みずに なるよ。", "Oh no! No more snowmen!", "えー！ ゆきだるまが いなく なっちゃう！"],
      ["It turns into water, too!", "それも みずに なるよ！", "Oh no! My snowman!", "えー！ ぼくの ゆきだるまが！"],
    ]),
    T("Use the word \"when\"! Tell me one more fact!", "「〜すると」を つかって もう 1つ おしえて！", [
      ["When it rains, the ground gets wet.", "あめが ふると、じめんが ぬれる。", "That's true! Muddy puddles!", "ほんとだね！ どろの みずたまり！"],
      ["When it's very cold, water turns into ice.", "すごく さむいと、みずは こおりに なる。", "That's true! I love skating!", "ほんとだね！ スケート だいすき！"],
    ]),
  ], ["Freezing and melting are so cool!", "こおるのも とけるのも おもしろいね！"]),

  L(673, "haru", [
    T("Look at these colors! Blue, yellow and red. Ask me a question about them!", "この いろを みて！ あお、きいろ、あか。いろに ついて しつもん して！", [
      ["What happens if we mix blue and yellow?", "あおと きいろを まぜたら どう なる？", "Let's try it and see!", "やって みよう！"],
      ["Can we mix blue and yellow?", "あおと きいろを まぜても いい？", "Sure! Let's try it!", "いいよ！ やって みよう！"],
    ]),
    T("One drop of blue, one drop of yellow. Look! What happens?", "あおを 1てき、きいろを 1てき。みて！ どう なる？", [
      ["It turns green!", "みどりに なる！", "Yes! Like a leaf!", "そう！ はっぱ みたい！"],
      ["Wow! Green, like a leaf!", "わあ！ はっぱ みたいな みどり！", "Yes! Leaf green!", "そう！ はっぱの みどり！"],
    ]),
    T("Now a quiz for you. What happens if you mix red and yellow?", "こんどは きみに クイズ。あかと きいろを まぜたら どう なる？", [
      ["If you mix red and yellow, you get orange.", "あかと きいろを まぜると、オレンジいろに なるよ。", "Right! Look, orange!", "せいかい！ みて、オレンジいろ！"],
      ["You get orange! Like a carrot.", "オレンジいろに なる！ にんじん みたい。", "Right! Carrot orange!", "せいかい！ にんじんの オレンジ！"],
    ]),
    T("One more! What happens if we mix red and blue?", "もう 1もん！ あかと あおを まぜたら どう なる？", [
      ["It turns purple!", "むらさきに なる！", "Yes! Like grapes!", "そう！ ぶどう みたい！"],
      ["If you mix red and blue, you get purple.", "あかと あおを まぜると、むらさきに なるよ。", "Yes! Grape purple!", "そう！ ぶどうの むらさき！"],
    ]),
    T("Oh no! Birimo mixed all the colors! What color is it now?", "たいへん！ ビリモが ぜんぶの いろを まぜちゃった！ いま なにいろ？", [
      ["It's brown, like mud!", "ちゃいろ、どろ みたい！", "Ha ha! That's a result, too!", "あはは！ それも けっか だね！"],
      ["Oh no! It turned brown!", "えー！ ちゃいろに なっちゃった！", "Ha ha! Let's write that down, too!", "あはは！ それも かいて おこう！"],
    ]),
  ], ["Mixing colors is like magic!", "いろを まぜるのって まほう みたい！"]),

  L(674, "riko", [
    T("Here's a magnet! Click! It sticks to the paper clip. Does it stick to the paper cup?", "じしゃくだよ！ カチッ！ クリップに くっついた。かみコップには くっつく？", [
      ["No, it doesn't.", "ううん、くっつかない。", "Right! No click.", "そのとおり！ カチッて ならない。"],
      ["No. Magnets stick to iron, but not to paper.", "ううん。じしゃくは てつに くっつくけど、かみには くっつかない。", "Right! Paper has no iron.", "そのとおり！ かみには てつが ないもんね。"],
    ]),
    T("Now you ask me about this coin!", "こんどは この コインに ついて きいて！", [
      ["Does a magnet stick to a coin?", "じしゃくは コインに くっつく？", "Let's try! No, it doesn't stick.", "やって みよう！ ううん、くっつかない。"],
      ["Will the magnet stick to this coin?", "じしゃくは この コインに くっつくかな？", "Let's try! No, it doesn't stick.", "やって みよう！ ううん、くっつかない。"],
    ]),
    T("Why didn't it stick?", "どうして くっつかなかったの？", [
      ["Because most coins don't have iron in them.", "たいていの コインには てつが はいって いないから。", "Yes! You know a lot!", "そう！ よく しってるね！"],
      ["I think the coin isn't made of iron.", "コインは てつで できて いないんだと おもう。", "Yes! That's the reason.", "そう！ それが りゆうだよ。"],
    ]),
    T("Does a magnet stick to a nail?", "じしゃくは くぎに くっつく？", [
      ["Yes! Magnets stick to iron.", "うん！ じしゃくは てつに くっつくよ。", "Right! Nails are made of iron.", "そのとおり！ くぎは てつで できてるね。"],
      ["Yes, it does! Nails are iron.", "うん、くっつく！ くぎは てつだもん。", "Right! Click!", "そのとおり！ カチッ！"],
    ]),
    T("Look! It sticks to my lunch box, but not to my paper bag! Why?", "みて！ わたしの おべんとうばこには くっつくけど、かみぶくろには くっつかない！ どうして？", [
      ["Because your lunch box has iron in it.", "きみの おべんとうばこには てつが はいって いるから。", "Oh! I didn't know that!", "へえ！ しらなかった！"],
      ["Because magnets stick to iron, but not to paper.", "じしゃくは てつに くっつくけど、かみには くっつかないから。", "Oh! So my lunch box has iron in it!", "そうか！ おべんとうばこには てつが はいって いるんだね！"],
    ]),
  ], ["Let's keep magnets away from phones!", "じしゃくは でんわから はなして おこうね！"]),

  L(675, "kiko", [
    T("Welcome to the If-Then Science Quiz! Question one. What happens if you drop a ball?", "「もし〜なら」りかクイズへ ようこそ！ だい1もん。ボールを はなすと どう なる？", [
      ["If you drop a ball, it falls.", "ボールを はなすと、おちる。", "Correct! Ding, ding!", "せいかい！ ピンポーン！"],
      ["It falls to the floor!", "ゆかに おちる！", "Correct! Bounce, bounce!", "せいかい！ ポンポン！"],
    ]),
    T("Question two. What happens if you put a magnet near a nail?", "だい2もん。くぎの ちかくに じしゃくを おくと どう なる？", [
      ["The nail sticks to the magnet!", "くぎが じしゃくに くっつく！", "Correct! Click!", "せいかい！ カチッ！"],
      ["If you put a magnet near a nail, it sticks.", "くぎの ちかくに じしゃくを おくと、くっつく。", "Correct! It sticks with a click!", "せいかい！ カチッて くっつくね！"],
    ]),
    T("Now it's your turn. Give me a question!", "こんどは きみの ばん。もんだいを だして！", [
      ["What happens if you heat ice?", "こおりを あたためると どう なる？", "If you heat ice, it melts!", "こおりを あたためると、とける！"],
      ["What happens if you mix blue and yellow?", "あおと きいろを まぜると どう なる？", "It turns green!", "みどりに なる！"],
    ]),
    T("Was I right?", "あってた？", [
      ["That's right! Good guess!", "せいかい！ いい よそう！", "Yay! I love this quiz!", "やった！ この クイズ だいすき！"],
      ["Yes! You're right!", "うん！ あたり！", "Yay! I got it!", "やった！ あたった！"],
    ]),
    T("Question three. What happens if you give Birimo a cookie?", "だい3もん。ビリモに クッキーを あげると どう なる？", [
      ["If you give Birimo a cookie, he dances!", "ビリモに クッキーを あげると、おどる！", "Ha ha! Correct!", "あはは！ せいかい！"],
      ["He eats it in one bite!", "ひとくちで たべちゃう！", "Ha ha! That's true, too!", "あはは！ それも ほんとうだね！"],
    ]),
    T("Last round! Give me a hard question!", "さいごの もんだい！ むずかしい もんだいを だして！", [
      ["What happens if you cool steam?", "ゆげを ひやすと どう なる？", "It turns back into water!", "みずに もどる！"],
      ["What happens if you freeze water?", "みずを こおらせると どう なる？", "It turns into ice and gets bigger!", "こおりに なって、おおきく なる！"],
    ]),
  ], ["That was a fun quiz!", "たのしい クイズ だったね！"]),

  L(676, "birimo", [
    T("This storeroom is so dusty! Achoo! Look at this old chair. What's the chair made of?", "この ざいりょうこ、ほこりだらけ！ ハクション！ この ふるい いすを みて。いすは なにで できてる？", [
      ["This chair is made of wood.", "この いすは きで できてるよ。", "Wood! It's very old.", "き！ すごく ふるいね。"],
      ["It's made of wood. It's very old!", "きで できてるよ。すごく ふるい！", "Yes! Maybe a hundred years old!", "うん！ 100さい くらいかも！"],
    ]),
    T("And the window over there? What's the window made of?", "あそこの まどは？ まどは なにで できてる？", [
      ["The window is made of glass.", "まどは ガラスで できてるよ。", "Glass! I can see the garden.", "ガラス！ にわが みえるね。"],
      ["It's made of glass. It's dusty, too!", "ガラスで できてるよ。ほこりも ついてる！", "Ha ha! Let's clean it later.", "あはは！ あとで ふこう。"],
    ]),
    T("Here's a spoon. It's a little rusty. Ask a question about it and answer it, too!", "スプーンが あるよ。ちょっと さびてる。スプーンの しつもんを して、こたえも いってね！", [
      ["Is this spoon made of metal? Yes, it is.", "この スプーンは きんぞくで できてる？ うん、そうだよ。", "That's right! Metal can get rusty.", "そのとおり！ きんぞくは さびる ことが あるんだ。"],
      ["Is this spoon made of plastic? No, it isn't.", "この スプーンは プラスチックで できてる？ ううん、ちがう。", "That's right! It's metal.", "そのとおり！ きんぞくだね。"],
    ]),
    T("Now ask me about something else here!", "こんどは ここに ある ほかの ものに ついて きいて！", [
      ["Is this box made of wood?", "この はこは きで できてる？", "Yes, it is! It's an old wooden box.", "うん、そうだよ！ ふるい きの はこ だよ。"],
      ["Is this cup made of glass?", "この コップは ガラスで できてる？", "Yes, it is! Be careful!", "うん、そうだよ！ きを つけてね！"],
    ]),
    T("Help! My hands are stuck! This tape is so sticky! What should I do?", "たすけて！ てが くっついちゃった！ この テープ すごく ベタベタ！ どう したら いい？", [
      ["Hold still! I'll help you.", "じっと してて！ てつだうよ。", "Thanks! My hands are free!", "ありがとう！ てが とれた！"],
      ["Don't move! Let's ask an adult.", "うごかないで！ おとなに たのもう。", "Thanks! My hands are free now!", "ありがとう！ やっと てが とれた！"],
    ]),
  ], ["Everything is made of something!", "どんな ものも なにかで できてるんだね！"]),

  L(677, "haru", [
    T("Look at this model of a paper factory! What's paper made from?", "この かみの こうじょうの もけいを みて！ かみは なにから つくられる？", [
      ["Paper is made from trees.", "かみは きから つくられるよ。", "Right! But it doesn't look like wood!", "そのとおり！ でも きには みえないね！"],
      ["It's made from trees! Wow!", "きから つくられるんだ！ すごい！", "Yes! But it doesn't look like wood!", "そう！ でも きには みえないね！"],
    ]),
    T("The wood changes a lot. What about glass? What's glass made from?", "きは すごく かわるんだね。ガラスは どう？ ガラスは なにから つくられる？", [
      ["Glass is made from sand.", "ガラスは すなから つくられるよ。", "Sand! It changes a lot, too.", "すな！ それも すごく かわるね。"],
      ["It's made from sand. Amazing!", "すなから つくられるんだよ。すごい！", "Yes! The sand changes a lot.", "うん！ すなが すごく かわるんだ。"],
    ]),
    T("This machine is so noisy! What is it doing?", "この きかい、すごく うるさい！ なにを してるの？", [
      ["It's making shiny paper!", "ぴかぴかの かみを つくってるよ！", "Shiny! I can see my face in it!", "ぴかぴか！ かおが うつってる！"],
      ["It's cutting the paper.", "かみを きってるよ。", "Snip, snip! So fast!", "チョキチョキ！ すごく はやい！"],
    ]),
    T("We use lots of paper every day. What can we do with old paper?", "ぼくたちは まいにち かみを たくさん つかうよね。ふるい かみは どう したら いい？", [
      ["We can recycle old paper.", "ふるい かみは リサイクル できるよ。", "Yes! Let's collect our old notebooks.", "そう！ ふるい ノートを あつめよう。"],
      ["We can recycle it and make new paper.", "リサイクルして、あたらしい かみに できるよ。", "Yes! Let's collect our old notebooks.", "そう！ ふるい ノートを あつめよう。"],
    ]),
    T("What else can we recycle?", "ほかに なにが リサイクル できる？", [
      ["We can recycle bottles and cans.", "ボトルや かんも リサイクル できるよ。", "Good idea! Let's sort them.", "いい かんがえ！ わけて だそう。"],
      ["We can recycle 〇〇, too.", "〇〇 も リサイクル できるよ。", "Good idea! Let's try it.", "いい かんがえ！ やって みよう。"],
    ]),
  ], ["Let's recycle more at home, too!", "うちでも もっと リサイクル しよう！"]),

  L(678, "riko", [
    T("The field is full of water and mud! Why is it so wet?", "たんぼは みずと どろで いっぱい！ どうして こんなに ぬれてるの？", [
      ["Because rice grows in wet fields.", "おこめは ぬれた たんぼで そだつから。", "I see! Let's plant it.", "なるほど！ うえて みよう。"],
      ["It's for the rice. Rice loves water!", "おこめの ためだよ。おこめは みずが だいすき！", "I see! Let's plant it.", "なるほど！ うえて みよう。"],
    ]),
    T("This is fun! Where is rice grown in Japan?", "たのしいね！ にほんでは どこで おこめが そだてられてる？", [
      ["Rice is grown in many parts of Japan.", "おこめは にほんの いろいろな ところで そだてられてるよ。", "Right! It's everywhere.", "そうだね！ どこでも そだてて いるね。"],
      ["It's grown in Niigata and many other places.", "にいがたや ほかの いろいろな ところで そだてられてるよ。", "Right! Niigata is famous for rice.", "そうだね！ にいがたは おこめで ゆうめいだね。"],
    ]),
    T("How about apples? Where are apples grown?", "りんごは どう？ りんごは どこで そだてられてる？", [
      ["Apples are grown in Aomori.", "りんごは あおもりで そだてられてるよ。", "Yes! Aomori apples are so sweet.", "そう！ あおもりの りんごは とても あまいよね。"],
      ["They're grown in Aomori and Nagano.", "あおもりと ながので そだてられてるよ。", "Yes! Both places have great apples.", "そう！ どっちも おいしい りんごが あるね。"],
    ]),
    T("Next, mandarin oranges! Tell me where they're grown!", "つぎは みかん！ どこで そだてられて いるか おしえて！", [
      ["They're grown in Ehime.", "えひめで そだてられてるよ。", "That's right! Ehime has lots of orange trees.", "そのとおり！ えひめには みかんの きが いっぱい。"],
      ["I'm not sure. Where are they grown?", "わからない。どこで そだてられてるの？", "They're grown in Ehime and Wakayama.", "えひめや わかやまで そだてられてるよ。"],
    ]),
    T("What food is grown near your home?", "きみの いえの ちかくでは どんな たべものが そだてられてる？", [
      ["Rice is grown near my home.", "いえの ちかくでは おこめが そだてられてるよ。", "Nice! Fresh rice is the best.", "いいね！ しんまいは さいこう。"],
      ["Cabbages are grown near my home.", "いえの ちかくでは キャベツが そだてられてるよ。", "Nice! Fresh cabbages are so crunchy.", "いいね！ とれたての キャベツは シャキシャキ。"],
      ["I think 〇〇 is grown near my home.", "いえの ちかくでは 〇〇 が そだてられてると おもう。", "Oh, I want to try it!", "へえ、たべて みたいな！"],
    ]),
  ], ["Let's wash our muddy feet!", "どろだらけの あしを あらおう！"]),

  L(679, "kiko", [
    T("Look! Birimo is eating chocolate again. Ask me a question about chocolate!", "みて！ ビリモが また チョコレートを たべてる。チョコレートの こと しつもん して！", [
      ["Where is chocolate made?", "チョコレートは どこで つくられてるの？", "Good question! Let's look at the label.", "いい しつもん！ ラベルを みよう。"],
      ["What is chocolate made from?", "チョコレートは なにから できてるの？", "Cacao beans! Let's look at the label, too.", "カカオまめ！ ラベルも みて みよう。"],
    ]),
    T("This label says it's made in Japan. Many other countries make chocolate, too! So, where is chocolate made?", "この ラベルには にほんで つくられたって かいて ある。ほかの くにでも たくさん つくってるの！ じゃあ、チョコレートは どこで つくられてる？", [
      ["Chocolate is made in many countries.", "チョコレートは たくさんの くにで つくられてるよ。", "That's right!", "そのとおり！"],
      ["It's made in many countries, like Japan.", "にほん みたいに、たくさんの くにで つくられてるよ。", "Yes! Japan, too!", "うん！ にほんでもね！"],
    ]),
    T("But cacao beans are grown in hot countries. Can you name one?", "でも カカオまめは あつい くにで そだてられてるの。1つ いえる？", [
      ["Yes! Cacao beans are grown in Ghana.", "うん！ カカオまめは ガーナで そだてられてるよ。", "Yes! Ghana is very hot.", "そう！ ガーナは とても あついよ。"],
      ["Sure! Ghana. It's hot there.", "いいよ！ ガーナ。あそこは あついよ。", "Yes! Ghana grows lots of cacao.", "そう！ ガーナでは カカオが たくさん そだつよ。"],
    ]),
    T("Now look at this banana label. Ask me a question!", "こんどは この バナナの ラベルを みて。しつもん して！", [
      ["Where are these bananas grown?", "この バナナは どこで そだてられてるの？", "They're grown in the Philippines. It's sunny there.", "フィリピンで そだてられてるよ。あそこは はれの ひが おおいの。"],
      ["Where are these bananas from?", "この バナナは どこから きたの？", "They're from the Philippines. It's sunny there.", "フィリピンから だよ。あそこは はれの ひが おおいの。"],
    ]),
    T("Let's check the labels at home, too. What do you want to check?", "うちでも ラベルを しらべよう。なにを しらべたい？", [
      ["I want to check my chocolate!", "チョコレートを しらべたい！", "Ha ha! Don't eat it all first!", "あはは！ さきに ぜんぶ たべないでね！"],
      ["I want to check where my oranges are grown.", "オレンジが どこで そだてられたか しらべたい。", "Fun! Tell me tomorrow!", "たのしそう！ あした おしえてね！"],
    ]),
  ], ["Labels tell us so much!", "ラベルって いろいろ おしえて くれるね！"]),

  L(680, "birimo", [
    T("Here's the mystery box! There's something inside. Ask me a question!", "なぞの はこだよ！ なかに なにか はいってる。しつもん して！", [
      ["What is it made of?", "それは なにで できてるの？", "It's made of rubber. It's round and bouncy!", "ゴムで できてるよ。まるくて よく はずむんだ！"],
      ["Is it soft or hard?", "やわらかい？ かたい？", "It's soft and bouncy! It's made of rubber.", "やわらかくて よく はずむよ！ ゴムで できてるんだ。"],
    ]),
    T("Can you guess what it is?", "なにか わかる？", [
      ["Yes! It's a rubber ball!", "うん！ ゴムの ボールだ！", "That's right!", "せいかい！"],
      ["Sure! Is it a ball?", "うん！ ボール？", "Yes! You got it!", "そう！ あたり！"],
    ]),
    T("Now you put something in the box. Give me a hint! What is it made of?", "こんどは きみが はこに なにか いれて。ヒントを ちょうだい！ なにで できてる？", [
      ["It's made of glass and metal.", "ガラスと きんぞくで できてるよ。", "Glass and metal! Is it a microscope?", "ガラスと きんぞく！ けんびきょう？"],
      ["It's made of cotton. It's soft.", "めんで できてるよ。やわらかいよ。", "Soft cotton! Is it a T-shirt?", "やわらかい めん！ Tシャツ？"],
    ]),
    T("Am I right?", "あたってる？", [
      ["Yes! You're right!", "うん！ あたり！", "Yay! I'm a good guesser!", "やった！ ぼく あてるの とくい！"],
      ["Not quite! Nice try!", "ちょっと ちがう！ おしい！", "Oh no! So close!", "えー！ おしかった！"],
    ]),
    T("Now let's play like a quiz show! Say a question and answer it, too!", "こんどは クイズばんぐみ みたいに やろう！ しつもんを して、こたえも いってね！", [
      ["Is it made of plastic? No, it isn't.", "それは プラスチックで できてる？ ううん、ちがうよ。", "Ha ha! You sound like a quiz host!", "あはは！ クイズの しかいしゃ みたい！"],
      ["Is it made of paper? Yes, it is.", "それは かみで できてる？ うん、そうだよ。", "Ha ha! That's an easy one!", "あはは！ かんたんな もんだい だね！"],
    ]),
    T("My turn! It's soft and sweet, and it's made from milk and sugar. What is it?", "ぼくの ばん！ やわらかくて あまくて、ぎゅうにゅうと さとうから できてるよ。なーんだ？", [
      ["It's pudding!", "プリン！", "Yes! Yummy pudding!", "せいかい！ おいしい プリン！"],
      ["It's ice cream!", "アイスクリーム！", "Almost! It's pudding!", "おしい！ プリン だよ！"],
    ]),
  ], ["Mystery boxes are so much fun!", "なぞの はこって すごく たのしい！"]),

  L(681, "haru", [
    T("Look at cup A! The seeds have tiny white roots! But what about the dry cup?", "カップ A を みて！ たねから ちいさな しろい ねが でてる！ でも かわいた カップは どう？", [
      ["The seeds in the dry cup didn't change.", "かわいた カップの たねは かわらなかった。", "Right! Nothing happened.", "そうだね！ なにも おきなかった。"],
      ["Nothing happened in the dry cup.", "かわいた カップでは なにも おきなかった。", "Right! The seeds look the same.", "そうだね！ たねは そのまま。"],
    ]),
    T("And cup C was in the fridge. Nothing happened there, either. So what do seeds need?", "カップ C は れいぞうこに あったけど、そこでも なにも おきなかった。じゃあ、たねには なにが ひつよう？", [
      ["Seeds need water and warm air.", "たねには みずと あたたかい くうきが ひつよう。", "Yes! That's our result.", "そう！ それが ぼくたちの けっかだね。"],
      ["They need water. And warm air, too!", "みずが ひつよう。あたたかい くうきもね！", "Yes! Both are important.", "そう！ どっちも だいじ なんだ。"],
    ]),
    T("Let's grow more seeds! What do we need to do every day?", "もっと たねを そだてよう！ まいにち なにを しないと いけない？", [
      ["We need to keep the cotton wet.", "わたを ぬらして おかないと いけない。", "OK! I'll add a little water every day.", "わかった！ まいにち すこし みずを たすね。"],
      ["We need to give them water.", "みずを あげないと いけない。", "OK! A little water every day.", "わかった！ まいにち すこし みずを あげよう。"],
    ]),
    T("Where should we put the cup?", "カップは どこに おけば いい？", [
      ["Let's put it in a warm place.", "あたたかい ところに おこう。", "Good idea! Not in the fridge!", "いい かんがえ！ れいぞうこは だめだね！"],
      ["By the window. It's warm there.", "まどの そば。あそこは あたたかいよ。", "Good idea! Not in the fridge!", "いい かんがえ！ れいぞうこは だめだね！"],
    ]),
    T("But the Sleeping Seed has water and warm air. Why is it still sleeping?", "でも ねむる たねには みずも あたたかい くうきも あるよ。どうして まだ ねむってるの？", [
      ["I don't know. Let's keep thinking.", "わからない。かんがえ つづけよう。", "Yes! It's a big mystery.", "うん！ おおきな なぞだね。"],
      ["Maybe it needs something else. I'm not sure.", "ほかに なにか ひつようなのかも。わからないけど。", "Something else? Let's find out!", "ほかの もの？ しらべよう！"],
    ]),
  ], ["Let's check our seeds again tomorrow!", "あした また たねを みに こよう！"]),

  L(682, "riko", [
    T("Look at my bean! It's growing. How does a bean grow? Tell me from the start!", "わたしの まめを みて！ そだってるよ。まめは どう やって そだつの？ はじめから おしえて！", [
      ["First, a root grows. Then, a stem grows.", "まず、ねが のびる。つぎに、くきが のびる。", "Yes! Mine has a little stem now!", "そう！ わたしのは もう ちいさな くきが あるよ！"],
      ["First, a little root grows.", "まず、ちいさな ねが のびる。", "Yes! And mine has a little stem now!", "そう！ わたしのは もう ちいさな くきも あるよ！"],
    ]),
    T("What happens next?", "つぎは どう なるの？", [
      ["Next, two small leaves open.", "それから、ちいさな はっぱが 2まい ひらく。", "They look like little hands!", "ちいさな て みたいだね！"],
      ["Next, two leaves come out. They look like hands!", "それから、はっぱが 2まい でて くる。て みたい！", "Yes! Little green hands!", "うん！ ちいさな みどりの て！"],
    ]),
    T("Kiko turned her seed upside down. Which way does the root grow?", "キコは たねを さかさまに したの。ねは どっちに のびる？", [
      ["The root grows down, and the stem grows up.", "ねは したに、くきは うえに のびるよ。", "Even upside down! Cool!", "さかさまでも！ すごい！"],
      ["It still grows down! The stem goes up.", "それでも したに のびるよ！ くきは うえに いく。", "Even upside down! Cool!", "さかさまでも！ すごい！"],
    ]),
    T("And what happens at the end?", "それで、さいごは どう なるの？", [
      ["Finally, the plant gets big and tall.", "さいごに、しょくぶつは おおきく たかく なる。", "Taller than me, maybe!", "わたしより たかく なるかも！"],
      ["Finally, it has flowers.", "さいごに、はなが さく。", "Flowers! I can't wait!", "はな！ たのしみ！"],
    ]),
    T("Let's draw our beans in our notebooks. What will you draw first?", "ノートに まめの えを かこう。さいしょに なにを かく？", [
      ["I'll draw the root first.", "さいしょに ねを かくよ。", "Nice! I'll draw the stem.", "いいね！ わたしは くきを かくね。"],
      ["I'll draw the two little leaves.", "2まいの ちいさな はっぱを かくよ。", "Nice! I'll draw the root.", "いいね！ わたしは ねを かくね。"],
    ]),
  ], ["Plants are amazing!", "しょくぶつって すごいね！"]),

  L(683, "kiko", [
    T("There's a green caterpillar on the lemon tree! What will it become?", "レモンの きに みどりの いもむしが いる！ なにに なるの？", [
      ["A caterpillar becomes a butterfly.", "いもむしは チョウに なるよ。", "A butterfly! I can't wait!", "チョウ！ たのしみ！"],
      ["It will become a butterfly!", "チョウに なるよ！", "Really? I can't wait!", "ほんと？ たのしみ！"],
    ]),
    T("How does it all start? Tell me in order!", "さいしょは どう やって はじまるの？ じゅんばんに おしえて！", [
      ["First, a butterfly lays an egg on a leaf.", "まず、チョウが はっぱに たまごを うむ。", "A tiny egg! Then what?", "ちいさな たまご！ それから？"],
      ["First, there's a tiny egg on a leaf.", "まず、はっぱの うえに ちいさな たまごが ある。", "A tiny egg! Then what?", "ちいさな たまご！ それから？"],
    ]),
    T("A caterpillar comes out. It eats and eats! What happens next?", "いもむしが でて くる。たべて たべて たべまくる！ つぎは どう なる？", [
      ["Next, the caterpillar makes a chrysalis.", "つぎに、いもむしは さなぎに なる。", "A chrysalis! It's like a little bed.", "さなぎ！ ちいさな ベッド みたい。"],
      ["Then, it makes a chrysalis and stays still.", "それから、さなぎに なって じっと する。", "Very still! Like it's sleeping.", "じーっと！ ねてる みたいに。"],
    ]),
    T("How long does it stay in the chrysalis?", "さなぎの なかに どのくらい いるの？", [
      ["For about ten days.", "とおかかん くらい。", "Ten days! Then a butterfly comes out!", "とおかかん！ それから チョウが でて くるんだね！"],
      ["About ten days. Then a butterfly comes out!", "とおかかん くらい。それから チョウが でて くる！", "Ten days! I'll count them!", "とおかかん！ かぞえよう！"],
    ]),
    T("Let's check it every day! What will you write in your notebook?", "まいにち みに こよう！ ノートに なにを かく？", [
      ["I'll write the date and draw a picture.", "ひづけを かいて、えも かくよ。", "Great! Me too!", "いいね！ わたしも！"],
      ["I'll write how big it is.", "どのくらい おおきいか かくよ。", "Great! Let's bring a ruler!", "いいね！ じょうぎを もって こよう！"],
    ]),
  ], ["I can't wait to see the butterfly!", "チョウを みるのが まちきれない！"]),

  L(684, "birimo", [
    T("Let's look at our notes on the two bean plants. How was the plant by the window?", "2つの まめの しょくぶつの きろくを みて みよう。まどの そばの しょくぶつは どう だった？", [
      ["It was green and strong.", "みどりで じょうぶ だったよ。", "Green and strong! Like me!", "みどりで じょうぶ！ ぼくみたい！"],
      ["The plant by the window had big green leaves.", "まどの そばの しょくぶつは みどりの おおきな はっぱが あったよ。", "Big green leaves! So healthy!", "みどりの おおきな はっぱ！ げんきだね！"],
    ]),
    T("And the plant in the shade?", "じゃあ、ひかげの しょくぶつは？", [
      ["The plant in the shade was pale and thin.", "ひかげの しょくぶつは いろが うすくて ほそかったよ。", "Oh no! Poor thing!", "えー！ かわいそう！"],
      ["It was pale and thin. Poor plant!", "いろが うすくて ほそかったよ。かわいそう！", "Oh no! I feel sad for it.", "えー！ かなしいね。"],
    ]),
    T("Maybe the shade plant didn't get water?", "ひかげの しょくぶつは みずを もらえなかったのかな？", [
      ["No. We gave both plants the same water.", "ううん。どちらの しょくぶつにも おなじ みずを あげたよ。", "Oh! So the only difference was the light.", "そうか！ じゃあ ちがいは ひかり だけ だね。"],
      ["No, we gave them the same water.", "ううん、おなじ みずを あげたよ。", "Oh! So it was the light.", "そうか！ じゃあ ひかりの せい だね。"],
    ]),
    T("Then what do plants need?", "じゃあ、しょくぶつには なにが ひつよう？", [
      ["Plants need sunlight to grow.", "しょくぶつが そだつには ひかりが ひつよう。", "Sunlight! Now I understand.", "ひかり！ やっと わかった。"],
      ["They need sunlight and water to grow.", "そだつには ひかりと みずが ひつよう。", "Sunlight and water! Now I understand.", "ひかりと みず！ やっと わかった。"],
    ]),
    T("Maybe the Sleeping Seed needs sunlight, too! What do you think?", "ねむる たねも ひかりが ひつようかも！ きみは どう おもう？", [
      ["Maybe! But seeds don't need light to start.", "かもね！ でも たねは めを だすのに ひかりは いらないよ。", "Oh, right! It's still a mystery.", "そっか！ まだ なぞだね。"],
      ["I'm not sure. It's still a mystery.", "わからない。まだ なぞだね。", "Yes! A big mystery!", "うん！ おおきな なぞ！"],
    ]),
  ], ["Let's move the pale plant to the window!", "いろの うすい しょくぶつを まどの そばに うつそう！"]),

  L(685, "haru", [
    T("Let's present our growth diaries! You go first. How tall was the stem on day five?", "せいちょう にっきを はっぴょうしよう！ きみから どうぞ。いつかめ、くきの たかさは どのくらい だった？", [
      ["On day five, the stem was three centimeters tall.", "いつかめ、くきは 3センチメートル だったよ。", "Three centimeters! A good start!", "3センチ！ いい スタート！"],
      ["It was three centimeters tall.", "3センチメートル だったよ。", "Three centimeters! Not bad!", "3センチ！ いいね！"],
    ]),
    T("How many leaves did it have on day ten?", "とおかめには はっぱが なんまい あった？", [
      ["On day ten, it had four leaves.", "とおかめには はっぱが 4まい あったよ。", "Four leaves! Nice!", "4まい！ いいね！"],
      ["It had four green leaves.", "みどりの はっぱが 4まい あったよ。", "Four! That's a lot!", "4まい！ たくさんだね！"],
    ]),
    T("Is it growing fast?", "はやく のびてる？", [
      ["Yes! It grew two centimeters in three days.", "うん！ みっかで 2センチメートル のびたよ。", "Two in three days? That's fast!", "みっかで 2センチ？ はやいね！"],
      ["Yes, it is! Two centimeters in three days.", "うん、のびてる！ みっかで 2センチメートル。", "Wow, that's fast!", "わあ、はやいね！"],
    ]),
    T("How tall is it now?", "いまは どのくらいの たかさ？", [
      ["Now it's seven centimeters tall.", "いまは 7センチメートル だよ。", "Seven! It's getting big!", "7センチ！ おおきく なってるね！"],
      ["It's seven centimeters. It grows every day!", "7センチメートル。まいにち のびてるよ！", "Every day! Amazing!", "まいにち！ すごい！"],
    ]),
    T("Does it have any flowers yet?", "もう はなは さいた？", [
      ["Not yet. Maybe next week!", "まだだよ。らいしゅう かも！", "Mine neither! Birimo's flower was really Dr. Moss's flower pot.", "ぼくのも まだ！ ビリモの はなは ほんとうは モスはかせの うえきばち だったよ。"],
      ["No, not yet. But it has six leaves now.", "ううん、まだ。でも いまは はっぱが 6まい あるよ。", "Six leaves! Flowers will come soon.", "6まい！ もうすぐ はなも さくね。"],
    ]),
    T("Now tell your whole diary to everyone! Start with day five!", "じゃあ、みんなに にっきを ぜんぶ はっぴょうして！ いつかめから どうぞ！", [
      ["On day five, the stem was three centimeters tall. On day ten, it had four leaves.", "いつかめ、くきは 3センチメートル。とおかめには はっぱが 4まい。", "Wow, everyone is clapping!", "わあ、みんな はくしゅ してる！"],
      ["On day five, it was three centimeters tall. It grew fast!", "いつかめ、3センチメートル だった。はやく のびたよ！", "Everyone loved it!", "みんな よろこんでたよ！"],
    ]),
  ], ["Let's keep writing our growth diaries!", "これからも せいちょう にっきを かこうね！"]),

  L(686, "riko", [
    T("Every team needs a question for the science fair. What's your question?", "かがくフェアでは どの チームも しつもんが いるの。きみの しつもんは？", [
      ["Our question is \"Do plants like music?\"", "わたしたちの しつもんは「しょくぶつは おんがくが すき？」だよ。", "Plants and music? What a fun question!", "しょくぶつと おんがく？ たのしい しつもん！"],
      ["We want to know about plants and music.", "しょくぶつと おんがくの ことを しりたいの。", "Plants and music? What a fun idea!", "しょくぶつと おんがく？ たのしい アイデア！"],
    ]),
    T("What will you need?", "なにが ひつよう？", [
      ["We will need two plants, a speaker and a ruler.", "しょくぶつ 2つと、スピーカーと、じょうぎが ひつよう。", "Good! The ruler is for measuring.", "いいね！ じょうぎは はかる ためだね。"],
      ["We will need two plants and a speaker.", "しょくぶつ 2つと スピーカーが ひつよう。", "Good! Don't forget a ruler, too.", "いいね！ じょうぎも わすれないで。"],
    ]),
    T("Our teacher always asks one more question about the plan. Do you remember it?", "せんせいは けいかくに ついて いつも もう 1つ しつもんするよね。おぼえてる？", [
      ["Yes! What will you change, and what will you keep the same?", "うん！ なにを かえて、なにを おなじに する？", "That's it! So, tell me your plan.", "それそれ！ じゃあ、けいかくを おしえて。"],
      ["Yes. What will you keep the same?", "うん。なにを おなじに する？", "That's part of it! So, tell me your plan.", "それも その 1つ！ じゃあ、けいかくを おしえて。"],
    ]),
    T("What will you change?", "なにを かえるの？", [
      ["We will change only the music.", "おんがく だけを かえるよ。", "Only the music. Good!", "おんがく だけ。いいね！"],
      ["Only the music! Nothing else.", "おんがく だけ！ ほかは なにも かえない。", "Just one thing. Good!", "1つ だけ。いいね！"],
    ]),
    T("And what will you keep the same?", "じゃあ、なにを おなじに するの？", [
      ["We will keep the water and sunlight the same.", "みずと ひかりは おなじに するよ。", "Perfect! That's a fair test.", "かんぺき！ それで ただしく くらべられるね。"],
      ["The water, the sunlight and the soil.", "みずと、ひかりと、つち。", "Perfect! That's a fair test.", "かんぺき！ それで ただしく くらべられるね。"],
    ]),
  ], ["Your plan is ready! Let's start!", "けいかくが できたね！ はじめよう！"]),

  L(687, "kiko", [
    T("Tell me about your science fair experiment! What did you do?", "かがくフェアの じっけんの こと おしえて！ なにを したの？", [
      ["We played music for one plant every day.", "まいにち 1つの しょくぶつに おんがくを ながしたよ。", "Music for a plant? How fun!", "しょくぶつに おんがく？ たのしそう！"],
      ["We played music for one plant. The other had no music.", "1つの しょくぶつに おんがくを ながしたよ。もう 1つは おんがく なし。", "One with music, one without. Smart!", "おんがく ありと なし。かしこい！"],
    ]),
    T("What kind of music did you play?", "どんな おんがくを ながしたの？", [
      ["Gentle piano music.", "やさしい ピアノの おんがく。", "Nice! Plants might like that.", "いいね！ しょくぶつも すきかも。"],
      ["We played quiet guitar music.", "しずかな ギターの おんがくを ながしたよ。", "Nice! So relaxing.", "いいね！ おちつくね。"],
    ]),
    T("Did you give the plants the same water?", "しょくぶつに おなじ みずを あげた？", [
      ["Yes! We gave both plants the same water and sunlight.", "うん！ どちらにも おなじ みずと ひかりを あげたよ。", "Good! Only the music was different.", "いいね！ ちがうのは おんがく だけ。"],
      ["Yes, we did. Same water, same sunlight.", "うん、あげたよ。おなじ みず、おなじ ひかり。", "Good! Only the music was different.", "いいね！ ちがうのは おんがく だけ。"],
    ]),
    T("How did you check the plants?", "しょくぶつは どう やって しらべたの？", [
      ["We measured the plants every morning.", "まいあさ しょくぶつを はかったよ。", "Every morning! You worked hard.", "まいあさ！ がんばったね。"],
      ["We measured them with a ruler every morning.", "まいあさ じょうぎで はかったよ。", "With a ruler! You worked hard.", "じょうぎで！ がんばったね。"],
    ]),
    T("Birimo sang for the Sleeping Seed every day. But it's still sleeping! What should he do?", "ビリモは まいにち ねむる たねに うたを うたったの。でも まだ ねむってる！ どう したら いい？", [
      ["Keep trying! Scientists never give up.", "がんばって つづけよう！ かがくしゃは あきらめない。", "Yes! I'll tell him that.", "そうだね！ そう つたえるね。"],
      ["Maybe he can try something new.", "なにか あたらしい ことを ためすと いいかも。", "Good idea! I'll tell him that.", "いい かんがえ！ そう つたえるね。"],
    ]),
  ], ["I can't wait to see your results!", "けっかを みるのが まちきれない！"]),

  L(688, "haru", [
    T("Let's check your lab report! How many parts does it have?", "きみの じっけん レポートを みよう！ いくつの ぶぶんが ある？", [
      ["Our report has four parts: purpose, prediction, result and conclusion.", "レポートは 4つの ぶぶん：もくてき、よそう、けっか、けつろん。", "Four parts! Very clear.", "4つ！ とても わかりやすい。"],
      ["It has four parts.", "4つの ぶぶんが あるよ。", "Four parts! Let's read them.", "4つ！ よんで みよう。"],
    ]),
    T("What was the purpose of your experiment?", "じっけんの もくてきは なに だった？", [
      ["The purpose of our experiment was to find out if plants like music.", "じっけんの もくてきは、しょくぶつが おんがくを すきか しらべる こと だったよ。", "A great purpose!", "すてきな もくてき！"],
      ["The purpose of our experiment was to test plants with music.", "じっけんの もくてきは、おんがくで しょくぶつを ためす こと だったよ。", "A great purpose!", "すてきな もくてき！"],
    ]),
    T("What did you predict?", "どう よそうしたの？", [
      ["We predicted the music plant would grow taller.", "おんがくを きかせた しょくぶつの ほうが たかく なると よそうしたよ。", "I predicted that, too!", "ぼくも おなじ よそう だった！"],
      ["We predicted plants like music.", "しょくぶつは おんがくが すきだと よそうしたよ。", "I predicted that, too!", "ぼくも おなじ よそう だった！"],
    ]),
    T("And the result?", "それで、けっかは？", [
      ["The music plant was one centimeter taller.", "おんがくを きかせた しょくぶつが 1センチメートル たかかったよ。", "One centimeter taller!", "1センチ たかい！"],
      ["The result was a small difference. Only one centimeter.", "けっかは ちいさな ちがい。たった 1センチメートル。", "Only one centimeter!", "たった 1センチ！"],
    ]),
    T("So plants like music, right?", "じゃあ、しょくぶつは おんがくが すき なんだよね？", [
      ["We can't be sure yet. We need to try again.", "まだ たしかとは いえない。もう いちど ためす ひつようが あるね。", "You're right. Let's use more plants next time.", "そうだね。つぎは もっと たくさんの しょくぶつで やろう。"],
      ["Maybe. But we only used two plants.", "かもね。でも しょくぶつは 2つ だけ だったよ。", "Good point. Let's use more plants next time.", "いい ところに きづいたね。つぎは もっと たくさんの しょくぶつで やろう。"],
    ]),
  ], ["Honest scientists always try again!", "しょうじきな かがくしゃは いつも もう いちど ためすんだ！"]),

  L(689, "haru", [
    T("This is our last tour! Here's the water room. Remember the egg? What happened?", "これが さいごの けんがくだよ！ ここは みずの へや。たまごを おぼえてる？ どう なった？", [
      ["At first, it sank. Then it floated!", "さいしょは しずんだ。それから ういたよ！", "Yes! The result was surprising!", "そう！ けっかに びっくり したね！"],
      ["The egg floated in salt water!", "たまごが しおみずで ういたよ！", "Yes! What a surprise!", "そう！ びっくり したね！"],
    ]),
    T("And here's the kitchen corner. We heated ice in a pan. Do you remember?", "そして ここは キッチンコーナー。なべで こおりを あたためたね。おぼえてる？", [
      ["Yes! If you heat ice, it melts.", "うん！ こおりを あたためると、とける。", "Right! Then it turned into steam.", "そう！ それから ゆげに なったね。"],
      ["Yes! It melted into water.", "うん！ とけて みずに なったよ。", "Right! Then it turned into steam.", "そう！ それから ゆげに なったね。"],
    ]),
    T("Next is the storeroom. Look at this dusty box! What's the box made of?", "つぎは ざいりょうこ。この ほこりだらけの はこを みて！ はこは なにで できてる？", [
      ["It's made of wood!", "きで できてる！", "Yes! There's something inside.", "そう！ なかに なにか あるよ。"],
      ["Wood, I think! It's so dusty.", "き だと おもう！ すごく ほこりっぽい。", "Yes! There's something inside.", "そう！ なかに なにか あるよ。"],
    ]),
    T("Look! An old notebook! It says the seed needs a cold winter. What should we do?", "みて！ ふるい ノート！ たねには さむい ふゆが ひつようって かいて ある。どう しよう？", [
      ["Let's put the seed in the fridge!", "たねを れいぞうこに いれよう！", "Good idea! Seeds need cold, not ice!", "いい かんがえ！ たねに いるのは さむさ。こおりじゃ ないよ！"],
      ["Let's keep it somewhere cold.", "どこか さむい ところに おこう。", "Good idea! The fridge is perfect.", "いい かんがえ！ れいぞうこが ぴったり。"],
    ]),
    T("What do you predict?", "どう よそうする？", [
      ["I predict the Sleeping Seed will wake up.", "ねむる たねが めを さますと よそうするよ。", "I hope so!", "そう だと いいな！"],
      ["I think it will wake up in spring!", "はるに めを さますと おもう！", "Spring! I hope so!", "はる！ そう だと いいな！"],
    ]),
    T("It's our last day here. How do you feel?", "ここに いるのも きょうで さいご。どんな きもち？", [
      ["I'm a little sad. We learned a lot in the Green Laboratory.", "ちょっと さびしい。みどりの けんきゅうじょで たくさん まなんだね。", "Me too. It was a great place.", "ぼくも。すてきな ところ だったね。"],
      ["I'm happy! We learned a lot in the Green Laboratory.", "うれしい！ みどりの けんきゅうじょで たくさん まなんだね。", "Me too! So many experiments!", "ぼくも！ じっけんが いっぱい だったね！"],
    ]),
  ], ["Thank you, Dr. Moss! We'll miss this place!", "モスはかせ、ありがとう！ ここを はなれるのは さびしいな！"]),

  L(690, "riko", [
    T("The science fair is starting! You're the host. Please start the show!", "かがくフェアが はじまるよ！ きみが しかいしゃ。はじめて！", [
      ["Welcome to the Green Laboratory Science Fair!", "みどりの けんきゅうじょ かがくフェアへ ようこそ！", "Wow, everyone is clapping!", "わあ、みんな はくしゅ してる！"],
      ["Hello, everyone! Welcome to the Green Laboratory Science Fair!", "みなさん、こんにちは！ みどりの けんきゅうじょ かがくフェアへ ようこそ！", "Everyone is smiling!", "みんな にこにこ してる！"],
    ]),
    T("Now tell us about your team. What was your question?", "じゃあ、きみの チームの ことを おしえて。しつもんは なに だった？", [
      ["Our question was \"Why is the Sleeping Seed still sleeping?\"", "わたしたちの しつもんは「ねむる たねは どうして まだ ねて いるの？」でした。", "Everyone wants to know that!", "みんな それを しりたいよね！"],
      ["We wanted to know why the seed didn't wake up.", "たねが どうして めを さまさないのか しりたかったんです。", "A big mystery!", "おおきな なぞ！"],
    ]),
    T("What did you predict?", "どう よそうしたの？", [
      ["We predicted it needed a cold winter.", "さむい ふゆが ひつようだと よそうしました。", "Because of the old notebook!", "ふるい ノートの おかげ だね！"],
      ["We predicted it would wake up after two weeks in the fridge.", "れいぞうこに 2しゅうかん いれたら めを さますと よそうしました。", "The fridge! What a fun idea!", "れいぞうこ！ おもしろい アイデア！"],
    ]),
    T("So what did the seed need?", "それで、たねには なにが ひつよう だったの？", [
      ["The seed needed a cold winter, water and warm air.", "たねには さむい ふゆと、みずと、あたたかい くうきが ひつよう でした。", "So that's the secret!", "それが ひみつ だったんだね！"],
      ["It needed a cold winter. And water and warm air!", "さむい ふゆが ひつよう でした。それから みずと あたたかい くうきも！", "Three things! So that's the secret!", "3つ！ それが ひみつ だったんだね！"],
    ]),
    T("Look! The seed is opening! What can you see?", "みて！ たねが ひらいてる！ なにが みえる？", [
      ["There's a tiny green sprout! We found out something amazing!", "ちいさな みどりの めが でてる！ すごい ことが わかったね！", "Yes! It's awake at last!", "うん！ やっと めを さましたね！"],
      ["We found out something amazing! It's waking up!", "すごい ことが わかったね！ めを さましてる！", "Yes! It's awake at last!", "うん！ やっと めを さましたね！"],
    ]),
    T("Wait, there's something on the first leaf. What is it?", "まって、さいしょの はっぱに なにか ついてる。なにかな？", [
      ["It's a silver ticket!", "ぎんいろの きっぷだ！", "A silver ticket! It says Cloudtop Railway!", "ぎんいろの きっぷ！「くもの うえの てつどう」って かいて ある！"],
      ["It's a ticket! It says Cloudtop Railway.", "きっぷだ！「くもの うえの てつどう」って かいて ある。", "Cloudtop Railway! The station is on the roof!", "くもの うえの てつどう！ えきは けんきゅうじょの おくじょう だって！"],
    ]),
  ], ["This was the best science fair ever!", "さいこうの かがくフェア だったね！"]),
];
