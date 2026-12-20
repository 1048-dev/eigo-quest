/**
 * run20 A: ワールド33（L961〜990・ほのおの かざんとう）の ロールプレイ台本。
 * 小5（4〜6 ターン）。ほとんど 5 ターン、はっぴょう・クイズ・ふりかえりの L965・L970・L975・L980・L985・L989・L990 は 6 ターン。
 * 相手の セリフの あとに 子どもが こたえ、相手は その こたえに 反応する。
 * 日本語は ひらがな・カタカナ だけ（ワールド1〜22 と そろえる）。
 */
import { L, T, type LessonRolePlay } from "./helpers";

export const WORLD_33: LessonRolePlay[] = [
  L(961, "haru", [
    T("Let's pretend I'm Ember, a little salamander. Welcome to Harbor Town! Look at that tall mountain. Do you know what it is?", "ぼくは ちいさな サンショウウオの エンバーって ことに しよう。ハーバータウンへ ようこそ！ あの たかい やまを みて。なんの やまか しってる？", [
      ["Yes! That mountain is a volcano.", "うん！ あの やまは かざん だよ。", "That's right! Its name is Mount Cinder.", "そのとおり！ なまえは マウント・シンダー だよ。"],
      ["I think that mountain is a volcano.", "あの やまは かざん だと おもう。", "Good guess! It's a volcano called Mount Cinder.", "いい よそう！ マウント・シンダーって いう かざん だよ。"],
    ]),
    T("Look at the top of Mount Cinder. Ask me about it!", "マウント・シンダーの てっぺんを みて。てっぺんの こと、きいて みて！", [
      ["What's that white smoke?", "あの しろい けむりは なに？", "Good question! It's only steam. Don't worry.", "いい しつもん！ ただの ゆげ だよ。しんぱい しないで。"],
      ["Wow! What's that white smoke? Is it fire?", "わあ！ あの しろい けむりは なに？ ひ なの？", "No, it's not fire. It's only steam. Don't worry.", "ううん、ひ じゃ ないよ。ただの ゆげ だよ。しんぱい しないで。"],
    ]),
    T("Now let's switch! You're the island guide, and I'm a visitor. What's that white smoke?", "こんどは こうたい！ きみが しまの ガイドで、ぼくが おきゃくさん。あの しろい けむりは なに？", [
      ["It's just steam from the top.", "てっぺんから でて いる ただの ゆげ ですよ。", "Just steam? Phew! I was a little scared.", "ただの ゆげ？ ほっと した！ ちょっと こわかったんだ。"],
      ["Don't worry. It's just steam from the top.", "しんぱい しないで。てっぺんから でて いる ただの ゆげ ですよ。", "Thank you! Now I feel safe.", "ありがとう！ これで あんしん。"],
    ]),
    T("Is this volcano dangerous? When was the last eruption?", "この かざんは あぶないの？ さいごの ふんかは いつ？", [
      ["Its last eruption was about 300 years ago.", "さいごの ふんかは やく 300ねん まえ ですよ。", "300 years ago? That's a long time!", "300ねん まえ？ ずいぶん むかしだね！"],
      ["Its last eruption was about 300 years ago. Scientists watch it every day.", "さいごの ふんかは やく 300ねん まえ です。かがくしゃが まいにち みはって いますよ。", "Every day? That makes me feel safe.", "まいにち？ それなら あんしん だね。"],
    ]),
    T("Let's switch back! I'm Ember again. So, what do you want to see on the island?", "もとに もどろう！ ぼくは また エンバー。じゃあ、しまで なにが みたい？", [
      ["I want to see the hot springs!", "おんせんが みたい！", "Great idea! The water is warm and nice.", "いい かんがえ！ おゆが あたたかくて きもち いいよ。"],
      ["I want to climb Mount Cinder!", "マウント・シンダーに のぼりたい！", "We can walk up a little way. It's calm today!", "すこし だけなら のぼれるよ。きょうは おだやか だからね！"],
      ["I want to see 〇〇.", "〇〇 が みたい。", "Sounds fun! Let's go together.", "たのしそう！ いっしょに いこう。"],
    ]),
  ], ["Welcome to the Island of Fire! Let's light up the Safety Lantern together!", "ほのおの かざんとうへ ようこそ！ いっしょに セーフティ・ランタンを ひからせよう！"]),

  L(962, "riko", [
    T("Let's pretend I'm Dr. Mori. Look at this model of the earth. It's cut open! What do you see?", "わたしは モリ はかせって ことに しよう。この ちきゅうの もけいを みて。きって あるの！ なにが みえる？", [
      ["I see stripes! The earth is made of layers.", "しまもようが みえる！ ちきゅうは そうで できて いるんだね。", "Yes! There are four layers.", "そう！ そうは 4つ あるの。"],
      ["Wow! The earth is made of layers, like a cake!", "わあ！ ちきゅうは ケーキ みたいに そうで できて いるんだね！", "Ha ha! Yes, like a big round cake.", "あはは！ そう、おおきな まるい ケーキ みたい。"],
    ]),
    T("Ask me a question about the layers!", "そうに ついて しつもん して！", [
      ["What is the thinnest layer?", "いちばん うすい そうは どれ？", "Good question! It's the crust, like the skin of an apple.", "いい しつもん！ ちかく だよ。りんごの かわ みたいなの。"],
      ["Which layer do we live on?", "わたしたちは どの そうの うえに すんで いるの？", "We live on the crust. It's the thinnest layer.", "ちかくの うえに すんで いるの。いちばん うすい そう だよ。"],
    ]),
    T("Now let's switch! You're Dr. Mori, and I'm a student. What is the thinnest layer?", "こんどは こうたい！ きみが モリ はかせで、わたしが せいと。いちばん うすい そうは どれ？", [
      ["The crust. It's like the skin of an apple.", "ちかく です。りんごの かわ みたいな ものです。", "The skin of an apple? That's so thin!", "りんごの かわ？ すごく うすいね！"],
      ["The crust. It's like the skin of an apple. We live on it!", "ちかく です。りんごの かわ みたいな ものです。わたしたちは その うえに すんで いるんですよ！", "We live on it? Wow, I'm standing on the crust now!", "その うえに すんで いるの？ わあ、いま ちかくの うえに たって いるんだ！"],
    ]),
    T("And what's in the very center?", "それに、まんなかには なにが あるの？", [
      ["It's the inner core! It's about as hot as the surface of the sun.", "ないかく です！ たいようの ひょうめんと おなじ くらい あついんです。", "As hot as the sun? That's amazing!", "たいようと おなじ くらい？ すごい！"],
      ["I know! The inner core is about as hot as the surface of the sun.", "しってます！ ないかくは たいようの ひょうめんと おなじ くらい あついんです。", "You know a lot! I'm glad we live on the crust.", "よく しってるね！ ちかくの うえに すんで いて よかった。"],
    ]),
    T("Let's switch back! I'm Dr. Mori again. Can you name all four layers?", "もとに もどろう！ わたしは また モリ はかせ。4つの そうの なまえを ぜんぶ いえる？", [
      ["Sure! The crust, the mantle, the outer core, and the inner core.", "いいよ！ ちかく、マントル、がいかく、それから ないかく。", "Perfect! You're a real earth scientist!", "かんぺき！ ほんものの ちきゅう かがくしゃ だね！"],
      ["Yes! Crust, mantle, outer core, inner core!", "うん！ ちかく、マントル、がいかく、ないかく！", "Great! From the outside to the center!", "すばらしい！ そとがわから まんなかまで！"],
    ]),
  ], ["Thank you for visiting my lab! The earth is full of surprises.", "わたしの けんきゅうしつに きて くれて ありがとう！ ちきゅうは びっくりで いっぱい ね。"]),

  L(963, "kiko", [
    T("Let's pretend I'm Dr. Mori. Welcome to the science room! Here's our model volcano. What do you want to know?", "わたしは モリ はかせって ことに しよう。じっけんしつへ ようこそ！ これが もけいの かざん だよ。なにが しりたい？", [
      ["What's inside a real volcano?", "ほんものの かざんの なかには なにが あるの？", "There's magma deep under the ground.", "じめんの ふかい ところに マグマが あるの。"],
      ["What is magma?", "マグマって なに？", "Good question! Magma is melted rock. It's very hot!", "いい しつもん！ マグマは とけた いわ なの。すごく あついよ！"],
    ]),
    T("Now let's switch! You're Dr. Mori, and I'm a student. What is magma?", "こんどは こうたい！ きみが モリ はかせで、わたしが せいと。マグマって なに？", [
      ["It's melted rock under the ground.", "じめんの したの とけた いわ です。", "Melted rock? It must be so hot!", "とけた いわ？ すごく あつい はずだね！"],
      ["Magma? It's melted rock under the ground. It's very hot.", "マグマ？ じめんの したの とけた いわ です。とても あついんですよ。", "Very hot! I don't want to touch it!", "とても あついの！ さわりたく ない！"],
    ]),
    T("What happens when a volcano erupts?", "かざんが ふんか すると どう なるの？", [
      ["When a volcano erupts, hot lava comes out.", "かざんが ふんか すると、あつい ようがんが でて きます。", "Hot lava! Like a red river!", "あつい ようがん！ あかい かわ みたい！"],
      ["When a volcano erupts, hot lava comes out. It flows down the mountain.", "かざんが ふんか すると、あつい ようがんが でて きます。やまを ながれおちるんです。", "Down the mountain? I want to see that from far away!", "やまを ながれおちるの？ とおくから みて みたい！"],
    ]),
    T("Does only lava come out?", "でて くるのは ようがん だけ？", [
      ["No. Volcanoes can also send out ash, rocks, and gas.", "ううん。かざんは かざんばいや いわや ガスも だすんです。", "Ash, rocks, and gas? That sounds scary!", "かざんばいと いわと ガス？ こわそう！"],
      ["Not only lava! Volcanoes can also send out ash, rocks, and gas.", "ようがん だけじゃ ないよ！ かざんは かざんばいや いわや ガスも だすんです。", "Wow, so many things come out!", "わあ、いろいろな ものが でて くるんだね！"],
    ]),
    T("Let's switch back! I'm Dr. Mori again. Now, pour in the vinegar slowly and step back! What happens?", "もとに もどろう！ わたしは また モリ はかせ。さあ、すっぱい すを ゆっくり いれて、うしろに さがって！ どう なった？", [
      ["Whoa! Our volcano is erupting!", "わあっ！ わたしたちの かざんが ふんか してる！", "Yes! Look at the red foam!", "そう！ あかい あわを みて！"],
      ["The red foam is flowing down like lava!", "あかい あわが ようがん みたいに ながれおちてる！", "Just like real lava! What a great experiment!", "ほんものの ようがん みたい！ すてきな じっけん！"],
    ]),
  ], ["Science is so exciting! Let's clean up together.", "かがくって すごく わくわく するね！ いっしょに かたづけよう。"]),

  L(964, "birimo", [
    T("Let's pretend I'm Ember. Welcome to the island hot spring! How does the water feel?", "ぼくは エンバーって ことに しよう。しまの おんせんへ ようこそ！ おゆは どんな かんじ？", [
      ["It's so warm! Why is the water hot?", "すごく あたたかい！ どうして おゆが あついの？", "Good question! The volcano heats it.", "いい しつもん！ かざんが あたためて いるんだ。"],
      ["Ahh, nice and warm! Why is the water hot?", "ああ、あたたかくて きもち いい！ どうして おゆが あついの？", "Good question! The volcano warms it up.", "いい しつもん！ かざんが あたためて くれるんだ。"],
    ]),
    T("Now let's switch! You're Ember, and I'm a visitor. Why is the water hot?", "こんどは こうたい！ きみが エンバーで、ぼくが おきゃくさん。どうして おゆが あついの？", [
      ["It's heated deep underground.", "ちかの ふかい ところで あたためられて いるんだよ。", "Underground? I see! Thank you, volcano!", "ちかで？ なるほど！ かざんさん、ありがとう！"],
      ["Because it's heated deep underground by the volcano.", "ちかの ふかい ところで、かざんに あたためられて いるからだよ。", "By the volcano? Volcanoes are amazing!", "かざんに？ かざんって すごい！"],
    ]),
    T("Let's switch back! I'm Ember again. Volcanoes give us gifts, too. Can you name two?", "もとに もどろう！ ぼくは また エンバー。かざんは おくりものも くれるんだ。2つ いえる？", [
      ["Sure! Volcanoes make hot springs and new islands.", "いいよ！ かざんは おんせんと あたらしい しまを つくるんだ。", "That's right! Some islands were made by volcanoes!", "そのとおり！ かざんが つくった しまも あるんだよ！"],
      ["Yes! Volcanoes make hot springs and new islands. Thank you, volcano!", "うん！ かざんは おんせんと あたらしい しまを つくるんだ。かざんさん、ありがとう！", "Ha ha! The volcano is happy now!", "あはは！ かざんも よろこんでるよ！"],
    ]),
    T("Look at those big vegetables in the field over there! Tell me about them!", "あそこの はたけの おおきな やさいを みて！ やさいの こと、おしえて！", [
      ["Old ash makes the soil rich, so vegetables grow well.", "ふるい かざんばいが つちを ゆたかに するから、やさいが よく そだつんだ。", "Yes! Big carrots and big cabbages!", "そう！ おおきな にんじんに おおきな キャベツ！"],
      ["I know! Old ash makes the soil rich, so vegetables grow well.", "しってる！ ふるい かざんばいが つちを ゆたかに するから、やさいが よく そだつんだ。", "You know a lot! The farmers love the volcano.", "よく しってるね！ のうかの ひとたちは かざんが だいすき なんだ。"],
    ]),
    T("Volcanoes give us so many gifts. Which gift do you like best?", "かざんは たくさんの おくりものを くれるね。どの おくりものが いちばん すき？", [
      ["I like the hot springs best. They're so relaxing.", "おんせんが いちばん すき。とても ほっと するから。", "Me too! Ahh, so warm.", "ぼくも！ ああ、あったかい。"],
      ["I like the big vegetables best. They look yummy!", "おおきな やさいが いちばん すき。おいしそう だから！", "Ha ha! Let's eat some for dinner!", "あはは！ ばんごはんに たべよう！"],
      ["I like 〇〇 best.", "〇〇 が いちばん すき。", "Good choice! Thank you, volcano!", "いいね！ かざんさん、ありがとう！"],
    ]),
  ], ["Ahh, the hot spring is the best! Volcanoes help us in many ways.", "ああ、おんせんは さいこう！ かざんは いろいろな ところで たすけて くれるね。"]),

  L(965, "haru", [
    T("Let's pretend I'm Dr. Mori. Welcome to the Earth Science Show! Are you ready to start?", "ぼくは モリ はかせって ことに しよう。ちきゅうの しくみ はっぴょうかいへ ようこそ！ はじめる じゅんびは いい？", [
      ["Yes! Hello, everyone! Today I'll talk about plates.", "うん！ みなさん、こんにちは！ きょうは プレートの はなしを します。", "Plates? Like dinner plates? Ha ha!", "プレート？ ごはんの おさら？ あはは！"],
      ["Yes! I'm ready. Today I'll talk about plates.", "うん！ じゅんび できたよ。きょうは プレートの はなしを します。", "Wonderful! I'm all ears.", "すばらしい！ しっかり きくよ。"],
    ]),
    T("So, what are plates?", "じゃあ、プレートって なに？", [
      ["They're huge pieces of the crust. The earth's crust moves slowly.", "「ちかく」の とても おおきな かけら です。ちきゅうの「ちかく」は ゆっくり うごいて います。", "It moves? I can't feel it at all!", "うごいてるの？ ぜんぜん かんじないよ！"],
      ["The earth's crust moves slowly. Plates are huge pieces of the crust.", "ちきゅうの「ちかく」は ゆっくり うごいて います。プレートは 「ちかく」の とても おおきな かけら です。", "Huge pieces! So the ground is like a big puzzle.", "おおきな かけら！ じめんは おおきな パズル みたい なんだね。"],
    ]),
    T("Do you have a question for me? I'm an earth scientist!", "ぼくに なにか しつもん ある？ ぼくは ちきゅうの かがくしゃ だよ！", [
      ["Yes! How fast do plates move?", "うん！ プレートは どのくらいの はやさで うごくの？", "Very slowly! As slowly as your fingernails grow.", "とても ゆっくり！ つめが のびるのと おなじ くらい。"],
      ["Yes! How fast do plates move? Can we feel it?", "うん！ プレートは どのくらいの はやさで うごくの？ かんじられる？", "No, we can't! They're very slow, like growing fingernails.", "ううん、かんじられないよ！ のびる つめ みたいに とても ゆっくり なんだ。"],
    ]),
    T("Now let's switch! I'm a kid in the audience. How fast do plates move?", "こんどは こうたい！ ぼくは かんきゃくの こども。プレートは どのくらいの はやさで うごくの？", [
      ["About as fast as your fingernails grow.", "つめが のびるのと おなじ くらいの はやさ です。", "That's so slow! I can't see my nails grow!", "すごく ゆっくり！ つめが のびるのは みえないよ！"],
      ["Look at your hands. About as fast as your fingernails grow.", "てを みて ください。つめが のびるのと おなじ くらいの はやさ です。", "My fingernails? Wow, that's very slow!", "ぼくの つめ？ わあ、とても ゆっくり だね！"],
    ]),
    T("And what about Japan?", "それで、にほんは どう なの？", [
      ["Japan is where four plates meet, so it has many volcanoes.", "にほんは 4つの プレートが あつまる ところ なので、かざんが たくさん あります。", "Four plates meet there? I didn't know that!", "4つの プレートが あつまるの？ しらなかった！"],
      ["Japan is where four plates meet, so it has many volcanoes and hot springs.", "にほんは 4つの プレートが あつまる ところ なので、かざんや おんせんが たくさん あります。", "Hot springs, too! Plates are so important.", "おんせんも！ プレートって とても だいじ なんだね。"],
    ]),
    T("Let's switch back! I'm Dr. Mori again. What a great presentation! How do you want to end it?", "もとに もどろう！ ぼくは また モリ はかせ。すてきな はっぴょう だったね！ さいごは どう しめくくる？", [
      ["Thank you for listening!", "きいて くれて ありがとう！", "Clap, clap! Look, the first window of the Safety Lantern is shining!", "パチパチ！ みて、セーフティ・ランタンの 1つめの まどが ひかってる！"],
      ["Thank you! Any questions?", "ありがとう！ しつもんは ありますか？", "No questions, just a big clap! Look, the first window of the lantern is shining!", "しつもんは なくて、おおきな はくしゅ！ みて、ランタンの 1つめの まどが ひかってる！"],
    ]),
  ], ["One window is shining! Let's light up the other five, too!", "まどが 1つ ひかったね！ ほかの 5つも ひからせよう！"]),

  L(966, "riko", [
    T("Let's pretend I'm Dr. Mori. Welcome to the earthquake corner! Do you have a question?", "わたしは モリ はかせって ことに しよう。じしん コーナーへ ようこそ！ なにか しつもん ある？", [
      ["Yes! Why do earthquakes happen?", "うん！ じしんは どうして おきるの？", "Good question! It's about the plates under the ground.", "いい しつもん！ じめんの したの プレートが かんけい して いるの。"],
      ["Yes! I want to know. Why do earthquakes happen?", "うん！ しりたいな。じしんは どうして おきるの？", "Let's find out! Plates are pushing under the ground.", "しらべて みよう！ じめんの したで プレートが おしあって いるの。"],
    ]),
    T("Now let's switch! You're Dr. Mori, and I'm a visitor. Why do earthquakes happen?", "こんどは こうたい！ きみが モリ はかせで、わたしが おきゃくさん。じしんは どうして おきるの？", [
      ["Because plates push against each other.", "プレートが おしあう からです。", "Plates push? Like this? Push, push!", "プレートが おしあうの？ こんな かんじ？ ぎゅっ、ぎゅっ！"],
      ["Because plates push against each other. Then the rocks break and move suddenly.", "プレートが おしあう からです。それで いわが われて、きゅうに うごくんです。", "Suddenly? That sounds scary!", "きゅうに？ こわそう！"],
    ]),
    T("So, what is an earthquake?", "じゃあ、じしんって なに？", [
      ["An earthquake happens when the ground moves.", "じしんは じめんが うごく ときに おきるんです。", "When the ground moves! Now I understand.", "じめんが うごく とき！ これで わかった。"],
      ["An earthquake happens when the ground moves suddenly.", "じしんは じめんが きゅうに うごく ときに おきるんです。", "Suddenly! That's why it's so surprising.", "きゅうに！ だから びっくり するんだね。"],
    ]),
    T("What should we do during the shaking?", "ゆれて いる あいだは どう すれば いいの？", [
      ["Protect your head. During the shaking, stay away from windows and tall shelves.", "あたまを まもって ください。ゆれて いる あいだは、まどや たかい たなから はなれて ください。", "Got it! Things might fall from tall shelves.", "わかった！ たかい たなから ものが おちて くるかも しれないね。"],
      ["During the shaking, stay away from windows and tall shelves.", "ゆれて いる あいだは、まどや たかい たなから はなれて ください。", "Windows and shelves. I'll remember that!", "まどと たな。おぼえて おくね！"],
    ]),
    T("Let's switch back! I'm Dr. Mori again. Look at this room. Where is a safe place?", "もとに もどろう！ わたしは また モリ はかせ。この へやを みて。あんぜんな ばしょは どこ？", [
      ["Under that big table, away from the windows.", "まどから はなれた、あの おおきな テーブルの した。", "Good choice! Nothing can fall on you there.", "いい えらびかた！ そこなら なにも おちて こないね。"],
      ["In the middle of the room, away from the shelves.", "たなから はなれた、へやの まんなか。", "Yes! Far from the tall shelves is safer.", "そう！ たかい たなから はなれた ほうが あんぜん だね。"],
    ]),
  ], ["Now you know how to stay safe. Great listening!", "これで あんぜんに すごす ほうほうが わかったね。よく きいて くれたね！"]),

  L(967, "kiko", [
    T("Let's pretend I'm Dr. Mori. Look at the weather monitor. There's a white swirl on the screen! Ask me about it!", "わたしは モリ はかせって ことに しよう。てんきの モニターを みて。がめんに しろい うずまきが あるよ！ うずまきの こと、きいて みて！", [
      ["What's that white swirl?", "あの しろい うずまきは なに？", "It's a typhoon, far out at sea.", "たいふう だよ。ずっと とおくの うみの うえに あるの。"],
      ["Is that a typhoon?", "あれは たいふう？", "Yes, it is! It's far out at sea.", "うん、そうだよ！ ずっと とおくの うみの うえに あるの。"],
    ]),
    T("Ask me another question about typhoons!", "たいふうに ついて もう 1つ しつもん して！", [
      ["Where do typhoons form?", "たいふうは どこで できるの？", "Good question! Typhoons need warm water.", "いい しつもん！ たいふうには あたたかい みずが いるの。"],
      ["Where do typhoons form? In cold water?", "たいふうは どこで できるの？ つめたい みずの うえ？", "Not cold water! They need warm water.", "つめたい みずじゃ ないよ！ あたたかい みずが いるの。"],
    ]),
    T("Now let's switch! You're Dr. Mori, and I'm a student. Where do typhoons form?", "こんどは こうたい！ きみが モリ はかせで、わたしが せいと。たいふうは どこで できるの？", [
      ["Over warm ocean water.", "あたたかい うみの うえ です。", "Warm water! Not cold water!", "あたたかい みず！ つめたい みずじゃ ないんだ！"],
      ["Over warm ocean water, far out at sea.", "ずっと とおくの、あたたかい うみの うえ です。", "Far out at sea! I see.", "とおくの うみの うえ！ なるほど。"],
    ]),
    T("What does a typhoon bring?", "たいふうは なにを つれて くるの？", [
      ["A typhoon brings strong wind and heavy rain.", "たいふうは つよい かぜと おおあめを つれて きます。", "Strong wind and heavy rain! That sounds scary.", "つよい かぜと おおあめ！ こわそう。"],
      ["A typhoon brings strong wind and heavy rain. Heavy rain can cause floods and landslides.", "たいふうは つよい かぜと おおあめを つれて きます。おおあめは こうずいや どしゃくずれを おこす ことが あります。", "Floods and landslides? Oh no!", "こうずいや どしゃくずれ？ たいへん！"],
    ]),
    T("Let's switch back! I'm Dr. Mori again. So, what should we do during a typhoon?", "もとに もどろう！ わたしは また モリ はかせ。じゃあ、たいふうの ときは どう すれば いい？", [
      ["We stay inside, away from the windows.", "いえの なかで、まどから はなれて いる。", "That's right! And never go near rivers or the sea.", "そのとおり！ それに かわや うみには ぜったいに ちかづかないでね。"],
      ["Heavy rain can cause floods and landslides, so we never go near rivers.", "おおあめは こうずいや どしゃくずれを おこす ことが あるから、かわには ぜったいに ちかづかない。", "Exactly! Rivers can rise very fast.", "そのとおり！ かわは すぐに みずが ふえるの。"],
      ["We stay inside and never go near rivers or the sea.", "いえの なかに いて、かわや うみには ぜったいに ちかづかない。", "Perfect! You're ready for a typhoon.", "かんぺき！ たいふうへの そなえは ばっちり だね。"],
    ]),
  ], ["Typhoons are strong, but we can be ready!", "たいふうは つよいけど、わたしたちは そなえられるよ！"]),

  L(968, "birimo", [
    T("Let's pretend I'm Ember. Let's walk from Harbor Town up to Hilltop Park! Do you have any questions?", "ぼくは エンバーって ことに しよう。ハーバータウンから ヒルトップ・パークまで あるこう！ なにか しつもん ある？", [
      ["Yes! What is a tsunami?", "うん！ つなみって なに？", "Good question! It's not just one wave. Many waves come.", "いい しつもん！ なみ 1つ だけじゃ ないんだ。なみが いくつも くるんだよ。"],
      ["Yes! What is a tsunami? Is it one big wave?", "うん！ つなみって なに？ おおきな なみ 1つ なの？", "No! Many huge waves come, one after another.", "ううん！ おおきな なみが つぎつぎに くるんだ。"],
    ]),
    T("Now let's switch! You're Ember, and I'm a visitor. What is a tsunami?", "こんどは こうたい！ きみが エンバーで、ぼくが おきゃくさん。つなみって なに？", [
      ["It's a series of huge waves.", "とても おおきな なみが つづけて くる ものだよ。", "Huge waves? That's scary!", "とても おおきな なみ？ こわい！"],
      ["It's a series of huge waves, not just one.", "とても おおきな なみが つづけて くる もの。1つ だけじゃ ないよ。", "Not just one? Wow!", "1つ だけじゃ ないの？ わあ！"],
    ]),
    T("What should I do if there's a tsunami warning?", "つなみ けいほうが でたら、どう すれば いいの？", [
      ["If you hear a warning, go to high ground.", "けいほうが きこえたら、たかい ところへ いってね。", "High ground! Like Hilltop Park?", "たかい ところ！ ヒルトップ・パーク みたいな？"],
      ["If you hear a warning, go to high ground. Follow the green signs!", "けいほうが きこえたら、たかい ところへ いってね。みどりの かんばんに ついて いって！", "Green signs! I see one over there!", "みどりの かんばん！ あそこに 1つ みえる！"],
    ]),
    T("Can I go to the beach to watch the waves?", "うみべに なみを みに いっても いい？", [
      ["No, never. Stay on high ground until the warning is over.", "だめ、ぜったいに。けいほうが おわるまで たかい ところに いてね。", "OK! I'll stay here until it's over.", "わかった！ おわるまで ここに いるね。"],
      ["No! Stay on high ground until the warning is over.", "だめ！ けいほうが おわるまで たかい ところに いてね。", "Got it. The beach is too dangerous.", "わかった。うみべは あぶなすぎるね。"],
    ]),
    T("Let's switch back! I'm Ember again. Look, a big tree! Where are we?", "もとに もどろう！ ぼくは また エンバー。みて、おおきな き！ ここは どこ？", [
      ["We're at Hilltop Park! I see the big camphor tree.", "ヒルトップ・パークに ついた！ おおきな クスノキが みえる。", "Yes! We made it to high ground.", "そう！ たかい ところに ついたね。"],
      ["We're at Hilltop Park. It's really high!", "ヒルトップ・パークに ついた。すごく たかい！", "Yes! Look at the harbor down there!", "そう！ したの みなとを みて！"],
    ]),
  ], ["We're safe up here. Remember the green signs!", "ここなら あんぜん だね。みどりの かんばんを おぼえて おいてね！"]),

  L(969, "haru", [
    T("Let's pretend I'm Ember. Listen to the loudspeaker! Ding-dong. This is a drill. Please stay inside your house. What did you hear?", "ぼくは エンバーって ことに しよう。スピーカーを きいて！ ピンポーン。これは くんれん です。いえの なかに いて ください。なんて きこえた？", [
      ["The announcement said to stay inside.", "ほうそうは いえの なかに いてって いったよ。", "That's right! Good listening.", "そのとおり！ よく きけたね。"],
      ["It's a drill! The announcement said to stay inside.", "くんれん だよ！ ほうそうは いえの なかに いてって いったよ。", "Yes! It's only practice.", "そう！ れんしゅう だけ だよ。"],
    ]),
    T("Ding-dong. Please close the windows. Don't go near rivers or the sea. Ask me about it!", "ピンポーン。まどを しめて ください。かわや うみに ちかづかないで ください。ほうそうの こと、きいて みて！", [
      ["What did the announcement say?", "ほうそうは なんて いったの？", "Listen again! Windows, rivers, and the sea.", "もう いちど きいて！ まど、かわ、それから うみ。"],
      ["I couldn't hear the end. What did the announcement say?", "さいごが きこえなかった。ほうそうは なんて いったの？", "Good thing you asked! Windows, rivers, and the sea.", "きいて くれて よかった！ まど、かわ、それから うみ。"],
    ]),
    T("Now let's switch! I'm your friend, and I couldn't hear it. What did the announcement say?", "こんどは こうたい！ ぼくは きみの ともだちで、ほうそうが きこえなかったの。ほうそうは なんて いったの？", [
      ["It said to close the windows.", "まどを しめてって いったよ。", "Close the windows. Got it! Was there more?", "まどを しめる。わかった！ ほかにも あった？"],
      ["It said to close the windows and not to go near rivers or the sea.", "まどを しめて、かわや うみに ちかづかないでって いったよ。", "Not near rivers or the sea... Wait, what was the first part?", "かわや うみに ちかづかない… あれ、さいしょは なんだっけ？"],
    ]),
    T("Hmm, I still didn't catch it all. Can you say it one more time?", "うーん、まだ ぜんぶ ききとれなかった。もう いちど いって くれる？", [
      ["Sure! This is a drill. I'll say it again.", "いいよ！ これは くんれん です。もう いちど いいます。", "Thank you! This time, I'll write down the important words.", "ありがとう！ こんどは だいじな ことばを かきとるね。"],
      ["OK! This is a drill. I'll say it again. Please stay inside your house.", "うん！ これは くんれん です。もう いちど いいます。いえの なかに いて ください。", "Stay inside your house. Now I've got it!", "いえの なかに いる。これで わかった！"],
    ]),
    T("Let's switch back! I'm Ember again. Why is it important to listen to announcements?", "もとに もどろう！ ぼくは また エンバー。どうして ほうそうを きくのが だいじ なの？", [
      ["Because they tell us how to stay safe.", "あんぜんに すごす ほうほうを おしえて くれる からだよ。", "Exactly! Listen carefully every time.", "そのとおり！ いつも よく きいてね。"],
      ["I think it's important because we can stay safe.", "あんぜんに すごせる から だいじ だと おもう。", "Yes! And we can help our families, too.", "そう！ それに かぞくも たすけられるね。"],
    ]),
  ], ["Ding-dong! That's the end of the drill. Good listening!", "ピンポーン！ これで くんれんは おわり。よく きけたね！"]),

  L(970, "riko", [
    T("Let's pretend I'm Dr. Mori. Welcome to the Disaster Science Quiz! Are you ready?", "わたしは モリ はかせって ことに しよう。ぼうさい サイエンス クイズへ ようこそ！ じゅんびは いい？", [
      ["Yes! I'm ready!", "うん！ じゅんび できたよ！", "Wonderful! Put your hand on the buzzer!", "すばらしい！ はやおし ボタンに てを おいて！"],
      ["Yes! Let's play!", "うん！ やろう！", "OK! Put your hand on the buzzer!", "よし！ はやおし ボタンに てを おいて！"],
    ]),
    T("Question one! What should you do during a typhoon?", "だい 1もん！ たいふうの ときは どう すれば いい？", [
      ["Beep! You should stay inside and keep away from windows.", "ピッ！ いえの なかに いて、まどから はなれて いた ほうが いいです。", "Correct! One point!", "せいかい！ 1てん！"],
      ["You should stay inside and keep away from windows!", "いえの なかに いて、まどから はなれて いた ほうが いいです！", "Correct! One point for you!", "せいかい！ きみに 1てん！"],
    ]),
    T("Question two! True or false? A tsunami is only one big wave.", "だい 2もん！ まるか ばつか？ つなみは おおきな なみ 1つ だけ。", [
      ["Beep! False! More than one wave can come.", "ピッ！ ばつ！ なみは なんども くる ことが あります。", "Correct! Two points!", "せいかい！ 2てん！"],
      ["False! More than one wave can come.", "ばつ！ なみは なんども くる ことが あります。", "Correct! You're on fire!", "せいかい！ ちょうしが いいね！"],
    ]),
    T("Now you're the quiz master! Ask me a question!", "こんどは きみが もんだいを だす ばん！ わたしに クイズを だして！", [
      ["What should you do during a typhoon?", "たいふうの ときは どう すれば いい？", "Beep! You should stay inside and keep away from windows!", "ピッ！ いえの なかに いて、まどから はなれて いた ほうが いい！"],
      ["True or false? A tsunami is only one big wave.", "まるか ばつか？ つなみは おおきな なみ 1つ だけ。", "Beep! False! More than one wave can come!", "ピッ！ ばつ！ なみは なんども くる ことが あるの！"],
      ["What should you do during an earthquake?", "じしんの ときは どう すれば いい？", "Beep! Get under a desk and hold on!", "ピッ！ つくえの したに はいって、しっかり つかまる！"],
    ]),
    T("Am I right?", "あってる？", [
      ["That's right! One point for you!", "せいかい！ あなたに 1てん！", "Hooray! I have one point now!", "やったあ！ これで わたしも 1てん！"],
      ["Yes! You're right!", "うん！ あってるよ！", "Thank you! But you're still winning!", "ありがとう！ でも まだ きみの ほうが かってるね！"],
    ]),
    T("Oh! Something is shining. Look at the Safety Lantern!", "あっ！ なにかが ひかってる。セーフティ・ランタンを みて！", [
      ["Look! The second window of the Safety Lantern is shining!", "みて！ セーフティ・ランタンの 2つめの まどが ひかってる！", "Yes! Two windows now!", "そう！ これで まどが 2つ！"],
      ["The second window is shining! Hooray!", "2つめの まどが ひかってる！ やったあ！", "Hooray! It's so bright!", "やったあ！ すごく あかるい！"],
    ]),
  ], ["What a great quiz! You know how to stay safe.", "すてきな クイズ だったね！ きみは あんぜんに すごす ほうほうを しってるね。"]),

  L(971, "kiko", [
    T("Let's pretend I'm Ember. Let's pack an emergency kit together! What goes in it?", "わたしは エンバーって ことに しよう。いっしょに ひじょう もちだし ぶくろを つくろう！ なにを いれる？", [
      ["An emergency kit has water, food, and a flashlight.", "ひじょう もちだし ぶくろには、みずと たべものと かいちゅうでんとうが はいって いるよ。", "That's right! Let's start with water.", "そのとおり！ みずから はじめよう。"],
      ["I know! An emergency kit has water, food, and a flashlight.", "しってる！ ひじょう もちだし ぶくろには、みずと たべものと かいちゅうでんとうが はいって いるよ。", "You know a lot! Let's start with water.", "よく しってるね！ みずから はじめよう。"],
    ]),
    T("Here's the water. Wow, it's so heavy! Ask me about it!", "はい、みず だよ。わあ、すごく おもい！ みずの こと、きいて みて！", [
      ["How much water do we need?", "みずは どのくらい いるの？", "Three liters a day for each person!", "ひとり 1にち 3リットル！"],
      ["This water is so heavy! How much water do we need?", "この みず、すごく おもい！ みずは どのくらい いるの？", "Lots! Three liters a day for each person. Keep enough for three days!", "たくさん！ ひとり 1にち 3リットル。3にちぶん よういしてね！"],
    ]),
    T("Now let's switch! You're Ember, and I'm a helper. How much water do we need?", "こんどは こうたい！ きみが エンバーで、わたしが おてつだいさん。みずは どのくらい いるの？", [
      ["About three liters a day for each person.", "ひとり 1にち やく 3リットル だよ。", "Three liters a day? That's a lot!", "1にち 3リットル？ たくさん だね！"],
      ["About three liters a day for each person. Keep enough for three days!", "ひとり 1にち やく 3リットル だよ。3にちぶん よういしてね！", "Three days? Then we need lots of bottles!", "3にちぶん？ それなら ペットボトルが たくさん いるね！"],
    ]),
    T("Let's switch back! I'm Ember again. Here's the flashlight. Is that everything?", "もとに もどろう！ わたしは また エンバー。はい、かいちゅうでんとう。これで ぜんぶ？", [
      ["Not yet! Don't forget the batteries for the flashlight.", "まだ だよ！ かいちゅうでんとうの でんちを わすれないで。", "Oh, right! A flashlight needs batteries.", "あっ、そうだ！ かいちゅうでんとうには でんちが いるね。"],
      ["No! Don't forget the batteries for the flashlight.", "ううん！ かいちゅうでんとうの でんちを わすれないで。", "Oops! Thank you for reminding me.", "おっと！ おしえて くれて ありがとう。"],
    ]),
    T("What else can we put in the kit?", "ほかに なにを いれられる？", [
      ["Let's put in a first-aid kit, too.", "きゅうきゅうばこも いれよう。", "Good idea! Just in case someone gets hurt.", "いい かんがえ！ だれかが けがを した ときの ために ね。"],
      ["Let's put copies of our papers in a waterproof bag.", "だいじな かみの コピーを ぼうすいの ふくろに いれよう。", "Smart! Then they won't get wet.", "かしこい！ それなら ぬれないね。"],
      ["Let's put in 〇〇, too.", "〇〇 も いれよう。", "Nice idea! Let's add it.", "いい かんがえ！ いれよう。"],
    ]),
  ], ["Our emergency kit is ready! Great teamwork!", "ひじょう もちだし ぶくろが できた！ すてきな チームワーク！"]),

  L(972, "birimo", [
    T("Let's pretend I'm Ember. Welcome to the Safety House, safety detectives! What should we check first?", "ぼくは エンバーって ことに しよう。セーフティ・ハウスへ ようこそ、あんぜん たんていさん！ さいしょに なにを たしかめる？", [
      ["Make sure you know where the exits are.", "でぐちが どこに あるか、かならず たしかめよう。", "Good! There's a front door and a back door.", "いいね！ げんかんと うらぐちの ドアが あるよ。"],
      ["First, make sure you know where the exits are.", "まず、でぐちが どこに あるか、かならず たしかめよう。", "Yes! Let's find the front door and the back door.", "うん！ げんかんと うらぐちの ドアを さがそう。"],
    ]),
    T("Oh, look! There's a toy box in front of the back door! What should we do?", "あっ、みて！ うらぐちの ドアの まえに おもちゃばこが ある！ どう する？", [
      ["Let's move it out of the way.", "じゃまに ならない ところに うごかそう。", "Good idea! Now the exit is clear.", "いい かんがえ！ これで でぐちが すっきり。"],
      ["Move it! The exit must be clear.", "うごかそう！ でぐちは あけて おかないと。", "You're right! Now we can get out fast.", "そのとおり！ これで すぐに そとに でられるね。"],
    ]),
    T("Now look at this tall bookshelf. Is it safe?", "こんどは この たかい ほんだなを みて。あんぜん かな？", [
      ["No. Fix tall furniture to the wall so that it won't fall over.", "ううん。たおれない ように、たかい かぐは かべに とめよう。", "Good thinking! Let's use a strap.", "よく かんがえたね！ ベルトを つかおう。"],
      ["Not yet! Fix tall furniture to the wall so that it won't fall over.", "まだ だめ！ たおれない ように、たかい かぐは かべに とめよう。", "Right! A strap can hold it.", "そのとおり！ ベルトで とめられるよ。"],
    ]),
    T("Next, the flashlight. Ask me where it is!", "つぎは かいちゅうでんとう。どこに あるか きいて みて！", [
      ["Where is the flashlight?", "かいちゅうでんとうは どこ？", "Look! Next to the bed!", "みて！ ベッドの となり！"],
      ["Where is the flashlight? Is it in the kitchen?", "かいちゅうでんとうは どこ？ だいどころ？", "No, it's by the bed!", "ううん、ベッドの そばだよ！"],
    ]),
    T("Now let's switch! You're Ember, and I'm a new detective. Where is the flashlight?", "こんどは こうたい！ きみが エンバーで、ぼくが あたらしい たんてい。かいちゅうでんとうは どこ？", [
      ["It's next to the bed.", "ベッドの となりに あるよ。", "Next to the bed! Easy to find in the dark.", "ベッドの となり！ くらくても すぐ みつかるね。"],
      ["It's next to the bed. And the batteries work!", "ベッドの となりに あるよ。それに でんちも ちゃんと つかえるよ！", "Great! Click! It's bright!", "いいね！ カチッ！ あかるい！"],
    ]),
  ], ["Safety check complete! This house is ready.", "あんぜん チェック かんりょう！ この いえは じゅんび ばっちり。"]),

  L(973, "haru", [
    T("Let's pretend I'm Ember. We made it to Hilltop Park! Every family needs a meeting place. What kind of place is good?", "ぼくは エンバーって ことに しよう。ヒルトップ・パークに ついたね！ どの かぞくにも あつまる ばしょが ひつよう だよ。どんな ばしょが いいかな？", [
      ["Let's choose a place that is easy to find.", "みつけやすい ばしょを えらぼう。", "Good idea! Everyone must know it.", "いい かんがえ！ みんなが しって いないとね。"],
      ["A big place! Let's choose a place that is easy to find.", "ひろい ばしょ！ みつけやすい ばしょを えらぼう。", "Yes! Big and easy to find.", "うん！ ひろくて みつけやすい ところ。"],
    ]),
    T("Let's make a plan for a pretend family. What's your family meeting place?", "おはなしの かぞくの けいかくを つくろう。きみの かぞくの あつまる ばしょは どこ？", [
      ["Our family meeting place is the park.", "わたしたちの かぞくの あつまる ばしょは こうえん だよ。", "The park! Good choice.", "こうえん！ いい えらびかた。"],
      ["Our family meeting place is the park. It's close to our house.", "わたしたちの かぞくの あつまる ばしょは こうえん だよ。いえから ちかいの。", "Close is good! You can get there fast.", "ちかいのは いいね！ すぐ いけるよ。"],
    ]),
    T("But the park is so big! What should you ask your family?", "でも こうえんは すごく ひろいよ！ かぞくに なんて きけば いい？", [
      ["Where will we meet?", "どこで あう？", "Good question! Let's find a special spot.", "いい しつもん！ とくべつな ばしょを きめよう。"],
      ["The park is big. Where will we meet?", "こうえんは ひろいね。どこで あう？", "Yes! We need one special spot.", "そう！ とくべつな ばしょが 1つ いるね。"],
    ]),
    T("Now let's switch! You're Ember, and I'm a family member. Where will we meet?", "こんどは こうたい！ きみが エンバーで、ぼくが かぞくの ひとり。どこで あう？", [
      ["By the big camphor tree at the gate.", "もんの ところの おおきな クスノキの そば。", "The camphor tree! Everyone knows it.", "クスノキ！ みんな しってるね。"],
      ["By the big camphor tree at the gate. Everyone knows it!", "もんの ところの おおきな クスノキの そば。みんな しってるよ！", "Yes! It's easy to find.", "うん！ みつけやすいね。"],
    ]),
    T("Let's switch back! I'm Ember again. Your family is at the tree, but your brother isn't there yet. What will you do?", "もとに もどろう！ ぼくは また エンバー。かぞくは きの ところに いるけど、きょうだいが まだ きて いない。どう する？", [
      ["We will wait there for each other.", "そこで おたがいを まつよ。", "Good! Waiting for each other is important.", "いいね！ おたがいを まつのは だいじ だよ。"],
      ["We will stay by the tree and wait for him.", "きの そばに いて、きょうだいを まつよ。", "Right! Don't go looking for him alone.", "そのとおり！ ひとりで さがしに いかないでね。"],
    ]),
  ], ["Great plan! Talk about a meeting place with your family, too.", "すてきな けいかく！ おうちの ひとと あつまる ばしょを はなしあって みてね。"]),

  L(974, "riko", [
    T("Let's pretend I'm Dr. Mori. Welcome to the museum shop! Look, this paper bag is wet, but this bag is dry inside. What do you think?", "わたしは モリ はかせって ことに しよう。かがくかんの ショップへ ようこそ！ みて、この かみぶくろは ぬれて いるけど、この ふくろは なかが かわいて いるの。どう おもう？", [
      ["That's a waterproof bag! Keep your papers in a waterproof bag.", "それは ぼうすいの ふくろ だね！ だいじな かみは ぼうすいの ふくろに いれて おこう。", "That's right! Water can't get in.", "そのとおり！ みずが はいれないの。"],
      ["Wow, it's dry! Keep your papers in a waterproof bag.", "わあ、かわいてる！ だいじな かみは ぼうすいの ふくろに いれて おこう。", "Yes! Then your papers stay safe in the rain.", "そう！ そう すれば あめでも かみが ぶじ なの。"],
    ]),
    T("Now look at this metal box. It's fireproof! Can you lift it?", "こんどは この きんぞくの はこを みて。もえない はこ なの！ もちあげられる？", [
      ["Yes! Oof! This fireproof box is heavier than the waterproof bag.", "うん！ うっ！ この もえない はこは ぼうすいの ふくろより おもいね。", "Ha ha! It's made of metal, so it's heavy.", "あはは！ きんぞくで できて いるから おもいの。"],
      ["OK! Wow! This fireproof box is heavier than the waterproof bag.", "うん！ わあ！ この もえない はこは ぼうすいの ふくろより おもいね。", "Yes! But fire can't get inside.", "そう！ でも ひは なかに はいれないの。"],
    ]),
    T("Ask me a question about the bag and the box!", "ふくろと はこに ついて、しつもん して！", [
      ["Which is better for an emergency kit, the bag or the box?", "ひじょう もちだし ぶくろには、ふくろと はこの どっちが いい？", "Good question! Let's think about it together.", "いい しつもん！ いっしょに かんがえよう。"],
      ["Which is lighter, the bag or the box?", "ふくろと はこ、どっちが かるい？", "The bag! It's much lighter.", "ふくろ！ ずっと かるいよ。"],
    ]),
    T("Now let's switch! You're Dr. Mori, and I'm a shopper. Which is better for an emergency kit, the bag or the box?", "こんどは こうたい！ きみが モリ はかせで、わたしが おきゃくさん。ひじょう もちだし ぶくろには、ふくろと はこの どっちが いい？", [
      ["The bag, because it's light.", "ふくろ です。かるい からです。", "Light is good! I may need to carry it far.", "かるいのは いいね！ とおくまで はこぶ かも しれないし。"],
      ["The bag, because it's light. The box can stay at home.", "ふくろ です。かるい からです。はこは いえに おいて おけば いいんです。", "Good idea! The box stays at home.", "いい かんがえ！ はこは いえに おいて おくのね。"],
    ]),
    T("Let's switch back! I'm Dr. Mori again. So, what will you keep in the fireproof box at home?", "もとに もどろう！ わたしは また モリ はかせ。じゃあ、いえの もえない はこには なにを いれる？", [
      ["I'll keep important papers in it.", "だいじな かみを いれるよ。", "Smart! They'll be safe from fire.", "かしこい！ ひから まもられるね。"],
      ["I'll keep family photos in it.", "かぞくの しゃしんを いれるよ。", "Good idea! Photos are special.", "いい かんがえ！ しゃしんは たいせつ だもんね。"],
      ["I'll keep 〇〇 in it.", "〇〇 を いれるよ。", "Good idea! It will be safe there.", "いい かんがえ！ そこなら ぶじ だね。"],
    ]),
  ], ["A bag for your kit, and a box for home. Now you're ready!", "ふくろは もちだし ぶくろに、はこは おうちに。これで じゅんび ばっちり！"]),

  L(975, "kiko", [
    T("Let's pretend I'm Ember. Welcome to Safety Plan Day! Please share your family safety plan.", "わたしは エンバーって ことに しよう。あんぜん けいかく はっぴょうかいへ ようこそ！ きみの かぞくの あんぜん けいかくを おしえて ください。", [
      ["Sure! If there's an earthquake, we will go to Hilltop Park. Our meeting place is the big tree.", "いいよ！ じしんが おきたら、ヒルトップ・パークへ いきます。あつまる ばしょは おおきな き です。", "Hilltop Park is high and safe. Great choice!", "ヒルトップ・パークは たかくて あんぜん。いい えらびかた！"],
      ["OK! If there's an earthquake, we will go to Hilltop Park. Our meeting place is the big tree.", "うん！ じしんが おきたら、ヒルトップ・パークへ いきます。あつまる ばしょは おおきな き です。", "The big tree! It's easy to find.", "おおきな き！ みつけやすいね。"],
    ]),
    T("Where is your emergency kit?", "ひじょう もちだし ぶくろは どこに あるの？", [
      ["Our emergency kit is by the front door. It has water, food, and a radio.", "ひじょう もちだし ぶくろは げんかんの そばに あります。みずと たべものと ラジオが はいって います。", "A radio! Then you can hear the news.", "ラジオ！ それなら ニュースが きけるね。"],
      ["Our emergency kit is by the front door.", "ひじょう もちだし ぶくろは げんかんの そばに あります。", "By the door! You can grab it fast.", "ドアの そば！ すぐ もって いけるね。"],
    ]),
    T("What else is in your kit? Tell me more!", "ほかに なにが はいってるの？ もっと おしえて！", [
      ["It has a flashlight and batteries, too.", "かいちゅうでんとうと でんちも はいって います。", "Don't forget to check the batteries!", "でんちの チェックを わすれないでね！"],
      ["It has a first-aid kit, too.", "きゅうきゅうばこも はいって います。", "Good! Just in case someone gets hurt.", "いいね！ だれかが けがを した ときの ために ね。"],
      ["It has 〇〇, too.", "〇〇 も はいって います。", "Nice! Your kit is full of good things.", "いいね！ いい ものが いっぱい はいってるね。"],
    ]),
    T("Great plans! Quiz time. What number do you call for an ambulance?", "すばらしい けいかく！ クイズの じかん。きゅうきゅうしゃを よぶには なんばんに でんわ する？", [
      ["You call 119.", "119ばん です。", "Correct! One, one, nine!", "せいかい！ いち、いち、きゅう！"],
      ["You call 119. It's for fire trucks, too.", "119ばん です。しょうぼうしゃも その ばんごう です。", "Correct! Fire trucks and ambulances!", "せいかい！ しょうぼうしゃも きゅうきゅうしゃも！"],
    ]),
    T("Now let's switch! You're the quiz master. Ask me!", "こんどは こうたい！ きみが クイズを だす ばん。わたしに きいて！", [
      ["What number do you call for an ambulance?", "きゅうきゅうしゃを よぶには なんばんに でんわ する？", "I know! You call 119!", "わかった！ 119ばん！"],
      ["Quiz time! What number do you call for an ambulance?", "クイズの じかん！ きゅうきゅうしゃを よぶには なんばんに でんわ する？", "That's easy! You call 119!", "かんたん！ 119ばん！"],
    ]),
    T("Look at the Safety Lantern! What do you see?", "セーフティ・ランタンを みて！ なにが みえる？", [
      ["The third window is shining!", "3つめの まどが ひかってる！", "Yes! Your clear plans made it shine.", "そう！ きみの わかりやすい けいかくで ひかったの。"],
      ["Look! The third window is shining! Hooray!", "みて！ 3つめの まどが ひかってる！ やったあ！", "Hooray! Three windows now!", "やったあ！ これで まどが 3つ！"],
    ]),
  ], ["Well done! Your plan was so clear.", "よく できたね！ とても わかりやすい けいかく だったよ。"]),

  L(976, "birimo", [
    T("Let's pretend I'm Ember. Ring, ring! The bell is ringing! Is this a drill?", "ぼくは エンバーって ことに しよう。リン、リン！ ベルが なってる！ これは くんれん？", [
      ["Yes, this is a drill. Get under a desk and hold on.", "うん、これは くんれん だよ。つくえの したに はいって、しっかり つかまって。", "OK! Let me find a desk!", "わかった！ つくえを さがすね！"],
      ["Yes! Get under a desk and hold on.", "うん！ つくえの したに はいって、しっかり つかまって。", "Got it! Where's a desk?", "わかった！ つくえは どこ？"],
    ]),
    T("Oh no! All the desks are taken! I don't know what to do!", "たいへん！ つくえが ぜんぶ ふさがってる！ どう すれば いいか わからない！", [
      ["Cover your head with your bag.", "かばんで あたまを まもって。", "Like this? OK, my head is safe!", "こう？ よし、あたまは だいじょうぶ！"],
      ["Don't worry! Cover your head with your bag.", "しんぱい しないで！ かばんで あたまを まもって。", "Thank you! My bag is like a helmet!", "ありがとう！ かばんが ヘルメット みたい！"],
    ]),
    T("Let's make a quiz for the little kids. You ask, and I'll answer!", "ちいさい こたちの ために クイズを つくろう。きみが きいて、ぼくが こたえるね！", [
      ["What should we do if there's no desk?", "つくえが なかったら どう すれば いい？", "Cover your head with your bag!", "かばんで あたまを まもる！"],
      ["Here's a quiz. What should we do if there's no desk?", "クイズ だよ。つくえが なかったら どう すれば いい？", "I know! Cover your head with your bag!", "わかった！ かばんで あたまを まもる！"],
    ]),
    T("The room is still shaking! How are you holding on?", "へやが まだ ゆれてる！ どうやって つかまってる？", [
      ["I'm holding the desk legs tightly.", "つくえの あしを しっかり つかんでるよ。", "Good! Then the desk can't move away.", "いいね！ それなら つくえが うごいて いかないね。"],
      ["I'm holding on with both hands.", "りょうてで つかまってるよ。", "Both hands! That's strong.", "りょうて！ しっかり してるね。"],
    ]),
    T("Is it over? Can we go now?", "おわった？ もう いっても いい？", [
      ["Not yet. Stay where you are until the shaking stops.", "まだ だよ。ゆれが おさまるまで その ばしょに いて。", "OK. I'll wait.", "わかった。まつね。"],
      ["No! Stay where you are until the shaking stops.", "だめ！ ゆれが おさまるまで その ばしょに いて。", "Oops! I'll stay right here.", "おっと！ ここに いるね。"],
    ]),
  ], ["The shaking stopped. That was a great drill!", "ゆれが おさまった。すばらしい くんれん だったね！"]),

  L(977, "haru", [
    T("Let's pretend I'm Ember. The shaking stopped! Let's run outside!", "ぼくは エンバーって ことに しよう。ゆれが おさまった！ そとへ はしろう！", [
      ["Wait! Stay calm. Follow your teacher.", "まって！ おちついて。せんせいに ついて いこう。", "Oops! You're right. I'll follow the teacher.", "おっと！ そうだね。せんせいに ついて いくよ。"],
      ["Stay calm. Follow your teacher.", "おちついて。せんせいに ついて いこう。", "OK. I'm calm now.", "わかった。もう おちついたよ。"],
    ]),
    T("Are there any rules for moving?", "うごく ときの やくそくって ある？", [
      ["Yes! Don't push, don't run, don't talk, and don't go back.", "うん！ おさない、はしらない、しゃべらない、もどらない。", "Four rules! I'll remember them.", "やくそくは 4つ！ おぼえて おくね。"],
      ["There are four rules. Don't push, don't run, don't talk, and don't go back.", "やくそくは 4つ だよ。おさない、はしらない、しゃべらない、もどらない。", "Four rules! Let's say them together.", "4つの やくそく！ いっしょに いおう。"],
    ]),
    T("I know running and pushing are dangerous. But why shouldn't we talk?", "はしったり おしたり するのが あぶないのは わかるよ。でも どうして しゃべっちゃ だめなの？", [
      ["Because we need to hear the teacher.", "せんせいの こえを きく ひつようが あるから。", "Oh, I see! The teacher tells us what to do.", "そうか！ せんせいが どう すれば いいか おしえて くれるんだね。"],
      ["Because we need to hear the teacher. The teacher tells us where to go.", "せんせいの こえを きく ひつようが あるから。せんせいが どこへ いけば いいか おしえて くれるの。", "That makes sense! I'll be quiet.", "なるほど！ しずかに するね。"],
    ]),
    T("Now quiz me! Let's see if I remember.", "こんどは ぼくに クイズを だして！ おぼえて いるか ためして みて。", [
      ["Why shouldn't we talk?", "どうして しゃべっちゃ だめなの？", "Because we need to hear the teacher! I remember!", "せんせいの こえを きく ひつようが あるから！ おぼえてるよ！"],
      ["Why shouldn't we run?", "どうして はしっちゃ だめなの？", "Because we might fall down!", "ころぶ かも しれない から！"],
      ["Why shouldn't we go back?", "どうして もどっちゃ だめなの？", "Because it's not safe inside!", "なかは あんぜん じゃ ない から！"],
    ]),
    T("Is the exit on the left or on the right?", "でぐちは ひだり？ それとも みぎ？", [
      ["On the right! Let's walk there quietly.", "みぎ だよ！ しずかに あるいて いこう。", "OK. Quietly, one by one.", "わかった。しずかに、ひとりずつ。"],
      ["It's on the right. Let's walk, not run.", "みぎ だよ。はしらないで、あるこう。", "Right! Walking is safer.", "そうだね！ あるく ほうが あんぜん。"],
    ]),
  ], ["We're all outside safely. You stayed so calm!", "みんな ぶじに そとに でたよ。とても おちついて いたね！"]),

  L(978, "riko", [
    T("Let's pretend I'm Ember. Let's put these step cards in order! This card says, “Get under your desk.” Which step is it?", "わたしは エンバーって ことに しよう。てじゅんの カードを じゅんばんに ならべよう！ この カードには「つくえの したに はいる」って かいて あるよ。なんばんめの てじゅん？", [
      ["It's the first step!", "1ばんめの てじゅん だよ！", "Right! Hiding comes first.", "そのとおり！ かくれるのが さいしょ。"],
      ["That's the first step. Then, we wait.", "それが 1ばんめ。つぎは まつんだよ。", "Good! Waiting comes next.", "いいね！ つぎは まつ。"],
    ]),
    T("Can you say the first two steps in order?", "さいしょの 2つの てじゅんを じゅんばんに いえる？", [
      ["Sure! First, get under your desk. Then, wait until the shaking stops.", "いいよ！ まず、つくえの したに はいる。つぎに、ゆれが おさまるまで まつ。", "Perfect order!", "かんぺきな じゅんばん！"],
      ["Yes! First, get under your desk. Then, wait until the shaking stops. Hold on tight!", "うん！ まず、つくえの したに はいる。つぎに、ゆれが おさまるまで まつ。しっかり つかまってね！", "Hold on tight! Good tip.", "しっかり つかまる！ いい アドバイス。"],
    ]),
    T("And then? Can we go out right away?", "それから？ すぐに そとに でても いい？", [
      ["Yes! As soon as the shaking stops, go outside carefully.", "うん！ ゆれが おさまったら すぐに、きを つけて そとに でよう。", "Carefully! Not too fast.", "きを つけて！ いそぎすぎないでね。"],
      ["As soon as the shaking stops, go outside carefully.", "ゆれが おさまったら すぐに、きを つけて そとに でよう。", "I see! But we don't run.", "なるほど！ でも はしらないんだね。"],
    ]),
    T("That's a lot of steps! Now, say the first two in a short way!", "てじゅんが たくさん！ じゃあ、さいしょの 2つを みじかく いって みて！", [
      ["So, first we hide, and then we wait, right?", "つまり、まず かくれて、それから まつ、だよね？", "That's right! Short and easy.", "そのとおり！ みじかくて かんたん。"],
      ["So, first we hide, and then we wait, right? Then we go outside.", "つまり、まず かくれて、それから まつ、だよね？ そのあと そとに でる。", "That's right! You remember all the steps.", "そのとおり！ てじゅんを ぜんぶ おぼえてるね。"],
    ]),
    T("My turn! First, we hide. Then, we wait. Then, we go down the stairs. Am I right?", "わたしの ばん！ まず、かくれる。つぎに、まつ。それから、かいだんを おりる。あってる？", [
      ["That's right! And no elevators!", "そのとおり！ エレベーターは だめ！", "No elevators! Only stairs.", "エレベーターは だめ！ かいだん だけ。"],
      ["That's right! Follow the teacher down the stairs.", "そのとおり！ せんせいに ついて かいだんを おりよう。", "Yes! One step at a time.", "うん！ いちだんずつ ね。"],
    ]),
  ], ["All the cards are in order! Now we know the steps.", "カードが ぜんぶ ならんだ！ これで てじゅんが わかったね。"]),

  L(979, "kiko", [
    T("Let's pretend I'm Ember. We're on the playground after the drill. Oh no! My lunch box is still in the classroom! Can I go back and get it?", "わたしは エンバーって ことに しよう。くんれんの あと、こうていに いるよ。あっ、たいへん！ おべんとうばこが まだ きょうしつに ある！ もどって とって きても いい？", [
      ["Not now. It can wait.", "いまは だめ。あとで いいよ。", "But my rice balls are in there!", "でも おにぎりが はいってるのに！"],
      ["Wait! The building isn't safe yet.", "まって！ たてものは まだ あんぜん じゃ ないよ。", "Not safe? But I'm so hungry!", "あんぜん じゃ ないの？ でも すごく おなかが すいたよ！"],
    ]),
    T("Why can't I go now?", "どうして いま いっちゃ だめなの？", [
      ["Because the building needs a safety check first.", "さきに たてものの あんぜん チェックが いる からだよ。", "A safety check? OK, I see.", "あんぜん チェック？ うん、わかった。"],
      ["Don't go back inside unless an adult says it's safe.", "おとなが あんぜん だと いうまで、なかに もどらないで。", "OK. I'll wait for an adult.", "わかった。おとなの ひとを まつね。"],
    ]),
    T("But my lunch box is important, too. What do you think?", "でも おべんとうばこも だいじ だよ。きみは どう おもう？", [
      ["Our things can wait, but our safety comes first.", "ものは あとでも いいけど、あんぜんが いちばん。", "You're right. Safety first!", "そうだね。あんぜんが いちばん！"],
      ["Lunch can wait! Our things can wait, but our safety comes first.", "おひるは まてるよ！ ものは あとでも いいけど、あんぜんが いちばん。", "Ha ha! OK, my lunch can wait.", "あはは！ わかった、おひるは まてるね。"],
    ]),
    T("Now let's switch! You left something in the classroom, and I'm your friend. What will you ask me?", "こんどは こうたい！ きみが きょうしつに わすれものを して、わたしが ともだち。わたしに なんて きく？", [
      ["Can I go back and get my lunch box?", "もどって おべんとうばこを とって きても いい？", "Not now. It can wait.", "いまは だめ。あとで いいよ。"],
      ["Oh no! Can I go back and get my lunch box?", "たいへん！ もどって おべんとうばこを とって きても いい？", "Not now. It can wait. Safety comes first!", "いまは だめ。あとで いいよ。あんぜんが いちばん！"],
    ]),
    T("Let's switch back! I'm Ember again. Later, do we go back by the stairs or the elevator?", "もとに もどろう！ わたしは また エンバー。あとで もどる ときは、かいだん？ それとも エレベーター？", [
      ["The stairs! And only when an adult says it's safe.", "かいだん！ それに、おとなが あんぜん だと いった とき だけ。", "Got it! The stairs, and only with an adult's OK.", "わかった！ かいだんで、おとなが いいと いった とき だけね。"],
      ["The stairs. Never use the elevator.", "かいだん。エレベーターは ぜったいに つかわない。", "Right! The elevator might stop.", "そうだね！ エレベーターは とまる かも しれないもんね。"],
    ]),
  ], ["My lunch box can wait. Thank you for stopping me!", "おべんとうばこは あとで いいね。とめて くれて ありがとう！"]),

  L(980, "birimo", [
    T("Let's pretend I'm Ember. We're the hosts of the drill today! Are you ready?", "ぼくは エンバーって ことに しよう。きょうは ぼくたちが くんれんの しかい だよ！ じゅんびは いい？", [
      ["Yes! I'm ready.", "うん！ じゅんび できたよ。", "Great! Here's the microphone.", "よし！ はい、マイク。"],
      ["Yes! Let's do it together.", "うん！ いっしょに やろう。", "OK! Here's the microphone.", "うん！ はい、マイク。"],
    ]),
    T("The drill starts now. What will you say first?", "くんれんが はじまるよ。さいしょに なんて いう？", [
      ["Good morning, everyone. This is a drill. Please listen carefully.", "みなさん、おはよう ございます。これは くんれん です。よく きいて ください。", "Nice and clear! Everyone is listening.", "はっきり きこえたよ！ みんな きいてる。"],
      ["This is a drill. Please listen carefully.", "これは くんれん です。よく きいて ください。", "Great! Everyone is quiet now.", "いいね！ みんな しずかに なったよ。"],
    ]),
    T("Now tell everyone the steps!", "こんどは みんなに てじゅんを つたえて！", [
      ["First, get under your desk. As soon as the shaking stops, line up at the door.", "まず、つくえの したに はいって ください。ゆれが おさまったら すぐに、ドアの ところに ならんで ください。", "Look! Everyone is under the desks.", "みて！ みんな つくえの したに いるよ。"],
      ["OK! First, get under your desk. As soon as the shaking stops, line up at the door.", "はい！ まず、つくえの したに はいって ください。ゆれが おさまったら すぐに、ドアの ところに ならんで ください。", "Everyone is hiding! You sound like a real host.", "みんな かくれてる！ ほんものの しかい みたい。"],
    ]),
    T("The shaking stopped. Some kids look worried. Do we walk or run?", "ゆれが おさまったよ。しんぱい そうな こも いる。あるく？ それとも はしる？", [
      ["We walk! Stay calm, everybody.", "あるくよ！ みんな、おちついて。", "I'm a slow, quiet turtle!", "ぼくは ゆっくり しずかな カメ だよ！"],
      ["We walk. Don't run, and don't push.", "あるくよ。はしらないで、おさないで。", "Slow and quiet, like a turtle!", "カメ みたいに ゆっくり しずかに！"],
    ]),
    T("Every class is on the playground now. What should we ask the teachers?", "どの クラスも こうていに でたよ。せんせいたちに なんて きく？", [
      ["Is everyone here?", "みんな いますか？", "The teachers are counting now.", "せんせいたちが いま かぞえてるよ。"],
      ["Teachers, is everyone here?", "せんせいたち、みんな いますか？", "Let's wait for their answer.", "こたえを まって みよう。"],
    ]),
    T("Now let's switch! You're a teacher, and I'm the host. Is everyone here?", "こんどは こうたい！ きみが せんせいで、ぼくが しかい。みんな いますか？", [
      ["Yes, everyone is here!", "はい、みんな います！", "Wonderful! Look, the fourth window of the Safety Lantern is shining!", "すばらしい！ みて、セーフティ・ランタンの 4つめの まどが ひかってる！"],
      ["Yes, everyone is here! All thirty kids!", "はい、みんな います！ 30にん ぜんいん！", "All thirty! Look, the fourth window of the lantern is shining!", "30にん ぜんいん！ みて、ランタンの 4つめの まどが ひかってる！"],
    ]),
  ], ["The drill is over. You were a great host!", "くんれんは おわり。きみは すてきな しかい だったよ！"]),

  L(981, "haru", [
    T("Let's pretend I'm Grandma Tomo. Welcome to the volunteer center! There's so much work today!", "わたしは トモおばあちゃんって ことに しよう。ボランティアセンターへ ようこそ！ きょうは しごとが たくさん あるのよ！", [
      ["How can we help? We can carry water.", "なにを てつだえば いい？ みずを はこべるよ。", "Thank you! Please carry the bottles to the school gym.", "ありがとう！ ペットボトルを がっこうの たいいくかんへ はこんで ちょうだい。"],
      ["Hello! How can we help? We can carry water.", "こんにちは！ なにを てつだえば いい？ みずを はこべるよ。", "Oh, thank you! Please take the bottles to the school gym.", "まあ、ありがとう！ ペットボトルを がっこうの たいいくかんへ もって いって ちょうだい。"],
    ]),
    T("Wonderful! All the bottles are in the gym now. Do you want another job?", "すばらしい！ ペットボトルは ぜんぶ たいいくかんに とどいたわ。ほかの しごとも する？", [
      ["Yes! What can I do?", "うん！ わたしは なにが できる？", "Let's see. The blankets need folding.", "そうねえ。もうふを たたまないと いけないの。"],
      ["Sure! What can I do next?", "いいよ！ つぎは なにが できる？", "Next? Please help me with the blankets.", "つぎ？ もうふの しごとを てつだって ちょうだい。"],
    ]),
    T("Now let's switch! You're Grandma Tomo, and I'm a volunteer. What can I do?", "こんどは こうたい！ きみが トモおばあちゃんで、ぼくが ボランティア。なにが できる？", [
      ["You can fold the blankets.", "もうふを たたんで ちょうだい。", "OK! I'm good at folding.", "はい！ たたむのは とくい です。"],
      ["You can fold the blankets and put them in the blue boxes.", "もうふを たたんで、あおい はこに いれて ちょうだい。", "The blue boxes! Got it.", "あおい はこ ですね！ わかりました。"],
    ]),
    T("Let's switch back! I'm Grandma Tomo again. Oh dear, this box of blankets is full. Can you carry it to the truck?", "もとに もどろう！ わたしは また トモおばあちゃん。あらあら、もうふの はこが いっぱいに なったわ。トラックまで はこべる？", [
      ["Sure! Oof! This box is heavy. Let's lift it together.", "いいよ！ うっ！ この はこ、おもい。いっしょに もちあげよう。", "Thank you! One, two, three, lift!", "ありがとう！ いち、に、さん、よいしょ！"],
      ["OK! This box is heavy. Let's lift it together.", "うん！ この はこ、おもい。いっしょに もちあげよう。", "Good idea! Teamwork makes it easy.", "いい かんがえ！ ちからを あわせれば かんたんね。"],
    ]),
    T("Helping each other makes everyone stronger. How do you feel?", "たすけあうと みんな つよく なれるのよ。いま どんな きもち？", [
      ["I feel happy because I helped.", "てつだえたから うれしい きもち。", "Me too! Helping feels good.", "わたしも！ てつだうって きもちが いいわね。"],
      ["I'm tired, but I'm happy!", "つかれたけど、うれしい！", "Ha ha! Have some tea and rest.", "あはは！ おちゃを のんで やすんでね。"],
    ]),
  ], ["Thank you for your help today. You're wonderful volunteers!", "きょうは てつだって くれて ありがとう。すてきな ボランティアさん たちね！"]),

  L(982, "riko", [
    T("Let's pretend I'm an old man on a bench in Harbor Town. Oh dear, oh dear!", "わたしは ハーバータウンの ベンチに すわって いる おじいさんって ことに しよう。やれやれ、こまったなあ！", [
      ["Good morning! Are you OK? Do you need anything?", "おはよう ございます！ だいじょうぶ ですか？ なにか ひつような ものは ありますか？", "I'm fine, but this bag of oranges is a little heavy.", "げんき だけど、この オレンジの ふくろが ちょっと おもくてね。"],
      ["Are you OK? Do you need anything?", "だいじょうぶ ですか？ なにか ひつような ものは ありますか？", "Thank you for asking. This bag of oranges is a little heavy.", "きいて くれて ありがとう。この オレンジの ふくろが ちょっと おもくてね。"],
    ]),
    T("I live just up the hill. Hmm, how can I carry these oranges?", "すぐ そこの さかの うえに すんで いるんだ。うーん、この オレンジ、どう やって はこぼうかな？", [
      ["Can I help you carry that?", "それを はこぶのを てつだいましょうか？", "Oh, thank you! You're so kind.", "おお、ありがとう！ やさしいね。"],
      ["Don't worry. Can I help you carry that?", "しんぱい しないで。それを はこぶのを てつだいましょうか？", "Really? Thank you very much!", "ほんとうかい？ どうも ありがとう！"],
    ]),
    T("Now let's switch! I'm the kind kid, and you're the old man. Can I help you carry that?", "こんどは こうたい！ わたしが しんせつな こどもで、きみが おじいさん。それを はこぶのを てつだいましょうか？", [
      ["Thank you. That's very kind.", "ありがとう。とても しんせつ だね。", "You're welcome! Let's go together.", "どういたしまして！ いっしょに いきましょう。"],
      ["Oh, thank you. That's very kind. My legs are tired today.", "おお、ありがとう。とても しんせつ だね。きょうは あしが つかれて いてね。", "Then let's walk slowly.", "じゃあ、ゆっくり あるきましょう。"],
    ]),
    T("Let's switch back! I'm the old man again. Here's my house. The family next door has a little baby!", "もとに もどろう！ わたしは また おじいさん。ここが わたしの いえ。となりの いえには ちいさな あかちゃんが いるんだよ！", [
      ["Let's check on the family next door, too.", "となりの いえの ひとたちの ようすも みに いこう。", "Good idea! They will be so happy.", "いい かんがえ！ きっと とても よろこぶよ。"],
      ["A baby! Let's check on the family next door, too.", "あかちゃん！ となりの いえの ひとたちの ようすも みに いこう。", "Yes! Maybe they need some help.", "そうだね！ てつだいが ひつよう かも しれない。"],
    ]),
    T("Thank you for your kind words. How can I thank you?", "やさしい ことばを ありがとう。どう おれいを したら いいかな？", [
      ["You're welcome! Have a nice day!", "どういたしまして！ いい いちにちを！", "You too! Here, take an orange.", "きみもね！ ほら、オレンジを 1つ どうぞ。"],
      ["No problem! See you next time!", "いいんですよ！ また ね！", "Thank you! Here, take an orange.", "ありがとう！ ほら、オレンジを 1つ どうぞ。"],
    ]),
  ], ["Kind words make a town warm. Have a good day!", "やさしい ことばで まちが あたたかく なるね。いい いちにちを！"]),

  L(983, "kiko", [
    T("Let's pretend I'm a traveler at the harbor. I just got off the ferry. Excuse me!", "わたしは みなとに いる りょこうしゃって ことに しよう。フェリーを おりた ところ。すみません！", [
      ["Hello! Do you speak English?", "こんにちは！ えいごを はなしますか？", "Yes, a little.", "はい、すこし。"],
      ["Hi! Can I help you? Do you speak English?", "こんにちは！ おてつだい しましょうか？ えいごを はなしますか？", "Yes, a little. Thank you!", "はい、すこし。ありがとう！"],
    ]),
    T("What is that announcement?", "あの ほうそうは なに？", [
      ["Don't worry. It's a drill.", "しんぱい しないで。くんれん です。", "A drill? Phew! But I don't know where to go.", "くんれん？ よかった！ でも どこへ いけば いいか わからないの。"],
      ["It's a drill. Everyone is going to the shelter.", "くんれん です。みんな ひなんじょへ いきます。", "The shelter? I don't know where it is.", "ひなんじょ？ どこに あるか わからないの。"],
    ]),
    T("Can you help me? Where is the shelter?", "たすけて くれる？ ひなんじょは どこ？", [
      ["This way, please. The shelter is over there.", "こちらへ どうぞ。ひなんじょは あそこ です。", "Over there? Oh, I see the sign!", "あそこ？ あっ、かんばんが みえた！"],
      ["Yes! This way, please. The shelter is over there.", "はい！ こちらへ どうぞ。ひなんじょは あそこ です。", "Thank you! It's not far.", "ありがとう！ とおく ないのね。"],
    ]),
    T("I'm a little scared. There are so many people!", "ちょっと こわいな。ひとが すごく おおい！", [
      ["Follow me. Let's walk together.", "ついて きて ください。いっしょに あるきましょう。", "Thank you. I feel better now.", "ありがとう。すこし あんしん した。"],
      ["Don't worry. Follow me. Let's walk together.", "しんぱい しないで。ついて きて ください。いっしょに あるきましょう。", "OK! Walking together is nice.", "うん！ いっしょに あるくと いいね。"],
    ]),
    T("Now let's switch! You're the traveler, and I'm the helper. Do you speak English?", "こんどは こうたい！ きみが りょこうしゃで、わたしが おてつだいの ひと。えいごを はなしますか？", [
      ["Yes, a little.", "はい、すこし。", "Great! Don't worry. I'll help you.", "よかった！ しんぱい しないで。たすけますね。"],
      ["Yes, a little. Thank you for helping me.", "はい、すこし。たすけて くれて ありがとう。", "You're welcome! The shelter is this way.", "どういたしまして！ ひなんじょは こっち です。"],
    ]),
  ], ["Great practice! A smile and short words help a lot.", "いい れんしゅう だったね！ えがおと みじかい ことばは とても やくに たつよ。"]),

  L(984, "birimo", [
    T("Let's pretend I'm Grandma Tomo. Here's a made-up story about the island. Fifty years ago, a big typhoon came to the island!", "わたしは トモおばあちゃんって ことに しよう。しまの つくった おはなしを するわね。50ねん まえ、おおきな たいふうが しまに きたの！", [
      ["Oh no! Was everyone OK?", "たいへん！ みんな ぶじ だった？", "Yes. Everyone went to the shelter early, so everyone was safe.", "ええ。みんな はやめに ひなんじょへ いったから、みんな ぶじ だったのよ。"],
      ["A big typhoon? Was everyone OK?", "おおきな たいふう？ みんな ぶじ だった？", "Yes, everyone was safe. They went to the shelter early.", "ええ、みんな ぶじ だったわ。はやめに ひなんじょへ いったの。"],
    ]),
    T("Now you tell that part of the story. Can you do it?", "こんどは きみが その ところを おはなし して。できる？", [
      ["Sure! Everyone went to the shelter early, so everyone was safe.", "いいよ！ みんな はやめに ひなんじょへ いったから、みんな ぶじ だったんだ。", "Perfect! Going early is so important.", "かんぺき！ はやめに いくのは とても だいじ なのよ。"],
      ["OK! Everyone went to the shelter early, so everyone was safe. Smart!", "うん！ みんな はやめに ひなんじょへ いったから、みんな ぶじ だったんだ。かしこい！", "Yes! They were very smart.", "そうね！ みんな とても かしこかったわ。"],
    ]),
    T("But the strong wind damaged many houses. Ask me a question!", "でも つよい かぜで たくさんの いえが こわれたの。しつもん して！", [
      ["What happened after the typhoon?", "たいふうの あと、どう なったの？", "Many kind people came to help!", "しんせつな ひとが たくさん てつだいに きたのよ！"],
      ["Oh no! What happened after the typhoon?", "たいへん！ たいふうの あと、どう なったの？", "Don't worry! Lots of people came to help.", "しんぱい しないで！ たくさんの ひとが てつだいに きたのよ。"],
    ]),
    T("Now let's switch! You're Grandma Tomo, and I'm a child. What happened after the typhoon?", "こんどは こうたい！ きみが トモおばあちゃんで、ぼくが こども。たいふうの あと、どう なったの？", [
      ["People from all over Japan came to help.", "にほんじゅうから ひとが てつだいに きたのよ。", "From all over Japan? How nice!", "にほんじゅうから？ すてき！"],
      ["People from all over Japan came to help. Many houses were rebuilt by volunteers.", "にほんじゅうから ひとが てつだいに きたのよ。たくさんの いえが ボランティアの ひとたちに よって たてなおされたの。", "Volunteers rebuilt the houses? Wow!", "ボランティアが いえを たてなおしたの？ すごい！"],
    ]),
    T("Let's switch back! I'm Grandma Tomo again. So, what did the volunteers do?", "もとに もどろう！ わたしは また トモおばあちゃん。じゃあ、ボランティアの ひとたちは なにを したの？", [
      ["Many houses were rebuilt by volunteers.", "たくさんの いえが ボランティアの ひとたちに よって たてなおされたんだ。", "Yes! And they built a strong seawall, too.", "そう！ それに じょうぶな ぼうはていも つくったのよ。"],
      ["Many houses were rebuilt by volunteers. That's why there's a volunteer center now!", "たくさんの いえが ボランティアの ひとたちに よって たてなおされたんだ。だから いま ボランティアセンターが あるんだね！", "That's right! It's a made-up story, but the lesson is true.", "そのとおり！ つくった おはなし だけど、だいじな ことは ほんとうよ。"],
    ]),
  ], ["Helping each other makes a place stronger. Remember that!", "たすけあうと、まちは もっと つよく なるの。おぼえて おいてね！"]),

  L(985, "haru", [
    T("Let's pretend I'm a lost traveler at the volunteer center. Excuse me! Can you help me?", "ぼくは ボランティアセンターで みちに まよった りょこうしゃって ことに しよう。すみません！ たすけて くれますか？", [
      ["Sure! Are you OK?", "いいよ！ だいじょうぶ？", "I'm a little lost. And I don't speak Japanese.", "ちょっと みちに まよったの。それに にほんごが はなせないんだ。"],
      ["Of course! Are you OK?", "もちろん！ だいじょうぶ？", "Not really. I'm a little lost.", "あまり だいじょうぶ じゃ ないんだ。ちょっと みちに まよったの。"],
    ]),
    T("I need to go to the shelter, but I don't know the way!", "ひなんじょへ いきたいけど、みちが わからないんだ！", [
      ["Don't worry. I'll show you the way.", "しんぱい しないで。みちを あんない するよ。", "Oh, thank you! You're so kind.", "わあ、ありがとう！ やさしいね。"],
      ["Don't worry. I'll show you the way. It's near the school.", "しんぱい しないで。みちを あんない するよ。がっこうの ちかく だよ。", "Near the school? Thank you!", "がっこうの ちかく？ ありがとう！"],
    ]),
    T("Now let's switch! You're the lost traveler, and I'm the helper. Are you OK?", "こんどは こうたい！ きみが みちに まよった りょこうしゃで、ぼくが おてつだいの ひと。だいじょうぶ？", [
      ["I'm a little lost.", "ちょっと みちに まよったの。", "Don't worry. I'll take you there.", "しんぱい しないで。つれて いって あげる。"],
      ["I'm a little lost. Where is the shelter?", "ちょっと みちに まよったの。ひなんじょは どこ？", "It's near the school. Follow me!", "がっこうの ちかく だよ。ついて きて！"],
    ]),
    T("Good practice! Now let's go to Station Three. What should we ask the volunteers there?", "いい れんしゅう！ じゃあ、コーナー 3へ いこう。そこの ボランティアの ひとに なんて きく？", [
      ["How can we help?", "なにを てつだえば いいですか？", "Good! That's the perfect question.", "いいね！ ぴったりの しつもん だよ。"],
      ["Hello! How can we help?", "こんにちは！ なにを てつだえば いいですか？", "Nice and friendly!", "あかるくて いいね！"],
    ]),
    T("Now let's switch! You're the leader of Station Three. How can we help?", "こんどは こうたい！ きみが コーナー 3の リーダー。なにを てつだえば いいですか？", [
      ["Please pack socks, gloves, and a warm hat.", "くつしたと てぶくろと あたたかい ぼうしを つめて ください。", "Socks, gloves, and a hat. Got it!", "くつした、てぶくろ、ぼうし。わかった！"],
      ["Please pack socks, gloves, and a warm hat. It's cold at night.", "くつしたと てぶくろと あたたかい ぼうしを つめて ください。よるは さむいんです。", "Cold at night? Then let's pack lots!", "よるは さむいの？ じゃあ たくさん つめよう！"],
    ]),
    T("Look! The fifth window of the lantern is shining! How many windows are still dark?", "みて！ ランタンの 5つめの まどが ひかってる！ まだ くらい まどは いくつ？", [
      ["Only one window is still dark!", "くらい まどは あと 1つ だけ！", "Just one more! We can do it!", "あと 1つ！ ぼくたちなら できる！"],
      ["One! Only one window is dark now.", "1つ！ くらい まどは もう 1つ だけ。", "Yes! We're almost there!", "うん！ もう すこし だね！"],
    ]),
  ], ["Helping people makes the lantern shine. Great work!", "ひとを たすけると ランタンが ひかるんだね。すばらしい！"]),

  L(986, "riko", [
    T("Let's pretend I'm Ember. Let's make safety posters for the festival! Do you have a question?", "わたしは エンバーって ことに しよう。フェスティバルの ぼうさい ポスターを つくろう！ なにか しつもん ある？", [
      ["Yes! What should we put on the poster?", "うん！ ポスターに なにを のせたら いい？", "Good question! Let's think together.", "いい しつもん！ いっしょに かんがえよう。"],
      ["Yes! What should we put on the poster first?", "うん！ ポスターに さいしょに なにを のせたら いい？", "Good question! A picture is a good start.", "いい しつもん！ えから はじめると いいね。"],
    ]),
    T("Now let's switch! I'll ask you. What should we put on the poster?", "こんどは こうたい！ わたしが きくね。ポスターに なにを のせたら いい？", [
      ["Let's draw an emergency kit.", "ひじょう もちだし ぶくろを かこう。", "Great idea! Water, food, and a flashlight!", "いい かんがえ！ みずと たべものと かいちゅうでんとう！"],
      ["Let's draw an emergency kit with a flashlight.", "かいちゅうでんとうの はいった ひじょう もちだし ぶくろを かこう。", "A flashlight! Everyone will understand.", "かいちゅうでんとう！ みんな わかるね。"],
    ]),
    T("We need a big title, too. Any ideas?", "おおきな タイトルも いるね。なにか いい かんがえ ある？", [
      ["Be ready! Know your exits!", "そなえよう！ でぐちを しって おこう！", "Short and strong! I love it.", "みじかくて つよい！ すてき。"],
      ["How about this? Be ready! Know your exits!", "これは どう？ そなえよう！ でぐちを しって おこう！", "Perfect! It's easy to remember.", "かんぺき！ おぼえやすいね。"],
    ]),
    T("My letters are so small. Can you give me some advice?", "わたしの もじ、すごく ちいさいの。なにか アドバイス くれる？", [
      ["Sure! Make sure the letters are big and easy to read.", "いいよ！ もじは かならず おおきく、よみやすく してね。", "Big letters! OK, I'll try again.", "おおきな もじ！ よし、もう いちど かくね。"],
      ["Yes! Make sure the letters are big and easy to read. Use a red marker!", "うん！ もじは かならず おおきく、よみやすく してね。あかい マーカーを つかって！", "A red marker! Great idea.", "あかい マーカー！ いい かんがえ。"],
    ]),
    T("What else can we add to the poster?", "ポスターに ほかに なにを たせる？", [
      ["Let's add Drop, Cover, Hold On, too.", "「ひくく、まもって、じっと して」も たそう。", "Yes! Everyone needs to know that.", "うん！ みんなが しって おかないとね。"],
      ["Let's add some stickers!", "シールを はろう！", "Fun! Stickers make it colorful.", "たのしい！ シールで カラフルに なるね。"],
      ["Let's add 〇〇, too.", "〇〇 も たそう。", "Nice idea! Let's add it.", "いい かんがえ！ たそう。"],
    ]),
  ], ["Wonderful posters! Everyone at the festival will understand them.", "すてきな ポスター！ フェスティバルの みんなが わかって くれるよ。"]),

  L(987, "kiko", [
    T("Let's pretend I'm a new staff member at the inn. Can you help me practice the evacuation card?", "わたしは やどの あたらしい スタッフって ことに しよう。ひなんカードの れんしゅうを てつだって くれる？", [
      ["Sure! Read the instructions. What should you do first?", "いいよ！ てじゅんを よんで ください。さいしょに なにを しますか？", "Hmm, let me read. Stay calm?", "うーん、よんで みるね。おちつく？"],
      ["OK! Let's practice. Read the instructions. What should you do first?", "うん！ れんしゅう しよう。てじゅんを よんで ください。さいしょに なにを しますか？", "Hmm, I think I should stay calm?", "うーん、おちつく ことかな？"],
    ]),
    T("Am I right? Can you read the first two steps for me?", "あってる？ さいしょの 2つの てじゅんを よんで くれる？", [
      ["Yes! First, stay calm and listen. Then, follow the arrows.", "うん！ まず、おちついて きく。つぎに、やじるしに ついて いく。", "Follow the arrows! I see them on the floor plan.", "やじるしに ついて いく！ フロアの ちずに あるね。"],
      ["Sure! First, stay calm and listen. Then, follow the arrows to the exit.", "いいよ！ まず、おちついて きく。つぎに、やじるしに ついて でぐちへ いく。", "To the exit! Thank you.", "でぐちへ！ ありがとう。"],
    ]),
    T("A guest asks me, do we use the stairs or the elevator? What should I say?", "おきゃくさんに「かいだんと エレベーター、どっちを つかうの？」って きかれたら、なんて いえば いい？", [
      ["The stairs. Never use the elevator during an evacuation.", "かいだん です。ひなんの ときは ぜったいに エレベーターを つかわないで。", "Never the elevator! Got it.", "エレベーターは ぜったい だめ！ わかった。"],
      ["Use the stairs. The elevator might stop.", "かいだんを つかって。エレベーターは とまる かも しれないから。", "It might stop? Stairs only, then!", "とまる かも しれないの？ じゃあ かいだん だけね！"],
    ]),
    T("OK. I'll tell the guests. First, listen to the staff. Then, take the stairs. Please check it!", "わかった。おきゃくさんに つたえるね。まず、スタッフの はなしを きく。それから、かいだんを つかう。たしかめて！", [
      ["Let me check. So, first we listen, and then we use the stairs, right?", "たしかめさせて。つまり、まず きいて、それから かいだんを つかう、だよね？", "Yes, that's right! Thank you for checking.", "うん、そのとおり！ たしかめて くれて ありがとう。"],
      ["OK! Let me check. So, first we listen, and then we use the stairs, right?", "うん！ たしかめさせて。つまり、まず きいて、それから かいだんを つかう、だよね？", "Yes! You're a careful checker.", "うん！ きみは しっかり たしかめるね。"],
    ]),
    T("One more thing. How should we move on the stairs?", "あと 1つ。かいだんでは どう うごけば いい？", [
      ["We walk. No running, no pushing.", "あるきます。はしらない、おさない。", "Got it! Slow and safe.", "わかった！ ゆっくり あんぜんに ね。"],
      ["We walk slowly and hold the handrail.", "ゆっくり あるいて、てすりを もちます。", "The handrail! Good idea.", "てすり！ いい かんがえ。"],
    ]),
  ], ["Thank you! When we read the instructions first, we feel ready.", "ありがとう！ さきに てじゅんを よんで おくと、あんしん だね。"]),

  L(988, "birimo", [
    T("Let's pretend I'm Grandma Tomo. Let's share our safety promises. What's your safety promise?", "わたしは トモおばあちゃんって ことに しよう。ぼうさいの やくそくを はっぴょう しましょう。きみの ぼうさいの やくそくは なあに？", [
      ["I promise to check my emergency kit every month.", "まいつき ひじょう もちだし ぶくろを チェック する ことを やくそく します。", "Every month! That's a great habit.", "まいつき！ すてきな しゅうかん ね。"],
      ["I promise to check my emergency kit every month. I'll put it on my calendar.", "まいつき ひじょう もちだし ぶくろを チェック する ことを やくそく します。カレンダーに かいて おくよ。", "A calendar! Then you won't forget.", "カレンダー！ それなら わすれないわね。"],
    ]),
    T("What will you check?", "なにを チェック するの？", [
      ["I'll check the water, the food, and the flashlight.", "みずと たべものと かいちゅうでんとうを チェック するよ。", "Good! Don't forget the batteries, too.", "いいわね！ でんちも わすれないでね。"],
      ["I'll check the water, the food, and the flashlight batteries.", "みずと たべものと かいちゅうでんとうの でんちを チェック するよ。", "The batteries! Smart!", "でんち！ かしこいわ！"],
    ]),
    T("Now ask me about my promise!", "こんどは わたしの やくそくを きいて！", [
      ["What's your safety promise?", "おばあちゃんの ぼうさいの やくそくは なに？", "My promise? I'll always keep a whistle in my bag!", "わたしの やくそく？ いつも かばんに ふえを いれて おくわ！"],
      ["Grandma Tomo, what's your safety promise?", "トモおばあちゃん、ぼうさいの やくそくは なに？", "I'll always keep a whistle in my bag. It's very loud!", "いつも かばんに ふえを いれて おくわ。とても おおきな おとが でるのよ！"],
    ]),
    T("Now I'll ask you again. Do you have another promise?", "もう いちど きくわね。ほかにも やくそくは ある？", [
      ["I promise to keep a whistle in my backpack.", "リュックに ふえを いれて おく ことを やくそく します。", "A whistle, like me! People can hear it from far away.", "わたしと おなじ ふえ！ とおくまで きこえるわ。"],
      ["I promise to stay calm and help my friends.", "おちついて、ともだちを たすける ことを やくそく します。", "That's a kind promise!", "やさしい やくそく ね！"],
      ["I promise to 〇〇.", "〇〇 ことを やくそく します。", "That's a wonderful promise!", "すてきな やくそく ね！"],
    ]),
    T("Small steps every month make us strong. How will you remember your promises?", "まいつきの ちいさな いっぽが わたしたちを つよく するの。やくそくを どう やって おぼえて おく？", [
      ["I'll write them on my calendar.", "カレンダーに かいて おくよ。", "Good idea! Then you'll see them every day.", "いい かんがえ！ それなら まいにち みられるわね。"],
      ["I'll put a note on my kit.", "もちだし ぶくろに メモを はって おくよ。", "A note! Very smart.", "メモ！ とても かしこいわ。"],
      ["I'll tell my family about them.", "かぞくに はなして おくよ。", "Wonderful! Your family can help, too.", "すてき！ かぞくも てつだって くれるわね。"],
    ]),
  ], ["Wonderful promises! Small steps make us strong.", "すてきな やくそく！ ちいさな いっぽが わたしたちを つよく するのよ。"]),

  L(989, "haru", [
    T("Let's pretend I'm Dr. Mori. This is our goodbye tour of the Island of Fire. What did you learn on the island?", "ぼくは モリ はかせって ことに しよう。ほのおの かざんとうの さよなら けんがく だよ。しまで なにを まなんだ？", [
      ["I learned that volcanoes make hot springs.", "かざんが おんせんを つくるって まなんだよ。", "Yes! And they make new islands, too.", "そう！ それに あたらしい しまも つくるんだ。"],
      ["I learned that volcanoes make hot springs and rich soil.", "かざんが おんせんと ゆたかな つちを つくるって まなんだよ。", "Right! Big vegetables grow in the rich soil.", "そのとおり！ ゆたかな つちで おおきな やさいが そだつんだ。"],
    ]),
    T("What did you learn about staying safe? Tell me three things!", "あんぜんに すごす ことでは なにを まなんだ？ 3つ おしえて！", [
      ["When the ground shakes, get under a desk. If you hear a warning, go to high ground. Make sure your kit is ready.", "じめんが ゆれたら、つくえの したに はいる。けいほうが きこえたら、たかい ところへ いく。もちだし ぶくろの じゅんびを かならず して おく。", "Wonderful! You remembered everything.", "すばらしい！ ぜんぶ おぼえて いるね。"],
      ["When the ground shakes, get under a desk. If you hear a warning, go to high ground.", "じめんが ゆれたら、つくえの したに はいる。けいほうが きこえたら、たかい ところへ いく。", "Great! And make sure your kit is ready, too.", "すばらしい！ それと、もちだし ぶくろの じゅんびも かならず してね。"],
    ]),
    T("Now let's switch! You're Dr. Mori, and I'm a student. Ask me!", "こんどは こうたい！ きみが モリ はかせで、ぼくが せいと。ぼくに きいて！", [
      ["What did you learn on the island?", "しまで なにを まなんだ？", "I learned that the earth is made of layers!", "ちきゅうは そうで できて いるって まなんだよ！"],
      ["Tell me. What did you learn on the island?", "おしえて。しまで なにを まなんだ？", "I learned that typhoons form over warm ocean water!", "たいふうは あたたかい うみの うえで できるって まなんだよ！"],
    ]),
    T("Let's switch back! I'm Dr. Mori again. Look at the screen! It shows Mount Cinder. What do you remember about it?", "もとに もどろう！ ぼくは また モリ はかせ。がめんを みて！ マウント・シンダーが うつってる。なにを おぼえてる？", [
      ["Its last eruption was about 300 years ago.", "さいごの ふんかは やく 300ねん まえ。", "Great memory! It's calm today.", "よく おぼえてるね！ きょうは おだやか だよ。"],
      ["That white smoke is just steam from the top.", "あの しろい けむりは てっぺんから でて いる ただの ゆげ。", "Yes! There's no need to worry.", "そう！ しんぱい いらないよ。"],
    ]),
    T("Here's a souvenir for you. It's a little salamander toy! Do you like it?", "きみに おみやげ だよ。ちいさな サンショウウオの おもちゃ！ きに いった？", [
      ["Yes! I love it. It looks like Ember!", "うん！ だいすき。エンバーに にてる！", "Ha ha! Ember will be so happy.", "あはは！ エンバーも きっと よろこぶよ。"],
      ["Yes! Thank you so much!", "うん！ ほんとうに ありがとう！", "You're welcome! Keep it in your bag.", "どういたしまして！ かばんに いれて おいてね。"],
    ]),
    T("It's time to say goodbye. What do you want to say?", "さよならの じかん だよ。なんて いいたい？", [
      ["Thank you for everything, Dr. Mori!", "モリ はかせ、いろいろ ありがとう！", "You're welcome! Come back anytime.", "どういたしまして！ いつでも また きてね。"],
      ["Thank you for everything, Dr. Mori! I'll miss you.", "モリ はかせ、いろいろ ありがとう！ さみしく なるよ。", "I'll miss you, too! Stay safe!", "ぼくも さみしいよ！ きを つけてね！"],
    ]),
  ], ["Goodbye, my friends! Safety first, fun always!", "さようなら、みんな！ あんぜん だいいち、いつも たのしく！"]),

  L(990, "riko", [
    T("Let's pretend I'm Ember. Welcome to the Safety Festival in the island square! What did you bring?", "わたしは エンバーって ことに しよう。しまの ひろばの ぼうさい フェスティバルへ ようこそ！ なにを もって きたの？", [
      ["Here's our kit stand. We need water, food, and a flashlight!", "これが もちだし ぶくろの コーナー だよ。みずと たべものと かいちゅうでんとうが いるよ！", "A great kit! Everyone is looking.", "すてきな もちだし ぶくろ！ みんな みてるよ。"],
      ["Here's my safety poster. Be ready! Know your exits!", "これは わたしの ぼうさい ポスター。そなえよう！ でぐちを しって おこう！", "Big, easy letters! I love it.", "おおきくて よみやすい もじ！ すてき。"],
      ["Here's my 〇〇.", "これは わたしの 〇〇 だよ。", "Wonderful! Thank you for bringing it.", "すばらしい！ もって きて くれて ありがとう。"],
    ]),
    T("What will you tell everyone at the festival? Say it in one short sentence!", "フェスティバルの みんなに なんて つたえる？ みじかい 1つの ぶんで いって！", [
      ["Know it, prepare for it, and help each other.", "しって、そなえて、たすけあおう。", "Safety first, fun always! That's perfect.", "あんぜん だいいち、いつも たのしく！ ぴったり だね。"],
      ["I'll say this. Know it, prepare for it, and help each other.", "こう いうよ。しって、そなえて、たすけあおう。", "Yes! Those are the three big ideas.", "そう！ それが 3つの だいじな こと だね。"],
    ]),
    T("What do you remember most about the Island of Fire?", "ほのおの かざんとうで いちばん こころに のこった ことは なに？", [
      ["Make sure your emergency kit is ready.", "もちだし ぶくろの じゅんびを かならず して おく こと。", "Yes! Check it every month.", "そう！ まいつき チェック してね。"],
      ["As soon as the shaking stops, go outside carefully.", "ゆれが おさまったら すぐに、きを つけて そとに でる こと。", "Yes! Carefully, not in a hurry.", "そう！ あわてないで、きを つけてね。"],
      ["I remember 〇〇 the most.", "〇〇 が いちばん こころに のこってるよ。", "That's a great memory!", "すてきな おもいで だね！"],
    ]),
    T("Look at the Safety Lantern! What do you see?", "セーフティ・ランタンを みて！ なにが みえる？", [
      ["Congratulations! All six windows are shining!", "おめでとう！ 6つの まどが ぜんぶ ひかってる！", "Congratulations to you, too! You lit them all.", "きみも おめでとう！ ぜんぶ ひからせたね。"],
      ["Wow! Congratulations! All six windows are shining!", "わあ！ おめでとう！ 6つの まどが ぜんぶ ひかってる！", "Thank you for helping light them all!", "ぜんぶ ひからせるのを てつだって くれて ありがとう！"],
    ]),
    T("Wait! The light is moving! What's happening?", "まって！ ひかりが うごいてる！ なにが おきてるの？", [
      ["Look! The light is pointing to the airport!", "みて！ ひかりが くうこうを さしてる！", "The airport? I wonder why!", "くうこう？ どうして だろう！"],
      ["Look! The light is pointing to the airport! Let's go see!", "みて！ ひかりが くうこうを さしてる！ みに いこう！", "Yes! Let's hurry!", "うん！ いそごう！"],
    ]),
    T("Look over there, near the airport! What can you see?", "あそこ、くうこうの ちかくを みて！ なにが みえる？", [
      ["I can see a plane!", "ひこうきが みえる！", "Yes! It's going to the Airport of Wings!", "そう！ つばさの くうこうへ いくんだよ！"],
      ["I can see a plane! It's so big!", "ひこうきが みえる！ すごく おおきい！", "It's going to the Airport of Wings! A new adventure!", "つばさの くうこうへ いくんだよ！ あたらしい ぼうけん！"],
    ]),
  ], ["Goodbye, Island of Fire! A new adventure is waiting!", "さようなら、ほのおの かざんとう！ あたらしい ぼうけんが まってるよ！"]),
];
