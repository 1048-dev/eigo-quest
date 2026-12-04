/**
 * run20 A: ワールド31（L901〜930・ときの かいろう）の ロールプレイ台本。
 * 小5（4〜6 ターン）。ほとんど 5 ターン、ふりかえり・はっぴょうの L905・L910・L915・L920・L925・L929・L930 は 6 ターン。
 * 相手の セリフの あとに 子どもが こたえ、相手は その こたえに 反応する。
 * 日本語は ひらがな・カタカナ だけ（ワールド1〜22 と そろえる）。
 */
import { L, T, type LessonRolePlay } from "./helpers";

export const WORLD_31: LessonRolePlay[] = [
  L(901, "haru", [
    T("Tick, tock! Let's pretend I'm Old Tock, a big talking clock. Ask me something!", "チク、タク！ ぼくは オールド・トック、しゃべる おおきな とけいって ことに しよう。なにか きいて！", [
      ["Who are you?", "あなたは だれ？", "I'm Old Tock, the keeper of the corridor!", "ぼくは オールド・トック。この かいろうの ばんにん だよ！"],
      ["Wow, a talking clock! Who are you?", "わあ、しゃべる とけい！ あなたは だれ？", "Ha ha! I'm Old Tock. I keep this long corridor safe.", "あはは！ ぼくは オールド・トック。この ながい かいろうを まもって いるんだ。"],
    ]),
    T("Look down the corridor. There are so many doors! What do you think they are?", "かいろうの おくを みて。とびらが たくさん あるよ！ なんだと おもう？", [
      ["Each door opens to a different time.", "どの とびらも ちがう じだいに つながって いるんだね。", "That's right! One goes to an old road, and one goes to a castle.", "そのとおり！ むかしの みちに つながる とびらも、おしろに つながる とびらも あるよ。"],
      ["I think they're magic doors! Each door opens to a different time.", "まほうの とびら だと おもう！ どの とびらも ちがう じだいに つながって いるんだね。", "Yes, they're magic! You can visit the past.", "うん、まほうの とびら だよ！ むかしに いけるんだ。"],
    ]),
    T("Oh, visitors are coming in. Can you help me welcome them?", "あっ、おきゃくさんが はいって きた。いっしょに おむかえ して くれる？", [
      ["Sure! Welcome to the Corridor of Time!", "いいよ！ ときの かいろうへ ようこそ！", "Wonderful! Look, they're waving at you!", "すばらしい！ みて、きみに てを ふってるよ！"],
      ["OK! Hello, everyone! Welcome to the Corridor of Time!", "うん！ みなさん、こんにちは！ ときの かいろうへ ようこそ！", "What a big voice! They all heard you!", "おおきな こえ！ みんなに きこえたよ！"],
    ]),
    T("So, which door do you want to open first?", "じゃあ、どの とびらを さいしょに あけたい？", [
      ["The castle door! I want to see a real castle.", "おしろの とびら！ ほんものの おしろが みたいな。", "A castle! You can see big stone walls there.", "おしろ！ そこでは おおきな いしがきが みられるよ。"],
      ["The toy door! I want to play with old toys.", "おもちゃの とびら！ むかしの おもちゃで あそびたいな。", "Old toys! Spinning tops and kites are waiting!", "むかしの おもちゃ！ こまや たこが まってるよ！"],
      ["I want to open the door to 〇〇.", "〇〇 の とびらを あけたいな。", "Good choice! Let's find that door.", "いいね！ その とびらを さがそう。"],
    ]),
    T("Before we go, let's switch! You're Old Tock now, and I'm a visitor. Who are you?", "いく まえに、こうたい しよう！ こんどは きみが オールド・トックで、ぼくが おきゃくさん。あなたは だれ？", [
      ["I'm Old Tock, the keeper of the corridor.", "わたしは オールド・トック。この かいろうの ばんにん です。", "Ha ha! You sound just like a clock!", "あはは！ ほんとうに とけい みたいな こえ！"],
      ["Tick, tock! I'm Old Tock, the keeper of the corridor.", "チク、タク！ わたしは オールド・トック。この かいろうの ばんにん です。", "Ha ha! You tick very well!", "あはは！ チクタクが とても じょうず！"],
    ]),
  ], ["That was fun! Now let's open the first door together!", "たのしかった！ さあ、いっしょに さいしょの とびらを あけよう！"]),

  L(902, "riko", [
    T("Let's pretend I'm a traveler from long ago. I have a walking stick. Ask me about my trip!", "わたしは むかしの たびびとって ことに しよう。つえを もって いるよ。わたしの たびの こと、きいて みて！", [
      ["Hello! How do you travel?", "こんにちは！ どうやって たびを するの？", "I walk everywhere with my walking stick.", "この つえを もって、どこへでも あるいて いくの。"],
      ["Hello! Where are you going?", "こんにちは！ どこへ いくの？", "To a faraway town by the sea. I'm walking there.", "うみの そばの とおい まちだよ。そこまで あるいて いくの。"],
    ]),
    T("Oh, look! A horse is coming down the road. Ask me about it!", "あっ、みて！ うまが みちを やって くるよ。うまの こと、きいて みて！", [
      ["Did people ride horses?", "むかしの ひとは うまに のったの？", "Only some people. Most people walked, like me.", "ほんの いちぶの ひと だけ。ほとんどの ひとは わたしみたいに あるいたの。"],
      ["Wow, a horse! Did people ride horses?", "わあ、うま！ むかしの ひとは うまに のったの？", "Only some people did. Horses cost a lot of money.", "のった ひとは いちぶ だけ。うまは とても おかねが かかったの。"],
    ]),
    T("My last trip to a faraway town was very long. How long did it take, do you think?", "この まえの とおい まちへの たびは とても ながかったの。どのくらい かかったと おもう？", [
      ["It took many days to get there.", "そこへ いくのに なんにちも かかったんだね。", "That's right! Ten days on foot!", "そのとおり！ あるいて 10にち！"],
      ["I think it took many days to get there.", "そこへ いくのに なんにちも かかったと おもう。", "You're right! My legs were so tired!", "あたり！ あしが すごく つかれたよ！"],
    ]),
    T("Now let's switch! I'm a kid from your time. Did people ride horses long ago?", "こんどは こうたい！ わたしは きみの じだいの こども。むかしの ひとは うまに のったの？", [
      ["Some people did, but most people walked.", "のった ひとも いたけど、ほとんどの ひとは あるいたよ。", "Most people walked? That's a lot of walking!", "ほとんどの ひとが あるいたの？ すごく たくさん あるいたんだね！"],
      ["Some people did, but most people walked. Horses were expensive.", "のった ひとも いたけど、ほとんどの ひとは あるいたよ。うまは たかかったの。", "Expensive? Then I would walk, too!", "たかかったの？ それなら わたしも あるくな！"],
    ]),
    T("So, what did people do long ago? Tell me in one sentence!", "じゃあ、むかしの ひとは なにを して いたの？ 1つの ぶんで おしえて！", [
      ["People used to walk to faraway towns.", "むかしの ひとは とおくの まちまで あるいて いたんだよ。", "Wow! And they saw mountains and rivers every day.", "わあ！ それに まいにち やまや かわを みて いたんだね。"],
      ["People used to walk to faraway towns. It was slow!", "むかしの ひとは とおくの まちまで あるいて いたんだよ。ゆっくり だったの！", "Slow, but they saw beautiful rivers on the way!", "ゆっくり だけど、とちゅうで きれいな かわを みられたね！"],
      ["People used to 〇〇.", "むかしの ひとは 〇〇 して いたんだよ。", "Interesting! Life was so different then.", "おもしろい！ むかしの くらしは ぜんぜん ちがったんだね。"],
    ]),
  ], ["Walking was slow, but it had good points, too!", "あるくのは ゆっくり だったけど、いい ところも あったんだね！"]),

  L(903, "kiko", [
    T("Let's pretend I'm Hana, a girl from long ago. This is my house. I'm writing a letter to my grandma. Do you write letters, too?", "わたしは むかしの おんなのこ、ハナって ことに しよう。ここが わたしの いえ。いま、おばあちゃんに てがみを かいて いるよ。きみも てがみを かく？", [
      ["No, not often. I usually send messages.", "ううん、あまり かかない。たいてい メッセージを おくるよ。", "Messages? I don't know that word!", "メッセージ？ その ことば、しらない！"],
      ["Yes, sometimes! I write to my grandma, too.", "うん、ときどき！ わたしも おばあちゃんに かくよ。", "Really? We're the same!", "ほんと？ わたしたち おなじだね！"],
    ]),
    T("In your time, how do you talk to faraway friends?", "きみの じだいでは、とおくの ともだちと どうやって はなすの？", [
      ["I send messages on my phone.", "でんわで メッセージを おくるよ。", "A phone? What's that? It sounds like magic!", "でんわ？ それ なあに？ まほう みたい！"],
      ["I call them on the phone. I can hear their voices!", "でんわを かけるよ。ともだちの こえが きこえるんだ！", "Hear their voices from far away? Amazing!", "とおくから こえが きこえるの？ すごい！"],
    ]),
    T("My last letter to Grandma was so slow. Guess how long it took!", "この まえの おばあちゃんへの てがみは すごく おそかったの。どのくらい かかったか あてて みて！", [
      ["It took a week for a letter to arrive, right?", "てがみが とどくのに 1しゅうかん かかったんでしょ？", "Yes! A whole week! I waited every day.", "そう！ まるまる 1しゅうかん！ まいにち まって いたよ。"],
      ["I think it took a week for a letter to arrive.", "てがみが とどくのに 1しゅうかん かかったと おもう。", "That's right! Seven long days!", "そのとおり！ ながい ながい なのかかん！"],
    ]),
    T("Now ask me something about my time!", "こんどは わたしの じだいの こと、なにか きいて！", [
      ["How did people talk to faraway friends?", "むかしの ひとは とおくの ともだちと どうやって はなしたの？", "We write letters! The mail carrier brings them.", "てがみを かくの！ ゆうびんやさんが とどけて くれるよ。"],
      ["Why do you use candles?", "どうして ろうそくを つかうの？", "Because there are no electric lights here. Candles help me see at night.", "ここには でんきの あかりが ないから。ろうそくが あれば よるも みえるの。"],
    ]),
    T("When you go home, what will you tell your class about my time?", "きみが かえったら、クラスの みんなに わたしの じだいの こと、なんて はなす？", [
      ["There were no phones, so people wrote letters.", "でんわが なかったから、みんな てがみを かいて いたって はなすよ。", "That's right! And I love writing them.", "そのとおり！ それに わたしは てがみを かくのが だいすき。"],
      ["People had no phones. They wrote letters. It took a week for a letter to arrive.", "でんわが なかったの。みんな てがみを かいたの。てがみが とどくのに 1しゅうかん かかったって。", "Yes! But waiting for a letter is exciting, too.", "うん！ でも てがみを まつのも わくわく するんだよ。"],
    ]),
  ], ["Please write me a letter someday!", "いつか わたしに てがみを かいてね！"]),

  L(904, "birimo", [
    T("Let's pretend I'm Old Tock. Tick, tock! Welcome to my toy room from long ago! What do you see?", "ぼくは オールド・トックって ことに しよう。チク、タク！ むかしの おもちゃの へやへ ようこそ！ なにが みえる？", [
      ["I see a spinning top! It's made of wood.", "こまが みえる！ きで できてるね。", "Yes! Children loved it. Round and round!", "そう！ こどもたちは こまが だいすき だったんだ。くるくる くるくる！"],
      ["There are no video games here!", "ここには テレビゲームが ないね！", "That's right! There were no video games long ago.", "そのとおり！ むかしは テレビゲームが なかったんだ。"],
    ]),
    T("So, what did children play with long ago? Can you guess?", "じゃあ、むかしの こどもは なんで あそんで いたと おもう？ あてられる？", [
      ["Yes! Children used to play with wooden toys.", "うん！ こどもたちは きの おもちゃで あそんで いたんだよ。", "Right! Wooden tops and wooden dolls!", "あたり！ きの こまや きの にんぎょう！"],
      ["Sure! Children used to play with wooden toys, like tops.", "いいよ！ こどもたちは こま みたいな きの おもちゃで あそんで いたんだよ。", "Right! Tops were very popular.", "あたり！ こまは とても にんきが あったんだ。"],
    ]),
    T("Here's a fun fact. Many kids didn't buy their toys. Guess what they did!", "おもしろい はなしが あるよ。おもちゃを かわない こどもが たくさん いたんだ。どう したと おもう？", [
      ["They used to make their own toys.", "じぶんで おもちゃを つくって いたんだね。", "Yes! They made kites from paper and sticks.", "そう！ かみと ぼうで たこを つくったんだ。"],
      ["I think they used to make their own toys!", "じぶんで おもちゃを つくって いたんだと おもう！", "Good guess! They made kites and dolls by hand.", "いい よそう！ たこや にんぎょうを てで つくったんだ。"],
    ]),
    T("I love toys, old and new. Now ask me a question!", "ぼくは むかしの おもちゃも いまの おもちゃも だいすき。こんどは ぼくに しつもん して！", [
      ["Which do you like better, old toys or new toys?", "むかしの おもちゃと いまの おもちゃ、どっちが すき？", "Old toys! My top spins round and round, just like my clock hands!", "むかしの おもちゃ！ ぼくの はりみたいに、こまが くるくる まわるから！"],
      ["Which is more fun, a top or a kite?", "こまと たこ、どっちが たのしい？", "A kite! It flies high in the sky!", "たこ！ そらたかく とぶからね！"],
    ]),
    T("Now it's your turn. Which do you like better, old toys or new toys?", "こんどは きみの ばん。むかしの おもちゃと いまの おもちゃ、どっちが すき？", [
      ["I like both! Kites are fun outside, and games are fun on rainy days.", "どっちも すき！ たこは そとで たのしいし、ゲームは あめの ひに たのしいから。", "Good answer! Every toy has its own time to play.", "いい こたえ！ どの おもちゃにも あそぶのに ぴったりの ときが あるね。"],
      ["I like old toys better because I can make them myself.", "むかしの おもちゃの ほうが すき。じぶんで つくれるから。", "Making toys is so much fun!", "おもちゃを つくるのって すごく たのしいよね！"],
      ["I like new toys better because 〇〇.", "いまの おもちゃの ほうが すき。〇〇 だから。", "I see! New toys are fun, too.", "なるほど！ いまの おもちゃも たのしいね。"],
    ]),
  ], ["Let's make a paper kite together!", "いっしょに かみの たこを つくろう！"]),

  L(905, "haru", [
    T("Let's pretend I'm Old Tock. Tick, tock! Welcome to your Then and Now presentation! Are you ready?", "ぼくは オールド・トックって ことに しよう。チク、タク！「むかしと いま」の はっぴょうへ ようこそ！ じゅんびは いい？", [
      ["Yes! I'm ready!", "うん！ じゅんび できたよ！", "Wonderful! I'm all ears.", "すばらしい！ しっかり きくよ。"],
      ["Yes! Let's start!", "うん！ はじめよう！", "OK! Go ahead.", "よし！ どうぞ。"],
    ]),
    T("First, tell me about travel. How did people travel then, and how do they travel now?", "まず、たびの ことを おしえて。むかしは どうやって たびを して、いまは どうやって たびを するの？", [
      ["People used to walk to faraway towns, but now they take trains.", "むかしの ひとは とおくの まちまで あるいて いたけど、いまは でんしゃに のるよ。", "Trains! They're so much faster.", "でんしゃ！ ずっと はやいね。"],
      ["People used to walk, but now they ride in cars.", "むかしの ひとは あるいて いたけど、いまは くるまに のるよ。", "Cars! You can go far in one day.", "くるま！ 1にちで とおくまで いけるね。"],
    ]),
    T("And how about letters?", "じゃあ、てがみは どう？", [
      ["People used to write letters, but now they send messages.", "むかしの ひとは てがみを かいて いたけど、いまは メッセージを おくるよ。", "That's a big change!", "それは おおきな ちがいだね！"],
      ["People used to write letters, but now they send messages. It's much faster!", "むかしの ひとは てがみを かいて いたけど、いまは メッセージを おくるよ。ずっと はやいの！", "Faster? How fast?", "はやいの？ どのくらい？"],
    ]),
    T("I'm an old clock. I don't know about messages. Tell me more!", "ぼくは ふるい とけい だから、メッセージの ことは しらないんだ。もっと おしえて！", [
      ["What's different? Now, we can send a message in one second.", "なにが ちがうか？ いまは 1びょうで メッセージを おくれるんだよ。", "One second? My pendulum swings slower than that!", "1びょう？ ぼくの ふりこより はやいよ！"],
      ["Now, we can send a message in one second.", "いまは 1びょうで メッセージを おくれるんだよ。", "One second? Wow! Letters took a week!", "1びょう？ わあ！ てがみは 1しゅうかん かかったのに！"],
    ]),
    T("But people long ago talked face to face more. What do you think?", "でも むかしの ひとは、かおを あわせて はなす ことが もっと おおかったよ。きみは どう おもう？", [
      ["Both have good points.", "どっちにも いい ところが あるね。", "I agree! Old and new are both special.", "ぼくも そう おもう！ むかしも いまも どっちも すてき。"],
      ["I like fast messages, but face to face is nice, too. Both have good points.", "はやい メッセージも すきだけど、かおを あわせるのも いいね。どっちにも いい ところが あるよ。", "That's a perfect way to say it!", "それは ぴったりの いいかた だね！"],
      ["I think 〇〇.", "〇〇 だと おもう。", "Thank you for sharing your idea!", "かんがえを おしえて くれて ありがとう！"],
    ]),
    T("What a wonderful presentation! How do you want to end it?", "すてきな はっぴょう だったね！ さいごは どう しめくくる？", [
      ["Thank you for listening!", "きいて くれて ありがとう！", "Tick, tock! Look! The Time Map is glowing!", "チク、タク！ みて！ ときの ちずが ひかってる！"],
      ["Thank you! Any questions?", "ありがとう！ しつもんは ありますか？", "No questions, just a big clap! Look, the Time Map is glowing!", "しつもんは なくて、おおきな はくしゅ！ みて、ときの ちずが ひかってる！"],
    ]),
  ], ["Click! The first golden gear is in the map!", "カチッ！ 1つめの きんいろの ギアが ちずに はまったよ！"]),

  L(906, "riko", [
    T("Let's pretend I'm the castle guide. Welcome to the castle! Ask me a question!", "わたしは おしろの ガイドって ことに しよう。おしろへ ようこそ！ なにか しつもん して！", [
      ["When was it built?", "いつ たてられたの？", "It was built in 1600. Look, it says so on the sign!", "1600ねんに たてられたの。みて、かんばんに かいて あるよ！"],
      ["Wow, it's so big! When was it built?", "わあ、すごく おおきい！ いつ たてられたの？", "In 1600! That's about 400 years ago.", "1600ねん！ やく 400ねん まえだよ。"],
    ]),
    T("Look at the walls. What do you think they were made of?", "かべを みて。なにで できて いると おもう？", [
      ["The walls were made of big stones.", "かべは おおきな いしで できて いたんだね。", "Right! And they're still strong today.", "あたり！ いまでも じょうぶ なんだよ。"],
      ["I think the walls were made of big stones.", "かべは おおきな いしで できて いたと おもう。", "Yes! Some stones are bigger than a car!", "そう！ くるまより おおきい いしも あるよ！"],
    ]),
    T("Hundreds of workers carried those stones. How do you think they felt?", "なんびゃくにんもの ひとが その いしを はこんだの。どんな きもち だったと おもう？", [
      ["I think they felt tired because the stones were heavy.", "いしが おもかったから、つかれたと おもう。", "Yes! But they worked as a team.", "そうだね！ でも みんなで ちからを あわせたの。"],
      ["I think they felt proud because the castle is beautiful.", "おしろが きれい だから、ほこらしかったと おもう。", "Me too! It's amazing teamwork.", "わたしも そう おもう！ すごい チームワーク だね。"],
    ]),
    T("Now let's switch! You're the guide, and I'm a visitor. When was it built?", "こんどは こうたい！ きみが ガイドで、わたしが おきゃくさん。いつ たてられたの？", [
      ["It was built in 1600.", "1600ねんに たてられました。", "1600? That's so long ago!", "1600ねん？ すごく むかしだね！"],
      ["It was built in 1600. It says so on the sign.", "1600ねんに たてられました。かんばんに かいて ありますよ。", "Oh, I see the sign now!", "あっ、かんばんが みえた！"],
    ]),
    T("My little brother wants to know, too. Can you tell him in one sentence?", "おとうとも しりたいって。1つの ぶんで おしえて あげて くれる？", [
      ["Sure! This castle was built about 400 years ago.", "いいよ！ この おしろは やく 400ねん まえに たてられたんだよ。", "Wow, 400 years! He's so surprised!", "わあ、400ねん！ おとうと、すごく びっくり してる！"],
      ["OK! This castle was built about 400 years ago, and it's still strong!", "うん！ この おしろは やく 400ねん まえに たてられて、いまでも じょうぶ なんだよ！", "Still strong after 400 years! Amazing!", "400ねん たっても じょうぶ！ すごい！"],
    ]),
  ], ["Thank you for the great tour!", "すてきな あんないを ありがとう！"]),

  L(907, "kiko", [
    T("Let's pretend I'm the guide of the Invention Room. Look at this light bulb! Ask me about it!", "わたしは はつめいの へやの ガイドって ことに しよう。この でんきゅうを みて！ でんきゅうの こと、きいて みて！", [
      ["Who was it invented by?", "それは だれが はつめい したの？", "Good question! Many people worked on it.", "いい しつもん！ たくさんの ひとが とりくんだの。"],
      ["Wow, so bright! Who was it invented by?", "わあ、すごく あかるい！ それは だれが はつめい したの？", "Good question! It wasn't just one person.", "いい しつもん！ ひとりじゃ なかったの。"],
    ]),
    T("Read this card. What does it say about the light bulb?", "この カードを よんで。でんきゅうに ついて なんて かいて ある？", [
      ["The light bulb was improved by many inventors.", "でんきゅうは たくさんの はつめいかが もっと よく したんだって。", "That's right! Lots of people made it better.", "そのとおり！ たくさんの ひとが もっと よく したの。"],
      ["It says the light bulb was improved by many inventors.", "でんきゅうは たくさんの はつめいかが もっと よく したって かいて あるよ。", "Yes! They worked on it for many years.", "そう！ なんねんも かけて とりくんだの。"],
    ]),
    T("Now I'll ask you. Look at this old phone. Who was it invented by?", "こんどは わたしが きくね。この ふるい でんわを みて。だれが はつめい したの？", [
      ["I'm not sure. Let's read the card.", "よく わからない。カードを よもう。", "Good idea! Reading is the best way to learn.", "いい かんがえ！ よむのが いちばん いい まなびかた だね。"],
      ["I think it was Alexander Graham Bell!", "アレクサンダー・グラハム・ベル だと おもう！", "Maybe! Let's check.", "そうかも！ たしかめよう。"],
    ]),
    T("Here's the card. Can you read it out loud?", "これが カードだよ。こえに だして よんで くれる？", [
      ["Sure! The telephone was invented by Alexander Graham Bell.", "いいよ！ でんわは アレクサンダー・グラハム・ベルに よって はつめい されました。", "Ring, ring! That's right!", "リン、リン！ そのとおり！"],
      ["OK! The telephone was invented by Alexander Graham Bell in 1876.", "うん！ でんわは 1876ねんに アレクサンダー・グラハム・ベルに よって はつめい されました。", "1876! That's about 150 years ago!", "1876ねん！ やく 150ねん まえだね！"],
    ]),
    T("And look! The first airplane flight was only twelve seconds long. What do you think?", "それに みて！ さいしょの ひこうきの ひこうは たった 12びょう だったの。どう おもう？", [
      ["Only twelve seconds? That's so short!", "たった 12びょう？ すごく みじかいね！", "Short, but very important!", "みじかいけど、とても だいじ なの！"],
      ["Wow! The inventors never stopped trying.", "わあ！ はつめいかたちは あきらめずに ためしつづけたんだね。", "Yes! They tried again and again.", "そう！ なんども なんども ためしたの。"],
      ["I think 〇〇.", "〇〇 だと おもう。", "That's an interesting idea!", "おもしろい かんがえ だね！"],
    ]),
  ], ["Inventors never stopped trying. Let's be like them!", "はつめいかは あきらめずに ためしつづけたの。わたしたちも そう なろう！"]),

  L(908, "birimo", [
    T("Let's pretend I'm a diver. Blub, blub! Look at this old ship! Tell me about it!", "ぼくは ダイバーって ことに しよう。ブクブク！ この ふるい ふねを みて！ ふねの こと、おしえて！", [
      ["This old ship was found under the sea.", "この ふるい ふねは うみの そこで みつかったんだね。", "Yes! Deep, deep under the sea!", "そう！ ふかい ふかい うみの そこで！"],
      ["It's so old! Part of it is missing!", "すごく ふるい！ いちぶが なくなってる！", "Yes! It was under the sea for a long time.", "そう！ ながい あいだ うみの そこに あったんだ。"],
    ]),
    T("Ask me when it was found!", "いつ みつかったか、きいて みて！", [
      ["When was it found?", "いつ みつかったの？", "In the 1990s! My diving team found it.", "1990ねんだい！ ぼくの ダイバーの チームが みつけたんだ。"],
      ["When was this ship found?", "この ふねは いつ みつかったの？", "In the 1990s! Divers like me found it.", "1990ねんだい！ ぼくみたいな ダイバーが みつけたんだ。"],
    ]),
    T("Now you tell the visitors! Who found it, and when?", "こんどは きみが おきゃくさんに おしえて！ だれが、いつ みつけたの？", [
      ["It was found by divers in the 1990s.", "1990ねんだいに ダイバーに よって みつけられました。", "That's right! Divers like me!", "そのとおり！ ぼくみたいな ダイバー！"],
      ["It was found by divers in the 1990s. That's about 30 years ago.", "1990ねんだいに ダイバーに よって みつけられました。やく 30ねん まえです。", "Yes! Time goes by so fast!", "そう！ ときが たつのは はやいね！"],
    ]),
    T("We found some things inside the ship, too. Guess what!", "ふねの なかで いろいろな ものも みつけたんだ。なんだと おもう？", [
      ["What was found inside?", "なかで なにが みつかったの？", "Plates and an old compass! Blub, blub!", "おさらと ふるい コンパス！ ブクブク！"],
      ["Treasure? What was found inside?", "たから？ なかで なにが みつかったの？", "No treasure, ha ha! But we found plates and a compass.", "たからは なかったよ、あはは！ でも おさらと コンパスを みつけたんだ。"],
    ]),
    T("Can you tell the visitors what we found?", "なにが みつかったか、おきゃくさんに おしえて くれる？", [
      ["Sure! Plates and an old compass were found.", "いいよ！ おさらと ふるい コンパスが みつかりました。", "Perfect! You're a great helper.", "ばっちり！ きみは すごい おてつだいさん だね。"],
      ["Yes! Plates and an old compass were found inside the ship.", "うん！ ふねの なかで おさらと ふるい コンパスが みつかりました。", "Everyone is looking at the compass now!", "みんな コンパスを みてるよ！"],
    ]),
  ], ["Blub, blub! Let's go see the compass up close!", "ブクブク！ コンパスを ちかくで みに いこう！"]),

  L(909, "haru", [
    T("Let's pretend I'm the museum guide. Welcome! Look at this clay pot. Ask me about it!", "ぼくは はくぶつかんの ガイドって ことに しよう。ようこそ！ この どきを みて。どきの こと、きいて みて！", [
      ["Who was it made by?", "だれが つくったの？", "By people who lived here long ago. They used their hands.", "むかし ここに すんで いた ひとたちだよ。てで つくったんだ。"],
      ["It's beautiful! Who was it made by?", "きれい！ だれが つくったの？", "Thank you for asking! People who lived here long ago made it.", "きいて くれて ありがとう！ むかし ここに すんで いた ひとたちが つくったんだ。"],
    ]),
    T("Look at the patterns. They look like ropes! Ask me another question!", "もようを みて。ロープ みたいでしょ！ もう 1つ しつもん して！", [
      ["How old is it?", "どのくらい むかしの もの？", "It's very old. About 5,000 years!", "すごく ふるいよ。やく 5000ねん！"],
      ["Rope patterns! How old is it?", "ロープの もよう！ どのくらい むかしの もの？", "About 5,000 years! That's so old!", "やく 5000ねん！ すごく ふるいよね！"],
    ]),
    T("Now let's switch! You're the guide, and I'm a visitor. Who was it made by?", "こんどは こうたい！ きみが ガイドで、ぼくが おきゃくさん。だれが つくったの？", [
      ["It was made by people who lived here long ago.", "むかし ここに すんで いた ひとたちが つくりました。", "Long ago? Wow!", "むかし？ わあ！"],
      ["It was made by people who lived here long ago, with no machines.", "むかし ここに すんで いた ひとたちが、きかいを つかわずに つくりました。", "No machines? They were so clever!", "きかいなしで？ すごく かしこいね！"],
    ]),
    T("And how old is it?", "それで、どのくらい むかしの もの？", [
      ["It's about 5,000 years old.", "やく 5000ねん まえの ものです。", "5,000 years? That's older than my great-great-grandpa!", "5000ねん？ ぼくの ひいひいおじいちゃん より むかしだ！"],
      ["It's about 5,000 years old. That's really old!", "やく 5000ねん まえの ものです。すごく ふるいでしょ！", "Really old! I can't believe it!", "すごく ふるい！ しんじられない！"],
    ]),
    T("Can you say it all in one sentence for the sign?", "かんばんに かく ために、1つの ぶんで いえる？", [
      ["Sure! This pot was made by people long ago.", "いいよ！ この どきは むかしの ひとたちが つくったものです。", "Perfect! I'll write that on the sign.", "ばっちり！ それを かんばんに かくね。"],
      ["Yes! This pot was made by people long ago, with clay and fire.", "うん！ この どきは むかしの ひとたちが ねんどと ひで つくったものです。", "Clay and fire! What a nice sign!", "ねんどと ひ！ すてきな かんばん！"],
    ]),
  ], ["They used their hands, clay, and fire. They were so clever!", "てと ねんどと ひを つかったんだね。すごく かしこかったんだ！"]),

  L(910, "riko", [
    T("Let's pretend I'm a visitor, and you're the guide. Hello! Is this the History Museum?", "わたしは おきゃくさんで、きみは ガイドって ことに しよう。こんにちは！ ここは れきし はくぶつかん ですか？", [
      ["Yes! Welcome to the History Museum. Please follow me.", "はい！ れきし はくぶつかんへ ようこそ。ついて きて ください。", "OK! I'm right behind you.", "はい！ すぐ うしろに いますよ。"],
      ["Yes! Hello! Welcome to the History Museum. Please follow me.", "はい！ こんにちは！ れきし はくぶつかんへ ようこそ。ついて きて ください。", "Hello! What a big museum!", "こんにちは！ おおきな はくぶつかん！"],
    ]),
    T("Oh, look at this old pot! Tell me about it!", "あっ、この ふるい つぼを みて！ おしえて ください！", [
      ["This was used for cooking about 5,000 years ago.", "これは やく 5000ねん まえに りょうりに つかわれて いました。", "Cooking! I can imagine a warm soup in it.", "りょうり！ あたたかい スープが はいって いる ところが うかぶよ。"],
      ["It's a clay pot. This was used for cooking about 5,000 years ago.", "どきです。これは やく 5000ねん まえに りょうりに つかわれて いました。", "5,000 years! That's so old!", "5000ねん！ すごく むかしだね！"],
    ]),
    T("That's so interesting. Now ask me something, like a real guide!", "すごく おもしろい。こんどは ほんものの ガイド みたいに、わたしに なにか きいて！", [
      ["Do you have any questions?", "なにか しつもんは ありますか？", "Yes, I do! I have one.", "はい、あります！ 1つ あるの。"],
      ["Do you have any questions? Please ask me anything!", "なにか しつもんは ありますか？ なんでも きいて ください！", "Yes! I have a question.", "はい！ しつもんが あります。"],
    ]),
    T("When was the pot found?", "その つぼは いつ みつかったの？", [
      ["It was found near a river in the 20th century.", "20せいきに かわの ちかくで みつかりました。", "Near a river! Interesting.", "かわの ちかく！ おもしろいね。"],
      ["It was found near a river about 100 years ago.", "やく 100ねん まえに かわの ちかくで みつかりました。", "About 100 years ago? Not so long ago!", "やく 100ねん まえ？ そんなに むかしじゃ ないね！"],
    ]),
    T("And what's this big picture? Is it a castle?", "それに、この おおきな えは なに？ おしろ？", [
      ["Yes! This castle was built in 1600.", "はい！ この おしろは 1600ねんに たてられました。", "1600! It looks so strong.", "1600ねん！ すごく じょうぶ そう。"],
      ["Yes, it is. Please come this way!", "はい、そうです。こちらへ どうぞ！", "OK! I'm coming!", "はい！ いま いきます！"],
    ]),
    T("Now let's switch! I'm the guide. This is the old pot. Do you have any questions?", "こんどは こうたい！ わたしが ガイド。これは ふるい つぼです。なにか しつもんは ありますか？", [
      ["Yes! When was it found?", "はい！ それは いつ みつかったんですか？", "It was found near a river. You're a good listener!", "かわの ちかくで みつかりました。よく きいて いたね！"],
      ["Yes! When was this castle built?", "はい！ この おしろは いつ たてられたんですか？", "It was built in 1600. You have a good memory!", "1600ねんに たてられました。よく おぼえて いるね！"],
    ]),
  ], ["Listen! Old Tock is chiming. The second golden gear is in the map!", "きいて！ オールド・トックが なってる。2つめの きんいろの ギアが ちずに はまったよ！"]),

  L(911, "kiko", [
    T("Let's pretend I'm Old Tock. Tick, tock! Look at this giant picture book! Who is the girl with the telescope?", "わたしは オールド・トックって ことに しよう。チク、タク！ この おおきな えほんを みて！ ぼうえんきょうを もった おんなのこは だれ？", [
      ["She's Stella Moss, an astronomer.", "てんもんがくしゃの ステラ・モス だよ。", "That's right! She loved the stars.", "そのとおり！ ほしが だいすき だったの。"],
      ["I don't know. Let's read the book!", "わからない。えほんを よもう！", "Good idea! It says she's Stella Moss, an astronomer.", "いい かんがえ！ てんもんがくしゃの ステラ・モス だって かいて あるよ。"],
    ]),
    T("This book tells the story of her whole life. Do you know what this kind of book is called?", "この ほんは ステラの いっしょうの おはなしなの。こういう ほんを なんて いうか しってる？", [
      ["Yes! A biography. A biography is the story of a person's life.", "うん！ でんき だよ。でんきは ひとの いっしょうの おはなし なんだ。", "That's right! You know a lot.", "そのとおり！ よく しってるね。"],
      ["I think so! A biography is the story of a person's life.", "しってると おもう！ でんきは ひとの いっしょうの おはなし だよね。", "Yes! Stella's story is made up, but it feels real.", "うん！ ステラの おはなしは つくりばなし だけど、ほんとうの こと みたい。"],
    ]),
    T("Ask me a question about Stella!", "ステラの こと、しつもん して！", [
      ["Where was she born?", "ステラは どこで うまれたの？", "Good question! Turn the page and look.", "いい しつもん！ ページを めくって みて。"],
      ["When was she born?", "ステラは いつ うまれたの？", "The book doesn't say! But look at the next page.", "ほんには かいて ないの！ でも つぎの ページを みて。"],
    ]),
    T("Look at this page. Where was she born?", "この ページを みて。ステラは どこで うまれたの？", [
      ["She was born in a small village.", "ちいさな むらで うまれたんだよ。", "Yes! A small village with lots of sheep.", "そう！ ひつじが たくさん いる ちいさな むら。"],
      ["She was born near the mountains.", "やまの ちかくで うまれたんだよ。", "Yes! Her village was near the mountains.", "そう！ ステラの むらは やまの ちかくに あったの。"],
    ]),
    T("There were no city lights there. What do you think she saw at night?", "そこには まちの あかりが なかったの。よるに なにが みえたと おもう？", [
      ["So many stars! The sky was full of them.", "ほしが すごく たくさん！ そらが ほしで いっぱい だったんだね。", "Yes! Like a big sparkly blanket.", "そう！ キラキラの おおきな もうふ みたいに。"],
      ["I think she saw the moon and many stars.", "つきと たくさんの ほしが みえたと おもう。", "Yes! The moon was so bright there.", "そう！ そこでは つきが とても あかるかったの。"],
      ["I think she saw 〇〇.", "〇〇 が みえたと おもう。", "Maybe! The night sky was so beautiful.", "そうかも！ よぞらは とても きれい だったの。"],
    ]),
  ], ["Tick, tock! Let's read the next page together!", "チク、タク！ いっしょに つぎの ページを よもう！"]),

  L(912, "birimo", [
    T("Let's pretend I'm Old Tock. Tick, tock! Look, Stella is on the roof. What is she holding?", "ぼくは オールド・トックって ことに しよう。チク、タク！ みて、ステラが やねの うえに いるよ。なにを もってる？", [
      ["It's a telescope!", "ぼうえんきょう だよ！", "Yes! A little paper telescope.", "そう！ ちいさな かみの ぼうえんきょう。"],
      ["I think it's a telescope.", "ぼうえんきょう だと おもう。", "Good eyes! It's a paper telescope.", "よく みてるね！ かみの ぼうえんきょう だよ。"],
    ]),
    T("Tell me about her. What did she love when she was ten?", "ステラの こと おしえて。10さいの とき、なにが だいすき だったの？", [
      ["When she was ten, she loved looking at stars.", "10さいの とき、ステラは ほしを みるのが だいすき だったの。", "Stars! What a beautiful hobby!", "ほし！ すてきな しゅみ だね！"],
      ["When she was ten, she loved looking at stars every night.", "10さいの とき、ステラは まいばん ほしを みるのが だいすき だったの。", "Every night? She never got tired!", "まいばん？ ぜんぜん あきなかったんだね！"],
    ]),
    T("Ask me a question about Stella!", "ステラの こと、しつもん して！", [
      ["What did she do when she was ten?", "10さいの とき、ステラは なにを したの？", "She did something amazing! Turn the page.", "すごい ことを したんだ！ ページを めくって。"],
      ["Did she buy the telescope?", "ステラは ぼうえんきょうを かったの？", "No, she didn't! Turn the page and see.", "ううん、かわなかったんだ！ ページを めくって みて。"],
    ]),
    T("Look at this page. What did she do?", "この ページを みて。ステラは なにを したの？", [
      ["She made a telescope.", "ぼうえんきょうを つくったんだ。", "Yes! All by herself!", "そう！ ぜんぶ ひとりで！"],
      ["She made a telescope. She made it from old glasses lenses.", "ぼうえんきょうを つくったんだ。ふるい めがねの レンズで つくったの。", "Yes! Old glasses became a telescope!", "そう！ ふるい めがねが ぼうえんきょうに なったんだ！"],
    ]),
    T("When I was a little clock, I loved ticking loudly! What did you love when you were little?", "ぼくは ちいさな とけいの とき、おおきな おとで チクタク するのが だいすき だったよ！ きみは ちいさい とき、なにが だいすき だった？", [
      ["When I was little, I loved drawing pictures.", "ちいさい とき、えを かくのが だいすき だったよ。", "Drawing! Maybe you'll be an artist someday.", "えを かくの！ いつか がかに なるかもね。"],
      ["When I was little, I loved playing in the park.", "ちいさい とき、こうえんで あそぶのが だいすき だったよ。", "The park! Running and jumping is so fun!", "こうえん！ はしったり とんだり するのって たのしいよね！"],
      ["When I was little, I loved 〇〇.", "ちいさい とき、〇〇 が だいすき だったよ。", "That sounds fun! Thank you for telling me.", "たのしそう！ おしえて くれて ありがとう。"],
    ]),
  ], ["Tick, tock! Little dreams can grow big, just like Stella's!", "チク、タク！ ちいさな ゆめも、ステラ みたいに おおきく なるんだね！"]),

  L(913, "haru", [
    T("Let's pretend I'm Old Tock. Tick, tock! Look, Stella is carrying so many books! Tell me about them.", "ぼくは オールド・トックって ことに しよう。チク、タク！ みて、ステラが ほんを すごく たくさん はこんでる！ その ほんの こと、おしえて。", [
      ["Her family was poor, so she borrowed books from the library.", "ステラの いえは まずしかったから、としょかんで ほんを かりたの。", "Right! The library was her favorite place.", "そのとおり！ としょかんは ステラの だいすきな ばしょ だったんだ。"],
      ["Her family was poor, so she borrowed books from the library every week.", "ステラの いえは まずしかったから、まいしゅう としょかんで ほんを かりたの。", "Every week! She loved reading.", "まいしゅう！ よむのが だいすき だったんだね。"],
    ]),
    T("She read so many books! What happened next?", "ほんを すごく たくさん よんだんだね！ それから どう なったの？", [
      ["She studied hard and became a scientist.", "いっしょうけんめい べんきょう して、かがくしゃに なったの。", "Yes! Hard work helped her dream come true.", "そう！ がんばった から ゆめが かなったんだ。"],
      ["She studied hard and became a scientist. I want to be like her!", "いっしょうけんめい べんきょう して、かがくしゃに なったの。わたしも ステラ みたいに なりたい！", "You can! Let's learn a lot together!", "なれるよ！ いっしょに たくさん まなぼう！"],
    ]),
    T("Ask me what kind of scientist she became!", "ステラが どんな かがくしゃに なったか、きいて みて！", [
      ["What kind of scientist did she become?", "どんな かがくしゃに なったの？", "An astronomer! Look at the date on this page!", "てんもんがくしゃ！ この ページの ひづけを みて！"],
      ["Did she study the stars?", "ほしの けんきゅうを したの？", "Yes! She became an astronomer. Look at the date on this page!", "そう！ てんもんがくしゃに なったんだ。この ページの ひづけを みて！"],
    ]),
    T("What year does it say?", "なんねんって かいて ある？", [
      ["In 1920, she became an astronomer.", "1920ねんに、ステラは てんもんがくしゃに なったんだ。", "That's right! A big day for Stella!", "そのとおり！ ステラに とって だいじな ひ だね！"],
      ["It says 1920. In 1920, she became an astronomer.", "1920ねんって かいて ある。1920ねんに、ステラは てんもんがくしゃに なったんだ。", "Yes! Her dream came true that year.", "そう！ その としに ゆめが かなったんだ。"],
    ]),
    T("She worked at an observatory. Do you know what an observatory is?", "ステラは てんもんだいで はたらいたんだ。てんもんだいって なにか しってる？", [
      ["Yes! It's a building with very big telescopes.", "うん！ とても おおきな ぼうえんきょうが ある たてもの だよ。", "That's right! Scientists watch the sky from there.", "そのとおり！ かがくしゃは そこから そらを みるんだ。"],
      ["No. What is it?", "ううん。なに？", "It's a building with big telescopes. Scientists watch the sky from there.", "おおきな ぼうえんきょうが ある たてもの だよ。かがくしゃは そこから そらを みるんだ。"],
    ]),
  ], ["Tick, tock! Let's visit an observatory someday!", "チク、タク！ いつか てんもんだいに いって みよう！"]),

  L(914, "riko", [
    T("Let's pretend I'm Stella Moss, and you're a reporter. Ask me about my hardest days!", "わたしは ステラ・モスで、きみは きしゃって ことに しよう。わたしの いちばん つらかった ころの こと、きいて！", [
      ["What was your hardest day?", "いちばん つらかった ひは いつ？", "The day my first telescope broke. I was so sad.", "さいしょの ぼうえんきょうが こわれた ひ。すごく かなしかったわ。"],
      ["Was it hard to be a scientist?", "かがくしゃに なるのは たいへん だった？", "Yes. Some people said girls can't be scientists. And my first telescope broke.", "ええ。おんなのこは かがくしゃに なれないって いう ひとも いたの。それに さいしょの ぼうえんきょうも こわれたわ。"],
    ]),
    T("Now write it for your readers. What happened to my first telescope?", "じゃあ、よむ ひとの ために かいて。わたしの さいしょの ぼうえんきょうは どう なった？", [
      ["Her first telescope broke.", "ステラの さいしょの ぼうえんきょうは こわれました。", "Yes. It broke into pieces.", "ええ。ばらばらに なったの。"],
      ["Her first telescope broke. What did she do?", "ステラの さいしょの ぼうえんきょうは こわれました。ステラは どう したでしょう？", "Ha ha! That's a good question for your readers.", "あはは！ よむ ひとへの いい しつもん ね。"],
    ]),
    T("Do you want to ask me something?", "わたしに なにか ききたい？", [
      ["Yes! What did you do?", "うん！ あなたは どう したの？", "I tried again and built a new one. It was even better!", "もう いちど ちょうせん して、あたらしいのを つくったの。まえより もっと よかったわ！"],
      ["Yes! Were you sad?", "うん！ かなしかった？", "Yes, I was. But I tried again and built a new one!", "ええ、かなしかったわ。でも もう いちど ちょうせん して、あたらしいのを つくったの！"],
    ]),
    T("Write that for your readers, too. What did I do?", "それも よむ ひとの ために かいて。わたしは どう した？", [
      ["She tried again and built a new one.", "ステラは もう いちど ちょうせん して、あたらしいのを つくりました。", "Yes! And it was even better.", "ええ！ しかも もっと よかったの。"],
      ["She tried again and built a new one. It was even better!", "ステラは もう いちど ちょうせん して、あたらしいのを つくりました。まえより もっと よかったのです！", "That's right! I was so proud.", "そのとおり！ とても ほこらしかったわ。"],
    ]),
    T("Many people said no to me. How will you end your story?", "たくさんの ひとが わたしに だめって いったの。きじの さいごは どう する？", [
      ["Many people said no, but she never gave up.", "たくさんの ひとが だめと いったけど、ステラは ぜったいに あきらめませんでした。", "I love that ending!", "その さいご、すてき！"],
      ["Many people said no, but she never gave up. She is my hero!", "たくさんの ひとが だめと いったけど、ステラは ぜったいに あきらめませんでした。ステラは わたしの ヒーローです！", "Your hero? That makes me so happy!", "あなたの ヒーロー？ すごく うれしいわ！"],
      ["Many people said no, but you never gave up!", "たくさんの ひとが だめと いったけど、あなたは ぜったいに あきらめなかったね！", "That means a lot to me!", "そう いって もらえて すごく うれしい！"],
    ]),
  ], ["Everyone has hard days. Never giving up is a kind of power!", "だれにでも つらい ひは あるわ。あきらめない ことは 1つの ちからなの！"]),

  L(915, "kiko", [
    T("Let's pretend I'm Old Tock. Tick, tock! Can you tell Stella's whole life in five sentences?", "わたしは オールド・トックって ことに しよう。チク、タク！ ステラの いっしょうを 5つの ぶんで しょうかい できる？", [
      ["Yes! I can do it.", "うん！ できるよ。", "Wonderful! Let's start.", "すばらしい！ はじめよう。"],
      ["Sure! Let's try together.", "いいよ！ いっしょに やって みよう。", "OK! I'll count the sentences.", "よし！ わたしが ぶんを かぞえるね。"],
    ]),
    T("Tell me the first three sentences!", "さいしょの 3つの ぶんを いって！", [
      ["She was born in a small village. She became a scientist. She is famous for finding a comet.", "ステラは ちいさな むらで うまれました。かがくしゃに なりました。すいせいを みつけた ことで ゆうめいです。", "Three sentences! Very nice.", "3つの ぶん！ とても いいね。"],
      ["She was born in a small village. She became an astronomer. She is famous for finding a comet.", "ステラは ちいさな むらで うまれました。てんもんがくしゃに なりました。すいせいを みつけた ことで ゆうめいです。", "Yes! An astronomer is a scientist, too.", "そう！ てんもんがくしゃも かがくしゃ だね。"],
    ]),
    T("Tell me more about the comet. When did she find it?", "すいせいの こと、もっと おしえて。いつ みつけたの？", [
      ["In 1931, she discovered a comet.", "1931ねんに、ステラは すいせいを はっけん しました。", "Yes! People named it Moss's Comet.", "そう！ みんなは それを モスすいせいと よんだの。"],
      ["In 1931, she discovered a comet. It was named Moss's Comet.", "1931ねんに、ステラは すいせいを はっけん しました。それは モスすいせいと なづけられました。", "Right! Her name is in the sky!", "そのとおり！ ステラの なまえが そらに あるの！"],
    ]),
    T("Now the last sentence. What did she do later? It was for children.", "さいごの ぶんだよ。その あと ステラは なにを したの？ こどもの ための ことだよ。", [
      ["Later, she opened a free star school for children.", "その あと、こどもの ための むりょうの ほしの がっこうを ひらきました。", "Yes! Kids came to look at the stars.", "そう！ こどもたちが ほしを みに きたの。"],
      ["Later, she opened a free star school for children. How kind!", "その あと、こどもの ための むりょうの ほしの がっこうを ひらきました。なんて やさしいんだろう！", "So kind! The kids loved it.", "ほんとうに やさしいね！ こどもたちは だいすき だったの。"],
    ]),
    T("That's five sentences! Which part of her life do you like the best?", "これで 5つの ぶん！ ステラの いっしょうで どこが いちばん すき？", [
      ["I like the star school because she helped children.", "ほしの がっこうが すき。こどもたちを たすけたから。", "Me too! She shared the stars with everyone.", "わたしも！ みんなと ほしを わかちあったんだね。"],
      ["I like the comet part because it's exciting!", "すいせいの ところが すき。わくわく するから！", "Yes! Finding a comet is so exciting!", "うん！ すいせいを みつけるなんて すごく わくわく する！"],
      ["I like 〇〇 the best.", "〇〇 が いちばん すき。", "Nice choice!", "いいね！"],
    ]),
    T("Listen! Click! Something is shining in the Time Map! What is it?", "きいて！ カチッ！ ときの ちずで なにかが ひかってる！ なにかな？", [
      ["It's the third golden gear!", "3つめの きんいろの ギアだ！", "Yes! Three gears now!", "そう！ これで ギアが 3つ！"],
      ["The third golden gear! Look!", "3つめの きんいろの ギア！ みて！", "Yes! It's so shiny!", "うん！ すごく ピカピカ！"],
    ]),
  ], ["Tick, tock! Only three more gears to find!", "チク、タク！ あと ギアは 3つ だけ！"]),

  L(916, "birimo", [
    T("Let's pretend I'm Professor Nib. Squeak! I'm a historian. This is the timeline of Willow Hill! What do you want to know?", "ぼくは ニブせんせいって ことに しよう。チュー！ ぼくは れきしか。これは ウィロー・ヒルの ねんぴょう だよ！ なにが しりたい？", [
      ["What's a historian?", "れきしかって なに？", "A person who studies history! Like me.", "れきしを しらべる ひと だよ！ ぼくみたいにね。"],
      ["Wow, a long scroll! What's on it?", "わあ、ながい まきもの！ なにが かいて あるの？", "Important events in Willow Hill, from old to new!", "ウィロー・ヒルの だいじな できごと。ふるい じゅんに ならんでるよ！"],
    ]),
    T("Can you read the first two events in order?", "さいしょの 2つの できごとを じゅんばんに よめる？", [
      ["Sure! First, the bridge was built in 1900. Then, the station opened in 1920.", "いいよ！ まず、1900ねんに はしが つくられました。つぎに、1920ねんに えきが できました。", "Perfect order! Squeak!", "かんぺきな じゅんばん！ チュー！"],
      ["Yes! First, the bridge was built in 1900. Then, the station opened in 1920. Easy!", "うん！ まず、1900ねんに はしが つくられました。つぎに、1920ねんに えきが できました。かんたん！", "Ha ha! You read it so well!", "あはは！ すごく じょうずに よめたね！"],
    ]),
    T("What comes next on the scroll?", "まきものの つぎは なに？", [
      ["After that, a market was built in 1950.", "その あと、1950ねんに いちばが つくられました。", "Yes! People bought fish and vegetables there.", "そう！ みんな そこで さかなや やさいを かったんだ。"],
      ["After that, a market was built in 1950. People bought food there.", "その あと、1950ねんに いちばが つくられました。みんな そこで たべものを かいました。", "Right! I love the cheese there!", "そのとおり！ ぼく、そこの チーズが だいすき！"],
    ]),
    T("And the last one?", "それで、さいごは？", [
      ["Finally, the new park opened in 1985.", "さいごに、1985ねんに あたらしい こうえんが できました。", "Yes! It has a big pond!", "そう！ おおきな いけが あるんだ！"],
      ["Finally, the new park opened in 1985. It has a big pond!", "さいごに、1985ねんに あたらしい こうえんが できました。おおきな いけが あります！", "Yes! Ducks swim there every day.", "そう！ まいにち カモが およいで いるよ。"],
    ]),
    T("Which place do you want to visit in Willow Hill?", "ウィロー・ヒルで どこに いって みたい？", [
      ["I want to visit the market because I like food!", "いちばに いきたい。たべものが すき だから！", "Me too! Let's eat cheese there!", "ぼくも！ そこで チーズを たべよう！"],
      ["I want to visit the park because it has a big pond.", "こうえんに いきたい。おおきな いけが ある から。", "Let's feed the ducks together!", "いっしょに カモに えさを あげよう！"],
      ["I want to visit the 〇〇.", "〇〇 に いって みたい。", "Good choice! Let's go there someday.", "いいね！ いつか いって みよう。"],
    ]),
  ], ["A timeline helps us see history step by step. Squeak!", "ねんぴょうが あると、れきしが じゅんばんに よく わかるね。チュー！"]),

  L(917, "haru", [
    T("Let's pretend I'm the usher at the Time Theater. Shh! The show is on. Can I help you?", "ぼくは ときの げきじょうの あんないの ひとって ことに しよう。シーッ！ いま ショーの さいちゅう だよ。どう しましたか？", [
      ["Sorry we're late.", "おくれて ごめんなさい。", "Don't worry. Come in quietly.", "だいじょうぶ。しずかに はいって ください。"],
      ["Sorry we're late. Can we still go in?", "おくれて ごめんなさい。まだ はいれますか？", "Yes, you can. Just come in quietly.", "はい、はいれますよ。しずかに はいって くださいね。"],
    ]),
    T("Why are you late?", "どうして おくれたの？", [
      ["Because we stopped at too many clocks.", "とけいの ところで なんども とまっちゃったから。", "Ha ha! There are many clocks in this corridor.", "あはは！ この かいろうには とけいが たくさん あるからね。"],
      ["I'm sorry. We got lost in the corridor.", "ごめんなさい。かいろうで まよっちゃったの。", "It's a long corridor. That happens!", "ながい かいろう だからね。よく ある ことだよ！"],
    ]),
    T("Your friend is just arriving. Tell your friend what happened!", "きみの ともだちが いま ついたよ。なにが あったか ともだちに おしえて！", [
      ["When we arrived, the show had already started.", "ぼくたちが ついた とき、ショーは もう はじまって いたよ。", "That's right. The pianist is playing now.", "そのとおり。いま ピアニストが ひいて いるよ。"],
      ["When we arrived, the show had already started. Let's hurry!", "ぼくたちが ついた とき、ショーは もう はじまって いたよ。いそごう！", "Yes, but walk slowly in the theater.", "うん、でも げきじょうの なかでは ゆっくり あるいてね。"],
    ]),
    T("When you came in, was it bright?", "きみたちが はいった とき、あかるかった？", [
      ["No. The lights had already gone down.", "ううん。あかりは もう くらく なって いたよ。", "Right. Watch your step.", "そのとおり。あしもとに きを つけてね。"],
      ["No, it was dark. The lights had already gone down.", "ううん、くらかったよ。あかりは もう くらく なって いたの。", "Right. Let's tiptoe to our seats.", "そうだね。つまさきで せきまで いこう。"],
    ]),
    T("Now let's switch! You're the usher, and I'm late. Sorry we're late!", "こんどは こうたい！ きみが あんないの ひとで、ぼくが おくれた ひと。おくれて ごめんなさい！", [
      ["Don't worry. Come in quietly.", "だいじょうぶ。しずかに はいって ください。", "Thank you! I'll tiptoe to my seat.", "ありがとう！ つまさきで せきまで いくね。"],
      ["Don't worry. Come in quietly. Your seat is over there.", "だいじょうぶ。しずかに はいって ください。せきは あちらです。", "Over there? Thank you! I'll tiptoe.", "あちら？ ありがとう！ つまさきで いくね。"],
    ]),
  ], ["Next time, let's leave earlier!", "つぎは もっと はやく でかけようね！"]),

  L(918, "riko", [
    T("Let's pretend I'm Professor Nib. Squeak! Welcome to the railway room! Look at this model train. Do you like trains?", "わたしは ニブせんせいって ことに しよう。チュー！ てつどうの へやへ ようこそ！ この もけいの きしゃを みて。きしゃは すき？", [
      ["Yes! I love steam trains!", "うん！ じょうき きかんしゃ だいすき！", "Me too! Choo, choo!", "わたしも！ シュッシュ ポッポ！"],
      ["Yes! This model is so cool!", "うん！ この もけい、すごく かっこいい！", "Thank you! I made it myself.", "ありがとう！ じぶんで つくったの。"],
      ["Not really, but this one looks fun!", "あまり。でも これは たのしそう！", "Ha ha! It's a very fun train.", "あはは！ とても たのしい きしゃ なのよ。"],
    ]),
    T("Long ago, people walked over the mountains between the two towns. How long did the trip take?", "むかしは、2つの まちの あいだの やまを あるいて こえたの。たびに どのくらい かかった？", [
      ["Before the train was built, the trip took ten days.", "きしゃが できる まえは、たびに 10にち かかったんだよ。", "Yes! Ten long days of walking.", "そう！ ながい ながい 10にちの あるき たび。"],
      ["I think before the train was built, the trip took ten days.", "きしゃが できる まえは、たびに 10にち かかったと おもう。", "That's right! Ten days on foot.", "そのとおり！ あるいて 10にち。"],
    ]),
    T("Then the railway came. What changed?", "それから てつどうが できたの。なにが かわった？", [
      ["After the railway opened, the trip took only one day.", "てつどうが ひらかれた あと、たびは たった 1にちに なったよ。", "Yes! What a big change!", "そう！ すごく おおきな かわりかた！"],
      ["After the railway opened, the trip took only one day. So fast!", "てつどうが ひらかれた あと、たびは たった 1にちに なったよ。すごく はやい！", "So fast! Passengers were so happy.", "ほんとうに はやいね！ じょうきゃくは とても よろこんだの。"],
    ]),
    T("Here's a quiz! When did Japan's first railway open?", "クイズだよ！ にほんで さいしょの てつどうは いつ ひらかれた？", [
      ["Japan's first railway opened in 1872.", "にほんで さいしょの てつどうは 1872ねんに ひらかれたよ。", "Correct! Squeak, squeak!", "せいかい！ チュー、チュー！"],
      ["I think Japan's first railway opened in 1872.", "にほんで さいしょの てつどうは 1872ねんに ひらかれたと おもう。", "That's right! About 150 years ago.", "そのとおり！ やく 150ねん まえよ。"],
    ]),
    T("Walking was slow. But was it all bad?", "あるくのは ゆっくり だった。でも わるい こと ばかり だったかな？", [
      ["No. People could see beautiful places on the way.", "ううん。とちゅうで きれいな ばしょを みられたよ。", "Yes! Mountains, rivers, and little villages.", "そう！ やまや かわや ちいさな むら。"],
      ["Not at all! They could see mountains and rivers.", "そんな こと ないよ！ やまや かわが みられたもん。", "That's right! Every day was an adventure.", "そのとおり！ まいにちが ぼうけん だったのね。"],
    ]),
  ], ["Before and after both have good points. Choo, choo!", "まえも あとも、どっちにも いい ところが あるね。シュッシュ ポッポ！"]),

  L(919, "kiko", [
    T("Let's pretend I'm Professor Nib. Squeak! It's so dark in here. Let's imagine something. Ask me a big question!", "わたしは ニブせんせいって ことに しよう。チュー！ ここは すごく くらいね。なにか そうぞう して みよう。おおきな しつもんを して！", [
      ["What if there were no electricity?", "もし でんきが なかったら どう なる？", "Good question! Let's think together.", "いい しつもん！ いっしょに かんがえよう。"],
      ["Professor, what if there were no electricity?", "せんせい、もし でんきが なかったら どう なる？", "What a big question! Let's think about it.", "おおきな しつもん！ かんがえて みよう。"],
    ]),
    T("So, if there were no electricity, what would we use for light?", "じゃあ、もし でんきが なかったら、あかりには なにを つかう？", [
      ["If there were no electricity, we would use candles.", "もし でんきが なかったら、ろうそくを つかうよ。", "Yes! Like this candle here.", "そう！ ここに ある ろうそく みたいにね。"],
      ["If there were no electricity, we would use candles and fire.", "もし でんきが なかったら、ろうそくや ひを つかうよ。", "Right! But we must be careful with fire.", "そのとおり！ でも ひには きを つけないとね。"],
    ]),
    T("What about TV and games?", "テレビや ゲームは どう？", [
      ["We couldn't watch TV, but we could look at the stars.", "テレビは みられないけど、ほしを みる ことは できるよ。", "That sounds nice!", "それは すてきだね！"],
      ["We couldn't play video games. That's sad!", "テレビゲームが できないね。かなしい！", "Yes, but we could play outside more!", "うん、でも そとで もっと あそべるよ！"],
    ]),
    T("And the fridge wouldn't work. What would happen to ice cream?", "それに れいぞうこも うごかないの。アイスクリームは どう なる？", [
      ["It would melt!", "とけちゃう！", "Oh no! My poor ice cream!", "たいへん！ わたしの アイスクリームが！"],
      ["We couldn't eat ice cream. That's a big problem!", "アイスクリームが たべられないね。それは おおきな もんだい！", "A very big problem! Squeak!", "とても おおきな もんだい！ チュー！"],
    ]),
    T("Tell me one good thing about life with no electricity.", "でんきが ない くらしの いい ところを 1つ おしえて。", [
      ["Families would talk and sing together more.", "かぞくで もっと はなしたり うたったり するよ。", "That sounds warm and happy!", "あたたかくて しあわせ そう！"],
      ["If there were no electricity, we would sing together by candlelight.", "もし でんきが なかったら、ろうそくの あかりで いっしょに うたうよ。", "Singing by candlelight! How lovely!", "ろうそくの あかりで うたうの！ すてき！"],
      ["We would 〇〇 more.", "もっと 〇〇 するよ。", "That's a nice idea!", "それは いい かんがえ だね！"],
    ]),
  ], ["Life then and life now both have good points. Squeak!", "むかしの くらしも いまの くらしも、どっちにも いい ところが あるね。チュー！"]),

  L(920, "birimo", [
    T("Let's pretend I'm Professor Nib. Squeak! I heard you made a timeline of your town. Can I see it?", "ぼくは ニブせんせいって ことに しよう。チュー！ きみが まちの ねんぴょうを つくったって きいたよ。みせて くれる？", [
      ["Sure! Here is our town's timeline.", "いいよ！ これが わたしたちの まちの ねんぴょう だよ。", "Wonderful! Let's start from the oldest.", "すばらしい！ いちばん ふるい ところから はじめよう。"],
      ["Of course! Here it is.", "もちろん！ はい、どうぞ。", "Wow, so colorful! Let's start from the oldest.", "わあ、カラフル！ いちばん ふるい ところから はじめよう。"],
    ]),
    T("What happened first?", "さいしょに なにが あったの？", [
      ["Our town had a big festival in 1950.", "1950ねんに、わたしたちの まちで おおきな おまつりが あったよ。", "A big festival! I love festivals.", "おおきな おまつり！ ぼく、おまつり だいすき。"],
      ["Our town had a big festival in 1950. There was a big parade!", "1950ねんに、わたしたちの まちで おおきな おまつりが あったよ。おおきな パレードも あったの！", "A parade! I want to see the photos!", "パレード！ しゃしんが みたいな！"],
    ]),
    T("What happened next?", "つぎに なにが あったの？", [
      ["In 1964, our town watched the Tokyo Olympics on a new TV.", "1964ねんに、わたしたちの まちは あたらしい テレビで とうきょう オリンピックを みたよ。", "A new TV! That was so exciting then.", "あたらしい テレビ！ その ころは すごく わくわく したんだね。"],
      ["In 1964, our town watched the Tokyo Olympics on a new TV. Everyone cheered!", "1964ねんに、わたしたちの まちは あたらしい テレビで とうきょう オリンピックを みたよ。みんなで おうえん したの！", "I can hear the cheering! Squeak!", "おうえんが きこえて きそう！ チュー！"],
    ]),
    T("And what happened after that?", "それから なにが あったの？", [
      ["In 1972, the library opened.", "1972ねんに、としょかんが できたよ。", "The library! I bet children lined up to borrow books.", "としょかん！ きっと こどもたちが ならんで ほんを かりたんだね。"],
      ["In 1972, the library opened. Kids lined up to borrow books!", "1972ねんに、としょかんが できたよ。こどもたちが ならんで ほんを かりたの！", "I would line up, too!", "ぼくも ならぶな！"],
    ]),
    T("What's the newest thing on your timeline?", "ねんぴょうで いちばん あたらしい できごとは なに？", [
      ["The new station opened in 2001.", "2001ねんに、あたらしい えきが できたよ。", "A new station! Trains are so useful.", "あたらしい えき！ でんしゃって とても べんり だね。"],
      ["The new station opened in 2001. I drew a big picture of it!", "2001ねんに、あたらしい えきが できたよ。その えを おおきく かいたの！", "What a big picture! I love it!", "おおきな え！ すてき！"],
    ]),
    T("What a wonderful timeline! How do you feel now?", "すばらしい ねんぴょう！ いま どんな きもち？", [
      ["I'm so happy! History is fun!", "すごく うれしい！ れきしって たのしい！", "You're a real historian now!", "きみは もう ほんものの れきしか だね！"],
      ["Great! I'm proud of our town.", "さいこう！ わたしたちの まちが じまん だよ。", "You should be! Your town has a great history.", "そうだよね！ きみの まちには すてきな れきしが あるね。"],
    ]),
  ], ["Listen! Click! The fourth golden gear is shining!", "きいて！ カチッ！ 4つめの きんいろの ギアが ひかってる！"]),

  L(921, "haru", [
    T("Let's pretend I'm Old Tock. Tick, tock! Welcome to the Hall of Great People! Look at all the paintings! Ask me about them!", "ぼくは オールド・トックって ことに しよう。チク、タク！ いじんの へやへ ようこそ！ たくさんの えを みて！ えの こと、きいて みて！", [
      ["Who is this? She's wearing a lab coat.", "これは だれ？ はくいを きてるね。", "This is Marie Curie. She won two Nobel Prizes!", "これは マリー・キュリー。ノーベルしょうを 2かい もらったんだ！"],
      ["Who is this?", "これは だれ？", "This is Marie Curie! She was very famous.", "これは マリー・キュリー！ とても ゆうめいな ひと だったんだ。"],
    ]),
    T("Now let's switch! You're the guide, and I'm a visitor. Who is this?", "こんどは こうたい！ きみが ガイドで、ぼくが おきゃくさん。これは だれ？", [
      ["This is Marie Curie. She was a scientist.", "これは マリー・キュリー。かがくしゃ でした。", "A scientist! I want to be a scientist, too.", "かがくしゃ！ ぼくも かがくしゃに なりたいな。"],
      ["This is Marie Curie. She was a scientist. She won two Nobel Prizes!", "これは マリー・キュリー。かがくしゃ でした。ノーベルしょうを 2かい もらいました！", "Two! That's amazing!", "2かいも！ すごい！"],
    ]),
    T("And these two brothers have an airplane. What did they do?", "それに、この ふたりの きょうだいは ひこうきを もってるね。なにを したの？", [
      ["They made the first airplane flight in 1903.", "1903ねんに、はじめて ひこうきで とびました。", "In 1903? That's over 100 years ago!", "1903ねん？ 100ねん いじょう まえだね！"],
      ["They made the first airplane flight in 1903. It was only twelve seconds long!", "1903ねんに、はじめて ひこうきで とびました。たった 12びょう だったんです！", "Only twelve seconds? But it changed the world!", "たった 12びょう？ でも せかいを かえたんだね！"],
    ]),
    T("Let's switch back! I'm Old Tock again. This painting shows Helen Keller and her teacher, Anne Sullivan. Now you ask me!", "また こうたい！ ぼくが オールド・トックに もどるね。この えには ヘレン・ケラーと せんせいの アン・サリバンが かいて あるよ。こんどは きみが きいて！", [
      ["What did they do?", "ふたりは なにを したの？", "Anne helped Helen learn words. Helen never gave up!", "アンは ヘレンが ことばを おぼえるのを てつだったんだ。ヘレンは ぜったいに あきらめなかったよ！"],
      ["Who is Anne Sullivan?", "アン・サリバンって だれ？", "She was Helen's teacher. She helped Helen learn words.", "ヘレンの せんせい だよ。ヘレンが ことばを おぼえるのを てつだったんだ。"],
    ]),
    T("All these great people changed the world. How did they do it?", "ここに いる いじんたちは みんな せかいを かえたんだ。どうやって かえたのかな？", [
      ["Some people changed the world with ideas.", "アイデアで せかいを かえた ひとも いるんだね。", "That's right! Ideas are powerful.", "そのとおり！ アイデアには ちからが あるね。"],
      ["They never gave up. Some people changed the world with ideas.", "みんな あきらめなかった。アイデアで せかいを かえた ひとも いるんだね。", "Yes! They worked hard and never gave up.", "そう！ みんな がんばって、あきらめなかったんだ。"],
      ["I think 〇〇.", "〇〇 だと おもう。", "Interesting! Thank you for your idea.", "おもしろい！ かんがえを おしえて くれて ありがとう。"],
    ]),
  ], ["Tick, tock! Maybe you will change the world, too!", "チク、タク！ きみも いつか せかいを かえるかもね！"]),

  L(922, "riko", [
    T("Let's pretend I'm Old Tock. Tick, tock! I want to know about you. Who do you respect?", "わたしは オールド・トックって ことに しよう。チク、タク！ きみの ことが しりたいな。だれを そんけい してる？", [
      ["I respect Helen Keller because she never gave up.", "ヘレン・ケラーを そんけい してる。ぜったいに あきらめなかったから。", "Helen Keller! She was so strong.", "ヘレン・ケラー！ とても つよい ひと だったね。"],
      ["I respect Stella Moss. I respect her because she helped many children.", "ステラ・モスを そんけい してる。たくさんの こどもを たすけたから。", "Her free star school! That's a great reason.", "むりょうの ほしの がっこう だね！ すてきな りゆう。"],
    ]),
    T("Why else do you respect her? Tell me one more reason.", "ほかにも そんけい する りゆうは ある？ もう 1つ おしえて。", [
      ["Because she was brave and patient.", "ゆうきが あって、がまんづよかったから。", "Brave and patient! Those are wonderful words.", "ゆうきが あって がまんづよい！ すてきな ことば だね。"],
      ["Because she worked hard every day.", "まいにち いっしょうけんめい がんばったから。", "Every day! That's not easy.", "まいにち！ それは かんたんじゃ ないね。"],
    ]),
    T("Now ask me the same question!", "こんどは わたしに おなじ しつもんを して！", [
      ["Who do you respect?", "あなたは だれを そんけい してる？", "I respect Anne Sullivan, Helen's teacher.", "わたしは ヘレンの せんせい、アン・サリバンを そんけい してるの。"],
      ["Who do you respect, Old Tock?", "オールド・トックは だれを そんけい してる？", "Tick, tock! I respect Anne Sullivan, Helen's teacher.", "チク、タク！ ヘレンの せんせい、アン・サリバンを そんけい してるの。"],
    ]),
    T("She was a very special teacher. Ask me why!", "とても とくべつな せんせい だったの。どうしてか きいて！", [
      ["Why do you respect her?", "どうして その ひとを そんけい してるの？", "She was so patient. She helped Helen learn words, one by one.", "とても がまんづよかったの。ヘレンが ことばを 1つずつ おぼえるのを てつだったのよ。"],
      ["Why? Tell me more!", "どうして？ もっと おしえて！", "She never stopped teaching. She helped Helen learn words, one by one.", "ずっと おしえつづけたの。ヘレンが ことばを 1つずつ おぼえるのを てつだったのよ。"],
    ]),
    T("Who do you respect in your life? Maybe a teacher or a friend?", "きみの まわりでは だれを そんけい してる？ せんせいとか ともだちとか？", [
      ["I respect my teacher because she is always kind.", "わたしの せんせいを そんけい してる。いつも やさしいから。", "A kind teacher is a treasure!", "やさしい せんせいは たからもの だね！"],
      ["I respect my grandpa because he works hard.", "おじいちゃんを そんけい してる。いっしょうけんめい はたらくから。", "Hard work is so cool!", "いっしょうけんめい はたらくのって かっこいい！"],
      ["I respect 〇〇.", "〇〇 を そんけい してる。", "Thank you for telling me!", "おしえて くれて ありがとう！"],
    ]),
  ], ["Tick, tock! Great people are everywhere, even near us!", "チク、タク！ すごい ひとは どこにでも いるね。わたしたちの すぐ ちかくにも！"]),

  L(923, "kiko", [
    T("Let's pretend I'm Old Tock. Tick, tock! Look! Pictures are appearing in the empty frames. Who is your hero?", "わたしは オールド・トックって ことに しよう。チク、タク！ みて！ からっぽの がくぶちに えが でて きたよ。きみの ヒーローは だれ？", [
      ["My grandpa is my hero. He worked hard for our family.", "おじいちゃんが わたしの ヒーロー。かぞくの ために いっしょうけんめい はたらいたの。", "What a kind grandpa!", "なんて やさしい おじいちゃん！"],
      ["My grandma is my hero. She taught me how to cook.", "おばあちゃんが わたしの ヒーロー。りょうりの しかたを おしえて くれたの。", "She sounds wonderful!", "すてきな おばあちゃん だね！"],
      ["My 〇〇 is my hero.", "わたしの 〇〇 が ヒーロー。", "That's a wonderful hero!", "すてきな ヒーロー だね！"],
    ]),
    T("Now ask me the same question!", "こんどは わたしに おなじ しつもんを して！", [
      ["Who is your hero?", "あなたの ヒーローは だれ？", "My hero is the clock maker who made me. He gave me my voice!", "わたしの ヒーローは わたしを つくった とけいやさん。わたしに こえを くれたの！"],
      ["Old Tock, who is your hero?", "オールド・トック、あなたの ヒーローは だれ？", "Tick, tock! The clock maker who made me. He gave me my voice!", "チク、タク！ わたしを つくった とけいやさん。わたしに こえを くれたの！"],
    ]),
    T("Is there a hero in your family who helps other people?", "きみの かぞくに、ほかの ひとを たすける ヒーローは いる？", [
      ["Yes! My mom is a nurse. She helps people at night.", "うん！ おかあさんは かんごし なの。よるに ひとを たすけて いるよ。", "At night? She's so strong!", "よるに？ すごく つよいね！"],
      ["Yes! My dad is a firefighter. He helps people every day.", "うん！ おとうさんは しょうぼうし なの。まいにち ひとを たすけて いるよ。", "A firefighter! He's so brave!", "しょうぼうし！ とても ゆうかん だね！"],
    ]),
    T("Look! Your hero is in this frame now! What do you want to say to your hero?", "みて！ きみの ヒーローが この がくぶちに いるよ！ ヒーローに なんて いいたい？", [
      ["Thank you for everything!", "いつも ありがとう！", "That's so sweet!", "とっても やさしい ことば！"],
      ["You're my hero! I love you!", "あなたは わたしの ヒーロー！ だいすき！", "Your hero is smiling in the frame!", "がくぶちの なかで ヒーローが わらってるよ！"],
    ]),
    T("Who is a hero at your school?", "きみの がっこうの ヒーローは だれ？", [
      ["My teacher is a hero. She helps us every day.", "せんせいが ヒーロー。まいにち わたしたちを たすけて くれるの。", "Teachers are real heroes!", "せんせいは ほんとうの ヒーロー だね！"],
      ["My friend is a hero. He always helps me.", "ともだちが ヒーロー。いつも わたしを たすけて くれるの。", "Good friends are heroes, too!", "いい ともだちも ヒーロー だね！"],
    ]),
  ], ["Look! My pendulum is swinging. I'm so happy!", "みて！ わたしの ふりこが ゆれてる。すごく うれしい！"]),

  L(924, "birimo", [
    T("Let's pretend I'm Stella Moss. Hello! Ask me anything!", "ぼくは ステラ・モスって ことに しよう。こんにちは！ なんでも きいてね！", [
      ["When did you see your first comet? Why did you love the stars?", "はじめて すいせいを みたのは いつ？ どうして ほしが すき だったの？", "When I was ten. I loved the stars because they made me ask big questions.", "10さいの とき。ほしを みると おおきな ぎもんが うかんだ から すき だったの。"],
      ["Hello, Ms. Moss! When did you see your first comet?", "こんにちは、モスさん！ はじめて すいせいを みたのは いつ？", "When I was ten! It was so bright.", "10さいの とき！ とても あかるかったわ。"],
    ]),
    T("Ask me another question!", "もう 1つ しつもん して！", [
      ["What was the hardest part?", "いちばん たいへん だったのは なに？", "Many people said no to me. But I kept going.", "たくさんの ひとに だめって いわれたの。でも すすみつづけたわ。"],
      ["What did you do when you were ten?", "10さいの とき、なにを したの？", "I made a telescope from old glasses lenses!", "ふるい めがねの レンズで ぼうえんきょうを つくったの！"],
    ]),
    T("Do you have any more questions?", "ほかに しつもんは ある？", [
      ["No, that's all. Thank you for your time.", "ううん、それで ぜんぶ。じかんを とって くれて ありがとう。", "You're welcome. Keep asking questions!", "どういたしまして。これからも しつもんを つづけてね！"],
      ["No. Thank you for your time, Ms. Moss!", "ううん。じかんを とって くれて ありがとう、モスさん！", "You're welcome! It was fun.", "どういたしまして！ たのしかったわ。"],
    ]),
    T("Now let's switch! You're Stella Moss, and I'm the reporter. What was the hardest part?", "こんどは こうたい！ きみが ステラ・モスで、ぼくが きしゃ。いちばん たいへん だったのは なに？", [
      ["Many people said no, but I never gave up.", "たくさんの ひとに だめと いわれたけど、ぜったいに あきらめなかったの。", "That's so brave!", "すごく ゆうきが あるね！"],
      ["Many people said no, but I never gave up. I kept studying.", "たくさんの ひとに だめと いわれたけど、ぜったいに あきらめなかったの。べんきょうを つづけたわ。", "You kept studying? Amazing!", "べんきょうを つづけたの？ すごい！"],
    ]),
    T("That's all my questions. Thank you for your time!", "しつもんは これで ぜんぶ。じかんを とって くれて ありがとう！", [
      ["You're welcome. Keep asking questions!", "どういたしまして。これからも しつもんを つづけてね！", "I will! I have so many questions!", "うん！ しつもんが いっぱい あるんだ！"],
      ["You're welcome! Good luck with your report!", "どういたしまして！ きじ、がんばってね！", "Thanks! I'll write it tonight!", "ありがとう！ こんや かくね！"],
    ]),
  ], ["That was a great interview! Let's write it in our notebooks!", "すてきな インタビュー だったね！ ノートに かこう！"]),

  L(925, "haru", [
    T("Let's pretend I'm Old Tock. Tick, tock! Welcome to Hero Presentation Day! Professor Nib is watching, too. Who wants to go first?", "ぼくは オールド・トックって ことに しよう。チク、タク！ ヒーロー はっぴょうかいへ ようこそ！ ニブせんせいも みて いるよ。だれから はじめる？", [
      ["Me! I'd like to talk about my hero.", "わたし！ わたしの ヒーローに ついて はなしたいです。", "Wonderful! Come up to the stage.", "すばらしい！ ステージに あがって。"],
      ["I'll go first! I'd like to talk about my hero.", "わたしが さいしょに いく！ わたしの ヒーローに ついて はなしたいです。", "Thank you! The stage is yours.", "ありがとう！ ステージは きみの もの だよ。"],
    ]),
    T("So, who is your hero?", "それで、きみの ヒーローは だれ？", [
      ["My hero is Old Tock!", "わたしの ヒーローは オールド・トック です！", "Me? Tick, tock! I'm so happy!", "ぼく？ チク、タク！ すごく うれしい！"],
      ["It's you! You're my hero!", "あなた だよ！ あなたが わたしの ヒーロー！", "Me? Oh my, my pendulum is shaking!", "ぼく？ わあ、ふりこが ふるえちゃう！"],
    ]),
    T("Tell everyone your reasons!", "みんなに りゆうを おしえて！", [
      ["There are two reasons. First, he is kind. Second, he always shows us the way.", "りゆうは 2つ あります。1つめ、やさしい ところ。2つめ、いつも みちを おしえて くれる ところ。", "Kind, and he shows the way? Tick, tock, I'm blushing!", "やさしくて、みちを おしえる？ チク、タク、てれちゃう！"],
      ["There are two reasons. First, he is kind. Second, he always shows us the way. He's the best!", "りゆうは 2つ あります。1つめ、やさしい ところ。2つめ、いつも みちを おしえて くれる ところ。さいこう です！", "The best? Oh, my face is getting red!", "さいこう？ わあ、かおが あかく なっちゃう！"],
    ]),
    T("That's a wonderful speech! How do you finish it?", "すばらしい スピーチ！ さいごは どう しめくくる？", [
      ["Thank you for listening.", "きいて くれて ありがとう。", "Everyone is clapping! Clap, clap!", "みんな はくしゅ してる！ パチパチ！"],
      ["Thank you for listening! Any questions?", "きいて くれて ありがとう！ しつもんは ありますか？", "No questions. Just a big clap!", "しつもんは なし。おおきな はくしゅ だけ！"],
    ]),
    T("Now it's my turn! I'd like to talk about my hero, Stella Moss. She never gave up. That's my speech!", "こんどは ぼくの ばん！ ぼくの ヒーロー、ステラ・モスに ついて はなしたいです。ステラは ぜったいに あきらめませんでした。これで ぼくの スピーチは おわり！", [
      ["That was a great presentation!", "すばらしい はっぴょう だったよ！", "Thanks! I was a little nervous.", "ありがとう！ ちょっと きんちょう したよ。"],
      ["That was a great presentation! I like Stella, too.", "すばらしい はっぴょう だったよ！ わたしも ステラが すき。", "Stella fans! Tick, tock!", "ステラの ファン どうし！ チク、タク！"],
    ]),
    T("Look! Something is shining in the Time Map! What is it?", "みて！ ときの ちずで なにかが ひかってる！ なにかな？", [
      ["It's the fifth golden gear!", "5つめの きんいろの ギアだ！", "Yes! Five gears now!", "そう！ これで ギアが 5つ！"],
      ["The fifth golden gear! Hooray!", "5つめの きんいろの ギア！ やったあ！", "Hooray! It's so bright!", "やったあ！ すごく あかるい！"],
    ]),
  ], ["Tick, tock! Only one more gear to go!", "チク、タク！ あと ギアは 1つ だけ！"]),

  L(926, "riko", [
    T("Let's pretend I'm Professor Nib. Squeak! Welcome to my library. Here is Stella Moss's biography. What was her biggest challenge?", "わたしは ニブせんせいって ことに しよう。チュー！ わたしの としょしつへ ようこそ。これが ステラ・モスの でんき。ステラの いちばん おおきな こんなんは なんだった？", [
      ["Many people said girls couldn't be scientists.", "おんなのこは かがくしゃに なれないって、たくさんの ひとが いったの。", "Yes. That was very unfair.", "そう。それは とても ふこうへい だったわね。"],
      ["Her family was poor, so she studied with library books.", "いえが まずしかったから、としょかんの ほんで べんきょう したの。", "That was hard, too. Many people also said girls couldn't be scientists.", "それも たいへん だったわね。おんなのこは かがくしゃに なれないって いう ひとも たくさん いたの。"],
      ["Her first telescope broke.", "さいしょの ぼうえんきょうが こわれたの。", "That was hard, too. But she built a new one!", "それも たいへん だったわね。でも あたらしいのを つくったのよ！"],
    ]),
    T("And what is the main idea of the book?", "それで、この ほんで いちばん いいたい ことは なに？", [
      ["She never gave up on her dream.", "ステラは ゆめを ぜったいに あきらめなかった。", "Exactly! Squeak!", "そのとおり！ チュー！"],
      ["I think she never gave up on her dream.", "ステラは ゆめを ぜったいに あきらめなかった ことだと おもう。", "I think so, too! That's the main idea.", "わたしも そう おもう！ それが いちばん いいたい ことね。"],
    ]),
    T("Now let's switch! You're the professor, and I'm the student. What do you say first?", "こんどは こうたい！ きみが せんせいで、わたしが せいと。さいしょに なんて いう？", [
      ["Read the biography. What was her biggest challenge?", "でんきを よんで ください。ステラの いちばん おおきな こんなんは なんでしたか？", "OK! Let me think.", "はい！ かんがえて みます。"],
      ["Welcome! Read the biography. What was her biggest challenge?", "ようこそ！ でんきを よんで ください。ステラの いちばん おおきな こんなんは なんでしたか？", "OK! I'm reading now.", "はい！ いま よんで います。"],
    ]),
    T("I think her first telescope broke. That was hard! Now ask me one more question!", "さいしょの ぼうえんきょうが こわれた ことだと おもいます。たいへん でした！ じゃあ、もう 1つ しつもんを して ください。", [
      ["What is the main idea?", "いちばん いいたい ことは なんですか？", "She never stopped trying. She kept her dream!", "ステラは ずっと ちょうせんを つづけたの。ゆめを すてなかったのよ！"],
      ["Nice answer! What is the main idea?", "いい こたえ！ いちばん いいたい ことは なんですか？", "Thank you! She kept her dream all her life!", "ありがとう！ ステラは いっしょう ゆめを すてなかったの！"],
    ]),
    T("That was fun! What did you learn from Stella's story?", "たのしかった！ ステラの おはなしから なにを まなんだ？", [
      ["I learned to never give up.", "ぜったいに あきらめない ことを まなんだよ。", "Me too! Let's never give up!", "わたしも！ ぜったいに あきらめないで いようね！"],
      ["I learned that dreams are important.", "ゆめは だいじ だって まなんだよ。", "Yes! Dreams give us power.", "そうね！ ゆめは ちからを くれるわ。"],
      ["I learned 〇〇.", "〇〇 を まなんだよ。", "That's a great thing to learn!", "それは すてきな まなび だね！"],
    ]),
  ], ["And later, she opened a free star school. What a life!", "それに その あと、むりょうの ほしの がっこうも ひらいたのよ。すごい いっしょうね！"]),

  L(927, "kiko", [
    T("Let's pretend I'm Old Tock. Tick, tock! Welcome to the History Quiz Show! Are you ready?", "わたしは オールド・トックって ことに しよう。チク、タク！ れきし クイズショーへ ようこそ！ じゅんびは いい？", [
      ["Yes! I'm ready!", "うん！ じゅんび できたよ！", "Wonderful! Put your hand on the buzzer!", "すばらしい！ はやおし ボタンに てを おいて！"],
      ["Yes! Let's play!", "うん！ やろう！", "OK! Put your hand on the buzzer!", "よし！ はやおし ボタンに てを おいて！"],
    ]),
    T("Here's the first question! When was the first airplane flight?", "だい 1もん！ さいしょの ひこうきの ひこうは いつ だった？", [
      ["Buzz! It was in 1903.", "ピッ！ 1903ねん です。", "Correct! One point!", "せいかい！ 1てん！"],
      ["It was in 1903!", "1903ねん です！", "Correct! One point for you!", "せいかい！ きみに 1てん！"],
    ]),
    T("Next question! Who invented the telephone?", "つぎの もんだい！ でんわを はつめい したのは だれ？", [
      ["Buzz! Alexander Graham Bell did, in 1876.", "ピッ！ アレクサンダー・グラハム・ベルです。1876ねん です。", "Correct! Two points!", "せいかい！ 2てん！"],
      ["Alexander Graham Bell did, in 1876!", "アレクサンダー・グラハム・ベルです。1876ねん です！", "Correct! You're on fire!", "せいかい！ ちょうしが いいね！"],
    ]),
    T("Now you're the quiz master! Ask me a question!", "こんどは きみが もんだいを だす ばん！ わたしに クイズを だして！", [
      ["When was the first airplane flight?", "さいしょの ひこうきの ひこうは いつ だった？", "Buzz! It was in 1903!", "ピッ！ 1903ねん！"],
      ["Who invented the telephone?", "でんわを はつめい したのは だれ？", "Buzz! Alexander Graham Bell did, in 1876!", "ピッ！ アレクサンダー・グラハム・ベル。1876ねん！"],
      ["When did people first walk on the moon?", "ひとが はじめて つきを あるいたのは いつ？", "Buzz! In 1969!", "ピッ！ 1969ねん！"],
    ]),
    T("Am I right?", "あってる？", [
      ["That's right! One point for you!", "せいかい！ あなたに 1てん！", "Hooray! Tick, tock!", "やったあ！ チク、タク！"],
      ["That's right! You're so smart!", "せいかい！ すごく かしこいね！", "Ha ha! I'm a very old clock, you know!", "あはは！ だって とても ふるい とけい だからね！"],
    ]),
  ], ["What a great game! History is so much fun!", "すてきな しょうぶ！ れきしって すごく たのしいね！"]),

  L(928, "birimo", [
    T("Let's pretend I'm Professor Nib. Squeak! Let's write hero reports. Who is your hero?", "ぼくは ニブせんせいって ことに しよう。チュー！ ヒーロー レポートを かこう。きみの ヒーローは だれ？", [
      ["My hero is my grandma. She was born in 1950. I respect her because she is always kind.", "わたしの ヒーローは おばあちゃん。1950ねんに うまれたの。いつも やさしいから そんけい してるの。", "A kind grandma! Wonderful.", "やさしい おばあちゃん！ すてき。"],
      ["My hero is my grandma. I respect her because she helps everyone.", "わたしの ヒーローは おばあちゃん。みんなを たすけるから そんけい してるの。", "She helps everyone? What a hero!", "みんなを たすけるの？ すごい ヒーロー！"],
    ]),
    T("Can you give an example?", "れいを あげられる？", [
      ["Sure. She makes soup for our neighbors when they're sick.", "うん。きんじょの ひとが びょうきの とき、スープを つくって あげるの。", "Soup for sick neighbors! So kind!", "びょうきの ひとに スープ！ やさしいね！"],
      ["Sure! She helps me with my homework every day.", "うん！ まいにち しゅくだいを てつだって くれるの。", "Every day? She's a great helper!", "まいにち？ すごく たすけて くれるんだね！"],
    ]),
    T("Good start! Do you have a question for me?", "いい スタート！ ぼくに なにか しつもん ある？", [
      ["Yes! Can you check my report?", "うん！ わたしの レポートを みて くれる？", "Of course! Let me see. It's very easy to read!", "もちろん！ みせて。とても よみやすいよ！"],
      ["Yes! How many reasons do I need?", "うん！ りゆうは いくつ いるの？", "Two reasons! You have one. Let's add one more!", "2つ だよ！ いまは 1つ だね。もう 1つ たそう！"],
    ]),
    T("Now let's switch! You're the professor. Tell the class how to write a hero report!", "こんどは こうたい！ きみが せんせい。ヒーロー レポートの かきかたを クラスに おしえて！", [
      ["First, write who your hero is. Then, give two reasons.", "まず、ヒーローが だれかを かいて ください。つぎに、りゆうを 2つ かいて ください。", "OK! I'll start now.", "はい！ いまから かきます。"],
      ["Listen, everyone! First, write who your hero is. Then, give two reasons.", "みなさん、きいて ください！ まず、ヒーローが だれかを かいて ください。つぎに、りゆうを 2つ かいて ください。", "OK! That's easy to understand.", "はい！ わかりやすいです。"],
    ]),
    T("I finished! Can you check my report?", "かけた！ ぼくの レポートを みて くれる？", [
      ["Sure. Your reasons are clear!", "いいよ。りゆうが わかりやすいね！", "Hooray! Thank you!", "やったあ！ ありがとう！"],
      ["Sure! Your report is great. Your reasons are clear!", "いいよ！ すてきな レポート だね。りゆうが わかりやすいよ！", "Really? I'm so happy! Squeak!", "ほんと？ すごく うれしい！ チュー！"],
    ]),
  ], ["Hero reports are so fun to write! Squeak!", "ヒーロー レポートを かくのって すごく たのしいね！ チュー！"]),

  L(929, "haru", [
    T("Let's pretend I'm Old Tock. Tick, tock! Let's take a goodbye walk through the corridor. Are you ready?", "ぼくは オールド・トックって ことに しよう。チク、タク！ かいろうを さよなら さんぽ しよう。じゅんびは いい？", [
      ["Yes! Let's go!", "うん！ いこう！", "Tick, tock! This way!", "チク、タク！ こっちだよ！"],
      ["Yes, but I'm a little sad.", "うん、でも ちょっと さみしいな。", "Me too. But we have so many memories!", "ぼくも。でも おもいでが たくさん あるよ！"],
    ]),
    T("Here's the castle door! What do you remember?", "おしろの とびらだ！ なにを おぼえてる？", [
      ["People used to live in this castle. It was built long ago.", "むかし、この おしろに ひとが すんで いたんだよね。ずっと むかしに たてられたの。", "Yes! It was built in 1600.", "そう！ 1600ねんに たてられたんだ。"],
      ["This castle was built in 1600. It has big stone walls!", "この おしろは 1600ねんに たてられたの。おおきな いしの かべが あるよ！", "Yes! The walls are still strong.", "そう！ かべは いまでも じょうぶ なんだ。"],
    ]),
    T("Next, look at this clay pot. Tell me about it!", "つぎは この どきを みて。どきの こと、おしえて！", [
      ["This pot was made about 5,000 years ago.", "この どきは やく 5000ねん まえに つくられたんだよ。", "That's right! Made with clay and fire.", "そのとおり！ ねんどと ひで つくられたんだ。"],
      ["This pot was made about 5,000 years ago by people who lived here.", "この どきは やく 5000ねん まえに、ここに すんで いた ひとたちが つくったんだよ。", "Yes! They made it by hand.", "そう！ てで つくったんだ。"],
    ]),
    T("Guess what? This pot is even older than me!", "ねえ きいて！ この どきは ぼくより もっと ふるいんだ！", [
      ["Wow, it's so old!", "わあ、すごく ふるいね！", "Ha ha! Yes, and I'm old, too!", "あはは！ うん、ぼくも ふるいけどね！"],
      ["Wow, it's so old! Older than a clock!", "わあ、すごく ふるいね！ とけいより ふるい！", "Ha ha! Older than any clock!", "あはは！ どんな とけいより ふるいよ！"],
    ]),
    T("Here's the Time Theater. Do you remember our first visit?", "ときの げきじょうだ。はじめて きた ときの こと、おぼえてる？", [
      ["Yes! When we arrived, the show had already started.", "うん！ わたしたちが ついた とき、ショーは もう はじまって いたよね。", "Ha ha! You came in so quietly.", "あはは！ すごく しずかに はいって きたよね。"],
      ["Yes! We were late. The lights had already gone down.", "うん！ おくれちゃったの。あかりは もう くらく なって いたよね。", "Ha ha! We tiptoed to our seats.", "あはは！ つまさきで せきまで いったね。"],
    ]),
    T("The theater has one more show today. What do you want to say to your friends?", "げきじょうでは きょう もう 1かい ショーが あるよ。ともだちに なんて いいたい？", [
      ["Let's not be late this time!", "こんどは おくれないように しようね！", "Good idea! Let's go early!", "いい かんがえ！ はやめに いこう！"],
      ["Let's not be late this time! Let's go now!", "こんどは おくれないように しようね！ いま いこう！", "Yes! Hurry, hurry! Tick, tock!", "うん！ いそげ、いそげ！ チク、タク！"],
    ]),
  ], ["Tick, tock! I'll miss you all. Come back anytime!", "チク、タク！ みんなが いないと さみしく なるよ。いつでも また きてね！"]),

  L(930, "riko", [
    T("Let's pretend I'm Old Tock. Tick, tock! Welcome to the History Festival! What did you bring?", "わたしは オールド・トックって ことに しよう。チク、タク！ れきし フェスティバルへ ようこそ！ なにを もって きたの？", [
      ["Here's a picture of my grandpa's bike shop.", "これは おじいちゃんの じてんしゃやさんの しゃしん だよ。", "What a nice old shop!", "すてきな ふるい おみせ！"],
      ["Here's my report about Marie Curie.", "これは マリー・キュリーに ついての レポート だよ。", "Marie Curie! A great scientist!", "マリー・キュリー！ すごい かがくしゃ だね！"],
      ["Here's my report about 〇〇.", "これは 〇〇 に ついての レポート だよ。", "Wonderful! I want to read it!", "すばらしい！ よんで みたいな！"],
    ]),
    T("What did you enjoy most in the Corridor of Time?", "ときの かいろうで いちばん たのしかった ことは なに？", [
      ["I liked the castle. It was built in 1600!", "おしろが よかった。1600ねんに たてられたんだよ！", "Yes! Those big stone walls!", "そう！ あの おおきな いしがき！"],
      ["I liked the old toys. Children used to make their own toys!", "むかしの おもちゃが よかった。こどもたちは じぶんで おもちゃを つくって いたんだよ！", "Yes! Paper kites and wooden tops!", "そう！ かみの たこや きの こま！"],
      ["I liked 〇〇.", "〇〇 が よかった。", "Me too! That was fun.", "わたしも！ たのしかったね。"],
    ]),
    T("So, what do you think? What is history?", "じゃあ、どう おもう？ れきしって なに？", [
      ["History is the story of people like us.", "れきしは わたしたち みたいな ひとたちの おはなし だよ。", "Tick, tock! That's beautiful.", "チク、タク！ すてきな ことば。"],
      ["I think history is the story of people like us.", "れきしは わたしたち みたいな ひとたちの おはなし だと おもう。", "I think so, too!", "わたしも そう おもう！"],
    ]),
    T("Look at the Time Map! What do you see?", "ときの ちずを みて！ なにが みえる？", [
      ["Congratulations! All six gears are shining!", "おめでとう！ 6つの ギアが ぜんぶ ひかってる！", "Congratulations to you, too! You found them all.", "きみも おめでとう！ ぜんぶ みつけたね。"],
      ["Wow! Congratulations! All six gears are shining!", "わあ！ おめでとう！ 6つの ギアが ぜんぶ ひかってる！", "Thank you for finding them all!", "ぜんぶ みつけて くれて ありがとう！"],
    ]),
    T("Listen! Click, click! Something is happening over there!", "きいて！ カチッ、カチッ！ あそこで なにかが おきてる！", [
      ["Look! The last door is opening!", "みて！ さいごの とびらが ひらいて いく！", "Yes! Bright light is coming in!", "そう！ まぶしい ひかりが はいって くる！"],
      ["Look! The last door is opening! It's so bright!", "みて！ さいごの とびらが ひらいて いく！ すごく まぶしい！", "Yes! I can feel the warm sun!", "うん！ あたたかい おひさまを かんじる！"],
    ]),
    T("Where does this door go?", "この とびらは どこに つながってるの？", [
      ["It's the Desert of the Sun!", "たいようの さばくだ！", "Yes! A new adventure is waiting!", "そう！ あたらしい ぼうけんが まってるよ！"],
      ["It's the Desert of the Sun! It looks so hot!", "たいようの さばくだ！ すごく あつそう！", "Yes! Bring lots of water!", "そう！ みずを たくさん もって いってね！"],
    ]),
  ], ["Tick, tock! Goodbye, my friends. Have a great adventure!", "チク、タク！ さようなら、みんな。すてきな ぼうけんを してね！"]),
];
