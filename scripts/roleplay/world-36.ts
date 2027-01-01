/**
 * run20 A: ワールド36（L1051〜1080・しんかいの みやこ）の ロールプレイ台本。
 * 小6（4〜6 ターン）。5 ターン 15・6 ターン 15。
 * ふりかえり・はっぴょう・ワールドの おわりの レッスンと、L1066〜1080 の しつもん・はっぴょうの レッスン
 * （目標の「A ― B」の りょうほうを 子どもが いう ため「Now let's switch!」を はさむ）は 6 ターン。
 * 相手の セリフの あとに 子どもが こたえ、相手は その こたえに 反応する。
 * 日本語は ひらがな・カタカナ だけ（ワールド1〜22 と そろえる）。
 */
import { L, T, type LessonRolePlay } from "./helpers";

export const WORLD_36: LessonRolePlay[] = [
  L(1051, "kiko", [
    T("Let's pretend I'm Lumi, a little lanternfish. I'm swimming next to your submarine! Hi! What can you see through the porthole?", "わたしは ちいさな ハダカイワシの ルミって ことに しよう。きみたちの せんすいていの よこを およいで いるの！ やあ！ まるい まどから なにが みえる？", [
      ["Everything is getting darker!", "どんどん くらく なって いくよ！", "That's right. We're going deeper and deeper.", "そうなの。どんどん ふかく もぐって いるのよ。"],
      ["Hi, Lumi! Everything is getting darker! I can see you, too!", "やあ、ルミ！ どんどん くらく なって いくよ！ きみも みえるよ！", "Ha ha! My blue spots are easy to see in the dark.", "あはは！ わたしの あおい てんは くらやみで よく みえるでしょ。"],
    ]),
    T("Do you know why it's so dark down here?", "ここが どうして こんなに くらいか しってる？", [
      ["Yes! This is the place where light never reaches.", "うん！ ここは ひかりが けっして とどかない ばしょ なんだ。", "Exactly! Below about 1,000 meters, it's completely dark.", "そのとおり！ 1000メートルより ふかい ところは まっくらなの。"],
      ["Yes. Sunlight can't reach this deep. This is the place where light never reaches.", "うん。ひの ひかりは こんなに ふかくまで とどかない。ここは ひかりが けっして とどかない ばしょ なんだ。", "You know a lot! There's no sunlight at all down here.", "よく しってるね！ ここには ひの ひかりが まったく ないの。"],
    ]),
    T("Look down! Can you see the soft blue lights? We're here! Welcome to Deep Sea City!", "したを みて！ やさしい あおい ひかりが みえる？ ついたよ！ しんかいの みやこへ ようこそ！", [
      ["Yes! Wow, it's like a city of glass!", "うん！ わあ、ガラスの まち みたい！", "Yes! The domes are full of air, so you can breathe inside.", "そう！ ドームの なかは くうきで いっぱい だから、いきが できるのよ。"],
      ["Yes, I can! Thank you! It's like a city of glass!", "うん、みえる！ ありがとう！ ガラスの まち みたい！", "You're welcome! You can breathe inside the domes, too.", "どういたしまして！ ドームの なかでは いきも できるのよ。"],
    ]),
    T("You came all the way from the surface! What did you see there?", "うみの うえから ずっと きたのね！ そこで なにを みたの？", [
      ["I saw blue water and lots of little fish.", "あおい みずと ちいさな さかなを たくさん みたよ。", "The sunny sea! I've never seen it. Lucky you!", "ひの あたる うみ！ わたし、みた ことが ないの。いいなあ！"],
      ["I saw a big sea turtle. It was swimming near the surface!", "おおきな ウミガメを みたよ。うみの うえの ほうを およいで いたの！", "A sea turtle! Mr. Oswin is a turtle, too. You'll meet him soon!", "ウミガメ！ オズウィンさんも カメなの。もうすぐ あえるわよ！"],
      ["I saw 〇〇.", "〇〇 を みたよ。", "Wow! What a fun trip!", "わあ！ たのしい たび だったのね！"],
    ]),
    T("Now let's switch! You're Lumi, and I'm a visitor in a submarine. Hello! I'm going down, down, down!", "こんどは こうたい！ きみが ルミで、わたしが せんすいていに のった おきゃくさん。こんにちは！ どんどん もぐって いくよ！", [
      ["Hello! What can you see through the porthole?", "こんにちは！ まるい まどから なにが みえる？", "Everything is getting darker! Oh, I can see you!", "どんどん くらく なって いくよ！ あっ、きみが みえる！"],
      ["Hi! I'm swimming next to you! What can you see through the porthole?", "やあ！ きみの よこを およいで いるよ！ まるい まどから なにが みえる？", "Everything is getting darker! But I can see your blue spots!", "どんどん くらく なって いくよ！ でも きみの あおい てんが みえる！"],
    ]),
    T("The submarine just stopped! Wow, look at those domes!", "せんすいていが とまった！ わあ、あの ドームを みて！", [
      ["Welcome to Deep Sea City!", "しんかいの みやこへ ようこそ！", "Thank you! Wow, it's like a city of glass!", "ありがとう！ わあ、ガラスの まち みたい！"],
      ["Welcome to Deep Sea City! This is the place where light never reaches.", "しんかいの みやこへ ようこそ！ ここは ひかりが けっして とどかない ばしょ なの。", "No light at all? But the domes are glowing! It's so beautiful!", "ひかりが ぜんぜん ないの？ でも ドームが ひかってる！ すごく きれい！"],
    ]),
  ], ["Thank you, Lumi! Let's explore Deep Sea City together!", "ありがとう、ルミ！ いっしょに しんかいの みやこを たんけん しよう！"]),

  L(1052, "birimo", [
    T("Let's pretend I'm Lumi. Welcome to the aquarium hall! Look through the big windows. What can you see?", "ぼくは ルミって ことに しよう。すいぞくかんの ホールへ ようこそ！ おおきな まどから のぞいて みて。なにが みえる？", [
      ["Wow! Some deep-sea fish make their own light.", "わあ！ しんかいの さかなには じぶんで ひかりを つくる ものが いるんだ。", "That's right! My blue spots glow, too. Blink, blink!", "そのとおり！ ぼくの あおい てんも ひかるよ。ピカッ、ピカッ！"],
      ["So many glowing fish! Some deep-sea fish make their own light.", "ひかる さかなが いっぱい！ しんかいの さかなには じぶんで ひかりを つくる ものが いるんだ。", "Yes! They're like tiny stars in the dark.", "そう！ くらやみの なかの ちいさな ほし みたいでしょ。"],
    ]),
    T("Why do they glow? Just to look pretty?", "どうして ひかるの？ きれいに みせる ため だけ？", [
      ["Not only that. They glow to find food, to hide, and to talk to each other.", "それ だけじゃ ないよ。えさを みつける ため、かくれる ため、それから おたがいに はなす ために ひかるんだ。", "To talk? Wow, I didn't know that!", "はなす ため？ わあ、しらなかった！"],
      ["No! To find food, to hide, and to talk to each other. The sign says so.", "ちがうよ！ えさを みつける ため、かくれる ため、おたがいに はなす ため。かんばんに そう かいて あるよ。", "Good reading! So the lights have jobs!", "よく よんだね！ ひかりには しごとが あるんだ！"],
    ]),
    T("Now let's switch! You're Lumi, and I'm a visitor. Look at all these glowing fish! Ask me a question!", "こんどは こうたい！ きみが ルミで、ぼくが おきゃくさん。ひかる さかなが いっぱい！ ぼくに しつもん して！", [
      ["Why do they glow?", "どうして ひかるの？", "To find food, to hide, and to talk to each other!", "えさを みつける ため、かくれる ため、おたがいに はなす ため！"],
      ["Look at all the lights! Why do they glow?", "ひかりが いっぱい！ どうして ひかるの？", "Let me think. To find food, to hide, and to talk to each other!", "えーと。えさを みつける ため、かくれる ため、おたがいに はなす ため！"],
    ]),
    T("Let's switch back! I'm Lumi again. Now look over there, near the rocks!", "また こうたい！ ぼくが ルミに もどるね。こんどは あそこ、いわの ちかくを みて！", [
      ["Look at that fish!", "あの さかなを みて！", "Oh, that's an anglerfish!", "あっ、あれは チョウチンアンコウ だよ！"],
      ["Look at that fish! It's so big!", "あの さかなを みて！ すごく おおきい！", "Yes! That's an anglerfish!", "そう！ あれは チョウチンアンコウ だよ！"],
    ]),
    T("Look closely at its head!", "あたまを よく みて！", [
      ["No way! It has a glowing lure on its head!", "ええっ！ あたまに ひかる ルアーが ついてる！", "Yes! The light attracts small fish. So clever!", "そう！ その ひかりで ちいさな さかなを よせるんだ。かしこいね！"],
      ["No way! It has a glowing lure on its head! It's like a fishing rod!", "ええっ！ あたまに ひかる ルアーが ついてる！ つりざお みたい！", "Exactly! It uses light like a fishing rod.", "そのとおり！ ひかりを つりざお みたいに つかうんだ。"],
    ]),
  ], ["Blink, blink! That means thank you! Come back to the aquarium hall soon!", "ピカッ、ピカッ！ ありがとうって いみ だよ！ また すいぞくかんの ホールに きてね！"]),

  L(1053, "haru", [
    T("Let's pretend I'm Dr. Vale. Welcome to the observation room! Look out the window. Why is it so dark outside?", "ぼくは ヴェイルはかせって ことに しよう。みはらしの へやへ ようこそ！ まどの そとを みて。そとは どうして こんなに くらいのかな？", [
      ["The reason why it's dark is that sunlight can't reach this deep.", "くらい りゆうは、ひの ひかりが こんなに ふかくまで とどかない から です。", "Excellent! That's the right reason.", "すばらしい！ ただしい りゆう ですね。"],
      ["I think the reason why it's dark is that sunlight can't reach this deep.", "くらい りゆうは、ひの ひかりが こんなに ふかくまで とどかない から だと おもいます。", "Great thinking! You're right.", "よく かんがえたね！ そのとおり。"],
    ]),
    T("How do you know?", "どうして わかったの？", [
      ["The depth chart says so.", "ふかさの ひょうに そう かいて ある から です。", "Good! Charts are great sources.", "いいね！ ひょうは しらべるのに とても やくに たつよ。"],
      ["I read it on a sign in the hall.", "ホールの かんばんで よみました。", "Nice! Signs can teach us a lot.", "いいね！ かんばんからも たくさん まなべるね。"],
    ]),
    T("Now let's read the chart together. How far does sunlight reach?", "じゃあ、いっしょに ひょうを よもう。ひの ひかりは どこまで とどくのかな？", [
      ["Bright sunlight reaches only the top 200 meters.", "あかるい ひの ひかりが とどくのは、うえの 200メートル だけ です。", "Right! And we're at 3,800 meters.", "そのとおり！ そして ここは 3800メートル。"],
      ["Let me see. Bright sunlight reaches only the top 200 meters.", "えーと。あかるい ひの ひかりが とどくのは、うえの 200メートル だけ です。", "Good reading! We're much deeper than that.", "よく よめたね！ ここは それより ずっと ふかいんだ。"],
    ]),
    T("So what's it like below 1,000 meters?", "じゃあ、1000メートルより ふかい ところは どんな ようす？", [
      ["It's completely dark and very cold.", "まっくらで、とても つめたい です。", "Yes! The water is about 2 to 4 degrees.", "そう！ みずは 2どから 4どくらい なんだ。"],
      ["It's completely dark and very cold. I'm glad we're inside!", "まっくらで、とても つめたい です。なかに いて よかった！", "Ha ha! Yes, the domes are warm inside.", "あはは！ そうだね、ドームの なかは あたたかいよ。"],
    ]),
    T("Now it's your turn. Ask me about the chart!", "こんどは きみの ばん。ひょうの ことを ぼくに きいて！", [
      ["How far does sunlight reach?", "ひの ひかりは どこまで とどくの？", "Bright sunlight reaches only the top 200 meters. Great question!", "あかるい ひの ひかりは うえの 200メートル だけ。いい しつもん！"],
      ["What's it like below 1,000 meters?", "1000メートルより ふかい ところは どんな ようす？", "It's completely dark and very cold. Great question!", "まっくらで、とても つめたいんだ。いい しつもん！"],
    ]),
  ], ["You read the chart like a real scientist! The deep sea is full of secrets.", "ほんものの かがくしゃ みたいに ひょうが よめたね！ しんかいは ひみつで いっぱい だよ。"]),

  L(1054, "riko", [
    T("Let's pretend I'm Dr. Vale. Here's my research card about pressure. What does pressure do?", "わたしは ヴェイルはかせって ことに しよう。これが すいあつの けんきゅう カードよ。すいあつって なにを するの？", [
      ["The water pushes harder and harder as you go deeper.", "ふかく もぐるほど、みずが どんどん つよく おすんです。", "Right! At 4,000 meters, it pushes about 400 times harder than at the surface.", "そのとおり！ 4000メートルでは、うみの ひょうめんより やく 400ばいも つよく おすの。"],
      ["It means the water pushes harder and harder as you go deeper.", "ふかく もぐるほど、みずが どんどん つよく おすって ことです。", "Exactly! It pushes about 400 times harder at 4,000 meters.", "そのとおり！ 4000メートルでは やく 400ばいよ。"],
    ]),
    T("So how do fish live out there?", "じゃあ、さかなは そとで どうやって くらして いるのかしら？", [
      ["Deep-sea animals have special bodies.", "しんかいの いきものは とくべつな からだを もって いるんです。", "That's right! Let's look at the card.", "そのとおり！ カードを みて みましょう。"],
      ["I know! Deep-sea animals have special bodies.", "しってる！ しんかいの いきものは とくべつな からだを もって いるんだ。", "Wonderful! You know a lot.", "すばらしい！ よく しってるわね。"],
    ]),
    T("Why don't they get crushed?", "どうして つぶれないの？", [
      ["Because many of them have soft bodies and no air sacs.", "おおくは からだが やわらかくて、くうきの ふくろが ない から です。", "Excellent! So the pressure doesn't crush them.", "すばらしい！ だから すいあつで つぶれないのね。"],
      ["Because many of them have soft bodies and no air sacs. The card says so.", "おおくは からだが やわらかくて、くうきの ふくろが ない から です。カードに そう かいて あります。", "Good reading! The card is a great source.", "よく よめたわね！ カードは とても たよりに なるのよ。"],
    ]),
    T("Some of them have really big eyes. Why do you think they have big eyes?", "なかには とても おおきな めを もつ ものも いるの。どうして だと おもう？", [
      ["I think big eyes help them catch tiny bits of light.", "おおきな めは、ちいさな ひかりを とらえるのに やくだつと おもう。", "Great thinking! It's so dark down here.", "よく かんがえたわね！ ここは とても くらいもの。"],
      ["Because it's so dark down here.", "ここは とても くらい から。", "Yes! Big eyes catch tiny bits of light.", "そう！ おおきな めは ちいさな ひかりを とらえるの。"],
    ]),
    T("Now let's switch! You're Dr. Vale, and I'm your student. Give me a quiz!", "こんどは こうたい！ きみが ヴェイルはかせで、わたしが せいと。わたしに クイズを だして！", [
      ["What does pressure do?", "すいあつって なにを するの？", "The water pushes harder and harder as you go deeper!", "ふかく もぐるほど、みずが どんどん つよく おすの！"],
      ["Why don't they get crushed?", "どうして つぶれないの？", "Because many of them have soft bodies and no air sacs!", "おおくは からだが やわらかくて、くうきの ふくろが ない から！"],
    ]),
  ], ["What a great quiz! Now let's go see the dumbo octopus. Flap, flap!", "すてきな クイズ だった！ さあ、メンダコを みに いこう。パタパタ！"]),

  L(1055, "kiko", [
    T("Let's pretend I'm Lumi. Welcome to the Deep Sea Wonder Talk in the garden dome! Do you have an amazing fact for me?", "わたしは ルミって ことに しよう。にわの ドームの しんかい ふしぎ トークへ ようこそ！ わたしに おどろきの じじつを おしえて くれる？", [
      ["Yes! One amazing fact is that giant squid have eyes as big as plates.", "うん！ ひとつ おどろきの じじつは、ダイオウイカの めが おさらくらい おおきい ことだよ。", "As big as plates? Wow!", "おさらくらい？ わあ！"],
      ["Yes! One amazing fact is that giant squid have eyes as big as plates. They're about 27 centimeters across!", "うん！ ひとつ おどろきの じじつは、ダイオウイカの めが おさらくらい おおきい ことだよ。やく 27センチも あるんだ！", "Twenty-seven centimeters? That's bigger than my whole body!", "27センチ？ わたしの からだ ぜんぶより おおきい！"],
    ]),
    T("Where did you find that?", "それ、どこで みつけたの？", [
      ["I read it on a sign in the aquarium hall.", "すいぞくかんの ホールの かんばんで よんだんだ。", "The aquarium hall! My cousins live there.", "すいぞくかんの ホール！ わたしの いとこたちが すんで いるの。"],
      ["I read it on a sign in the aquarium hall. It had a picture, too.", "すいぞくかんの ホールの かんばんで よんだんだ。えも あったよ。", "A picture! Then it's easy to remember.", "えが あったの！ それなら おぼえやすいね。"],
    ]),
    T("Do you have another fact?", "ほかにも おどろきの じじつは ある？", [
      ["Yes! Another amazing fact is that some fish make their own light.", "うん！ もう ひとつ おどろきの じじつは、じぶんで ひかりを つくる さかなが いる ことだよ。", "Just like me! Blink, blink!", "わたしと おなじ！ ピカッ、ピカッ！"],
      ["Sure! Another amazing fact is that some fish make their own light, like you!", "いいよ！ もう ひとつ おどろきの じじつは、きみ みたいに じぶんで ひかりを つくる さかなが いる ことだよ！", "Ha ha! Yes, my blue spots make light.", "あはは！ そう、わたしの あおい てんは ひかるのよ。"],
    ]),
    T("Now let's switch! You're Lumi, and I'll share a fact. Another amazing fact is that tube worms live near hot springs on the seafloor!", "こんどは こうたい！ きみが ルミで、わたしが じじつを しょうかい する ばん。もう ひとつ おどろきの じじつは、チューブワームが うみの そこの おんせんの ちかくに すんで いる ことよ！", [
      ["That's so cool!", "すっごーい！", "Right? They live without any sunlight!", "でしょ？ ひの ひかりが まったく なくても いきて いるの！"],
      ["That's so cool! Where did you find that?", "すっごーい！ それ、どこで みつけたの？", "I saw it on a poster in the Research Center.", "けんきゅう センターの ポスターで みたの。"],
    ]),
    T("Here's one more! Vampire squid have a scary name, but they eat marine snow, not blood!", "もう 1つ！ コウモリダコは なまえは こわそう だけど、ちじゃ なくて マリンスノーを たべるの！", [
      ["No way! Where did you find that?", "ええっ！ それ、どこで みつけたの？", "I read it on a sign in the aquarium hall!", "すいぞくかんの ホールの かんばんで よんだの！"],
      ["Ha ha! So they're not real vampires! Where did you find that?", "あはは！ ほんものの きゅうけつき じゃ ないんだ！ それ、どこで みつけたの？", "I read it on a sign in the garden dome!", "にわの ドームの かんばんで よんだの！"],
    ]),
    T("Let's switch back! I'm Lumi again. Oh, look at the Lamp of Knowledge! What can you see?", "また こうたい！ わたしが ルミに もどるね。あっ、ちしきの ランプを みて！ なにが みえる？", [
      ["A glowing pearl!", "ひかる しんじゅ！", "Yes! It's your first pearl!", "そう！ きみたちの さいしょの しんじゅよ！"],
      ["Wow! A glowing pearl! It's our first pearl!", "わあ！ ひかる しんじゅ！ わたしたちの さいしょの しんじゅ だ！", "Your amazing facts made it glow!", "きみたちの おどろきの じじつで ひかったのよ！"],
    ]),
  ], ["What a wonderful Wonder Talk! The deep sea is full of amazing facts!", "すてきな ふしぎ トーク だったね！ しんかいは おどろきで いっぱい！"]),

  L(1056, "birimo", [
    T("Let's pretend I'm Dr. Vale. Welcome to the Research Center! Do you have a research question for me?", "ぼくは ヴェイルはかせって ことに しよう。けんきゅう センターへ ようこそ！ けんきゅうの といは ある？", [
      ["Yes. My research question is: How do deep-sea fish find food?", "うん。わたしの けんきゅうの といは「しんかいの さかなは どうやって えさを みつけるの？」です。", "Good one! That's a great research question.", "いい とい だね！ すばらしい けんきゅうの といだ。"],
      ["Yes! My research question is: How do deep-sea fish find food? It's so dark here!", "うん！ わたしの けんきゅうの といは「しんかいの さかなは どうやって えさを みつけるの？」です。ここは とても くらいから！", "Yes, it's very dark! Finding food must be hard.", "うん、とても くらいね！ えさを みつけるのは たいへん そうだ。"],
    ]),
    T("Why do you want to know that?", "どうして それが しりたいの？", [
      ["Because it's so dark down here. Finding food must be really hard.", "ここは とても くらい から。えさを みつけるのは すごく たいへん だと おもう。", "Good reason! Let's find out together.", "いい りゆう だね！ いっしょに しらべよう。"],
      ["Because I'm curious. Deep-sea fish can't see much!", "しりたい から。しんかいの さかなは あまり みえないもん！", "Being curious is good! Researchers are curious.", "しりたい きもちは だいじ！ けんきゅうしゃは みんな そうだよ。"],
    ]),
    T("What else do you want to find out?", "ほかに なにを しらべたい？", [
      ["I want to find out how big giant squid can grow.", "ダイオウイカが どのくらい おおきく なるか しらべたい。", "What a big question! Giant squid are huge.", "おおきな しつもん だね！ ダイオウイカは とても おおきいよ。"],
      ["I want to find out why some animals glow.", "どうして ひかる いきものが いるのか しらべたい。", "Good one! The lights in the aquarium hall are so beautiful.", "いいね！ すいぞくかんの ホールの ひかりは とても きれい だもんね。"],
      ["I want to find out about 〇〇.", "〇〇 に ついて しらべたい。", "How interesting! I'm curious, too.", "おもしろいね！ ぼくも しりたいな。"],
    ]),
    T("Any more questions? Ask me anything!", "ほかに しつもんは？ なんでも きいて！", [
      ["Do deep-sea animals sleep?", "しんかいの いきものは ねむるの？", "What a sleepy question! Let's find out!", "ねむたそうな しつもん だね！ しらべて みよう！"],
      ["I have one! Do deep-sea animals sleep?", "あるよ！ しんかいの いきものは ねむるの？", "Ha ha! I'm curious, too.", "あはは！ ぼくも しりたいな。"],
    ]),
    T("Now let's switch! You're Dr. Vale, and I'm a student. Do deep-sea animals sleep?", "こんどは こうたい！ きみが ヴェイルはかせで、ぼくが せいと。しんかいの いきものは ねむるの？", [
      ["Scientists are still finding out!", "かがくしゃも まだ しらべて いる ところ なんだ！", "Wait, really? Nobody knows yet? Then let's find out!", "えっ、ほんとう？ まだ だれも しらないの？ じゃあ しらべよう！"],
      ["Scientists are still finding out! What do you want to find out?", "かがくしゃも まだ しらべて いる ところ なんだ！ きみは なにを しらべたい？", "I want to find out if they dream, too!", "ゆめを みるのかも しらべたいな！"],
    ]),
  ], ["What great research questions! Let's start finding out!", "すてきな けんきゅうの とい ばかり！ さあ、しらべ はじめよう！"]),

  L(1057, "haru", [
    T("Let's pretend I'm Mr. Oswin, the turtle of the Coral Library. Hello, young one! How can I help you?", "ぼくは サンゴとしょかんの カメの オズウィンさんって ことに しよう。やあ、わかいの！ どんな ごようかな？", [
      ["Where can I find books about squid?", "イカの ほんは どこに ありますか？", "Squid books? They're on the blue shelf, right this way!", "イカの ほん？ あおい たなに あるよ。こっちじゃ！"],
      ["Can I interview you for my research?", "けんきゅうの ために インタビュー しても いいですか？", "An interview with an old turtle? Ho ho, of course! But first, let's talk about sources.", "としよりの カメに インタビュー？ ほっほっ、もちろんじゃ！ でも まずは じょうほうげんの はなしを しよう。"],
    ]),
    T("There are many ways to learn. How can we find information?", "まなぶ ほうほうは いろいろ ある。じょうほうは どうやって あつめられるかな？", [
      ["We can use books, websites and interviews.", "ほんや ウェブサイト、インタビューが つかえます。", "That's right! Three kinds of sources.", "そのとおり！ 3しゅるいの じょうほうげん じゃ。"],
      ["We can use books, websites and interviews. There are so many ways!", "ほんや ウェブサイト、インタビューが つかえます。いろんな ほうほうが あるね！", "Yes! Each one is a different source.", "そう！ どれも ちがう じょうほうげん じゃよ。"],
    ]),
    T("Which one is best, and why?", "どれが いちばん いいかな？ それは どうして？", [
      ["Books, because they're checked carefully.", "ほん。ちゃんと たしかめて ある から。", "Good thinking! My books are all checked.", "よく かんがえたね！ わしの ほんは ぜんぶ たしかめて あるよ。"],
      ["Interviews, because I can ask a real scientist.", "インタビュー。ほんものの かがくしゃに きける から。", "Smart! Write your questions before the interview.", "かしこい！ インタビューの まえに しつもんを かいて おくと いいよ。"],
      ["I think websites are fast, but anyone can make a website.", "ウェブサイトは はやいけど、だれでも つくれる と おもう。", "That's true! Always ask who wrote it.", "そのとおり！ だれが かいたか いつも たしかめるんじゃ。"],
    ]),
    T("Your friend is still at the Research Center. He wants books about squid, too. What will you tell him?", "きみの ともだちは まだ けんきゅう センターに いるんじゃ。その こも イカの ほんが ほしいそうじゃ。なんて おしえて あげる？", [
      ["Try the Coral Library. Mr. Oswin can help you.", "サンゴとしょかんに いって みて。オズウィンさんが てつだって くれるよ。", "Ho ho! Yes, I'll help him, too.", "ほっほっ！ そうじゃ、その こも てつだうよ。"],
      ["Try the Coral Library. Mr. Oswin can help you. He's a wise old turtle!", "サンゴとしょかんに いって みて。オズウィンさんが てつだって くれるよ。かしこい カメ なんだ！", "A wise old turtle? Thank you, young one!", "かしこい カメ？ ありがとう、わかいの！"],
    ]),
    T("Now let's switch! You're Mr. Oswin, and I'm a student. Can I interview you for my research?", "こんどは こうたい！ きみが オズウィンさんで、ぼくが せいと。けんきゅうの ために インタビュー しても いいですか？", [
      ["Of course! What would you like to know?", "もちろん！ なにが しりたいのかな？", "Thank you! I wrote my questions before the interview.", "ありがとう ございます！ インタビューの まえに しつもんを かいて きました。"],
      ["Of course! What would you like to know? Ask me anything!", "もちろん！ なにが しりたいのかな？ なんでも きいて！", "Thank you, Mr. Oswin! I have three questions ready.", "ありがとう ございます、オズウィンさん！ しつもんを 3つ よういして きました。"],
    ]),
  ], ["What a great interview! Now let's go find those squid books!", "すてきな インタビュー だったね！ さあ、イカの ほんを さがしに いこう！"]),

  L(1058, "riko", [
    T("Let's pretend I'm Mr. Oswin. Hello, young one! What did you find in my library today?", "わたしは オズウィンさんって ことに しよう。やあ、わかいの！ きょうは わしの としょかんで なにを みつけたかな？", [
      ["Look! According to this book, lanternfish swim up at night to eat.", "みて！ この ほんに よると、ハダカイワシは よるに えさを たべに うえへ およいで いくんだって。", "Ho ho! That's a wonderful fact.", "ほっほっ！ すばらしい はなしじゃ。"],
      ["Look! According to this book, lanternfish swim up at night to eat. Isn't that cool?", "みて！ この ほんに よると、ハダカイワシは よるに えさを たべに うえへ およいで いくんだって。すごいでしょ？", "Very cool! They swim a long way.", "とても すごいね！ ながい みちのりを およぐんじゃ。"],
    ]),
    T("Where did you find that?", "それは どこで みつけたのかな？", [
      ["I found it in a book called Lights of the Deep.", "「しんかいの ひかり」と いう ほんで みつけたよ。", "Ah, Lights of the Deep! That's one of my favorite books.", "おお、「しんかいの ひかり」！ わしの だいすきな ほんの 1つじゃ。"],
      ["I found it in a book called Lights of the Deep, in chapter 3.", "「しんかいの ひかり」と いう ほんの、3しょうで みつけたよ。", "Chapter 3! Now everyone can check it, too.", "3しょう！ これで みんなも たしかめられるね。"],
    ]),
    T("Do they stay up there?", "ハダカイワシは そのまま うえに いるのかな？", [
      ["No. According to the book, they go back down during the day.", "ううん。ほんに よると、ひるまは また したへ もどるんだって。", "That's right! They're busy every night.", "そのとおり！ まいばん いそがしいんじゃ。"],
      ["No. According to the book, they go back down during the day. They're busy fish!", "ううん。ほんに よると、ひるまは また したへ もどるんだって。いそがしい さかな だね！", "Ho ho! Very busy, just like my library.", "ほっほっ！ とても いそがしい。わしの としょかんと おなじじゃ。"],
    ]),
    T("Now let's switch! You're Mr. Oswin, and I'm a student. Lanternfish swim up at night to eat!", "こんどは こうたい！ きみが オズウィンさんで、わたしが せいと。ハダカイワシは よるに えさを たべに うえへ およいで いくのよ！", [
      ["Where did you find that?", "それは どこで みつけたのかな？", "I found it in a book called Lights of the Deep!", "「しんかいの ひかり」と いう ほんで みつけたの！"],
      ["Interesting! Where did you find that?", "おもしろいね！ それは どこで みつけたのかな？", "In chapter 3 of Lights of the Deep!", "「しんかいの ひかり」の 3しょうよ！"],
    ]),
    T("Ask me one more question!", "もう 1つ しつもん して！", [
      ["Do they stay up there?", "ハダカイワシは そのまま うえに いるの？", "No. According to the book, they go back down during the day.", "ううん。ほんに よると、ひるまは また したへ もどるの。"],
      ["Good fact! Do they stay up there?", "いい はなしだね！ そのまま うえに いるのかな？", "No. They go back down during the day. I checked my source!", "ううん。ひるまは また したへ もどるの。じょうほうげんも たしかめたわ！"],
    ]),
  ], ["You shared your sources so well! Now we can all check them.", "じょうほうげんを じょうずに つたえられたね！ これで みんなも たしかめられるよ。"]),

  L(1059, "kiko", [
    T("Let's pretend I'm Lumi. Look at this website! It says anglerfish are as big as buses! Isn't that amazing?", "わたしは ルミって ことに しよう。この ウェブサイトを みて！ アンコウは バスくらい おおきいんだって！ すごくない？", [
      ["Wait! Who wrote it? When was it written?", "まって！ だれが かいたの？ いつ かかれたの？", "Let me see. It doesn't say. There's no name and no date.", "えーと。かいて ないの。なまえも ひづけも ないわ。"],
      ["As big as buses? No way! Who wrote it? When was it written?", "バスくらい？ まさか！ だれが かいたの？ いつ かかれたの？", "Oh! It doesn't say. There's no name and no date.", "あれっ！ かいて ないの。なまえも ひづけも ないわ。"],
    ]),
    T("Here, you look. Does it show its sources?", "はい、きみも みて。じょうほうげんは のって いる？", [
      ["No, it doesn't. Let's check a book, too.", "ううん、のって いない。ほんでも たしかめよう。", "A book? But websites are faster!", "ほん？ でも ウェブサイトの ほうが はやいよ！"],
      ["No, it doesn't. It just says, “Click here for more crazy facts!” Let's check a book, too.", "ううん、のって いない。「もっと びっくりな はなしは ここを クリック！」って かいて あるだけ。ほんでも たしかめよう。", "Crazy facts? But they're so fun!", "びっくりな はなし？ でも たのしいよ！"],
    ]),
    T("But it says so on the website!", "でも ウェブサイトに そう かいて あるもん！", [
      ["But anyone can make a website. Books are checked carefully.", "でも ウェブサイトは だれでも つくれるよ。ほんは ちゃんと たしかめて あるんだ。", "Anyone? Oh, I didn't know that.", "だれでも？ えっ、しらなかった。"],
      ["That doesn't make it true. There's no name and no date!", "だからって ほんとう とは かぎらないよ。なまえも ひづけも ないもん！", "Oh, you're right. That's a little strange.", "あっ、そうね。ちょっと へんだわ。"],
    ]),
    T("Then is this website reliable?", "じゃあ、この ウェブサイトは しんらい できる？", [
      ["No. I don't think so, because it doesn't say who wrote it.", "ううん。だれが かいたか かいて ない から、しんらい できないと おもう。", "Oh no! I almost believed it.", "あらら！ もう すこしで しんじる ところ だった。"],
      ["No. I don't think so, because it doesn't say who wrote it. Mr. Oswin's books don't say that.", "ううん。だれが かいたか かいて ない から、しんらい できないと おもう。オズウィンさんの ほんにも そんな ことは かいて ないよ。", "You're right. Thank you for checking!", "そうね。たしかめて くれて ありがとう！"],
    ]),
    T("Look, I found another website! It says vampire squid drink blood!", "みて、べつの ウェブサイトを みつけたの！ コウモリダコは ちを のむんだって！", [
      ["Is this website reliable? Does it show its sources?", "この ウェブサイトは しんらい できる？ じょうほうげんは のって いる？", "No, it doesn't. I'll check a book this time!", "ううん、のって いない。こんどは ほんで たしかめるわ！"],
      ["Who wrote it? When was it written? Is this website reliable?", "だれが かいたの？ いつ かかれたの？ この ウェブサイトは しんらい できる？", "No name and no date! I'll check a book. Oh, they eat marine snow, not blood!", "なまえも ひづけも ない！ ほんで たしかめるわ。あっ、ちじゃ なくて マリンスノーを たべるのね！"],
    ]),
  ], ["Good thinking! From now on, I'll check my sources!", "よく かんがえたね！ これからは じょうほうげんを たしかめるわ！"]),

  L(1060, "birimo", [
    T("Let's pretend I'm Dr. Vale. Welcome, researchers! What's your research plan?", "ぼくは ヴェイルはかせって ことに しよう。ようこそ、けんきゅうしゃの みなさん！ しらべ がくしゅうの けいかくは どんな もの？", [
      ["First, we'll read books. Then, we'll interview a scientist.", "まず、ほんを よみます。それから、かがくしゃに インタビュー します。", "Wonderful! Books first.", "すばらしい！ まずは ほん だね。"],
      ["Here's our plan! First, we'll read books. Then, we'll interview a scientist.", "これが わたしたちの けいかく です！ まず、ほんを よみます。それから、かがくしゃに インタビュー します。", "Great! I can't wait for the interview.", "いいね！ インタビューが たのしみ だな。"],
    ]),
    T("Why do you want to read books first?", "どうして さいしょに ほんを よみたいの？", [
      ["Because the books in the Coral Library are checked carefully.", "サンゴとしょかんの ほんは ていねいに たしかめて ある から です。", "Good reason! Mr. Oswin checks them all.", "いい りゆう だね！ オズウィンさんが ぜんぶ たしかめて いるんだ。"],
      ["Because books give us good facts first. Then we can ask better questions.", "ほんで さきに ただしい ことを しれる から です。そうすれば もっと いい しつもんが できます。", "Smart! Good facts make good questions.", "かしこい！ ただしい ことを しると いい しつもんが できるね。"],
    ]),
    T("And what will you do after that?", "それで、その あとは なにを するの？", [
      ["Finally, we'll compare our sources and share what we found.", "さいごに、じょうほうげんを くらべて、わかった ことを はっぴょう します。", "Comparing sources is so important!", "じょうほうげんを くらべるのは とても だいじ だね！"],
      ["After that, we'll check websites. Finally, we'll compare our sources and share what we found.", "その あと、ウェブサイトを しらべます。さいごに、じょうほうげんを くらべて、わかった ことを はっぴょう します。", "Great order! Websites after books.", "いい じゅんばん だね！ ほんの あとに ウェブサイト。"],
    ]),
    T("How long will it take?", "どのくらい かかる？", [
      ["It will take about three weeks.", "だいたい 3しゅうかん かかります。", "Three weeks! That's a good plan.", "3しゅうかん！ いい けいかく だね。"],
      ["It will take about three weeks, so we'll be ready for the Research Festival.", "だいたい 3しゅうかん かかるので、けんきゅう はっぴょうかいに まにあいます。", "Perfect timing for the festival!", "はっぴょうかいに ぴったり だね！"],
    ]),
    T("Now let's switch! I'm the team leader, and you're on my team. First, we'll read books. Then, we'll interview a scientist!", "こんどは こうたい！ ぼくが チームの リーダーで、きみは チームの なかま。まず、ほんを よもう。それから、かがくしゃに インタビュー しよう！", [
      ["What will we do after that?", "その あとは なにを するの？", "Finally, we'll compare our sources and share what we found!", "さいごに、じょうほうげんを くらべて、わかった ことを はっぴょう するよ！"],
      ["Sounds good! What will we do after that?", "いいね！ その あとは なにを するの？", "Finally, we'll compare our sources and share what we found. Easy!", "さいごに、じょうほうげんを くらべて、わかった ことを はっぴょう するよ。かんたん でしょ！"],
    ]),
    T("Do you have any other questions?", "ほかに しつもんは ある？", [
      ["Yes. How long will it take?", "うん。どのくらい かかるの？", "It will take about three weeks.", "だいたい 3しゅうかん かかるよ。"],
      ["Yes! How long will it take? Will we be ready for the festival?", "うん！ どのくらい かかるの？ はっぴょうかいに まにあう？", "Yes! It will take about three weeks, so we'll be ready.", "うん！ だいたい 3しゅうかん だから、まにあうよ。"],
    ]),
  ], ["Look! The Lamp of Knowledge is glowing again! It's the second pearl!", "みて！ ちしきの ランプが また ひかってる！ 2つめの しんじゅ だよ！"]),

  L(1061, "haru", [
    T("Let's pretend I'm Lumi. I read a long page about anglerfish! They live in the dark, they have a light, they stay very still, and they wait and wait!", "ぼくは ルミって ことに しよう。チョウチンアンコウの ながい ページを よんだの！ くらい ところに すんでて、ひかりが あって、じっと して いて、それで ずっと ずっと まつの！", [
      ["That's too long. Can you say it in one sentence?", "ながすぎるよ。1つの ぶんで いえる？", "Oops! One sentence? That's hard!", "おっと！ 1つの ぶん？ むずかしいな！"],
      ["Wait! That's too long. Can you say it in one sentence?", "まって！ ながすぎるよ。1つの ぶんで いえる？", "One sentence? Oh no, I need help!", "1つの ぶん？ うーん、てつだって ほしいな！"],
    ]),
    T("Can you help me? What's the most important part?", "てつだって くれる？ いちばん だいじな ところは どこ？", [
      ["They use a glowing lure.", "ひかる さおを つかう ところ。", "A glowing lure! Yes, that's the key.", "ひかる さお！ そう、それが だいじ なんだ。"],
      ["They use a glowing lure. Small fish think it's food.", "ひかる さおを つかう ところ。ちいさな さかなは それを えさだと おもうんだ。", "Oh, I see! The light is a trick.", "なるほど！ ひかりは しかけ なんだ。"],
    ]),
    T("So can you say it in one sentence?", "じゃあ、1つの ぶんで いえる？", [
      ["Sure! In short, anglerfish use light to catch food.", "いいよ！ つまり、チョウチンアンコウは ひかりを つかって えさを つかまえるんだ。", "That's so clear! Thank you!", "すごく わかりやすい！ ありがとう！"],
      ["In short, anglerfish use light to catch food. That's all!", "つまり、チョウチンアンコウは ひかりを つかって えさを つかまえる。それだけ！", "Wow, just one sentence! Perfect!", "わあ、たった 1つの ぶん！ ばっちり！"],
    ]),
    T("My page had no name on it. Did you read about anglerfish, too? Where did you find that?", "ぼくの ページには なまえが なかったの。きみも チョウチンアンコウの ことを よんだ？ それ、どこで しったの？", [
      ["In Mr. Oswin's book from the Coral Library.", "サンゴとしょかんの オズウィンさんの ほんで。", "Mr. Oswin's book! He always says, “Check your sources!”", "オズウィンさんの ほん！ オズウィンさんって いつも「じょうほうげんを たしかめよう！」って いうよね！"],
      ["I found it in a book at the Coral Library.", "サンゴとしょかんの ほんで みつけたよ。", "Great! A good source makes a good summary.", "いいね！ いい じょうほうげんから いい まとめが できるね。"],
    ]),
    T("One more time! Here's another long page. Vampire squid have a scary name, they live very deep, they eat marine snow, and they're really gentle!", "もう 1かい！ べつの ながい ページだよ。コウモリダコは こわそうな なまえで、とても ふかい ところに すんでて、マリンスノーを たべて、ほんとうは とても おとなしいの！", [
      ["That's too long. What's the most important part?", "ながすぎるよ。いちばん だいじな ところは どこ？", "They eat marine snow, not blood! In short, they're gentle.", "ちじゃ なくて マリンスノーを たべる ところ！ つまり、おとなしいんだ。"],
      ["What's the most important part?", "いちばん だいじな ところは どこ？", "In short, vampire squid aren't scary at all!", "つまり、コウモリダコは ぜんぜん こわく ないんだ！"],
    ]),
  ], ["You're great at summaries! Short and clear is the best.", "まとめるのが じょうずだね！ みじかくて わかりやすいのが いちばん！"]),

  L(1062, "riko", [
    T("Let's pretend I'm Dr. Vale. Here's my article! Read the headline. What's the main point of this article?", "わたしは ヴェイルはかせって ことに しよう。これが わたしの きじよ！ みだしを よんで。この きじの いちばん たいせつな ことは なに？", [
      ["It's that the deep sea needs our help.", "しんかいには わたしたちの たすけが ひつよう だって ことです。", "Yes! That's what the headline says.", "そう！ みだしに そう かいて あるわね。"],
      ["Let me see. It's that the deep sea needs our help.", "えーと。しんかいには わたしたちの たすけが ひつよう だって ことです。", "Good reading! The headline tells us a lot.", "よく よめたわね！ みだしは たくさん おしえて くれるの。"],
    ]),
    T("Can you say it another way?", "べつの いいかたで いえる？", [
      ["Sure. The main point is that the ocean needs protecting.", "いいよ。いちばん たいせつな ことは、うみを まもる ひつようが ある ことです。", "Excellent! That's the main point.", "すばらしい！ それが ようてんよ。"],
      ["Yes! The main point is that the ocean needs protecting. We need to help it.", "うん！ いちばん たいせつな ことは、うみを まもる ひつようが ある ことです。わたしたちが たすけないと。", "Right! You understood my article.", "そのとおり！ わたしの きじを よく わかって くれたわね。"],
    ]),
    T("My article also talks about an octopus with fins like big ears. Is that a main point or a detail?", "わたしの きじには、おおきな みみ みたいな ひれの タコの はなしも あるの。それは ようてん？ それとも こまかい こと？", [
      ["It's a detail.", "こまかい こと です。", "That's right! It's cool, but it's a detail.", "そのとおり！ かっこいい けど、こまかい ことね。"],
      ["It's a detail. It's cool, but it's not the main point.", "こまかい こと です。かっこいい けど、ようてんじゃ ないです。", "Perfect! You know the difference.", "かんぺき！ ちがいが わかって いるわね。"],
    ]),
    T("Why does the deep sea need help? It's so far away!", "どうして しんかいに たすけが いるの？ あんなに とおいのに！", [
      ["Because scientists found plastic even in the deepest trench.", "いちばん ふかい かいこうでも プラスチックが みつかった から です。", "That's right. Even all the way down there.", "そうなの。あんなに ふかい ところでも。"],
      ["According to the article, scientists have found plastic even in the deepest trench. I was so surprised!", "きじに よると、いちばん ふかい かいこうでも プラスチックが みつかったんです。とても びっくり しました！", "Yes. That's why the ocean needs our help.", "そう。だから うみには わたしたちの たすけが いるの。"],
    ]),
    T("Now let's switch! You're Dr. Vale, and I'm a reader. I love the octopus with fins like big ears!", "こんどは こうたい！ きみが ヴェイルはかせで、わたしが よむ ひと。おおきな みみ みたいな ひれの タコ、だいすき！", [
      ["What's the main point of this article?", "この きじの いちばん たいせつな ことは なに？", "It's that the deep sea needs our help!", "しんかいには わたしたちの たすけが ひつよう だって こと！"],
      ["Me too! But is that a main point or a detail?", "わたしも！ でも それは ようてん？ それとも こまかい こと？", "Oh! It's a detail. The main point is that the ocean needs protecting.", "あっ！ こまかい ことね。ようてんは、うみを まもる ひつようが ある こと。"],
    ]),
  ], ["You read my article like a real scientist! Let's use less plastic!", "ほんものの かがくしゃ みたいに きじが よめたわね！ プラスチックを へらそう！"]),

  L(1063, "kiko", [
    T("Let's pretend I'm Mr. Oswin. Look out the window, young one! What's falling outside?", "わたしは オズウィンさんって ことに しよう。まどの そとを みて ごらん、わかいの！ なにが ふって いるかな？", [
      ["It's marine snow!", "マリンスノー だ！", "Ho ho! Yes, marine snow. Here's an article about it.", "ほっほっ！ そう、マリンスノーじゃ。これは それに ついての きじじゃよ。"],
      ["Is it snowing? No, it's marine snow!", "ゆきが ふってる？ ちがう、マリンスノー だ！", "Ho ho! Right, it's not real snow. Here's an article about it.", "ほっほっ！ そう、ほんとうの ゆき では ないんじゃ。これは それに ついての きじじゃよ。"],
    ]),
    T("Read it with me. What does it say?", "いっしょに よもう。なんて かいて あるかな？", [
      ["Marine snow falls slowly.", "マリンスノーは ゆっくり ふって くる。", "Yes, very slowly, like real snowflakes.", "そう、ほんとうの ゆきの ように、とても ゆっくり じゃ。"],
      ["Marine snow falls slowly, like real snowflakes.", "マリンスノーは ほんとうの ゆきの ように ゆっくり ふって くる。", "Good reading! It drifts down and down.", "よく よめたね！ ゆらゆらと したへ したへ ふって いくんじゃ。"],
    ]),
    T("Now tell me about the whole article in three sentences!", "では、きじ ぜんぶを 3つの ぶんで おしえて おくれ！", [
      ["This article is about marine snow. It says that tiny bits of food fall like snow. It shows how deep-sea animals get food.", "この きじは マリンスノーに ついて です。ちいさな たべものの つぶが ゆきの ように ふる と かいて あります。しんかいの いきものが どうやって たべものを えるかが わかります。", "Wonderful summary! Three clear sentences.", "すばらしい まとめじゃ！ わかりやすい 3つの ぶん じゃな。"],
      ["This article is about marine snow. It says that it falls slowly. It shows what deep-sea animals eat.", "この きじは マリンスノーに ついて です。ゆっくり ふる と かいて あります。しんかいの いきものが なにを たべるかが わかります。", "Very good! Short and clear.", "とても いいね！ みじかくて わかりやすい。"],
    ]),
    T("Ho ho! And who eats marine snow? Show me where you found it!", "ほっほっ！ では、マリンスノーを たべるのは だれかな？ どこに かいて あったか みせて おくれ！", [
      ["Many deep-sea animals do, even vampire squid. It's here in the article.", "おおくの しんかいの いきものが たべるよ。コウモリダコも。きじの ここに かいて ある。", "Ho ho! A vampire squid that eats snow!", "ほっほっ！ ゆきを たべる コウモリダコ じゃな！"],
      ["Many deep-sea animals do, even vampire squid. I found it in the last part.", "おおくの しんかいの いきものが たべるよ。コウモリダコも。さいごの ところで みつけたよ。", "Good! You know exactly where it is.", "いいね！ どこに あるか ちゃんと わかって おるな。"],
    ]),
    T("Now let's switch! You're Mr. Oswin, and I'm the student. Quiz me about marine snow!", "こんどは こうたい！ きみが オズウィンさんで、わたしが せいと。マリンスノーの クイズを だして！", [
      ["Who eats marine snow?", "マリンスノーを たべるのは だれ？", "Many deep-sea animals do, even vampire squid!", "おおくの しんかいの いきものよ。コウモリダコも！"],
      ["What does it say about marine snow?", "マリンスノーに ついて なんて かいて ある？", "It falls slowly, like real snowflakes!", "ほんとうの ゆきの ように ゆっくり ふるの！"],
    ]),
  ], ["What a great summary! I'll never forget marine snow!", "すてきな まとめ だったね！ マリンスノーの こと、ぜったい わすれないわ！"]),

  L(1064, "birimo", [
    T("Let's pretend I'm Dr. Vale. Today's talk is about glowing animals. I talk very fast! Are you ready to take notes?", "ぼくは ヴェイルはかせって ことに しよう。きょうの おはなしは ひかる いきものに ついて。ぼくは とても はやく はなすよ！ メモを とる じゅんびは いい？", [
      ["Yes! Do I need to write every word?", "うん！ ぜんぶの ことばを かかないと だめ？", "Good question! Just listen for the important words.", "いい しつもん！ だいじな ことばを よく きいてね。"],
      ["Yes, I have my notebook! But do I need to write every word?", "うん、ノートを もって きたよ！ でも ぜんぶの ことばを かかないと だめ？", "Not every word! Just the important ones.", "ぜんぶ じゃ なくて いいよ！ だいじな ことば だけ。"],
    ]),
    T("Listen! Some animals glow to find food in the dark. What will you write?", "きいて！ くらやみで えさを みつける ために ひかる いきものも いるんだ。なにを メモ する？", [
      ["Take notes: glow, food, dark.", "メモを とろう：ひかる、たべもの、くらい。", "So fast! Those are good keywords.", "はやい！ いい キーワード だね。"],
      ["Just the keywords. Take notes: glow, food, dark.", "キーワード だけ。メモを とろう：ひかる、たべもの、くらい。", "Perfect! Short and easy to read.", "ばっちり！ みじかくて よみやすいね。"],
    ]),
    T("And some animals flash to scare enemies away. Flash! What does that mean?", "それに、てきを おいはらう ために ピカッと ひかる いきものも いるよ。ピカッ！ それは どういう いみ？", [
      ["A light can mean, “Go away!”", "ひかりが「あっちへ いけ！」って いみに なるんだ！", "Exactly! A light can be a warning.", "そのとおり！ ひかりは けいこくにも なるんだ。"],
      ["It means, “Go away!” I'll write scare.", "「あっちへ いけ！」って いみ。「おどかす」って メモ するね。", "Good! Scare is a great keyword.", "いいね！「おどかす」は いい キーワード だよ。"],
    ]),
    T("Which keyword is the most important? Why?", "どの キーワードが いちばん だいじ？ どうして？", [
      ["Let's highlight the most important word. I think it's glow.", "いちばん だいじな ことばに けいこうペンで いろを ぬろう。ひかる だと おもう。", "Great choice! Glow is in every part of my talk.", "いい えらび！ ひかるは ぼくの はなしの ぜんぶに でて くるね。"],
      ["I think it's glow, because all these animals glow.", "ひかる だと おもう。ここの いきものは みんな ひかる から。", "That's a great reason! Color it with your highlighter.", "すばらしい りゆう！ けいこうペンで いろを ぬってね。"],
    ]),
    T("Now let's switch! You're Dr. Vale, and I'm a student. Oh no, you talk so fast! Do I need to write every word?", "こんどは こうたい！ きみが ヴェイルはかせで、ぼくが せいと。わあ、はなすのが はやい！ ぜんぶの ことばを かかないと だめ？", [
      ["No, just the keywords.", "ううん、キーワード だけで いいよ。", "Just the keywords? That's so much faster!", "キーワード だけ？ それなら ずっと はやいね！"],
      ["No, just the keywords. Like glow, food and dark.", "ううん、キーワード だけで いいよ。ひかる、たべもの、くらい みたいに。", "Glow, food, dark. Got it! Thank you!", "ひかる、たべもの、くらい。わかった！ ありがとう！"],
    ]),
  ], ["You're great at taking notes! Keywords make everything easier.", "メモを とるのが じょうずだね！ キーワードで ぜんぶ らくに なるよ。"]),

  L(1065, "haru", [
    T("Let's pretend I'm Lumi. Welcome to the Summary Challenge! Here's a sand timer. Are you ready?", "ぼくは ルミって ことに しよう。まとめチャレンジへ ようこそ！ これが すなどけい。じゅんびは いい？", [
      ["Yes! Ready! Turn over the sand timer!", "うん！ じゅんび オーケー！ すなどけいを ひっくりかえして！", "Here we go! Thirty seconds start now!", "いくよ！ 30びょう、スタート！"],
      ["Yes! Ready! Turn over the sand timer! I'll talk about anglerfish.", "うん！ じゅんび オーケー！ すなどけいを ひっくりかえして！ チョウチンアンコウの はなしを するよ。", "Anglerfish! Thirty seconds start now!", "チョウチンアンコウ！ 30びょう、スタート！"],
    ]),
    T("Go! Tell me about anglerfish. Keep it short!", "どうぞ！ チョウチンアンコウの ことを おしえて。みじかくね！", [
      ["In short, anglerfish use light to catch food.", "つまり、チョウチンアンコウは ひかりを つかって えさを つかまえるんだ。", "Ding! Just in time! Wonderful!", "チリン！ ちょうど まにあった！ すばらしい！"],
      ["In short, anglerfish use light to catch food. They stay still and wait.", "つまり、チョウチンアンコウは ひかりを つかって えさを つかまえるんだ。じっと して まって いるの。", "Ding! Short and clear! Wonderful!", "チリン！ みじかくて わかりやすい！ すばらしい！"],
    ]),
    T("Where did you find that?", "それ、どこで しったの？", [
      ["In Mr. Oswin's book from the Coral Library.", "サンゴとしょかんの オズウィンさんの ほんで。", "A good source! Mr. Oswin checks all his books.", "いい じょうほうげん！ オズウィンさんは ほんを ぜんぶ たしかめて いるもんね。"],
      ["I found it in a book at the Coral Library.", "サンゴとしょかんの ほんで みつけたよ。", "Great! You remembered your source.", "いいね！ じょうほうげんを おぼえて いたね。"],
    ]),
    T("Now let's switch! You're Lumi, and I'm the player. My topic is giant squid!", "こんどは こうたい！ きみが ルミで、ぼくが チャレンジする ひと。ぼくの テーマは ダイオウイカ！", [
      ["Can you summarize it in 30 seconds?", "30びょうで まとめられる？", "Sure! Turn over the sand timer!", "もちろん！ すなどけいを ひっくりかえして！"],
      ["Giant squid! Are you ready?", "ダイオウイカ！ じゅんびは いい？", "Ready! Turn over the sand timer!", "じゅんび オーケー！ すなどけいを ひっくりかえして！"],
    ]),
    T("The main point is that giant squid are really big. The biggest ones are about 12 to 13 meters long!", "いちばん だいじな ことは、ダイオウイカが とても おおきい ことです。いちばん おおきい ものは 12から 13メートルくらい！", [
      ["Time's up! That was a great summary.", "しゅうりょう！ すばらしい まとめ だったよ。", "Thank you! I did it in time!", "ありがとう！ まにあった！"],
      ["Time's up! That was a great summary. Where did you find that?", "しゅうりょう！ すばらしい まとめ だったよ。それ、どこで しったの？", "Thanks! I found it in Mr. Oswin's book.", "ありがとう！ オズウィンさんの ほんで みつけたんだ。"],
    ]),
    T("Let's switch back! I'm Lumi again. Look, the Lamp of Knowledge is glowing! What do you see?", "また こうたい！ ぼくが ルミに もどるね。みて、ちしきの ランプが ひかってる！ なにが みえる？", [
      ["A third pearl!", "3つめの しんじゅ！", "Yes! Your summaries made it glow!", "そう！ きみたちの まとめで ひかったんだ！"],
      ["Wow! A third pearl! We learned how to summarize!", "わあ！ 3つめの しんじゅ！ まとめかたを まなんだね！", "You sure did! Short and clear!", "ほんとうに そうだね！ みじかくて わかりやすく！"],
    ]),
  ], ["What a great challenge! You can summarize anything now!", "すてきな チャレンジ だったね！ もう なんでも まとめられるね！"]),

  L(1066, "riko", [
    T("Let's pretend I'm Dr. Vale. Welcome to the stage of the Great Dome! Let's practice your opening. How will you start?", "わたしは ヴェイルはかせって ことに しよう。だいドームの ステージへ ようこそ！ はっぴょうの はじめを れんしゅう しましょう。どう やって はじめる？", [
      ["Good morning, everyone. Have you ever seen a fish that glows?", "みなさん、おはよう ございます。ひかる さかなを みた ことは ありますか？", "Yes, in the aquarium hall! Tell us more!", "ええ、すいぞくかんの ホールで！ もっと きかせて！"],
      ["Good morning, everyone. Have you ever seen a fish that glows? I saw one in the aquarium hall!", "みなさん、おはよう ございます。ひかる さかなを みた ことは ありますか？ わたしは すいぞくかんの ホールで みました！", "Me too! What a fun start!", "わたしも！ たのしい はじまりね！"],
    ]),
    T("Now, what's your topic?", "では、テーマは なに？", [
      ["Today, I'd like to talk about the deep sea.", "きょうは しんかいに ついて はなしたいと おもいます。", "The deep sea! Wonderful.", "しんかい！ すてきね。"],
      ["Today, I'd like to talk about the deep sea. Many animals there make their own light.", "きょうは しんかいに ついて はなしたいと おもいます。そこには じぶんで ひかりを つくる いきものが たくさん います。", "What a great topic!", "すばらしい テーマね！"],
    ]),
    T("Why did you choose that topic?", "どうして その テーマを えらんだの？", [
      ["Because the deep sea is full of mysteries.", "しんかいは なぞで いっぱい だから です。", "I agree! There's so much to learn.", "そうね！ まなぶ ことが たくさん あるわ。"],
      ["Because I loved the glowing fish in the aquarium hall.", "すいぞくかんの ホールの ひかる さかなが だいすき だった から です。", "They're so beautiful! I love them, too.", "とても きれい だもの！ わたしも だいすき。"],
    ]),
    T("Great! Can you try another opening question?", "いいわね！ べつの はじめの しつもんも ためして みる？", [
      ["Sure! Did you know that giant squid have eyes as big as dinner plates?", "いいよ！ ダイオウイカの めは おおきな おさらくらい ある って しって いましたか？", "Wow! That gets everyone's attention!", "わあ！ みんな ききたく なるわ！"],
      ["OK! Did you know that giant squid have eyes as big as dinner plates? It's true!", "うん！ ダイオウイカの めは おおきな おさらくらい ある って しって いましたか？ ほんとう ですよ！", "Really? Now I want to hear more!", "ほんとう？ もっと ききたく なったわ！"],
    ]),
    T("Now let's switch! You're Dr. Vale, and I'll give my opening. Did you know that giant squid have eyes as big as dinner plates?", "こんどは こうたい！ きみが ヴェイルはかせで、わたしが はじめの ことばを いうわ。ダイオウイカの めは おおきな おさらくらい ある って しって いましたか？", [
      ["No way! Tell us more!", "ええっ！ もっと きかせて！", "They're about 27 centimeters across!", "やく 27センチも あるのよ！"],
      ["No way! Tell us more! How big are they?", "ええっ！ もっと きかせて！ どのくらい おおきいの？", "About 27 centimeters! Bigger than your face!", "やく 27センチ！ かおより おおきいの！"],
    ]),
  ], ["What great openings! Everyone will want to hear your talk!", "すてきな はじめかた！ みんな きみの はっぴょうを ききたく なるわ！"]),

  L(1067, "kiko", [
    T("Let's pretend I'm Dr. Vale. Let's look at your note cards. How many points do you have?", "わたしは ヴェイルはかせって ことに しよう。メモカードを みせて。ポイントは いくつ ある？", [
      ["I have three points.", "ポイントは 3つ あります。", "Three is perfect! Dark, cold and pressure, right?", "3つ なら ちょうど いいわ！ くらい、つめたい、すいあつ ね？"],
      ["I have three points: dark, cold and pressure.", "ポイントは 3つ。くらい、つめたい、すいあつ です。", "Dark, cold and pressure. Great choices!", "くらい、つめたい、すいあつ。いい えらびね！"],
    ]),
    T("Which point should come first?", "どの ポイントを さいしょに する？", [
      ["Let's start with the easiest one.", "いちばん かんたんな ものから はじめよう。", "Good idea! Dark is the easiest one.", "いい かんがえ！ くらい が いちばん かんたんね。"],
      ["Let's start with the easiest one. Dark!", "いちばん かんたんな ものから はじめよう。くらい！", "Dark! Everyone can understand that.", "くらい！ それなら みんな わかるわね。"],
    ]),
    T("Now say all three points in order!", "では、3つの ポイントを じゅんばんに いって！", [
      ["First, the deep sea is dark. Second, it is cold. Finally, the pressure is strong.", "1つめに、しんかいは くらい。2つめに、つめたい。さいごに、すいあつが つよい。", "That's so easy to follow!", "とても わかりやすい！"],
      ["OK! First, the deep sea is dark. Second, it is cold. Finally, the pressure is strong.", "うん！ 1つめに、しんかいは くらい。2つめに、つめたい。さいごに、すいあつが つよい。", "Wonderful order! Clear and simple.", "すばらしい じゅんばん！ わかりやすくて シンプル！"],
    ]),
    T("Why did you put that point first?", "どうして その ポイントを さいしょに したの？", [
      ["Because it's the easiest one.", "いちばん かんたん だから。", "Smart! Easy points help listeners start.", "かしこい！ かんたんな ポイントだと きく ひとも はいりやすいわ。"],
      ["Because everyone can see that it's dark.", "くらいのは みんな みて わかる から。", "Yes! Look outside the window!", "そう！ まどの そとを みれば わかるわね！"],
    ]),
    T("Now let's switch! You're Dr. Vale, and I'm the speaker. Look, I have my note cards!", "こんどは こうたい！ きみが ヴェイルはかせで、わたしが はっぴょうする ひと。みて、メモカードが あるの！", [
      ["How many points do you have?", "ポイントは いくつ ある？", "I have three points: dark, cold and pressure!", "ポイントは 3つ。くらい、つめたい、すいあつ！"],
      ["Let me see. Which point should come first?", "みせて。どの ポイントを さいしょに する？", "Let's start with the easiest one. Dark!", "いちばん かんたんな ものから はじめよう。くらい！"],
    ]),
  ], ["What a clear outline! Three points are just right.", "とても わかりやすい くみたて！ ポイントは 3つが ちょうど いいわ。"]),

  L(1068, "birimo", [
    T("Let's pretend I'm Dr. Vale. I'm sitting in the back row. Your slide is on the big screen. What do you say first?", "ぼくは ヴェイルはかせって ことに しよう。ぼくは うしろの れつに すわって いるよ。きみの スライドは おおきな スクリーンに うつって いる。さいしょに なんて いう？", [
      ["Can everyone see the slide?", "みなさん、スライドは みえますか？", "Not really! The graph is too small.", "あんまり みえない！ グラフが ちいさすぎるよ。"],
      ["Hello, everyone! Can everyone see the slide?", "みなさん、こんにちは！ スライドは みえますか？", "Hello! Not really. It's too small.", "こんにちは！ あんまり みえない。ちいさすぎるよ。"],
    ]),
    T("Oh, now it's bigger! Tell me about your picture!", "あっ、おおきく なった！ しゃしんの ことを おしえて！", [
      ["As you can see in this picture, the anglerfish has a glowing light.", "この しゃしんで わかるように、チョウチンアンコウには ひかる ライトが あります。", "I see it! It's on its head.", "みえた！ あたまの うえに あるね。"],
      ["Sure! As you can see in this picture, the anglerfish has a glowing light on its head.", "いいよ！ この しゃしんで わかるように、チョウチンアンコウの あたまには ひかる ライトが あります。", "So cool! It's like a little lamp.", "かっこいい！ ちいさな ランプ みたい。"],
    ]),
    T("But why does it need a light?", "でも、どうして ライトが いるの？", [
      ["Look at this graph. Light gets weaker as we go deeper, so it's dark.", "この グラフを みて ください。ふかく なるほど ひかりが よわく なるので、くらいんです。", "I see! It needs its own light.", "なるほど！ じぶんの ライトが ひつよう なんだね。"],
      ["Because it's completely dark below about 1,000 meters.", "1000メートルより ふかい ところは まっくら だから です。", "Right! So it uses its own light to find food.", "そのとおり！ だから じぶんの ひかりで えさを みつけるんだね。"],
    ]),
    T("What does the line show?", "この せんは なにを あらわして いるの？", [
      ["It shows that light gets weaker as we go deeper.", "ふかく なるほど ひかりが よわく なる ことを あらわして います。", "Clear! The line goes down and down.", "わかりやすい！ せんが どんどん さがって いくね。"],
      ["It shows that light gets weaker as we go deeper. Below about 1,000 meters, it's completely dark.", "ふかく なるほど ひかりが よわく なる ことを あらわして います。1000メートルより ふかい ところは まっくら です。", "Great explanation! Now I really understand.", "すばらしい せつめい！ よく わかったよ。"],
    ]),
    T("Now let's switch! You're Dr. Vale, and I'm the speaker. Can everyone see the slide?", "こんどは こうたい！ きみが ヴェイルはかせで、ぼくが はっぴょうする ひと。みなさん、スライドは みえますか？", [
      ["Yes! It's big and clear.", "うん！ おおきくて はっきり みえるよ。", "Great! Then let's start.", "よかった！ じゃあ はじめよう。"],
      ["Yes! It's big and clear. I can see the graph.", "うん！ おおきくて はっきり みえるよ。グラフも みえる。", "Thank you! I'll use the pointer, too.", "ありがとう！ ポインターも つかうね。"],
    ]),
  ], ["Great teamwork! Remember to use the pointer and stand to the side.", "すばらしい チームワーク！ ポインターを つかって、スクリーンの よこに たつのを わすれないでね。"]),

  L(1069, "haru", [
    T("Let's pretend I'm Lumi. I heard your talk! But the ending was a bit sudden. What do you want your listeners to remember?", "ぼくは ルミって ことに しよう。はっぴょう きいたよ！ でも おわりかたが ちょっと とつぜん だったね。きく ひとに なにを おぼえて いて ほしい？", [
      ["That light is very important in the dark.", "くらやみでは ひかりが とても たいせつ だって こと。", "Yes! That's a great message.", "そう！ すてきな メッセージ だね。"],
      ["That light is very important in the dark. And that the deep sea is amazing.", "くらやみでは ひかりが とても たいせつ だって こと。それから、しんかいは すごい ところ だって こと。", "Two great ideas!", "すてきな かんがえが 2つ！"],
    ]),
    T("Do you have a question for me?", "ぼくに なにか しつもんは ある？", [
      ["Yes. How should I end my talk?", "うん。はっぴょうは どう やって おわれば いい？", "Say your main point again and add a message.", "いちばん たいせつな ことを もう いちど いって、メッセージを そえるんだよ。"],
      ["Yes! How should I end my talk? I want a better ending.", "うん！ はっぴょうは どう やって おわれば いい？ もっと いい おわりかたに したいんだ。", "Easy! Say your main point again and add a message.", "かんたん！ いちばん たいせつな ことを もう いちど いって、メッセージを そえるんだ。"],
    ]),
    T("Try it now! How will you end your talk?", "いま やって みて！ どう やって おわる？", [
      ["In conclusion, the deep sea is full of surprises. Let's keep exploring!", "さいごに まとめると、しんかいは おどろきで いっぱい です。これからも たんけんを つづけよう！", "That's much better!", "ずっと よく なったね！"],
      ["In conclusion, the deep sea is full of surprises. Thank you for listening!", "さいごに まとめると、しんかいは おどろきで いっぱい です。きいて くれて ありがとう！", "What a nice ending!", "すてきな おわりかた！"],
    ]),
    T("But why do you think it's full of surprises?", "でも、どうして おどろきで いっぱい だと おもうの？", [
      ["Because much of the deep sea has never been explored.", "しんかいの おおくは まだ だれも しらべた ことが ない から。", "Wow, that's true! There's so much to find.", "わあ、ほんとうだ！ みつける ものが たくさん あるね。"],
      ["Because there may be more glowing animals out there!", "まだ しらない ひかる いきものが いるかも しれない から！", "Maybe! I want to meet them, too.", "そうかもね！ ぼくも あって みたいな。"],
    ]),
    T("Now let's switch! You're Lumi, and I'm a speaker. I just finished my talk. Ask me a question!", "こんどは こうたい！ きみが ルミで、ぼくが はっぴょうした ひと。いま はっぴょうが おわったよ。ぼくに しつもん して！", [
      ["What do you want your listeners to remember?", "きく ひとに なにを おぼえて いて ほしい？", "That light is very important in the dark!", "くらやみでは ひかりが とても たいせつ だって こと！"],
      ["Nice talk! What do you want your listeners to remember?", "いい はっぴょう だったね！ きく ひとに なにを おぼえて いて ほしい？", "Thanks! That the deep sea is full of surprises!", "ありがとう！ しんかいは おどろきで いっぱい だって こと！"],
    ]),
    T("But my ending was a bit sudden. How should I end my talk?", "でも おわりかたが ちょっと とつぜん だったんだ。はっぴょうは どう やって おわれば いい？", [
      ["Say your main point again and add a message.", "いちばん たいせつな ことを もう いちど いって、メッセージを そえてね。", "Got it! Main point, then a message.", "わかった！ たいせつな こと、それから メッセージ だね。"],
      ["Say your main point again and add a message. You can do it!", "いちばん たいせつな ことを もう いちど いって、メッセージを そえてね。きみなら できるよ！", "Thanks! I'll try it right now.", "ありがとう！ いますぐ やって みるね。"],
    ]),
  ],["What a great ending! Your listeners will remember it.", "すてきな おわりかた！ きく ひとも きっと おぼえて いるよ。"]),

  L(1070, "riko", [
    T("Let's pretend I'm Mr. Oswin. It's rehearsal day, young one! What's your plan for a good talk?", "わたしは オズウィンさんって ことに しよう。きょうは リハーサルの ひ じゃよ、わかいの！ いい はっぴょうに する ための さくせんは？", [
      ["Speak slowly. Pause after each point.", "ゆっくり はなす。ポイントごとに ひと やすみ する。", "Ho ho! Slow and steady, just like a turtle!", "ほっほっ！ ゆっくり じっくり、カメと おなじじゃ！"],
      ["Speak slowly. Pause after each point. Then everyone can follow me.", "ゆっくり はなす。ポイントごとに ひと やすみ する。そうすれば みんな ついて こられる。", "Wise words! Slow and steady wins.", "かしこい ことばじゃ！ ゆっくり じっくりが いちばん。"],
    ]),
    T("Good. Now give the start of your talk!", "よろしい。では、はっぴょうの はじめを やって ごらん！", [
      ["First, the deep sea is dark. Second, it is cold. Finally, the pressure is strong.", "1つめに、しんかいは くらい。2つめに、つめたい。さいごに、すいあつが つよい。", "Nice and slow! Much better.", "ゆっくりで いいね！ ずっと よく なった。"],
      ["Today, I'd like to talk about the deep sea. It's dark and cold.", "きょうは しんかいに ついて はなしたいと おもいます。くらくて つめたい ところ です。", "Good pauses! I can follow you.", "いい ま じゃ！ よく わかるよ。"],
    ]),
    T("Now look at the audience and smile!", "では、きいて いる ひとを みて、にっこり わらって ごらん！", [
      ["Like this?", "こんな かんじ？", "Perfect, young one! What a big smile!", "かんぺきじゃ、わかいの！ すてきな えがお！"],
      ["Like this? I'm smiling!", "こんな かんじ？ にっこり！", "Ho ho! Your smile makes everyone happy.", "ほっほっ！ きみの えがおで みんな うれしく なるよ。"],
    ]),
    T("Do you have any questions for me?", "わしに なにか しつもんは あるかな？", [
      ["Yes. How was my talk?", "うん。わたしの はっぴょう、どう だった？", "You spoke clearly, but try to speak a little louder.", "はっきり はなせて いたが、もう すこし おおきな こえで はなして ごらん。"],
      ["Yes! How was my talk? Was it too fast?", "うん！ わたしの はっぴょう、どう だった？ はやすぎた？", "Not too fast. You spoke clearly, but try to speak a little louder.", "はやすぎ ないよ。はっきり はなせて いたが、もう すこし おおきな こえで はなして ごらん。"],
    ]),
    T("How can you make it better?", "どう すれば もっと よく なるかな？", [
      ["I'll speak a little louder.", "もう すこし おおきな こえで はなすね。", "Good! The back row needs to hear you, too.", "よろしい！ うしろの れつの ひとにも きこえる ように な。"],
      ["I'll speak louder, so the back row can hear me.", "うしろの れつの ひとにも きこえる ように、おおきな こえで はなすね。", "Wise thinking! Everyone will hear you.", "かしこい かんがえじゃ！ みんなに きこえるよ。"],
    ]),
    T("Now let's switch! You're Mr. Oswin, and I'm the speaker. How was my talk?", "こんどは こうたい！ きみが オズウィンさんで、わたしが はっぴょうする ひと。わたしの はっぴょう、どう だった？", [
      ["You spoke clearly, but try to speak a little louder.", "はっきり はなせて いたけど、もう すこし おおきな こえで はなして みて。", "Louder? OK, I'll try!", "おおきな こえ？ わかった、やって みる！"],
      ["You spoke clearly, but try to speak a little louder. And look at the audience and smile.", "はっきり はなせて いたけど、もう すこし おおきな こえで はなして みて。それから、きいて いる ひとを みて、にっこり わらってね。", "Thank you! Louder, and a big smile!", "ありがとう！ おおきな こえと、にっこり えがおね！"],
    ]),
  ], ["Look! The Lamp of Knowledge is glowing! It's the fourth pearl!", "みて！ ちしきの ランプが ひかってる！ 4つめの しんじゅよ！"]),

  L(1071, "kiko", [
    T("Let's pretend I'm Lumi. I listened to your talk! I have a question. Why is it so dark here?", "わたしは ルミって ことに しよう。はっぴょう きいたよ！ しつもんが あるの。ここは どうして こんなに くらいの？", [
      ["That's a great question. Let me explain. That's because sunlight only reaches about 200 meters.", "いい しつもん だね。せつめい するね。ひの ひかりは 200メートルくらい までしか とどかない から だよ。", "Only 200 meters? Wow, we're much deeper than that!", "200メートル だけ？ わあ、ここは もっと ずっと ふかいね！"],
      ["That's because sunlight only reaches about 200 meters.", "ひの ひかりは 200メートルくらい までしか とどかない から だよ。", "I see! That's not very deep.", "なるほど！ それって あまり ふかく ないね。"],
    ]),
    T("How deep are we now?", "いま どのくらいの ふかさに いるの？", [
      ["We're at 3,800 meters.", "3800メートルの ところに いるよ。", "Wow! That's so deep!", "わあ！ すごく ふかい！"],
      ["We're at 3,800 meters, so it's completely dark.", "3800メートルの ところに いるから、まっくら なんだ。", "No wonder I need my lights!", "だから わたしには ライトが いるのね！"],
    ]),
    T("Where did you find that?", "それ、どこで しったの？", [
      ["I found it in Dr. Vale's book.", "ヴェイルはかせの ほんで みつけたよ。", "A great source! She's an expert.", "いい じょうほうげん！ はかせは せんもんか だもんね。"],
      ["In a book at the Coral Library.", "サンゴとしょかんの ほんで。", "Good! You remembered your source.", "いいね！ じょうほうげんを おぼえて いたね。"],
    ]),
    T("So is there no sunlight at all down here?", "じゃあ、ここには ひの ひかりが ぜんぜん ないの？", [
      ["No, there isn't. Below about 1,000 meters, it's completely dark. Does that answer your question?", "うん、ないよ。1000メートルより ふかい ところは まっくら なんだ。いまので しつもんの こたえに なった？", "Yes, thank you! That's why I glow.", "うん、ありがとう！ だから わたしは ひかるのね。"],
      ["No, none at all. That's why many animals here make their own light.", "うん、ぜんぜん ない。だから ここの いきものの おおくは じぶんで ひかりを つくるんだ。", "Like me! My blue spots are my own light.", "わたし みたいに！ わたしの あおい てんは じぶんの ひかり なの。"],
    ]),
    T("Now let's switch! You're Lumi, and I'm the speaker. Does anyone have a question?", "こんどは こうたい！ きみが ルミで、わたしが はっぴょうする ひと。だれか しつもんは ありますか？", [
      ["Yes! Why is it so dark here?", "はい！ ここは どうして こんなに くらいの？", "That's a great question. Most sunlight stops at about 200 meters.", "いい しつもんね。ひの ひかりは ほとんど 200メートルくらいで とまって しまうの。"],
      ["Yes, me! I can't see anything outside. Why is it so dark here?", "はい、わたし！ そとが なにも みえないよ。ここは どうして こんなに くらいの？", "That's a great question. Let me explain. Sunlight can't reach this deep.", "いい しつもんね。せつめい するわ。ひの ひかりは こんなに ふかくまで とどかないの。"],
    ]),
    T("Does that answer your question?", "いまので しつもんの こたえに なった？", [
      ["Yes, thank you!", "うん、ありがとう！", "You're welcome! Thanks for asking.", "どういたしまして！ しつもん して くれて ありがとう。"],
      ["Yes, thank you! That was a really clear answer.", "うん、ありがとう！ とても わかりやすい こたえ だったよ。", "I'm glad! Questions help everyone learn.", "よかった！ しつもんは みんなの まなびに なるね。"],
    ]),
  ], ["Great answers! You explained it so clearly.", "すてきな こたえ！ とても わかりやすく せつめい できたね。"]),

  L(1072, "birimo", [
    T("Let's pretend I'm Dr. Vale. I have a question for you. How cold is the water outside the dome?", "ぼくは ヴェイルはかせって ことに しよう。きみに しつもんが あるの。ドームの そとの みずは どのくらい つめたい？", [
      ["I'm not sure, but I think the water is about four degrees.", "よく わからないけど、みずは 4どくらい だと おもう。", "Good guess! Being honest is important.", "いい よそう！ しょうじきに いうのは たいせつ だよ。"],
      ["Hmm, I'm not sure, but I think the water is about four degrees. It's very cold!", "うーん、よく わからないけど、みずは 4どくらい だと おもう。すごく つめたいよ！", "Thank you for being honest!", "しょうじきに いって くれて ありがとう！"],
    ]),
    T("Why do you think so?", "どうして そう おもうの？", [
      ["Because sunlight can't reach this deep, nothing warms the water.", "ひの ひかりが こんなに ふかくまで とどかないから、みずを あたためる ものが ないんだ。", "That makes sense!", "なるほどね！"],
      ["Because the sun can't warm the water down here.", "ここでは たいようが みずを あたためられない から。", "Good thinking!", "いい かんがえ だね！"],
    ]),
    T("Should we check your guess?", "きみの よそうを たしかめて みる？", [
      ["Yes. Can you check that for us?", "うん。それ、たしかめて もらえる？", "Sure. Let me look at my notes.", "もちろん。ぼくの ノートを みて みるね。"],
      ["Yes, please! Can you check that for us?", "うん、おねがい！ それ、たしかめて もらえる？", "Of course! One moment, please.", "もちろん！ ちょっと まってね。"],
    ]),
    T("I checked. Deep water is very cold, about 2 to 4 degrees. So how cold is the water outside the dome?", "たしかめたよ。ふかい うみの みずは とても つめたくて、2どから 4どくらい。じゃあ、ドームの そとの みずは どのくらい つめたい？", [
      ["It's very cold, about 2 to 4 degrees.", "とても つめたくて、2どから 4どくらい。", "Correct! So your guess was right!", "せいかい！ きみの よそうは あたって いたね！"],
      ["It's very cold, about 2 to 4 degrees. My guess was right!", "とても つめたくて、2どから 4どくらい。よそう、あたってた！", "Yes! Nice job!", "そう！ よく できました！"],
    ]),
    T("Now let's switch! I'm Birimo again, and I'm a visitor. You're my guide. Ask me a question!", "こんどは こうたい！ ぼくは ビリモに もどって、けんがくに きた ひと。きみが あんない する ひと。ぼくに しつもん して！", [
      ["How cold is the water outside the dome?", "ドームの そとの みずは どのくらい つめたい？", "Well, I'm not sure, but I think it's very cold.", "えっと、よく わからないけど、すごく つめたいと おもう。"],
      ["Here's a question. How cold is the water outside the dome?", "しつもん です。ドームの そとの みずは どのくらい つめたい？", "Oh, it's cold! I'm not sure, but I think it's about four degrees.", "うう、さむい！ よく わからないけど、4どくらい だと おもう。"],
    ]),
    T("Can you check that for us?", "それ、たしかめて もらえる？", [
      ["Sure. Let's ask Dr. Vale.", "いいよ。ヴェイルはかせに きいて みよう。", "Good idea! She knows a lot about the deep sea.", "いい かんがえ！ はかせは しんかいの ことを よく しってるもんね。"],
      ["Sure. Let's ask Dr. Vale. Then I'll add the fact to my notes.", "いいよ。ヴェイルはかせに きいて みよう。それから その じじつを ノートに かきたすね。", "Great! And write down where you found it!", "いいね！ どこで しったかも かいておいてね！"],
    ]),
  ], ["You were honest, and you checked your facts. Wonderful!", "しょうじきに いえて、じじつも たしかめられたね。すばらしい！"]),

  L(1073, "haru", [
    T("That's the end of my talk about giant squid. Does anyone want to ask something?", "ダイオウイカの はっぴょうは これで おしまい。だれか しつもん したい ひと いる？", [
      ["Yes! I have a question about the giant squid.", "はい！ ダイオウイカに ついて しつもんが あります。", "Sure! I'm listening.", "どうぞ！ きいてるよ。"],
      ["Yes! I have a question about the giant squid. It's about its eyes.", "はい！ ダイオウイカに ついて しつもんが あります。めの ことです。", "The eyes! OK.", "め だね！ いいよ。"],
    ]),
    T("What would you like to ask?", "なにを ききたい？", [
      ["How big are its eyes?", "めは どのくらい おおきいの？", "They're as big as dinner plates, about 27 centimeters.", "おおきな おさらくらい。やく 27センチ だよ。"],
      ["How big are the giant squid's eyes?", "ダイオウイカの めは どのくらい おおきいの？", "As big as dinner plates! About 27 centimeters.", "おおきな おさらくらい！ やく 27センチ だよ。"],
    ]),
    T("What else do you want to know?", "ほかに なにを しりたい？", [
      ["I have a follow-up question. Which are bigger, males or females?", "もう 1つ しつもんが あります。オスと メス、どちらが おおきいの？", "Females are bigger!", "メスの ほうが おおきいよ！"],
      ["Which are bigger, males or females?", "オスと メス、どちらが おおきいの？", "Females are bigger. They can be about 12 to 13 meters long!", "メスの ほうが おおきいよ。12から 13メートルくらいに なる ことも あるんだ！"],
    ]),
    T("Why do you think its eyes are so big?", "どうして めが そんなに おおきいと おもう？", [
      ["I think big eyes help it catch tiny bits of light in the dark.", "おおきな めだと、くらやみの なかの ちいさな ひかりを とらえやすいと おもう。", "Great idea! Light is very important down here.", "いい かんがえ！ ここでは ひかりが とても たいせつ だもんね。"],
      ["Because it's very dark, and big eyes can catch more light.", "とても くらいから、おおきな めの ほうが ひかりを たくさん とらえられる から。", "That makes sense!", "なるほど！"],
    ]),
    T("Now let's switch! You give the talk, and I'll ask. How big are its eyes?", "こんどは こうたい！ きみが はっぴょうして、ぼくが しつもん するね。めは どのくらい おおきいの？", [
      ["They're as big as dinner plates, about 27 centimeters.", "おおきな おさらくらい。やく 27センチ だよ。", "Wow! Bigger than my face!", "わあ！ ぼくの かおより おおきい！"],
      ["They're as big as dinner plates, about 27 centimeters. That's huge!", "おおきな おさらくらい。やく 27センチ だよ。すごく おおきいよね！", "Huge! I can't believe it!", "すごく おおきい！ しんじられない！"],
    ]),
    T("I have a follow-up question. Which are bigger, males or females?", "もう 1つ しつもん。オスと メス、どちらが おおきいの？", [
      ["Females are bigger.", "メスの ほうが おおきいよ。", "Wow! I didn't know that.", "わあ！ しらなかった。"],
      ["Females are bigger. The biggest ones are about 12 to 13 meters long.", "メスの ほうが おおきいよ。いちばん おおきい ものは 12から 13メートルくらい。", "That's as long as a bus!", "バスと おなじくらいの ながさ だね！"],
    ]),
  ], ["Great questions! Follow-up questions make talks more fun.", "すてきな しつもん！ もう 1つ ふかく きくと はっぴょうが もっと たのしく なるね。"]),

  L(1074, "riko", [
    T("Let's pretend I'm Mr. Oswin. Here's a hard question, young one. Do lanternfish sleep, too?", "わたしは オズウィンさんって ことに しよう。むずかしい しつもん じゃよ、わかいの。ハダカイワシも ねむるのかな？", [
      ["I don't know yet. I'll look it up and tell you later.", "まだ わからない。しらべて あとで おしえるね。", "Ho ho! An honest answer. Good!", "ほっほっ！ しょうじきな こたえじゃ。よろしい！"],
      ["Well, I don't know yet. But I'll find out!", "えっと、まだ わからない。でも しらべて みる！", "Ho ho! That's the spirit!", "ほっほっ！ その いきじゃ！"],
    ]),
    T("Where will you look?", "どこで しらべるのかな？", [
      ["In the encyclopedia at the Coral Library.", "サンゴとしょかんの ひゃっかじてんで。", "A good choice! It's full of facts.", "いい えらびじゃ！ じじつが いっぱい のって おる。"],
      ["I'll look in a book at the Coral Library, because good books are checked carefully.", "サンゴとしょかんの ほんで しらべるよ。いい ほんは しっかり たしかめて ある から。", "Wise! Good books are good sources.", "かしこい！ いい ほんは いい じょうほうげんじゃ。"],
      ["I'll ask Dr. Vale in an interview, because she's an expert.", "インタビューで ヴェイルはかせに きくよ。せんもんか だから。", "An expert! Good idea.", "せんもんかに きくのか！ いい かんがえじゃ。"],
    ]),
    T("Good. Go and look it up! Oh, you're done already!", "よろしい。しらべて おいで！ おや、もう おわったのか！", [
      ["I looked it up! Scientists are still finding out.", "しらべたよ！ かがくしゃも まだ しらべて いる ところ なんだって。", "Really? So it's still a mystery!", "ほんとうかい？ では まだ なぞ なんじゃな！"],
      ["I looked it up! According to the encyclopedia, scientists are still finding out.", "しらべたよ！ ひゃっかじてんに よると、かがくしゃも まだ しらべて いる ところ なんだって。", "Ho ho! You checked a good source.", "ほっほっ！ いい じょうほうげんを しらべたな。"],
    ]),
    T("What else did you find out?", "ほかに なにが わかったかな？", [
      ["Many lanternfish swim up toward the surface at night to eat.", "ハダカイワシの おおくは よるに えさを たべに うみの うえの ほうへ およいで いくんだ。", "So they're busy at night!", "よるは いそがしい んじゃな！"],
      ["They swim up at night to eat, and then they go back down.", "よるに えさを たべに うえへ およいで いって、それから また したへ もどるんだ。", "Up and down every night! Amazing!", "まいばん のぼったり おりたり！ すごいのう！"],
    ]),
    T("Now let's switch! You're Mr. Oswin, and I'm the researcher. Ask me a hard question!", "こんどは こうたい！ きみが オズウィンさんで、わたしが しらべる ひと。むずかしい しつもんを して！", [
      ["Do lanternfish sleep, too?", "ハダカイワシも ねむるの？", "Well, I don't know yet. I'll look it up and tell you later.", "えっと、まだ わからない。しらべて あとで おしえるね。"],
      ["Here's a hard question, young one. Do lanternfish sleep, too?", "むずかしい しつもん じゃよ、わかいの。ハダカイワシも ねむるのかな？", "I don't know yet. I'll look in your encyclopedia!", "まだ わからない。オズウィンさんの ひゃっかじてんで しらべるね！"],
    ]),
    T("I'm back! I looked it up!", "もどったよ！ しらべたよ！", [
      ["Really? What did you find out?", "ほんとう？ なにが わかったの？", "Scientists are still finding out! But they swim up at night to eat.", "かがくしゃも まだ しらべて いる ところ なの！ でも よるに えさを たべに うえへ およいで いくのよ。"],
      ["Really? What did you find out? Tell me!", "ほんとう？ なにが わかったの？ おしえて！", "Scientists are still finding out if they sleep!", "ねむるか どうかは、かがくしゃも まだ しらべて いる ところ なの！"],
    ]),
  ], ["Ho ho! You kept your promise. That's a true researcher!", "ほっほっ！ やくそくを まもったな。それでこそ ほんものの けんきゅうしゃじゃ！"]),

  L(1075, "kiko", [
    T("Let's pretend I'm Lumi. I just finished my talk about giant squid! You're the host. What do you say now?", "わたしは ルミって ことに しよう。ダイオウイカの はっぴょうが おわった ところ！ きみが しかいよ。なんて いう？", [
      ["Thank you, Lumi! Does anyone have any questions?", "ルミ、ありがとう！ しつもんが ある ひとは いますか？", "Oh, look! Lots of hands are up!", "あっ、みて！ たくさん てが あがってる！"],
      ["Does anyone have any questions?", "しつもんが ある ひとは いますか？", "Wow, so many hands!", "わあ、てが いっぱい！"],
    ]),
    T("Now I'm Kiko again, in the audience. I'd like to ask something. Me, please!", "ここからは キコに もどって、きく がわね。ききたい ことが あるの。はい、わたし！", [
      ["Yes, Kiko. Go ahead.", "はい、キコ。どうぞ。", "Thank you. I have a question about the eyes.", "ありがとう。めに ついて しつもんが あります。"],
      ["OK, Kiko. Go ahead. What's your question?", "では、キコ。どうぞ。しつもんは なんですか？", "Thank you. Why are the eyes so big?", "ありがとう。どうして めは あんなに おおきいの？"],
    ]),
    T("The speaker answered my question. Big eyes catch tiny bits of light! What do you say next, host?", "はっぴょうした ひとが こたえて くれたわ。おおきな めは ちいさな ひかりを とらえるんだって！ しかいさん、つぎは なんて いう？", [
      ["We have time for one more question.", "あと 1つ しつもんの じかんが あります。", "Me, please! I have one more!", "はい、わたし！ もう 1つ あるの！"],
      ["Great answer! We have time for one more question.", "すてきな こたえ！ あと 1つ しつもんの じかんが あります。", "Me, please! Me!", "はい、わたし！ わたし！"],
    ]),
    T("Let's pretend I'm Lumi again. Thank you for hosting! What did you think of my talk?", "また ルミって ことに しよう。しかいを して くれて ありがとう！ わたしの はっぴょう、どう だった？", [
      ["It was great because the facts were so surprising.", "じじつが すごく おどろく ことばかり だったから、すばらしかったよ。", "Thank you! I worked hard on those facts.", "ありがとう！ がんばって しらべたの。"],
      ["I loved it because I learned about the giant squid's eyes.", "ダイオウイカの めの ことが わかったから、だいすき だったよ。", "I'm so happy! The eyes are my favorite part, too.", "うれしい！ めの ところは わたしも いちばん すきなの。"],
    ]),
    T("Now let's switch! You're in the audience, and I'm the host. We have time for one more question. Raise your hand!", "こんどは こうたい！ きみが きく がわで、わたしが しかい。あと 1つ しつもんの じかんが あります。てを あげてね！", [
      ["Me, please!", "はい、わたし！", "I see your hand!", "てが みえたわ！"],
      ["Me, please! I'd like to ask something.", "はい、わたし！ ききたい ことが あります。", "OK! I see your hand!", "わかった！ てが みえたわ！"],
    ]),
    T("Yes, you in the front! Go ahead.", "はい、まえの きみ！ どうぞ。", [
      ["Thank you. I have a question about the eyes.", "ありがとう。めに ついて しつもんが あります。", "The eyes! Let's ask the speaker.", "め ね！ はっぴょうした ひとに きいて みよう。"],
      ["Thank you. I have a question about the eyes. Why are they so big?", "ありがとう。めに ついて しつもんが あります。どうして あんなに おおきいの？", "Great question! Let's ask the speaker.", "いい しつもん！ はっぴょうした ひとに きいて みよう。"],
    ]),
  ], ["Wonderful hosting! Look, Lumi's lamp is glowing. A fifth pearl! Only one more to go!", "すばらしい しかい！ みて、ルミの ランプが ひかってる。5つめの しんじゅ！ あと 1つ だけ！"]),

  L(1076, "birimo", [
    T("Let's pretend I'm Mr. Oswin. Here are two sources about giant squid, young one. What do they say?", "ぼくは オズウィンさんって ことに しよう。ダイオウイカに ついての しりょうが 2つ あるぞ、わかいの。なんと かいて あるかな？", [
      ["Source A says the squid was 12 meters long, but source B says it was 13 meters long.", "しりょう A には イカは 12メートル、でも しりょう B には 13メートル って かいて あるよ。", "Oh my! They don't agree, do they?", "おや！ くいちがって おるのう。"],
      ["They're different. Source A says the squid was 12 meters long, but source B says it was 13 meters long.", "ちがうよ。しりょう A には イカは 12メートル、でも しりょう B には 13メートル って かいて ある。", "Good eyes, young one! They disagree.", "よく きづいたな、わかいの！ くいちがって おる。"],
    ]),
    T("Which one should we believe, and why?", "どちらを しんじれば いいかな？ それは どうしてかな？", [
      ["I'm not sure. Sources can disagree, so let's check more sources.", "よく わからない。しりょうは くいちがう ことが あるから、もっと しりょうを しらべよう。", "Wise! One source is not enough.", "かしこい！ しりょう 1つ だけでは たりんのじゃ。"],
      ["Maybe both, because they might be about two different squid.", "どっちも かも。ちがう 2ひきの イカの ことかも しれない から。", "Ho ho! Good thinking!", "ほっほっ！ いい かんがえじゃ！"],
    ]),
    T("Here is source C. What does source C say?", "これが しりょう C じゃ。しりょう C には なんと かいて あるかな？", [
      ["It says scientists are still finding out.", "かがくしゃも まだ しらべて いる ところ だって。", "Right! Not everything is known yet.", "そのとおり！ まだ ぜんぶは わかって おらんのじゃ。"],
      ["It says scientists are still finding out. Most big ones are about 10 to 13 meters long.", "かがくしゃも まだ しらべて いる ところ だって。おおきい ものは たいてい 10から 13メートルくらい。", "Good reading, young one!", "よく よめたな、わかいの！"],
    ]),
    T("So what should good researchers do?", "では、いい けんきゅうしゃは どう すれば いいかな？", [
      ["We should check more sources and write down where each number came from.", "もっと しりょうを しらべて、それぞれの かずが どこから きたか かいておく べきだよ。", "Ho ho! You sound just like me!", "ほっほっ！ まるで わしの ようじゃ！"],
      ["We should check more sources.", "もっと しりょうを しらべる べきだよ。", "Exactly, young one!", "そのとおりじゃ、わかいの！"],
    ]),
    T("Now let's switch! You're Mr. Oswin, and I'm the reader. Source A says 12 meters, but source B says 13 meters!", "こんどは こうたい！ きみが オズウィンさんで、ぼくが よむ ひと。しりょう A は 12メートル、でも しりょう B は 13メートル！", [
      ["Well! Which one is right?", "ふむ！ どちらが ただしいのかな？", "Maybe both! Let's check more sources.", "どっちも かも！ もっと しりょうを しらべよう。"],
      ["Which one is right? Let's check more sources, young one!", "どちらが ただしいのかな？ もっと しりょうを しらべるのじゃ、わかいの！", "Ha ha! You sound just like Mr. Oswin!", "あはは！ ほんとうに オズウィンさん みたい！"],
    ]),
    T("Look! Here's source C!", "みて！ しりょう C だよ！", [
      ["What does source C say?", "しりょう C には なんと かいて あるかな？", "It says scientists are still finding out!", "かがくしゃも まだ しらべて いる ところ だって！"],
      ["Good job! What does source C say?", "よく やった！ しりょう C には なんと かいて あるかな？", "Most big ones are about 10 to 13 meters long!", "おおきい ものは たいてい 10から 13メートルくらい だって！"],
    ]),
  ], ["You checked your sources like true researchers! Mr. Oswin would be proud.", "ほんものの けんきゅうしゃ みたいに しりょうを たしかめたね！ オズウィンさんも きっと よろこぶよ。"]),

  L(1077, "haru", [
    T("Let's pretend I'm Dr. Vale. Look at this photo. There's a plastic bag at the bottom of the trench! What do you think?", "ぼくは ヴェイルはかせって ことに しよう。この しゃしんを みて。かいこうの そこに ビニールぶくろが あるの！ どう おもう？", [
      ["That's so sad. We need to protect the places where these animals live.", "すごく かなしい。この いきものたちが すむ ばしょを まもらなきゃ。", "I agree. The deep sea is their home.", "そうね。しんかいは いきものたちの いえ だもの。"],
      ["No way! We need to protect the places where these animals live.", "うそ！ この いきものたちが すむ ばしょを まもらなきゃ。", "Yes. Plastic can travel a long way in the ocean.", "ええ。プラスチックは うみの なかを とおくまで ながれて いくのよ。"],
    ]),
    T("Why is that important?", "それは どうして たいせつ なの？", [
      ["Because the animals can't live in a dirty ocean.", "うみが よごれると いきものが すめなく なる から。", "That's right.", "そのとおりね。"],
      ["Because plastic can hurt the animals in the deep sea.", "プラスチックは しんかいの いきものを きずつける ことが ある から。", "Yes, sadly it can.", "ええ、ざんねん だけど そうなの。"],
    ]),
    T("But the deep sea is so far away. Do you have a question for me?", "でも、しんかいは とても とおいわ。わたしに なにか しつもんは ある？", [
      ["Yes. What can kids do?", "うん。こどもには なにが できる？", "Lots of things! For example, we can use less plastic.", "たくさん あるわ！ たとえば、プラスチックを へらせるわね。"],
      ["Yes! It's so far away. What can kids do?", "うん！ とても とおいよね。こどもには なにが できる？", "Good question! For example, we can use less plastic.", "いい しつもん！ たとえば、プラスチックを へらせるわ。"],
    ]),
    T("What else can we do?", "ほかに なにが できる？", [
      ["Let's share what we learned with our families.", "まなんだ ことを かぞくに つたえよう。", "Yes! Then more people will care.", "そう！ そう すれば たいせつに おもう ひとが ふえるわ。"],
      ["We can pick up trash at the beach.", "うみべで ごみを ひろえるよ。", "Yes! Trash on the beach can go into the sea.", "そう！ うみべの ごみは うみに ながれて しまう ことが あるの。"],
      ["We can 〇〇.", "〇〇 が できるよ。", "Great idea! Every little thing helps.", "いい かんがえ！ ちいさな ことが みんな やくに たつわ。"],
    ]),
    T("Now let's switch! You're Dr. Vale, and I'm a student. The deep sea is so far away. What can kids do?", "こんどは こうたい！ きみが ヴェイルはかせで、ぼくが せいと。しんかいは とても とおいよね。こどもには なにが できる？", [
      ["We can use less plastic and bring our own bottles.", "プラスチックを へらして、じぶんの すいとうを もって いけるよ。", "OK! I'll take my water bottle to school.", "わかった！ がっこうに すいとうを もって いくね。"],
      ["We can bring our own bottles. For example, I always take my water bottle on trips.", "じぶんの すいとうを もって いけるよ。たとえば、わたしは りょこうに いつも すいとうを もって いくんだ。", "Me too! I'll bring mine on trips.", "ぼくも！ りょこうに もって いくよ。"],
    ]),
    T("So let's start at home. Let's share what we learned with our families!", "じゃあ、まずは おうちから。まなんだ ことを かぞくに つたえよう！", [
      ["That's a great idea!", "それは すてきな かんがえ だね！", "Thanks! I'll tell my family tonight.", "ありがとう！ こんや かぞくに はなすよ。"],
      ["That's a great idea! Your family will be happy to learn.", "それは すてきな かんがえ だね！ かぞくも しれて よろこぶよ。", "I hope so! I'll tell them about Lumi, too.", "そうだと いいな！ ルミの ことも はなすよ。"],
    ]),
  ], ["Thank you for caring about the deep sea! Lumi will be so happy.", "しんかいを たいせつに おもって くれて ありがとう！ ルミも きっと よろこぶよ。"]),

  L(1078, "riko", [
    T("Let's pretend I'm Lumi. Let's write a script about lanternfish together! How should we start?", "わたしは ルミって ことに しよう。いっしょに ハダカイワシの はっぴょうげんこうを かこう！ どう やって はじめる？", [
      ["Today, I'd like to talk about lanternfish.", "きょうは ハダカイワシに ついて はなしたいと おもいます。", "A great start! Short and clear.", "すてきな はじまり！ みじかくて わかりやすい。"],
      ["Let's start like this. Today, I'd like to talk about lanternfish.", "こんな ふうに はじめよう。きょうは ハダカイワシに ついて はなしたいと おもいます。", "Perfect! Everyone will know the topic.", "かんぺき！ みんな テーマが わかるね。"],
    ]),
    T("Here's my next line. Lanternfish are very, very, very cute! What do you think?", "つぎの ぶんは これ。ハダカイワシは とっても とっても とっても かわいい！ どう おもう？", [
      ["Ha ha! That's not a fact. How can we make it better?", "あはは！ それは じじつ じゃ ないよ。どう すれば もっと よく なる？", "OK! Let's cut the extra words!", "よし！ よけいな ことばを けそう！"],
      ["Let's cut the extra words and add a fact.", "よけいな ことばを けずって、じじつを 1つ たそう。", "Good idea! But I really am cute!", "いい かんがえ！ でも わたし、ほんとうに かわいいのに！"],
    ]),
    T("OK! Here's a fact. Many lanternfish swim up toward the surface at night to eat!", "わかった！ じじつは これ。ハダカイワシの おおくは よるに えさを たべに うみの うえの ほうへ およいで いくの！", [
      ["Great fact! Where did you find that?", "いい じじつ！ それ、どこで みつけたの？", "In Mr. Oswin's encyclopedia at the Coral Library.", "サンゴとしょかんの オズウィンさんの ひゃっかじてんで。"],
      ["I know that, too! I found it in a book at the Coral Library.", "わたしも しってる！ サンゴとしょかんの ほんで みつけたよ。", "A good source! Let's write it down.", "いい じょうほうげん！ かいて おこう。"],
    ]),
    T("How should we end the script?", "げんこうは どう やって おわる？", [
      ["In conclusion, they are small but very important.", "さいごに まとめると、ハダカイワシは ちいさい けれど とても たいせつ です。", "I love it! Small but important, just like me!", "すてき！ ちいさい けど たいせつ。わたし みたい！"],
      ["In conclusion, they are small but very important. Thank you for listening!", "さいごに まとめると、ハダカイワシは ちいさい けれど とても たいせつ です。きいて くれて ありがとう！", "What a nice ending!", "すてきな おわりかた！"],
    ]),
    T("Now read the start and the end together!", "では、はじめと おわりを つづけて よんで！", [
      ["Today, I'd like to talk about lanternfish. In conclusion, they are small but very important.", "きょうは ハダカイワシに ついて はなしたいと おもいます。さいごに まとめると、ハダカイワシは ちいさい けれど とても たいせつ です。", "Wonderful! It starts and ends well.", "すばらしい！ はじめも おわりも ばっちり。"],
      ["Sure! Today, I'd like to talk about lanternfish. In conclusion, they are small but very important. Thank you!", "いいよ！ きょうは ハダカイワシに ついて はなしたいと おもいます。さいごに まとめると、ハダカイワシは ちいさい けれど とても たいせつ です。ありがとう！", "Great! Now let's add more facts in the middle.", "いいね！ つぎは まんなかに じじつを たそう。"],
    ]),
  ], ["What a great script! You can write a talk about anything now.", "すてきな げんこう！ もう どんな はっぴょうでも かけるね。"]),

  L(1079, "kiko", [
    T("Let's pretend I'm Lumi. This is your last tour of Deep Sea City. What did you learn here?", "わたしは ルミって ことに しよう。しんかいの みやこの さいごの ツアーね。ここで なにを まなんだ？", [
      ["In short, we learned how to research, summarize and present.", "ひとことで いうと、しらべかた、まとめかた、はっぴょうの しかたを まなんだよ。", "That's a lot! You worked so hard.", "たくさんね！ ほんとうに がんばったね。"],
      ["We learned so much! In short, we learned how to research, summarize and present.", "たくさん まなんだよ！ ひとことで いうと、しらべかた、まとめかた、はっぴょうの しかたを まなんだ。", "Wow! You're real researchers now.", "わあ！ もう ほんものの けんきゅうしゃ だね。"],
    ]),
    T("What was your favorite place?", "いちばん すきな ばしょは どこ だった？", [
      ["I loved the Coral Library because Mr. Oswin helped us.", "サンゴとしょかんが だいすき だった。オズウィンさんが たすけて くれた から。", "He's so wise! He'll miss you.", "オズウィンさんは かしこい もんね！ きっと さみしがるわ。"],
      ["I loved the aquarium hall, because the glowing fish looked like tiny stars!", "すいぞくかんの ホールが だいすき だった。ひかる さかなが ちいさな ほし みたい だった から！", "My friends live there! They'll be happy to hear that.", "わたしの ともだちが すんで いるの！ きいたら よろこぶわ。"],
    ]),
    T("Now ask me the same question!", "こんどは わたしに おなじ しつもんを して！", [
      ["What was your favorite place?", "いちばん すきな ばしょは どこ だった？", "The aquarium hall! The glowing fish are my friends.", "すいぞくかんの ホール！ ひかる さかなは わたしの ともだち なの。"],
      ["What was your favorite place, Lumi?", "ルミ、いちばん すきな ばしょは どこ だった？", "The Great Dome, because I heard all your talks there!", "だいドーム！ そこで みんなの はっぴょうを きいた から！"],
    ]),
    T("Wait, look over here!", "まって、こっちを みて！", [
      ["Look at this old door!", "この ふるい とびらを みて！", "Wow! It has dragons, castles, rabbits and stars on it!", "わあ！ ドラゴンと おしろと ウサギと ほしが ほって ある！"],
      ["Look at this old door! It has dragons and castles on it.", "この ふるい とびらを みて！ ドラゴンと おしろが ほって あるよ。", "And rabbits and stars, too!", "ウサギと ほしも ある！"],
    ]),
    T("Let's try to open it. Oh no, it won't open!", "あけて みよう。あれ、あかない！", [
      ["It's locked. Where does it go?", "かぎが かかってる。どこに つながって いるの？", "Nobody knows where it goes.", "どこに つながって いるか、だれも しらないの。"],
      ["Oh, it's locked. Where does it go, Lumi?", "あれ、かぎが かかってる。ルミ、どこに つながって いるの？", "Nobody knows! It's a mystery.", "だれも しらないの！ なぞ なのよ。"],
    ]),
    T("Do you think we'll find out?", "いつか わかると おもう？", [
      ["Yes! Maybe we'll find out someday!", "うん！ いつか わかるかもね！", "I hope so!", "そうだと いいな！"],
      ["Yes, I think so. Let's come back and try again.", "うん、そう おもう。また きて ためして みよう。", "Good idea! I'll wait for you.", "いい かんがえ！ まってるね。"],
    ]),
  ], ["Thank you for visiting Deep Sea City! I'll always remember you.", "しんかいの みやこに きて くれて ありがとう！ ずっと わすれないよ。"]),

  L(1080, "birimo", [
    T("Let's pretend I'm Lumi. Welcome to the Research Festival! You're first. Please start your talk!", "ぼくは ルミって ことに しよう。けんきゅう はっぴょうかいへ ようこそ！ きみが さいしょ。はっぴょうを はじめてね！", [
      ["Today, I'd like to talk about giant squid.", "きょうは ダイオウイカに ついて はなしたいと おもいます。", "Giant squid! I'm listening.", "ダイオウイカ！ きいてるよ。"],
      ["Good morning, everyone. Today, I'd like to talk about giant squid.", "みなさん、おはよう ございます。きょうは ダイオウイカに ついて はなしたいと おもいます。", "Good morning! I'm so excited!", "おはよう！ わくわく するよ！"],
    ]),
    T("Tell us your main point!", "いちばん だいじな ことを おしえて！", [
      ["The biggest giant squid are about 12 to 13 meters long.", "いちばん おおきい ダイオウイカは 12から 13メートルくらい です。", "Wow, that's so long!", "わあ、すごく ながい！"],
      ["In conclusion, the biggest giant squid are about 12 to 13 meters long.", "さいごに まとめると、いちばん おおきい ダイオウイカは 12から 13メートルくらい です。", "As long as a bus! Amazing!", "バスくらい ながい！ すごい！"],
    ]),
    T("Is that the end of your talk?", "はっぴょうは これで おわり？", [
      ["Yes. Thank you for listening. Are there any questions?", "はい。きいて くれて ありがとう。なにか しつもんは ありますか？", "Me! I have a question!", "はい、ぼく！ しつもんが ある！"],
      ["Yes. They are really huge! Thank you for listening. Are there any questions?", "はい。ほんとうに おおきい です！ きいて くれて ありがとう。なにか しつもんは ありますか？", "Great talk! I have a question!", "すてきな はっぴょう！ しつもんが あるよ！"],
    ]),
    T("Where did you find that?", "それ、どこで しったの？", [
      ["I found it in Mr. Oswin's book at the Coral Library.", "サンゴとしょかんの オズウィンさんの ほんで みつけたよ。", "A good source!", "いい じょうほうげん！"],
      ["In a book at the Coral Library.", "サンゴとしょかんの ほんで。", "Great! You remembered your source.", "いいね！ じょうほうげんを おぼえて いたね。"],
    ]),
    T("One more question. Do giant squid sleep?", "もう 1つ しつもん。ダイオウイカは ねむるの？", [
      ["I'm not sure, but scientists are still finding out.", "よく わからないけど、かがくしゃも まだ しらべて いる ところ です。", "Just like lanternfish!", "ハダカイワシと おなじ だね！"],
      ["I'm not sure. Scientists are still finding out. Every good answer begins with a good question!", "よく わかりません。かがくしゃも まだ しらべて いる ところ です。いい こたえは いい しつもんから はじまる！", "Ha ha! That's so true!", "あはは！ ほんとうに そうだね！"],
    ]),
    T("Listen! Everyone is clapping! Oh, look over there! What's happening?", "きいて！ みんな はくしゅ してる！ あっ、あっちを みて！ なにが おきてるの？", [
      ["Look! The old door is opening!", "みて！ ふるい とびらが ひらいて いく！", "I can hear someone telling a story!", "だれかが おはなしを して いる こえが きこえる！"],
      ["Look! The old door is opening! I can hear someone telling a story!", "みて！ ふるい とびらが ひらいて いく！ だれかが おはなしを して いる こえが きこえる！", "Me too! And there's a path of glowing pages!", "ぼくも！ それに ひかる ページの みちが ある！"],
    ]),
  ], ["What a wonderful festival! Look, the sixth pearl! The Lamp of Knowledge is shining bright!", "すてきな はっぴょうかい だったね！ みて、6つめの しんじゅ！ ちしきの ランプが きらきら かがやいてる！"]),
];
