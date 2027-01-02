/**
 * run20 A: ワールド10（L271〜300・いのちのうみ）の ロールプレイ台本。
 * 小2（4〜6 ターン）。ほとんど 5 ターン、まとめの L297・L299・L300 は 6 ターン。
 * 相手の セリフの あとに 子どもが こたえ、相手は その こたえに 反応する。
 * 日本語は ひらがな・カタカナ だけ（L1〜400）。
 */
import { L, T, type LessonRolePlay } from "./helpers";

export const WORLD_10: LessonRolePlay[] = [
  L(271, "kiko", [
    T("Welcome to the aquarium! Look at this sea turtle. Where do sea turtles live?", "すいぞくかんへ ようこそ！ この ウミガメを みて。ウミガメは どこに すんでいる？", [
      ["They live in the sea.", "うみに すんでいるよ。", "That's right! They swim very far!", "そのとおり！ とても とおくまで およぐんだよ！"],
      ["They live in warm seas.", "あたたかい うみに すんでいるよ。", "Yes! They like warm water!", "そう！ あたたかい みずが すきなの！"],
    ]),
    T("Sea turtles eat jellyfish! Now look at the penguins. Where do penguins live?", "ウミガメは クラゲを たべるよ！ こんどは ペンギンを みて。ペンギンは どこに すんでいる？", [
      ["They live in cold places.", "さむい ところに すんでいるよ。", "Yes! They love the cold!", "そう！ さむいのが だいすきなの！"],
      ["They live on the ice!", "こおりの うえに すんでいるよ！", "Yes! So cold!", "そう！ さむいね！"],
    ]),
    T("Look at the big tank! Now you ask me!", "おおきな すいそうを みて！ こんどは きみが きいてみて！", [
      ["Where do sharks live?", "サメは どこに すんでいる？", "They live in the sea. They're big and fast!", "うみに すんでいるよ。おおきくて はやいの！"],
      ["Where do crabs live?", "カニは どこに すんでいる？", "They live in the sea and on beaches!", "うみと すなはまに すんでいるよ！"],
    ]),
    T("Now let's think about land animals. Where do monkeys live?", "こんどは りくの どうぶつを かんがえよう。サルは どこに すんでいる？", [
      ["They live in the forest.", "もりに すんでいるよ。", "Yes! They jump from tree to tree!", "そう！ きから きへ ジャンプするの！"],
      ["They live in trees.", "きの うえに すんでいるよ。", "Yes! They're good at climbing!", "そう！ きのぼりが じょうずなの！"],
    ]),
    T("Which animal do you like?", "どの どうぶつが すき？", [
      ["I like sea turtles. They live in the sea.", "ウミガメが すき。うみに すんでいるよ。", "Me too! They're so cool!", "わたしも！ かっこいいよね！"],
      ["I like koalas. They live in trees.", "コアラが すき。きの うえに すんでいるよ。", "Koalas are so cute!", "コアラ、かわいいよね！"],
      ["I like 〇〇.", "〇〇 が すき。", "Oh, nice!", "いいね！"],
    ]),
  ], ["The aquarium is so fun! Let's come again!", "すいぞくかん、すごく たのしい！ また こようね！"]),

  L(272, "riko", [
    T("Let's make a home map! Penguins live in cold places. Where do koalas live?", "すみかマップを つくろう！ ペンギンは さむい ところに すんでいるよ。コアラは どこに すんでいる？", [
      ["Koalas live in trees.", "コアラは きの うえに すんでいるよ。", "Yes! They sleep in trees a lot!", "そう！ きの うえで たくさん ねるの！"],
      ["They live in Australia.", "オーストラリアに すんでいるよ。", "Yes! I'll put them on the map!", "そう！ ちずに はるね！"],
    ]),
    T("Next, camels! Where do camels live?", "つぎは ラクダ！ ラクダは どこに すんでいる？", [
      ["Camels live in the desert.", "ラクダは さばくに すんでいるよ。", "Right! It's very hot there!", "そのとおり！ そこは とても あついの！"],
      ["They live in hot, sandy places.", "あつくて すなの おおい ところに すんでいるよ。", "Yes! They can walk a long way!", "そう！ ながい みちを あるけるの！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["Where do polar bears live?", "ホッキョクグマは どこに すんでいる？", "They live in very cold places!", "とても さむい ところに すんでいるよ！"],
      ["Where do frogs live?", "カエルは どこに すんでいる？", "They live near ponds and rivers!", "いけや かわの ちかくに すんでいるよ！"],
    ]),
    T("Look at this lion! Where do lions live?", "この ライオンを みて！ ライオンは どこに すんでいる？", [
      ["Lions live in Africa.", "ライオンは アフリカに すんでいるよ。", "Yes! I'll put it here!", "そう！ ここに はるね！"],
      ["They live in zoos, too!", "どうぶつえんにも すんでいるよ！", "Ha ha! Yes, some live in zoos!", "あはは！ そうだね、どうぶつえんにも いるね！"],
    ]),
    T("What animal do you like? Where do they live?", "きみは どんな どうぶつが すき？ どこに すんでいる？", [
      ["I like dolphins. They live in the sea.", "イルカが すき。うみに すんでいるよ。", "Splash! I'll put them in the sea!", "ザブーン！ うみに はるね！"],
      ["I like pandas. They live in China.", "パンダが すき。ちゅうごくに すんでいるよ。", "Pandas are so cute!", "パンダ、かわいいね！"],
      ["I like owls. They live in the forest.", "フクロウが すき。もりに すんでいるよ。", "Hoot, hoot! Nice!", "ホー ホー！ いいね！"],
    ]),
  ], ["Our home map is done! It looks great!", "すみかマップの できあがり！ すてきだね！"]),

  L(273, "haru", [
    T("It's feeding time! Look at that big whale! What do whales eat?", "えさの じかんだ！ あの おおきな クジラを みて！ クジラは なにを たべる？", [
      ["They eat small fish.", "ちいさな さかなを たべるよ。", "Yes! They eat a lot of fish!", "そう！ さかなを たくさん たべるんだ！"],
      ["They eat tiny shrimp.", "ちいさな エビを たべるよ。", "Yes! Some whales eat tiny shrimp!", "そう！ ちいさな エビを たべる クジラも いるよ！"],
    ]),
    T("Look at the seals! What do seals eat?", "アザラシを みて！ アザラシは なにを たべる？", [
      ["They eat fish.", "さかなを たべるよ。", "Yes! Here comes the fish bucket!", "そう！ さかなの バケツが きたよ！"],
      ["They eat squid.", "イカを たべるよ。", "Right! They eat fish and squid!", "そのとおり！ さかなも イカも たべるよ！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["What do pandas eat?", "パンダは なにを たべる？", "They eat bamboo! They eat all day!", "ささを たべるよ！ いちにちじゅう たべてるんだ！"],
      ["What do penguins eat?", "ペンギンは なにを たべる？", "They eat fish! Yum!", "さかなを たべるよ！ おいしそう！"],
      ["What do sharks eat?", "サメは なにを たべる？", "They eat fish. Some eat seals!", "さかなを たべるよ。アザラシを たべる サメも いるんだ！"],
    ]),
    T("Look at the koala! What do koalas eat?", "コアラを みて！ コアラは なにを たべる？", [
      ["They eat leaves.", "はっぱを たべるよ。", "Right! They eat a lot of leaves!", "そのとおり！ はっぱを たくさん たべるんだ！"],
      ["They eat bamboo?", "ささを たべる？", "Good try! Pandas eat bamboo. Koalas eat leaves!", "おしい！ パンダは ささを たべるよ。コアラは はっぱを たべるよ！"],
    ]),
    T("I'm hungry now! What do you like to eat?", "ぼく、おなかが すいちゃった！ きみは なにを たべるのが すき？", [
      ["I like rice balls.", "おにぎりが すき。", "Me too! Rice balls are the best!", "ぼくも！ おにぎり、さいこう！"],
      ["I like curry and rice.", "カレーライスが すき。", "Yum! I love curry!", "おいしいよね！ カレー だいすき！"],
      ["I like 〇〇.", "〇〇 が すき。", "Oh, nice!", "いいね！"],
    ]),
  ], ["Feeding time is so fun! Let's eat lunch, too!", "えさの じかん、たのしいね！ ぼくたちも おひるに しよう！"]),

  L(274, "riko", [
    T("Look at this poster. Sea turtles are in danger. Do you know why?", "この ポスターを みて。ウミガメが あぶないの。どうしてか しってる？", [
      ["Yes! Plastic bags are bad for them.", "うん！ ビニールぶくろが よくないんだ。", "Yes! Turtles think the bags are jellyfish.", "そう！ ふくろを クラゲだと おもっちゃうの。"],
      ["No. Why?", "ううん。どうして？", "Turtles eat plastic bags. They think they're jellyfish!", "ウミガメは ビニールぶくろを たべちゃうの。クラゲだと おもうのよ！"],
    ]),
    T("Oh no! What else is bad for sea animals?", "たいへん！ ほかに うみの いきものに よくない ものは なに？", [
      ["Plastic bottles are bad for sea animals.", "ペットボトルは うみの いきものに よくないよ。", "Right. Bottles stay in the sea for years.", "そうね。ボトルは なんねんも うみに のこるの。"],
      ["Plastic straws are bad for them, too.", "プラスチックの ストローも よくないよ。", "Yes. Straws are small, but they're bad.", "そう。ストローは ちいさいけど、よくないの。"],
    ]),
    T("Look at this picture. It's a polar bear. Are polar bears in danger, too?", "この しゃしんを みて。ホッキョクグマよ。ホッキョクグマも あぶないの？", [
      ["Yes. Polar bears are in danger, too.", "うん。ホッキョクグマも あぶないよ。", "Yes. Their ice is getting smaller.", "そう。こおりが ちいさく なって いるの。"],
      ["Yes. They need ice.", "うん。こおりが ひつようなんだ。", "Right. The ice is getting smaller.", "そのとおり。こおりが ちいさく なって いるの。"],
    ]),
    T("We need clean seas. What can we do?", "きれいな うみが ひつようね。わたしたちに なにが できる？", [
      ["We can pick up trash.", "ゴミを ひろえるよ。", "Great idea! Let's do it!", "いい かんがえ！ やろう！"],
      ["We can use our own bags.", "じぶんの ふくろを つかえるよ。", "Yes! No plastic bags!", "そう！ ビニールぶくろは つかわない！"],
    ]),
    T("Let's make our own poster! What animal is in danger?", "わたしたちの ポスターを つくろう！ どの いきものが あぶない？", [
      ["Sea turtles are in danger.", "ウミガメが あぶないよ。", "OK! I'll draw a big turtle!", "わかった！ おおきな カメを かくね！"],
      ["Elephants are in danger, too.", "ゾウも あぶないよ。", "Yes! Let's draw an elephant!", "そう！ ゾウを かこう！"],
      ["Tigers are in danger.", "トラが あぶないよ。", "Yes! I'll draw a tiger!", "そう！ トラを かくね！"],
    ]),
  ], ["Let's help the animals together!", "いっしょに いきものを たすけようね！"]),

  L(275, "kiko", [
    T("Quiz time! They live in the sea. They can jump. What animal is it?", "クイズの じかん！ うみに すんでいるよ。ジャンプが できるよ。なんの どうぶつ？", [
      ["It's a dolphin! They eat fish.", "イルカだ！ さかなを たべるよ。", "That's right! One point!", "あたり！ 1てん！"],
      ["Is it a crab?", "カニ かな？", "Good try! It's a dolphin!", "おしい！ イルカだよ！"],
    ]),
    T("Next one! They have eight legs. They live in the sea. Guess!", "つぎ！ あしが 8ぽん。うみに すんでいるよ。あててね！", [
      ["It's an octopus! They eat crabs.", "タコだ！ カニを たべるよ。", "That's right! Two points!", "あたり！ 2てん！"],
      ["Is it a squid?", "イカ かな？", "Good try! Squid have ten legs. It's an octopus!", "おしい！ イカは 10ぽん。これは タコだよ！"],
    ]),
    T("Your turn! Give me a quiz!", "きみの ばん！ クイズを だして！", [
      ["They live in the sea. They eat jellyfish.", "うみに すんでいるよ。クラゲを たべるよ。", "I know! It's a sea turtle!", "わかった！ ウミガメだ！"],
      ["They live in China. They eat bamboo.", "ちゅうごくに すんでいるよ。ささを たべるよ。", "Easy! It's a panda!", "かんたん！ パンダだ！"],
    ]),
    T("My turn again! They live in Australia. They hop. Guess!", "また わたしの ばん！ オーストラリアに すんでいるよ。ぴょんぴょん はねるよ。あててね！", [
      ["It's a kangaroo! They eat grass.", "カンガルーだ！ くさを たべるよ。", "That's right! Three points!", "あたり！ 3てん！"],
      ["Is it a koala?", "コアラ かな？", "Good try! Koalas don't hop. It's a kangaroo!", "おしい！ コアラは はねないよ。カンガルーだよ！"],
    ]),
    T("One more from you!", "もう ひとつ だして！", [
      ["They live in cold places. They eat fish.", "さむい ところに すんでいるよ。さかなを たべるよ。", "I know! It's a penguin!", "わかった！ ペンギンだ！"],
      ["They eat leaves. They have long necks.", "はっぱを たべるよ。くびが ながいよ。", "Easy! It's a giraffe!", "かんたん！ キリンだ！"],
    ]),
  ], ["That was a fun quiz! You know so many animals!", "たのしい クイズだったね！ どうぶつを たくさん しってるね！"]),

  L(276, "kiko", [
    T("Welcome to the market! I have a banana. Where is this banana from?", "いちばへ ようこそ！ バナナが あるよ。この バナナは どこから きたの？", [
      ["It's from the Philippines.", "フィリピンから だよ。", "Yes! It came by ship!", "そう！ ふねで きたんだよ！"],
      ["It's from Ecuador.", "エクアドルから だよ。", "Wow! That's far away!", "わあ！ とおいね！"],
    ]),
    T("Look at this chocolate! Now you ask me!", "この チョコレートを みて！ こんどは きみが きいてみて！", [
      ["Where is this chocolate from?", "この チョコレートは どこから きたの？", "It's from Ghana! Ghana is in Africa.", "ガーナから だよ！ ガーナは アフリカに あるの。"],
      ["Is this chocolate from Ghana?", "この チョコレートは ガーナから？", "Yes! You know a lot!", "そう！ よく しってるね！"],
    ]),
    T("Here's a kiwi! Where is it from? Guess!", "キウイが あるよ！ どこから きたと おもう？ あててね！", [
      ["It's from New Zealand.", "ニュージーランドから だよ。", "That's right! New Zealand has lots of kiwis!", "あたり！ ニュージーランドには キウイが いっぱい！"],
      ["It's from Australia?", "オーストラリアから？", "Almost! It's from New Zealand. It's near Australia!", "おしい！ ニュージーランドから だよ。オーストラリアの ちかくなの！"],
    ]),
    T("Let's find the countries on the map! Where is Ghana?", "ちずで くにを さがそう！ ガーナは どこ？", [
      ["It's in Africa.", "アフリカに あるよ。", "Yes! It's far from Japan.", "そう！ にほんから とおいね。"],
      ["It's here!", "ここだよ！", "Good! You found it!", "いいね！ みつけたね！"],
    ]),
    T("Let's buy some food! What do you want?", "たべものを かおう！ なにが ほしい？", [
      ["I want this mango. Where is it from?", "この マンゴーが ほしい。どこから きたの？", "It's from Mexico! It's so sweet!", "メキシコから だよ！ とても あまいの！"],
      ["I want these cherries. Where are they from?", "この さくらんぼが ほしい。どこから きたの？", "They're from America!", "アメリカから だよ！"],
      ["I want 〇〇.", "〇〇 が ほしい。", "Good choice!", "いいね！"],
    ]),
  ], ["Our food comes from far away!", "たべものは とおくから くるんだね！"]),

  L(277, "haru", [
    T("Look! This milk is from Hokkaido. It's my favorite! Do you like milk?", "みて！ この ぎゅうにゅうは ほっかいどうから。ぼくの だいすきな もの！ きみは ぎゅうにゅう すき？", [
      ["Yes, I do! I drink it every day.", "うん、すき！ まいにち のむよ。", "Me too! It makes us strong!", "ぼくも！ からだが じょうぶに なるね！"],
      ["No, I don't. I like juice.", "ううん。ジュースが すき。", "Juice is yummy, too!", "ジュースも おいしいよね！"],
    ]),
    T("Look at these apples! They're huge! Now you ask me!", "この りんごを みて！ すごく おおきい！ こんどは きみが きいてみて！", [
      ["Where is this apple from?", "この りんごは どこから きたの？", "It's from Aomori! Aomori has lots of apples.", "あおもりから だよ！ あおもりには りんごが いっぱい。"],
      ["Is this apple from Aomori?", "この りんごは あおもりから？", "Yes! You know a lot!", "そう！ よく しってるね！"],
    ]),
    T("Here's an orange. Where is this orange from?", "みかんが あるよ。この みかんは どこから きたの？", [
      ["It's from Ehime.", "えひめから だよ。", "Yes! Many oranges grow there.", "そう！ みかんが たくさん そだつんだ。"],
      ["It's from Wakayama.", "わかやまから だよ。", "Yes! Wakayama has many oranges, too!", "そう！ わかやまにも みかんが いっぱい！"],
    ]),
    T("Here's some green tea. Guess the place!", "おちゃが あるよ。どこから きたか あててね！", [
      ["This tea is from Shizuoka!", "この おちゃは しずおかから！", "That's right! Shizuoka has lots of tea fields.", "あたり！ しずおかには ちゃばたけが いっぱい。"],
      ["This tea is from Kyoto!", "この おちゃは きょうとから！", "Good guess! This one is from Shizuoka.", "いい よそう！ これは しずおかから だよ。"],
    ]),
    T("What food do you like?", "どんな たべものが すき？", [
      ["I like rice. This rice is from Niigata.", "ごはんが すき。この おこめは にいがたから。", "Yes! Niigata rice is so good!", "そう！ にいがたの おこめ、おいしいよね！"],
      ["I like melons. This melon is from Hokkaido.", "メロンが すき。この メロンは ほっかいどうから。", "Yum! Hokkaido melons are sweet!", "おいしそう！ ほっかいどうの メロンは あまいね！"],
      ["I like 〇〇.", "〇〇 が すき。", "Oh, nice!", "いいね！"],
    ]),
  ], ["Our Japan food map looks yummy!", "にほんの たべものマップ、おいしそう！"]),

  L(278, "riko", [
    T("Today's lunch is curry and rice! Now you ask me!", "きょうの きゅうしょくは カレーライス！ こんどは きみが きいてみて！", [
      ["What's in the curry?", "カレーには なにが はいってる？", "Carrots, onions and potatoes!", "にんじん、たまねぎ、じゃがいも！"],
      ["What's in the salad?", "サラダには なにが はいってる？", "Cabbage and corn!", "キャベツと コーン！"],
    ]),
    T("Look at the menu! Is the rice from Niigata or Akita?", "こんだてひょうを みて！ おこめは にいがたから？ あきたから？", [
      ["The rice is from Niigata.", "おこめは にいがたから。", "Right! Niigata rice is so good!", "そのとおり！ にいがたの おこめ、おいしいね！"],
      ["It's from Niigata! It's on the menu.", "にいがたから だよ！ こんだてひょうに かいてあるよ。", "Great job! You found it!", "よく みつけたね！"],
    ]),
    T("And look at dessert! It's fruit jelly. Now you ask me!", "デザートも みて！ フルーツゼリーよ。こんどは きみが きいてみて！", [
      ["What's in the jelly?", "ゼリーには なにが はいってる？", "Oranges and apples!", "みかんと りんご！"],
      ["Yum! Is it orange jelly?", "おいしそう！ みかんの ゼリー？", "Yes! The oranges are from Ehime.", "そう！ みかんは えひめから だよ。"],
    ]),
    T("Curry gives us energy! Do you like curry?", "カレーは げんきが でるね！ きみは カレー すき？", [
      ["Yes! I love curry!", "うん！ カレー だいすき！", "Me too! Yum!", "わたしも！ おいしいよね！"],
      ["Yes, but it's a little spicy.", "うん、でも ちょっと からい。", "This one is mild. Don't worry!", "これは あまくちよ。だいじょうぶ！"],
      ["No. I like rice balls.", "ううん。おにぎりが すき。", "Rice balls are yummy, too!", "おにぎりも おいしいよね！"],
    ]),
    T("What's your favorite school lunch?", "いちばん すきな きゅうしょくは？", [
      ["My favorite is fried chicken.", "いちばん すきなのは からあげ。", "Me too! It's so crunchy!", "わたしも！ サクサクよね！"],
      ["My favorite is spaghetti.", "いちばん すきなのは スパゲッティ。", "Yum! I love spaghetti!", "おいしいよね！ スパゲッティ だいすき！"],
      ["My favorite is 〇〇.", "いちばん すきなのは 〇〇。", "Oh, nice!", "いいね！"],
    ]),
  ], ["Lunch is ready! Let's eat!", "きゅうしょくの じゅんび できた！ たべよう！"]),

  L(279, "kiko", [
    T("Let's draw a food chain in the sand! Here's some grass. Who eats grass?", "すなに たべものの つながりを かこう！ くさが あるよ。くさを たべるのは だれ？", [
      ["Rabbits eat grass.", "ウサギが くさを たべるよ。", "Yes! I'll draw a rabbit.", "そう！ ウサギを かくね。"],
      ["Cows eat grass.", "ウシが くさを たべるよ。", "Yes! But let's draw a rabbit here.", "そう！ でも ここには ウサギを かこう。"],
    ]),
    T("Rabbits eat grass. Who eats rabbits?", "ウサギは くさを たべる。ウサギを たべるのは だれ？", [
      ["Foxes eat rabbits!", "キツネが ウサギを たべるよ！", "Yes! I'll draw a fox.", "そう！ キツネを かくね。"],
      ["Eagles eat rabbits!", "ワシが ウサギを たべるよ！", "Yes! Eagles fly down fast!", "そう！ ワシは すごい はやさで おりてくるの！"],
    ]),
    T("Look at our food chain! Tell me about the grass.", "わたしたちの たべものの つながりを みて！ くさの ことを おしえて。", [
      ["Grass is food for rabbits.", "くさは ウサギの たべもの。", "That's right!", "そのとおり！"],
      ["Grass is food for cows, too.", "くさは ウシの たべものでも あるよ。", "Yes! Many animals eat grass.", "そう！ たくさんの どうぶつが くさを たべるの。"],
    ]),
    T("Now the sea! Small fish eat tiny plants. Who eats small fish?", "こんどは うみ！ ちいさな さかなは ちいさな しょくぶつを たべる。ちいさな さかなを たべるのは だれ？", [
      ["Big fish eat small fish.", "おおきな さかなが ちいさな さかなを たべるよ。", "Yes! Gulp!", "そう！ パクッ！"],
      ["Penguins eat small fish.", "ペンギンが ちいさな さかなを たべるよ。", "Yes! Penguins are fast swimmers!", "そう！ ペンギンは およぐのが はやいの！"],
      ["Seals eat small fish.", "アザラシが ちいさな さかなを たべるよ。", "Yes! Seals love fish!", "そう！ アザラシは さかなが だいすき！"],
    ]),
    T("And who eats big fish?", "じゃあ、おおきな さかなを たべるのは だれ？", [
      ["Sharks eat big fish.", "サメが おおきな さかなを たべるよ。", "Yes! Sharks are at the top!", "そう！ サメは いちばん うえ！"],
      ["We eat fish, too!", "わたしたちも さかなを たべるよ！", "That's right! People are in the food chain, too!", "そのとおり！ ひとも たべものの つながりの なかに いるの！"],
    ]),
  ], ["Our food chain is so long! Nice drawing!", "たべものの つながり、ながーいね！ じょうずに かけたね！"]),

  L(280, "birimo", [
    T("I'm a school lunch detective! The beef is from Australia. Now you ask me!", "ぼくは きゅうしょく たんてい！ ぎゅうにくは オーストラリアから。こんどは きみが きいてみて！", [
      ["Where is the fish from?", "さかなは どこから きたの？", "It's from the sea near Shizuoka!", "しずおかの ちかくの うみから だよ！"],
      ["Where is the milk from?", "ぎゅうにゅうは どこから きたの？", "It's from Hokkaido! Moo!", "ほっかいどうから だよ！ モー！"],
    ]),
    T("Your turn, detective! Show me your notes. What did you find?", "きみも たんてい！ メモを みせて。なにが わかった？", [
      ["This carrot is from Chiba.", "この にんじんは ちばから。", "Wow! Great work, detective!", "わあ！ すごいね、たんていさん！"],
      ["This onion is from Hokkaido.", "この たまねぎは ほっかいどうから。", "Super detective!", "すごい たんてい！"],
    ]),
    T("Now the dessert! It's a strawberry. Ask me!", "こんどは デザート！ いちごだよ。きいてみて！", [
      ["Where is the strawberry from?", "いちごは どこから きたの？", "It's from Shizuoka! They grow many strawberries there.", "しずおかから だよ！ しずおかでは いちごが たくさん とれるんだ。"],
      ["Where is it from? Is it from Japan?", "どこから きたの？ にほんから？", "Yes! It's from Shizuoka, in Japan!", "そう！ にほんの しずおかから だよ！"],
    ]),
    T("Our lunch comes from many places! Who helps us?", "きゅうしょくは いろんな ところから くるね！ だれが たすけて くれてる？", [
      ["Farmers and fishers! Thank you!", "のうかの ひとと りょうしさん！ ありがとう！", "Yes! Thank you, farmers and fishers!", "そう！ のうかの みなさん、りょうしの みなさん、ありがとう！"],
      ["The lunch cooks! Thank you!", "きゅうしょくを つくる ひと！ ありがとう！", "Yes! They cook for us every day!", "そう！ まいにち つくって くれるね！"],
    ]),
    T("Let's practice for the presentation! Tell me about the beef or the fish!", "はっぴょうの れんしゅうを しよう！ ぎゅうにくか さかなの ことを おしえて！", [
      ["The beef is from Australia.", "ぎゅうにくは オーストラリアから。", "Nice and clear!", "はっきり いえたね！"],
      ["The fish is from the sea near Shizuoka.", "さかなは しずおかの ちかくの うみから。", "Great! Big voice!", "いいね！ おおきな こえ！"],
    ]),
  ], ["Great detective work! Our lunch is amazing!", "すばらしい たんていだったね！ きゅうしょくって すごい！"]),

  L(281, "haru", [
    T("Welcome to the world food fair! In India, people eat curry. Do you like curry?", "せかいの たべもの まつりへ ようこそ！ インドでは カレーを たべるよ。きみは カレー すき？", [
      ["Yes! I love curry!", "うん！ カレー だいすき！", "Me too! Let's try this one!", "ぼくも！ これ たべてみよう！"],
      ["Yes, but it's spicy!", "うん、でも からい！", "Ha ha! Drink some water!", "あはは！ みずを のんで！"],
      ["No. I like pasta.", "ううん。パスタが すき。", "Pasta is over there!", "パスタは あっちに あるよ！"],
    ]),
    T("Look at this pasta! Where do people eat a lot of pasta?", "この パスタを みて！ どこで パスタを たくさん たべる？", [
      ["In Italy, people eat pasta.", "イタリアでは パスタを たべるよ。", "That's right! So yummy!", "そのとおり！ とても おいしい！"],
      ["In Italy! I love pasta!", "イタリア！ パスタ だいすき！", "Me too! Let's eat!", "ぼくも！ たべよう！"],
    ]),
    T("And these are tacos! Now you tell me!", "それから これは タコス！ こんどは きみが おしえて！", [
      ["In Mexico, people eat tacos.", "メキシコでは タコスを たべるよ。", "Yes! They look yummy!", "そう！ おいしそう！"],
      ["Tacos are from Mexico!", "タコスは メキシコから！", "Right! In Mexico, people love tacos!", "そのとおり！ メキシコの ひとは タコスが だいすき！"],
    ]),
    T("What food from Japan can we show?", "にほんの どんな たべものを しょうかいできる？", [
      ["In Japan, people eat sushi.", "にほんでは すしを たべるよ。", "Yes! Sushi is famous!", "そう！ すしは ゆうめいだね！"],
      ["In Japan, people eat rice balls.", "にほんでは おにぎりを たべるよ。", "Yes! Easy to carry!", "そう！ もちはこびも かんたん！"],
      ["In Japan, people eat ramen.", "にほんでは ラーメンを たべるよ。", "Yes! Slurp, slurp!", "そう！ ズルズル！"],
    ]),
    T("Which food do you want?", "どの たべものが ほしい？", [
      ["I want tacos!", "タコスが ほしい！", "Good choice! Here you are!", "いいね！ はい、どうぞ！"],
      ["I want curry!", "カレーが ほしい！", "Good choice! It smells good!", "いいね！ いい におい！"],
      ["I want 〇〇.", "〇〇 が ほしい。", "OK! Let's get it!", "わかった！ もらいに いこう！"],
    ]),
  ], ["The food fair is so yummy! I'm full!", "せかいの たべもの まつり、おいしかった！ おなか いっぱい！"]),

  L(282, "birimo", [
    T("Guess what! In Australia, Christmas is in summer! When is Christmas in Japan?", "ねえ きいて！ オーストラリアでは クリスマスは なつなんだ！ にほんでは クリスマスは いつ？", [
      ["In Japan, Christmas is in winter.", "にほんでは クリスマスは ふゆ だよ。", "Right! Sometimes it snows!", "そのとおり！ ゆきが ふる ことも あるね！"],
      ["It's in December. It's cold!", "12がつ だよ。さむいよ！", "Yes! Cold and snowy!", "そう！ さむくて ゆきも ふるね！"],
    ]),
    T("Ms. Emma's niece Lily lives in Australia. She goes to the beach at Christmas! What do you do at Christmas?", "エマせんせいの めいっこの リリーは オーストラリアに すんでいるよ。クリスマスには ビーチに いくんだって！ きみは クリスマスに なにを する？", [
      ["I eat cake!", "ケーキを たべるよ！", "Yum! Cake is the best!", "おいしそう！ ケーキ さいこう！"],
      ["I get presents!", "プレゼントを もらうよ！", "Yay! Presents are fun!", "やった！ プレゼント、たのしいね！"],
      ["I sing songs.", "うたを うたうよ。", "Jingle bells! Nice!", "ジングルベル！ いいね！"],
    ]),
    T("It's sunny and hot there! Do you want a summer Christmas?", "そこは はれて あついんだ！ なつの クリスマス、したい？", [
      ["Yes! I want to swim at Christmas!", "うん！ クリスマスに およぎたい！", "Me too! Santa in shorts!", "ぼくも！ はんズボンの サンタさん！"],
      ["No! I like snow at Christmas.", "ううん！ クリスマスは ゆきが いい。", "Snow is pretty, too!", "ゆきも きれいだよね！"],
    ]),
    T("Lily wants to know about Japan. When is summer in Japan?", "リリーが にほんの ことを しりたいって。にほんの なつは いつ？", [
      ["In Japan, summer is in August. It's hot!", "にほんでは なつは 8がつ。あついよ！", "OK! In Australia, summer is in December!", "わかった！ オーストラリアの なつは 12がつ だよ！"],
      ["In Japan, summer is in July.", "にほんでは なつは 7がつ。", "Wow! In Australia, July is winter!", "わあ！ オーストラリアでは 7がつは ふゆ なんだ！"],
    ]),
    T("Let's send Lily a message! What do you want to say?", "リリーに メッセージを おくろう！ なんて いいたい？", [
      ["Merry Christmas, Lily!", "メリークリスマス、リリー！", "She will love it!", "きっと よろこぶよ！"],
      ["In Japan, it snows in winter!", "にほんでは ふゆに ゆきが ふるよ！", "Good one! She wants to see snow!", "いいね！ リリーは ゆきを みたいって！"],
    ]),
  ], ["Lily will love your message!", "リリー、きっと よろこぶよ！"]),

  L(283, "kiko", [
    T("Visitors are coming to the port! In Japan, people bow. Can you bow?", "みなとに おきゃくさんが くるよ！ にほんでは おじぎを するね。おじぎ できる？", [
      ["Yes! Like this!", "うん！ こう だよ！", "Nice bow!", "すてきな おじぎ！"],
      ["Sure! I can bow.", "もちろん！ おじぎ できるよ。", "Great! Slow and nice!", "いいね！ ゆっくりで すてき！"],
    ]),
    T("Visitors from America are here! How do people say hello in America?", "アメリカから おきゃくさんが きたよ！ アメリカでは どうやって あいさつする？", [
      ["In America, people shake hands.", "アメリカでは あくしゅを するよ。", "Let's try! Shake, shake!", "やってみよう！ ぎゅっ ぎゅっ！"],
      ["In America, people wave and say hi.", "アメリカでは てを ふって ハイって いうよ。", "Hi! Let's wave!", "ハイ！ てを ふろう！"],
    ]),
    T("Now visitors from France! Do you know the French greeting?", "こんどは フランスからの おきゃくさん！ フランスの あいさつ、しってる？", [
      ["Yes! In France, people kiss on the cheek.", "うん！ フランスでは ほっぺに キスを するよ。", "Right! I'm shy!", "そのとおり！ はずかしい！"],
      ["No. What is it?", "ううん。なに？", "In France, people kiss on the cheek! I'm shy!", "フランスでは ほっぺに キスを するの！ はずかしい！"],
    ]),
    T("Look! A visitor from Thailand! In Thailand, people put their hands together. Let's try!", "みて！ タイからの おきゃくさん！ タイでは てを あわせるの。やってみよう！", [
      ["OK! Like this?", "うん！ こう？", "Yes! Very nice!", "そう！ とても じょうず！"],
      ["Hands together! In Thailand, people do this.", "てを あわせる！ タイでは こう するんだね。", "That's right! You learn fast!", "そのとおり！ おぼえるのが はやいね！"],
    ]),
    T("What greeting do you like?", "どの あいさつが すき？", [
      ["I like bowing. In Japan, people bow.", "おじぎが すき。にほんでは おじぎを するよ。", "Me too! It's polite!", "わたしも！ ていねいだよね！"],
      ["I like shaking hands.", "あくしゅが すき。", "Me too! Let's shake hands!", "わたしも！ あくしゅしよう！"],
      ["I like waving!", "てを ふるのが すき！", "Me too! Hi, hi!", "わたしも！ ハイ、ハイ！"],
    ]),
  ], ["Now we can say hello to the world!", "これで せかいの ひとに あいさつ できるね！"]),

  L(284, "riko", [
    T("Look at this photo of Venice! The streets are rivers! How do people go places?", "ベネチアの しゃしんを みて！ みちが かわなの！ ひとは どうやって いどうする？", [
      ["In Venice, people go by boat.", "ベネチアでは ボートで いくよ。", "That's right! Boats are like buses there!", "そのとおり！ そこでは ボートが バスみたいなの！"],
      ["By boat! So cool!", "ボート！ かっこいい！", "Yes! I want to ride one!", "そう！ のって みたいな！"],
    ]),
    T("Next photo! These are round tents in Mongolia. Now you tell me!", "つぎの しゃしん！ これは モンゴルの まるい テント。こんどは きみが おしえて！", [
      ["In Mongolia, some people live in round tents.", "モンゴルでは まるい テントに すむ ひとも いるよ。", "Yes! They can move the tents!", "そう！ テントを うごかせるの！"],
      ["In Mongolia, people ride horses.", "モンゴルでは うまに のるよ。", "Yes! Kids can ride horses, too!", "そう！ こどもも うまに のれるの！"],
    ]),
    T("Look at these red houses! They're in Norway. Do you like them?", "この あかい いえを みて！ ノルウェーに あるの。すき？", [
      ["Yes! In Norway, many houses are red.", "うん！ ノルウェーでは あかい いえが たくさん あるね。", "Yes! So cute!", "そう！ かわいいね！"],
      ["Yes! They're so pretty!", "うん！ とても きれい！", "I love them, too!", "わたしも だいすき！"],
      ["No. I like blue houses.", "ううん。あおい いえが すき。", "Blue is nice, too!", "あおも すてきね！"],
    ]),
    T("What about Japan? Tell me about homes in Japan!", "にほんは どう？ にほんの いえの ことを おしえて！", [
      ["In Japan, people take off their shoes.", "にほんでは くつを ぬぐよ。", "Yes! No shoes in the house!", "そう！ いえの なかでは くつを はかないね！"],
      ["In Japan, people sit on the floor.", "にほんでは ゆかに すわるよ。", "Yes! On soft tatami mats!", "そう！ やわらかい たたみの うえにね！"],
    ]),
    T("Which home do you like?", "どの いえが すき？", [
      ["I like the round tents!", "まるい テントが すき！", "Me too! Like camping!", "わたしも！ キャンプみたい！"],
      ["I like the boat town!", "ボートの まちが すき！", "Me too! Boats everywhere!", "わたしも！ どこでも ボート！"],
      ["I like the red houses.", "あかい いえが すき。", "They're so cute!", "とても かわいいよね！"],
    ]),
  ], ["Homes around the world are so fun!", "せかいの いえって おもしろいね！"]),

  L(285, "haru", [
    T("Let's talk about kids around the world! In Japan, children clean the classroom. Do you clean your classroom?", "せかいの こどもの はなしを しよう！ にほんでは こどもが きょうしつを そうじするね。きみも そうじする？", [
      ["Yes! I clean every day.", "うん！ まいにち そうじするよ。", "Me too! It's fun with friends!", "ぼくも！ ともだちと やると たのしいね！"],
      ["Yes! I sweep the floor.", "うん！ ゆかを はくよ。", "Cool! I wipe the desks!", "いいね！ ぼくは つくえを ふくよ！"],
    ]),
    T("Look at this card. It says Finland and seven. Now you tell me!", "この カードを みて。フィンランドと 7って かいて あるよ。こんどは きみが おしえて！", [
      ["In Finland, children start school at seven.", "フィンランドでは こどもは 7さいで がっこうに はいるよ。", "Yes! In Japan, we start at six.", "そう！ にほんでは 6さいだね。"],
      ["Seven! In Finland, children start school late.", "7さい！ フィンランドでは がっこうが おそく はじまるんだ。", "Yes! One year later than Japan!", "そう！ にほんより 1ねん おそいね！"],
    ]),
    T("Here's a picture from Australia. The kids have big hats! Why?", "オーストラリアの しゃしんだよ。こどもたちが おおきな ぼうしを かぶってる！ どうして？", [
      ["Because the sun is strong.", "ひざしが つよいから。", "Yes! The sun is very strong there.", "そう！ そこは ひざしが とても つよいんだ。"],
      ["It's very sunny there.", "そこは とても はれて いるから。", "Right! Hats keep them safe.", "そのとおり！ ぼうしで まもるんだね。"],
    ]),
    T("Now make a card about Australia!", "こんどは オーストラリアの カードを つくって！", [
      ["In Australia, children wear hats at school.", "オーストラリアでは こどもは がっこうで ぼうしを かぶるよ。", "Great card!", "すてきな カード！"],
      ["In Australia, children wear big hats outside.", "オーストラリアでは こどもは そとで おおきな ぼうしを かぶるよ。", "Nice! I'll draw a hat!", "いいね！ ぼうしを かくね！"],
    ]),
    T("What do children in Japan do at lunchtime?", "にほんの こどもは きゅうしょくの じかんに なにを する？", [
      ["In Japan, children serve lunch.", "にほんでは こどもが きゅうしょくを くばるよ。", "Yes! I wear a white hat!", "そう！ ぼくは しろい ぼうしを かぶるよ！"],
      ["In Japan, children eat lunch in the classroom.", "にほんでは こどもは きょうしつで きゅうしょくを たべるよ。", "Yes! With all our friends!", "そう！ みんなと いっしょに！"],
    ]),
  ], ["Kids around the world are different. But we all love to play!", "せかいの こどもは みんな ちがう。でも みんな あそぶのが だいすき！"]),

  L(286, "riko", [
    T("Welcome to the island library! I recommend this book. It's exciting!", "しまの としょかんへ ようこそ！ この ほんが おすすめ。わくわくするの！", [
      ["What's it about?", "なんの おはなし？", "It's about a little turtle. It travels the world!", "ちいさな カメの おはなし。せかいを たびするの！"],
      ["Can I read it?", "よんでも いい？", "Sure! Here you are.", "もちろん！ はい、どうぞ。"],
    ]),
    T("Now you! What do you recommend?", "こんどは きみ！ なにが おすすめ？", [
      ["I recommend this picture book. It's beautiful.", "この えほんが おすすめ。きれいなんだ。", "Wow, I want to see it!", "わあ、みて みたい！"],
      ["I recommend this comic book. It's funny.", "この まんがが おすすめ。おもしろいよ。", "Ha ha! I like funny books!", "あはは！ おもしろい ほん すき！"],
      ["I recommend 〇〇.", "〇〇 が おすすめ。", "I'll read it!", "よんで みるね！"],
    ]),
    T("What's your book about?", "きみの ほんは なんの おはなし？", [
      ["It's about a dog.", "いぬの おはなし。", "I love dog stories!", "いぬの おはなし だいすき！"],
      ["It's about space!", "うちゅうの おはなし！", "Wow! Stars and rockets!", "わあ！ ほしと ロケット！"],
      ["It's about a princess.", "おひめさまの おはなし。", "How nice!", "すてきね！"],
    ]),
    T("Is it long or short?", "ながい ほん？ みじかい ほん？", [
      ["It's short. It's easy to read.", "みじかいよ。よみやすいよ。", "Good! I can read it today!", "いいね！ きょう よめるね！"],
      ["It's long, but it's fun!", "ながいけど、たのしいよ！", "OK! I'll read a little every day!", "わかった！ まいにち すこしずつ よむね！"],
    ]),
    T("I have one more book. Ask me!", "もう 1さつ あるの。きいてみて！", [
      ["What do you recommend?", "なにが おすすめ？", "I recommend this dinosaur book! It's so cool!", "この きょうりゅうの ほんが おすすめ！ すごく かっこいいの！"],
      ["Is it funny?", "おもしろい？", "Yes! It's very funny!", "うん！ とっても おもしろいよ！"],
    ]),
  ], ["Let's read together!", "いっしょに よもうね！"]),

  L(287, "kiko", [
    T("Let's make a cafe menu! I recommend apple pie. It's sweet. What do you recommend?", "カフェの メニューを つくろう！ アップルパイが おすすめ。あまいよ。きみの おすすめは？", [
      ["I recommend this ramen. It's delicious.", "この ラーメンが おすすめ。とても おいしいよ。", "Yum! Let's put it on the menu!", "おいしそう！ メニューに いれよう！"],
      ["I recommend curry. It's a little spicy.", "カレーが おすすめ。ちょっと からいよ。", "Nice! Spicy curry!", "いいね！ ピリッと カレー！"],
      ["I recommend 〇〇.", "〇〇 が おすすめ。", "Good idea!", "いい かんがえ！"],
    ]),
    T("Yum! What drink do you recommend?", "おいしそう！ のみものは なにが おすすめ？", [
      ["I recommend orange juice. It's fresh!", "オレンジジュースが おすすめ。しんせんだよ！", "Yes! Fresh and sweet!", "そう！ しんせんで あまい！"],
      ["I recommend hot cocoa. It's warm.", "ホットココアが おすすめ。あたたかいよ。", "Yes! Good for winter!", "そう！ ふゆに ぴったり！"],
      ["I recommend green tea.", "おちゃが おすすめ。", "Nice! It's good with sweets!", "いいね！ おかしに あうよね！"],
    ]),
    T("What dessert do you like?", "どんな デザートが すき？", [
      ["I like ice cream.", "アイスクリームが すき。", "Me too! Cold and sweet!", "わたしも！ つめたくて あまい！"],
      ["I like pancakes!", "パンケーキが すき！", "Yum! With honey!", "おいしそう！ はちみつを かけて！"],
      ["I like 〇〇.", "〇〇 が すき。", "Oh, nice!", "いいね！"],
    ]),
    T("Let's put it on the menu! Is it sweet?", "メニューに いれよう！ それは あまい？", [
      ["Yes! It's very sweet.", "うん！ とても あまいよ。", "Kids will love it!", "こどもたちが よろこぶね！"],
      ["Yes! It's sweet and soft.", "うん！ あまくて やわらかいよ。", "Yum! I want some now!", "おいしそう！ いま たべたい！"],
    ]),
    T("Now I'm a customer! What do you recommend?", "こんどは わたしが おきゃくさん！ なにが おすすめ？", [
      ["I recommend apple pie. Try it!", "アップルパイが おすすめ。たべてみて！", "OK! One apple pie, please!", "じゃあ、アップルパイを ひとつ ください！"],
      ["I recommend the ramen. It's delicious!", "ラーメンが おすすめ。とても おいしいよ！", "OK! One ramen, please!", "じゃあ、ラーメンを ひとつ ください！"],
    ]),
  ], ["Our cafe menu is ready! Let's open the cafe!", "カフェの メニュー、できあがり！ おみせを ひらこう！"]),

  L(288, "kiko", [
    T("Let's make a town guide for visitors! What place do you recommend?", "おきゃくさんむけの まちの ガイドを つくろう！ どの ばしょが おすすめ？", [
      ["I recommend the library. You can read many books.", "としょかんが おすすめ。ほんが たくさん よめるよ。", "Nice! It's quiet and fun!", "いいね！ しずかで たのしい！"],
      ["I recommend the beach. You can swim.", "うみが おすすめ。およげるよ。", "Yes! The sea is beautiful!", "そう！ うみが きれい！"],
      ["I recommend the zoo. You can see lions.", "どうぶつえんが おすすめ。ライオンが みられるよ。", "Roar! Great idea!", "ガオー！ いい かんがえ！"],
    ]),
    T("I recommend the park. What can visitors do there?", "わたしは こうえんが おすすめ。おきゃくさんは そこで なにが できる？", [
      ["You can see many flowers.", "おはなが たくさん みられるよ。", "Yes! It's beautiful in spring!", "そう！ はるは とても きれい！"],
      ["You can play soccer.", "サッカーが できるよ。", "Yes! The field is big!", "そう！ はらっぱが ひろいの！"],
      ["You can have a picnic.", "ピクニックが できるよ。", "Yummy! Good idea!", "おいしそう！ いい かんがえ！"],
    ]),
    T("I have one more place. Ask me!", "もう ひとつ ばしょが あるの。きいてみて！", [
      ["What do you recommend?", "なにが おすすめ？", "I recommend the museum. You can see dinosaurs!", "はくぶつかんが おすすめ。きょうりゅうが みられるよ！"],
      ["Is it the museum?", "はくぶつかん？", "Yes! You can see dinosaurs there!", "そう！ そこで きょうりゅうが みられるよ！"],
    ]),
    T("What place is good in summer?", "なつは どの ばしょが いい？", [
      ["I recommend the pool. You can swim!", "プールが おすすめ。およげるよ！", "Splash! So cool!", "ザブーン！ すずしいね！"],
      ["I recommend the river. You can catch fish.", "かわが おすすめ。さかなが つれるよ。", "Fun! Let's try!", "たのしそう！ やってみよう！"],
    ]),
    T("What about food? What can visitors eat?", "たべものは どう？ おきゃくさんは なにが たべられる？", [
      ["You can eat yummy ramen.", "おいしい ラーメンが たべられるよ。", "Yum! I'll write it down!", "おいしそう！ かいて おくね！"],
      ["You can eat ice cream at the park.", "こうえんで アイスクリームが たべられるよ。", "Nice! A cold treat!", "いいね！ つめたい おやつ！"],
    ]),
  ], ["Visitors will love our town guide!", "おきゃくさん、まちの ガイドを きっと きにいるね！"]),

  L(289, "haru", [
    T("Let's talk about weekend trips! I recommend the zoo. You can see pandas! What do you recommend?", "しゅうまつの おでかけの はなしを しよう！ ぼくは どうぶつえんが おすすめ。パンダが みられるよ！ きみの おすすめは？", [
      ["I recommend the aquarium. You can see sea turtles.", "すいぞくかんが おすすめ。ウミガメが みられるよ。", "Cool! I love sea turtles!", "いいね！ ウミガメ だいすき！"],
      ["I recommend the park. You can ride bikes.", "こうえんが おすすめ。じてんしゃに のれるよ。", "Fun! Let's ride together!", "たのしそう！ いっしょに のろう！"],
      ["I recommend the mountains. You can climb.", "やまが おすすめ。のぼれるよ。", "Wow! Good exercise!", "わあ！ いい うんどうに なるね！"],
    ]),
    T("Why do you recommend it?", "どうして おすすめなの？", [
      ["It's fun for children.", "こどもに とって たのしいから。", "Great reason!", "いい りゆう！"],
      ["Because it's big and fun!", "ひろくて たのしいから！", "Sounds great!", "よさそう！"],
      ["Because it's beautiful!", "きれいだから！", "Sounds pretty!", "きれいそう！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["Why do you recommend the zoo?", "どうして どうぶつえんが おすすめなの？", "It's fun! My uncle took me there.", "たのしいから！ おじさんが つれて いって くれたんだ。"],
      ["Can you see lions there?", "そこで ライオンも みられる？", "Yes! You can see lions and giraffes!", "うん！ ライオンも キリンも みられるよ！"],
    ]),
    T("Oh no, it's rainy! What's good on a rainy day?", "あれっ、あめだ！ あめの ひは なにが いい？", [
      ["I recommend the museum. You can see dinosaurs.", "はくぶつかんが おすすめ。きょうりゅうが みられるよ。", "Good idea! Dinosaurs are cool!", "いい かんがえ！ きょうりゅう、かっこいい！"],
      ["I recommend the library. You can read books.", "としょかんが おすすめ。ほんが よめるよ。", "Nice! Quiet and cozy!", "いいね！ しずかで おちつくね！"],
      ["I recommend the movies. You can eat popcorn!", "えいがかんが おすすめ。ポップコーンが たべられるよ！", "Yum! I love popcorn!", "おいしそう！ ポップコーン だいすき！"],
    ]),
    T("And on a sunny day?", "じゃあ、はれの ひは？", [
      ["I recommend the beach. You can swim!", "うみが おすすめ。およげるよ！", "Splash! Let's go!", "ザブーン！ いこう！"],
      ["I recommend the park. You can play tag.", "こうえんが おすすめ。おにごっこが できるよ。", "Fun! I'm fast!", "たのしそう！ ぼく はやいよ！"],
    ]),
  ], ["I want to go to all of them!", "ぜんぶ いって みたいな！"]),

  L(290, "riko", [
    T("Let's make our recommendation book! I recommend sea turtles. They're cute. What do you recommend?", "おすすめ ずかんを つくろう！ わたしは ウミガメが おすすめ。かわいいの。きみの おすすめは？", [
      ["I recommend penguins. You can see them at the zoo.", "ペンギンが おすすめ。どうぶつえんで みられるよ。", "Nice! Penguins are so cute!", "いいね！ ペンギン、かわいい！"],
      ["I recommend apple pie. It's sweet.", "アップルパイが おすすめ。あまいよ。", "Yum! A food page!", "おいしそう！ たべものの ページね！"],
      ["I recommend 〇〇.", "〇〇 が おすすめ。", "Good idea!", "いい かんがえ！"],
    ]),
    T("Let's draw the cover! What color do you want?", "ひょうしを かこう！ なにいろに する？", [
      ["Blue, like the sea!", "うみみたいな あお！", "Beautiful! I love blue!", "きれい！ あお だいすき！"],
      ["Green and yellow!", "みどりと きいろ！", "So bright! Nice!", "あかるいね！ いいね！"],
    ]),
    T("Now the first page! Tell me about your favorite animal.", "さいしょの ページ！ すきな どうぶつの ことを おしえて。", [
      ["I recommend koalas. You can see them in Australia.", "コアラが おすすめ。オーストラリアで みられるよ。", "Cute! I'll draw a koala!", "かわいい！ コアラを かくね！"],
      ["I recommend pandas. They eat bamboo.", "パンダが おすすめ。ささを たべるよ。", "Nice! Munch, munch!", "いいね！ モグモグ！"],
      ["I recommend owls. You can see them at night.", "フクロウが おすすめ。よるに みられるよ。", "Hoot, hoot! Cool!", "ホー ホー！ かっこいい！"],
    ]),
    T("Next page! What food do you recommend?", "つぎの ページ！ どんな たべものが おすすめ？", [
      ["I recommend curry. It's spicy and yummy.", "カレーが おすすめ。からくて おいしいよ。", "Yum! I'll write that!", "おいしそう！ かいて おくね！"],
      ["I recommend cookies. You can make them at home.", "クッキーが おすすめ。いえで つくれるよ。", "Fun! Let's bake some!", "たのしそう！ やいて みよう！"],
    ]),
    T("Our book is done! What do we say to everyone?", "ずかんが できたね！ みんなに なんて いう？", [
      ["Please read our book!", "わたしたちの ずかんを よんでね！", "Yes! I hope everyone reads it!", "そう！ みんなが よんで くれると いいね！"],
      ["Our book is fun! Read it, everyone!", "たのしい ずかんだよ！ みんな よんでね！", "Yes! Read it, everyone!", "そう！ みんな、よんでね！"],
    ]),
  ], ["What a wonderful book!", "すてきな ずかんだね！"]),

  L(291, "kiko", [
    T("Look at the beach. There's a lot of trash! What can we do?", "すなはまを みて。ゴミが いっぱい！ わたしたちに なにが できる？", [
      ["We can pick up trash.", "ゴミを ひろえるよ。", "Yes! Here's a bag!", "そう！ ふくろを どうぞ！"],
      ["Let's clean the beach!", "ビーチを そうじしよう！", "Good idea! Let's start!", "いい かんがえ！ はじめよう！"],
    ]),
    T("Look! A plastic straw. It's bad for sea animals. What can we use?", "みて！ プラスチックの ストロー。うみの いきものに よくないの。なにを つかえる？", [
      ["We can use paper straws.", "かみの ストローを つかえるよ。", "Yes! Paper straws are better!", "そう！ かみの ストローの ほうが いいね！"],
      ["We can drink without straws.", "ストロー なしで のめるよ。", "Good idea! Easy!", "いい かんがえ！ かんたん！"],
    ]),
    T("What about plastic bottles?", "ペットボトルは どう する？", [
      ["We can put them in the recycling bin.", "リサイクルの ゴミばこに いれられるよ。", "Yes! They can become new things!", "そう！ あたらしい ものに なれるの！"],
      ["Let's take them home!", "いえに もって かえろう！", "Good! No trash on the beach!", "いいね！ すなはまに ゴミを のこさない！"],
    ]),
    T("This bag is full! How many bottles?", "ふくろが いっぱい！ ボトルは いくつ？", [
      ["Ten bottles!", "10ぽん！", "Wow! That's a lot!", "わあ！ たくさんだね！"],
      ["Twelve bottles!", "12ほん！", "Wow! So many!", "わあ！ そんなに！"],
    ]),
    T("We did it! The beach is clean. What can we do next time?", "できたね！ すなはまが きれいに なった。つぎは なにが できる？", [
      ["Let's come again next month!", "らいげつ また こよう！", "Yes! Let's do it!", "そう！ そうしよう！"],
      ["We can tell our friends.", "ともだちに おしえられるよ。", "Great! More friends, more help!", "いいね！ なかまが ふえるね！"],
    ]),
  ], ["Thank you for helping the sea!", "うみを たすけて くれて ありがとう！"]),

  L(292, "haru", [
    T("Oops! I left the water on. What can I do?", "あっ！ みずを だしっぱなしに しちゃった。どう すれば いい？", [
      ["Turn off the water!", "みずを とめて！", "Oh! Thanks!", "あっ！ ありがとう！"],
      ["Don't leave the water on!", "だしっぱなしに しないで！", "Sorry! I'll turn it off!", "ごめん！ とめるね！"],
    ]),
    T("We brush our teeth every day. How can we save water?", "ぼくたちは まいにち はを みがくね。どうやって みずを たいせつに できる？", [
      ["We can turn off the water.", "みずを とめられるよ。", "Yes! Turn it off when you brush!", "そう！ みがく ときは とめよう！"],
      ["We can use a cup.", "コップを つかえるよ。", "Good idea! Just one cup!", "いい かんがえ！ コップ 1ぱい だけ！"],
    ]),
    T("What about showers?", "シャワーは どう？", [
      ["We can take short showers.", "シャワーを みじかく できるよ。", "Yes! Quick, quick!", "そう！ はやく、はやく！"],
      ["Let's be fast in the shower!", "シャワーは はやく しよう！", "OK! Five minutes!", "うん！ 5ふん！"],
    ]),
    T("Water is important for all living things. Let's make a poster! What can we write?", "みずは すべての いきものに だいじ。ポスターを つくろう！ なんて かく？", [
      ["Let's save water!", "みずを たいせつに しよう！", "Great words! I'll write it big!", "いい ことば！ おおきく かくね！"],
      ["Turn it off! Save water!", "とめよう！ みずを たいせつに！", "Short and strong! Nice!", "みじかくて つよい！ いいね！"],
    ]),
    T("What can you do at home?", "いえでは なにが できる？", [
      ["I can turn off the water.", "みずを とめられるよ。", "Great! Every drop helps!", "いいね！ ひとしずくでも たすけに なるよ！"],
      ["I can tell my family.", "かぞくに おしえられるよ。", "Nice! Your family can help, too!", "いいね！ かぞくも てつだって くれるね！"],
      ["I can 〇〇.", "〇〇 が できるよ。", "Wow, great!", "わあ、すごい！"],
    ]),
  ], ["Let's save water every day!", "まいにち みずを たいせつに しようね！"]),

  L(293, "haru", [
    T("Welcome to the recycling center! Reduce, reuse, recycle! What can we do?", "リサイクルセンターへ ようこそ！ へらす、もう いちど つかう、リサイクル！ ぼくたちに なにが できる？", [
      ["We can use our own bags.", "じぶんの ふくろを つかえるよ。", "Yes! Reusable bags are great!", "そう！ エコバッグ、いいね！"],
      ["Let's recycle cans and bottles.", "かんや びんを リサイクルしよう。", "Yes! They can become new things!", "そう！ あたらしい ものに なれるよ！"],
    ]),
    T("Look at this can. Where does it go?", "この かんを みて。どこに いれる？", [
      ["It goes in the blue box.", "あおい はこに いれるよ。", "That's right!", "そのとおり！"],
      ["Put it here!", "ここに いれて！", "OK! Drop it in!", "わかった！ ポンと いれよう！"],
    ]),
    T("How can we reuse paper?", "かみを どうやって また つかえる？", [
      ["We can draw on the back.", "うらに えを かけるよ。", "Yes! I do it, too!", "そう！ ぼくも やってるよ！"],
      ["We can make paper planes!", "かみひこうきが つくれるよ！", "Fun! Let's fly them!", "たのしい！ とばそう！"],
    ]),
    T("Look at this old box. What can we make?", "この ふるい はこを みて。なにが つくれる？", [
      ["We can make a robot!", "ロボットが つくれるよ！", "Cool! Beep, beep!", "かっこいい！ ピピッ！"],
      ["We can make a house for Birimo!", "ビリモの いえが つくれるよ！", "Ha ha! Birimo will love it!", "あはは！ ビリモ、よろこぶね！"],
    ]),
    T("I have a reusable bag. Do you have one?", "ぼくは エコバッグを もってるよ。きみは もってる？", [
      ["Yes! I use it for shopping.", "うん！ かいものに つかうよ。", "Great! Me too!", "いいね！ ぼくも！"],
      ["No. Let's make one!", "ううん。つくろう！", "Good idea! We can use an old shirt!", "いい かんがえ！ ふるい シャツで つくれるよ！"],
    ]),
  ], ["Reduce, reuse, recycle! We can do it!", "へらす、もう いちど つかう、リサイクル！ ぼくたちなら できる！"]),

  L(294, "riko", [
    T("Nobody is in this room. But the lights are on!", "この へやには だれも いない。でも でんきが ついてる！", [
      ["Let's turn off the lights!", "でんきを けそう！", "Yes! Click!", "そう！ パチッ！"],
      ["We can turn off the TV, too.", "テレビも けせるよ。", "Good catch! Let's turn it off!", "よく きづいたね！ けそう！"],
    ]),
    T("Cars use a lot of energy. How can we go to the park?", "くるまは エネルギーを たくさん つかうの。どうやって こうえんに いく？", [
      ["We can walk.", "あるいて いけるよ。", "Yes! Walking is good for us!", "そう！ あるくのは からだに いいね！"],
      ["We can ride a bike.", "じてんしゃで いけるよ。", "Yes! Bikes are fast and fun!", "そう！ じてんしゃは はやくて たのしい！"],
    ]),
    T("It's cold in winter! How can we stay warm and save energy?", "ふゆは さむいね！ エネルギーを たいせつに して あたたかく するには？", [
      ["We can wear a sweater.", "セーターを きられるよ。", "Yes! Warm and cozy!", "そう！ あたたかくて ほっこり！"],
      ["Let's wear warm socks!", "あたたかい くつしたを はこう！", "Good idea! My feet are cold!", "いい かんがえ！ あしが つめたいの！"],
    ]),
    T("What about summer? It's so hot!", "なつは どう？ とても あつい！", [
      ["We can use a fan.", "せんぷうきを つかえるよ。", "Yes! It uses less energy!", "そう！ エネルギーが すくなくて すむね！"],
      ["Let's wear a hat and drink water!", "ぼうしを かぶって みずを のもう！", "Yes! Stay cool!", "そう！ すずしく しよう！"],
    ]),
    T("Small things can help the earth! What can you do today?", "ちいさな ことでも ちきゅうを たすけられる！ きょう なにが できる？", [
      ["I can turn off the lights.", "でんきを けせるよ。", "Great! Every light counts!", "いいね！ ひとつでも だいじ！"],
      ["I can walk to school.", "がっこうまで あるけるよ。", "Nice! Good for you and the earth!", "いいね！ きみにも ちきゅうにも いいね！"],
      ["I can 〇〇.", "〇〇 が できるよ。", "Wow, great!", "わあ、すごい！"],
    ]),
  ], ["Let's save energy together!", "いっしょに エネルギーを たいせつに しよう！"]),

  L(295, "kiko", [
    T("Welcome to our idea meeting! How can we save the earth?", "アイデア かいぎへ ようこそ！ どうやって ちきゅうを まもれる？", [
      ["Let's use our own bottles.", "じぶんの すいとうを つかおう。", "Yes! No more plastic bottles!", "うん！ もう ペットボトルは いらないね！"],
      ["We can save energy.", "エネルギーを たいせつに できるよ。", "Yes! Let's turn off the lights!", "そう！ でんきを けそう！"],
    ]),
    T("I have an idea, too. We can clean the beach every month!", "わたしにも アイデアが あるよ。まいつき すなはまを そうじ できる！", [
      ["That's a good idea!", "それは いい アイデア！", "Thank you!", "ありがとう！"],
      ["Let's do it together!", "いっしょに やろう！", "Yes! Together is more fun!", "そう！ いっしょなら もっと たのしい！"],
    ]),
    T("What can we do at school?", "がっこうでは なにが できる？", [
      ["We can turn off the lights.", "でんきを けせるよ。", "Yes! In empty rooms!", "そう！ だれも いない へやでね！"],
      ["We can recycle paper.", "かみを リサイクル できるよ。", "Yes! Paper can be new paper!", "そう！ かみは また かみに なるの！"],
      ["Let's grow flowers!", "おはなを そだてよう！", "Pretty! Bees will come!", "きれい！ ハチも くるね！"],
    ]),
    T("And at home?", "じゃあ、いえでは？", [
      ["We can save water.", "みずを たいせつに できるよ。", "Yes! Turn off the water!", "そう！ みずを とめよう！"],
      ["We can eat all our food.", "ごはんを のこさず たべられるよ。", "Yes! No food in the trash!", "そう！ たべものを すてない！"],
    ]),
    T("Let's pick our best idea! Which one do you like?", "いちばんの アイデアを えらぼう！ どれが すき？", [
      ["I like the beach idea!", "すなはまの アイデアが すき！", "Me too! See you at the beach!", "わたしも！ すなはまで あおうね！"],
      ["I like the bottle idea!", "すいとうの アイデアが すき！", "Me too! It's easy to do!", "わたしも！ かんたんに できるね！"],
      ["I like all the ideas!", "ぜんぶの アイデアが すき！", "Me too! Let's try them all!", "わたしも！ ぜんぶ やって みよう！"],
    ]),
  ], ["Great meeting! We can save the earth together!", "すてきな かいぎ！ いっしょに ちきゅうを まもろうね！"]),

  L(296, "riko", [
    T("Let's write a speech! First, the problem. What animal is in danger?", "スピーチを かこう！ まずは もんだい。どの いきものが あぶない？", [
      ["Sea turtles are in danger.", "ウミガメが あぶないよ。", "Yes. Let's write that first.", "そうね。それを さいしょに かこう。"],
      ["Whales are in danger.", "クジラが あぶないよ。", "Yes. Let's write that first.", "そうね。それを さいしょに かこう。"],
    ]),
    T("Why are they in danger?", "どうして あぶないの？", [
      ["Because of trash in the sea.", "うみの ゴミの せいだよ。", "Oh no. That's sad.", "たいへん。かなしいね。"],
      ["Because their homes are getting dirty.", "すみかが よごれて いるから。", "Yes. We need to help.", "そうね。たすけなきゃ。"],
    ]),
    T("Next, what can we do?", "つぎは、わたしたちに なにが できる？", [
      ["We can use our own bags.", "じぶんの ふくろを つかえるよ。", "Good! Easy for everyone!", "いいね！ だれでも できる！"],
      ["We can pick up trash.", "ゴミを ひろえるよ。", "Good! Let's write it!", "いいね！ かこう！"],
    ]),
    T("Last, ask everyone to help!", "さいごに、みんなに たすけてって よびかけて！", [
      ["Let's save the sea animals!", "うみの いきものを まもろう！", "Strong words! Nice!", "つよい ことば！ いいね！"],
      ["Let's help the animals together!", "いっしょに いきものを たすけよう！", "Yes! Everyone can help!", "そう！ みんなで たすけられる！"],
    ]),
    T("Now say your speech! Ready?", "こんどは スピーチを いって みて！ いい？", [
      ["Sea turtles are in danger. We can use our own bags.", "ウミガメが あぶない。じぶんの ふくろを つかえるよ。", "Wonderful speech!", "すばらしい スピーチ！"],
      ["We can pick up trash. Let's save the animals!", "ゴミを ひろえる。いきものを まもろう！", "Great! Clear and strong!", "いいね！ はっきりで つよい！"],
    ]),
  ], ["Your speech is great! Let's show everyone!", "すてきな スピーチ！ みんなに きいて もらおう！"]),

  L(297, "haru", [
    T("Welcome to the Earth Quiz Show! Question one. Where do sea turtles live?", "ちきゅう クイズショーへ ようこそ！ だい1もん。ウミガメは どこに すんでいる？", [
      ["They live in warm seas.", "あたたかい うみに すんでいるよ。", "Correct! One point!", "せいかい！ 1てん！"],
      ["In the sea!", "うみ！", "That's right! One point!", "そのとおり！ 1てん！"],
    ]),
    T("Question two. Where is this chocolate from? Ghana or Canada?", "だい2もん。この チョコレートは どこから？ ガーナ？ カナダ？", [
      ["It's from Ghana!", "ガーナから！", "Correct! Two points!", "せいかい！ 2てん！"],
      ["Is it Canada?", "カナダ かな？", "Good try! It's from Ghana.", "おしい！ ガーナから だよ。"],
    ]),
    T("Question three. How do people say hello in Japan?", "だい3もん。にほんでは どうやって あいさつする？", [
      ["In Japan, people bow.", "にほんでは おじぎを するよ。", "Correct! Three points!", "せいかい！ 3てん！"],
      ["Bow! Like this!", "おじぎ！ こう だよ！", "That's right! Nice bow!", "そのとおり！ すてきな おじぎ！"],
    ]),
    T("Now you're the quiz master! Ask me a question!", "こんどは きみが クイズの しかいしゃ！ ぼくに もんだいを だして！", [
      ["Where do penguins live?", "ペンギンは どこに すんでいる？", "I know! They live in cold places!", "わかった！ さむい ところに すんでいる！"],
      ["Where is this banana from?", "この バナナは どこから？", "I know! It's from the Philippines!", "わかった！ フィリピンから！"],
    ]),
    T("One more question from you!", "もう 1もん だして！", [
      ["What do people eat in Italy?", "イタリアでは なにを たべる？", "Pasta! In Italy, people eat pasta!", "パスタ！ イタリアでは パスタを たべる！"],
      ["Where do koalas live?", "コアラは どこに すんでいる？", "In trees in Australia!", "オーストラリアの きの うえ！"],
    ]),
    T("Final question! What food do people eat in India?", "さいごの もんだい！ インドでは なにを よく たべる？", [
      ["In India, people eat curry.", "インドでは カレーを たべるよ。", "Correct! Ten points! You win!", "せいかい！ 10てん！ きみの かち！"],
      ["Curry! I love it!", "カレー！ だいすき！", "Yes! Ten points!", "そう！ 10てん！"],
    ]),
  ], ["You're the quiz champion!", "クイズの チャンピオンだ！"]),

  L(298, "riko", [
    T("The show is almost here! Let's practice. What do you say first?", "もうすぐ はっぴょうかい！ れんしゅうしよう。さいしょに なんて いう？", [
      ["Look at this picture.", "この えを みて ください。", "Good start!", "いい はじまり！"],
      ["Hello, everyone! Look at this picture.", "みなさん、こんにちは！ この えを みて ください。", "Great! Nice and loud!", "いいね！ おおきな こえ！"],
    ]),
    T("Good! Now hold up the picture. What is it?", "いいね！ こんどは えを みせて。それは なに？", [
      ["This is a sea turtle.", "これは ウミガメ です。", "Nice! Everyone can see it.", "いいね！ みんなに みえるよ。"],
      ["It's a dirty beach.", "よごれた すなはま です。", "Oh no! That's a strong picture.", "たいへん！ つたわる えね。"],
    ]),
    T("Good! Next, the problem and your idea!", "いいね！ つぎは もんだいと きみの アイデア！", [
      ["Sea turtles are in danger. We can pick up trash.", "ウミガメが あぶない。ゴミを ひろえるよ。", "Clear and strong!", "はっきりで つよい！"],
      ["Trash is bad for the sea. Let's clean the beach!", "ゴミは うみに よくない。すなはまを そうじしよう！", "Great idea!", "いい かんがえ！"],
    ]),
    T("Great! How do you end it?", "いいね！ おわりは どう する？", [
      ["Please help the earth. Thank you for listening.", "ちきゅうを たすけて ください。きいて くれて ありがとう。", "Perfect! Clap, clap!", "かんぺき！ パチ パチ！"],
      ["Thank you for listening.", "きいて くれて ありがとう。", "Wonderful! Your voice was clear!", "すばらしい！ こえが はっきり してたよ！"],
    ]),
    T("Let's do it one more time! Go!", "もう いっかい やろう！ どうぞ！", [
      ["Look at this picture. Let's save turtles! Thank you for listening.", "この えを みて ください。カメを まもろう！ きいて くれて ありがとう。", "Amazing! You're ready!", "すごい！ じゅんび ばっちり！"],
      ["Look at this picture. We can help! Thank you for listening.", "この えを みて ください。わたしたちは たすけられる！ きいて くれて ありがとう。", "Super! Great voice!", "すごい！ いい こえ！"],
    ]),
  ], ["You're ready for the show! Great voice!", "はっぴょうの じゅんび ばっちり！ いい こえ！"]),

  L(299, "kiko", [
    T("Let's walk around the island! Look, fishing boats! Do you like fish?", "しまを さんぽしよう！ みて、りょうしさんの ふね！ きみは さかな すき？", [
      ["Yes! In Japan, people eat a lot of fish.", "うん！ にほんでは さかなを たくさん たべるよ。", "That's right! Sushi, yum!", "そのとおり！ すし、おいしい！"],
      ["No. I like meat.", "ううん。おにくが すき。", "Meat is yummy, too!", "おにくも おいしいよね！"],
    ]),
    T("Look at the beach! It's clean now. How can we keep it clean?", "すなはまを みて！ いまは きれい。どうやって きれいな ままに できる？", [
      ["We can pick up trash.", "ゴミを ひろえるよ。", "Yes! Every time we come!", "そう！ くる たびにね！"],
      ["Let's keep the sea clean!", "うみを きれいに しよう！", "Yes! Let's keep it clean!", "そう！ きれいに しよう！"],
    ]),
    T("Here's the aquarium! What do you recommend here?", "すいぞくかんだよ！ ここで なにが おすすめ？", [
      ["I recommend the sea turtles. They're cute!", "ウミガメが おすすめ。かわいいよ！", "Yes! I love them, too!", "そう！ わたしも だいすき！"],
      ["I recommend the dolphin show!", "イルカショーが おすすめ！", "Fun! They jump so high!", "たのしい！ とても たかく とぶよね！"],
    ]),
    T("Now the island cafe! What food do you recommend?", "こんどは しまの カフェ！ どんな たべものが おすすめ？", [
      ["I recommend apple pie. It's sweet.", "アップルパイが おすすめ。あまいよ。", "Yum! Let's get some!", "おいしそう！ たべよう！"],
      ["I recommend curry. It's spicy!", "カレーが おすすめ。からいよ！", "Spicy! I need water!", "からい！ みずが ほしい！"],
      ["I recommend 〇〇.", "〇〇 が おすすめ。", "Good idea!", "いい かんがえ！"],
    ]),
    T("What other countries do you remember?", "ほかに どんな くにを おぼえてる？", [
      ["In Italy, people eat pasta.", "イタリアでは パスタを たべるよ。", "Yes! Yummy pasta!", "そう！ おいしい パスタ！"],
      ["In America, people shake hands.", "アメリカでは あくしゅを するよ。", "Yes! Let's shake hands!", "そう！ あくしゅしよう！"],
      ["In Mongolia, people ride horses.", "モンゴルでは うまに のるよ。", "Yes! Kids ride horses, too!", "そう！ こどもも うまに のるのよね！"],
    ]),
    T("The sun is going down. What can we do for the island?", "おひさまが しずんで いくね。しまの ために なにが できる？", [
      ["We can save water.", "みずを たいせつに できるよ。", "Yes! Water is important!", "そう！ みずは だいじ！"],
      ["We can use our own bags.", "じぶんの ふくろを つかえるよ。", "Yes! No plastic bags!", "そう！ ビニールぶくろは つかわない！"],
      ["Let's come back and clean again!", "また きて そうじしよう！", "Yes! Let's come back soon!", "そう！ また すぐ こようね！"],
    ]),
  ], ["I love this island! Thank you for the walk!", "この しま、だいすき！ いっしょに あるいて くれて ありがとう！"]),

  L(300, "birimo", [
    T("Welcome to the show! I'm so excited! Are you ready?", "はっぴょうかいへ ようこそ！ ぼく、わくわく してる！ じゅんび いい？", [
      ["Yes! I'm ready!", "うん！ じゅんび できた！", "Me too! Let's have fun!", "ぼくも！ たのしもう！"],
      ["Yes, but I'm a little nervous.", "うん、でも ちょっと どきどき する。", "That's OK! You can do it!", "だいじょうぶ！ きみなら できる！"],
    ]),
    T("First, animals! Tell me about sea turtles.", "まずは いきもの！ ウミガメの ことを おしえて。", [
      ["Sea turtles live in the sea.", "ウミガメは うみに すんでいるよ。", "Yes! They swim so far!", "そう！ とても とおくまで およぐね！"],
      ["Sea turtles are in danger.", "ウミガメが あぶない めに あっているよ。", "Yes. We need to help them.", "そうだね。たすけなきゃ。"],
    ]),
    T("Next, the world! What do people do in other countries?", "つぎは せかい！ ほかの くにでは ひとは なにを する？", [
      ["In India, people eat curry.", "インドでは カレーを たべるよ。", "Yum! I love curry!", "おいしそう！ カレー だいすき！"],
      ["In France, people kiss on the cheek.", "フランスでは ほっぺに キスを するよ。", "Oh! I'm shy!", "わあ！ はずかしい！"],
      ["In Australia, Christmas is in summer.", "オーストラリアでは クリスマスは なつ。", "Santa in shorts! Ha ha!", "はんズボンの サンタさん！ あはは！"],
    ]),
    T("Now, your favorite thing! What do you recommend?", "こんどは きみの すきな もの！ なにが おすすめ？", [
      ["I recommend this book. It's exciting.", "この ほんが おすすめ。わくわく するよ。", "I want to read it!", "よんで みたい！"],
      ["I recommend the aquarium. You can see dolphins.", "すいぞくかんが おすすめ。イルカが みられるよ。", "Wow! Dolphins jump high!", "わあ！ イルカは たかく とぶね！"],
      ["I recommend 〇〇.", "〇〇 が おすすめ。", "Good idea!", "いい かんがえ！"],
    ]),
    T("Last, your proposal! What can we do for the sea?", "さいごに きみの ていあん！ うみの ために なにが できる？", [
      ["We can pick up trash. Let's start today!", "ゴミを ひろえる。きょうから はじめよう！", "Great idea! Today!", "いい かんがえ！ きょうから！"],
      ["We can use our own bags. Let's save the sea!", "じぶんの ふくろを つかえる。うみを まもろう！", "Yes! Good thinking!", "そう！ よく かんがえたね！"],
    ]),
    T("Wow! Now say it to everyone with me! Ready?", "わあ！ さあ、ぼくと いっしょに みんなに いおう！ いい？", [
      ["Let's save the sea together!", "いっしょに うみを まもろう！", "Yay! Everyone is clapping!", "やった！ みんな はくしゅ してる！"],
      ["We can do it! Let's start today!", "わたしたちなら できる！ きょうから はじめよう！", "Yay! What a big voice!", "やった！ おおきな こえ！"],
    ]),
  ], ["What a great show! Thank you, everyone!", "すばらしい はっぴょうかい！ みんな、ありがとう！"]),
];
