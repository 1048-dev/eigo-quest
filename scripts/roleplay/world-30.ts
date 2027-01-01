/**
 * run20 A: ワールド30（L871〜900・みらいの まち）の ロールプレイ台本。
 * 小5（4〜6 ターン）。ほとんど 5 ターン、ふりかえり・はっぴょうの L875・L880・L885・L890・L895・L899・L900 は 6 ターン。
 * 相手の セリフの あとに 子どもが こたえ、相手は その こたえに 反応する。
 * 日本語は ひらがな・カタカナ だけ（ワールド1〜29 と そろえる）。
 */
import { L, T, type LessonRolePlay } from "./helpers";

export const WORLD_30: LessonRolePlay[] = [
  L(871, "kiko", [
    T("Let's pretend I'm Nova. Beep! Look, more visitors are coming. Can you welcome them?", "わたしが ノバの つもりね。ピッ！ みて、また おきゃくさんが くるよ。ようこそって いって くれる？", [
      ["Sure! Welcome to the City of Tomorrow!", "いいよ！ みらいの まちへ ようこそ！", "Beep! They're waving at you!", "ピッ！ みんな きみに てを ふってるよ！"],
      ["OK! Hello, everyone! Welcome to the City of Tomorrow!", "うん！ みなさん、こんにちは！ みらいの まちへ ようこそ！", "Beep! They're saying hello, too!", "ピッ！ みんなも こんにちはって いってるよ！"],
    ]),
    T("Now look up! What's that in the sky?", "こんどは うえを みて！ そらに ある あれは なに？", [
      ["It's a flying car!", "とんでる くるま だ！", "That's right! There are no traffic jams in the sky!", "そのとおり！ そらには じゅうたいが ないんだよ！"],
      ["It's a big bird! No, wait. It's a flying car!", "おおきな とり！ あ、ちがう。とんでる くるま だ！", "Ha ha! Yes, cars fly here!", "あはは！ そう、ここでは くるまが とぶんだよ！"],
    ]),
    T("Now it's your turn. Point at something and ask me!", "こんどは きみの ばん。なにかを ゆびさして、わたしに きいてみて！", [
      ["What's that? It's sweeping the street!", "あれは なに？ みちを はいてるよ！", "It's a cleaning robot! Robots work here, too.", "そうじ ロボット だよ！ ここでは ロボットも はたらいて いるんだ。"],
      ["What's that? It's so tall and shiny!", "あれは なに？ すごく たかくて ぴかぴか！", "It's the Sun Tower! It makes energy.", "サンタワー だよ！ エネルギーを つくって いるんだ。"],
    ]),
    T("So, what do you think about this city?", "それで、この まちを どう おもう？", [
      ["I think it's amazing! Cars fly and robots work here.", "すごいと おもう！ ここでは くるまが とんで、ロボットが はたらいて いるんだもん。", "Beep! I'm happy you like it!", "ピッ！ きに いって くれて うれしいな！"],
      ["I think it's great because the streets are so clean.", "みちが とても きれい だから、すてきだと おもう。", "Thank you! The robots clean them every day.", "ありがとう！ ロボットが まいにち そうじ してるんだ。"],
      ["I think it's 〇〇 because the robots help people.", "ロボットが ひとを たすけて くれるから、〇〇 だと おもう。", "Yes, robots are great helpers here!", "うん、ここでは ロボットが たよりに なる おてつだいさん なんだ！"],
    ]),
    T("Why? Tell me one more reason!", "どうして？ もう 1つ りゆうを おしえて！", [
      ["Because there are no traffic jams in the sky!", "そらには じゅうたいが ないから！", "Yes! Flying is fast. Beep!", "うん！ とぶと はやいんだ。ピッ！"],
      ["Because the people here look happy.", "ここの ひとたちが たのしそう だから。", "They do! Everyone is smiling.", "そうだね！ みんな にこにこ してる。"],
      ["Because the air is so fresh!", "くうきが とても きれい だから！", "Yes! The cars don't make smoke.", "うん！ くるまが けむりを ださないんだ。"],
    ]),
  ], ["Let's walk and look around some more!", "あるいて もっと みて まわろう！"]),

  L(872, "birimo", [
    T("Let's pretend I'm Nova. Beep! Look at that little green robot. Ask me about it!", "ぼくが ノバの つもりね。ピッ！ あの ちいさな みどりの ロボットを みて。ロボットの こと、きいてみて！", [
      ["What does it do?", "あれは なにを するの？", "It cleans the streets! Beep!", "みちを そうじ するんだよ！ ピッ！"],
      ["What does it do? It's so small!", "あれは なにを するの？ すごく ちいさいね！", "Small, but it works hard! It cleans the streets.", "ちいさいけど、よく はたらくよ！ みちを そうじ するんだ。"],
    ]),
    T("Now you're the guide. Can you tell the visitors about it?", "こんどは きみが ガイドだよ。おきゃくさんに あの ロボットの こと、せつめい できる？", [
      ["Sure! This is a robot that cleans the streets.", "いいよ！ これは みちを そうじ する ロボットです。", "Beep! The visitors are listening!", "ピッ！ おきゃくさんたち、きいてるよ！"],
      ["OK! This is a robot that cleans the streets. It's very busy!", "うん！ これは みちを そうじ する ロボットです。とても いそがしいんです！", "Ha ha! Yes, it never stops!", "あはは！ うん、ぜんぜん とまらないね！"],
    ]),
    T("Look! What does it do with the trash?", "みて！ ロボットは ごみを どう するの？", [
      ["It picks up trash and sorts it.", "ごみを ひろって、わけて いるよ。", "Yes! Cans here, paper there. Beep!", "そう！ かんは こっち、かみは あっち。ピッ！"],
      ["It's putting cans and paper in different boxes!", "かんと かみを べつべつの はこに いれてる！", "Yes! It sorts the trash!", "そう！ ごみを わけて いるんだ！"],
    ]),
    T("Does it work only in the daytime?", "ひるま だけ はたらくの かな？", [
      ["No! It cleans the streets at night, too.", "ううん！ よるも みちを そうじ するよ。", "That's right! It never gets sleepy. Beep!", "そのとおり！ ぜんぜん ねむく ならないんだ。ピッ！"],
      ["No, I think it works all night, too.", "ううん、よるも ずっと はたらいて いると おもう。", "You're right! It cleans all night.", "そうなんだ！ ひとばんじゅう そうじ するよ。"],
    ]),
    T("What do you think about this robot?", "この ロボットを どう おもう？", [
      ["I think it's a great robot because the street is so clean.", "みちが とても きれい だから、すごい ロボットだと おもう。", "I think so, too! Beep!", "ぼくも そう おもう！ ピッ！"],
      ["I think it's great, but we should still use the trash cans.", "すごいと おもう。でも ごみばこは やっぱり つかった ほうが いいね。", "Good point! Then the robot's job is easier.", "いい ところに きが ついたね！ そうすれば ロボットの しごとが らくに なるよ。"],
      ["I think it's 〇〇 because it works hard.", "よく はたらくから、〇〇 だと おもう。", "Yes, it works really hard!", "うん、ほんとうに よく はたらくよね！"],
    ]),
  ], ["Thank you, little robot! Beep!", "ありがとう、ちいさな ロボットさん！ ピッ！"]),

  L(873, "haru", [
    T("Let's pretend I'm Nova. Beep! Welcome aboard! Look at the front of the bus. Can you see the driver?", "ぼくが ノバの つもりね。ピッ！ ようこそ！ バスの まえの ほうを みて。うんてんしゅさん、みえる？", [
      ["No! There's no driver. It drives itself.", "ううん！ うんてんしゅさんが いない。じぶんで はしってる。", "That's right! It has cameras, so it's safe. Beep!", "そのとおり！ カメラが あるから あんぜん なんだ。ピッ！"],
      ["No, I can't! Nobody is driving!", "ううん、みえない！ だれも うんてんして いない！", "Don't worry! It drives itself. Beep!", "しんぱい しないで！ じぶんで はしるんだよ。ピッ！"],
    ]),
    T("Now put on your seat belt. What will you tell your friends about this ride?", "じゃあ、シートベルトを してね。この バスの こと、ともだちに なんて はなす？", [
      ["We're riding a bus that drives itself!", "じぶんで はしる バスに のってるんだよ！", "They'll be so surprised!", "きっと すごく びっくり するね！"],
      ["This bus has no driver, and it's very quiet!", "この バスには うんてんしゅさんが いなくて、とても しずか なんだよ！", "Yes! I can't hear the engine!", "うん！ エンジンの おとが きこえないね！"],
    ]),
    T("Ask me something about this bus!", "この バスの こと、なにか きいてみて！", [
      ["Where does this bus go?", "この バスは どこへ いくの？", "Good question! The answer is on that screen.", "いい しつもん！ こたえは あの がめんに あるよ。"],
      ["How fast does this bus go?", "この バスは どれくらい はやいの？", "It never drives fast! And look at that screen.", "ぜったいに スピードを ださないよ！ それから、あの がめんを みて。"],
    ]),
    T("Can you read the screen? What does it say?", "がめんの もじ、よめる？ なんて かいて ある？", [
      ["Yes! It goes to the Sun Tower.", "うん！ サンタワーへ いくんだって。", "Right! The Sun Tower is next. Beep!", "そう！ つぎは サンタワーだよ。ピッ！"],
      ["Yes! The next stop is the Sun Tower!", "うん！ つぎは サンタワーだって！", "Yes! It's a tall, shiny tower. Beep!", "うん！ たかくて ぴかぴかの タワー なんだ。ピッ！"],
    ]),
    T("Oh! It stopped! A cat is crossing the street. What do you think about this bus?", "あっ！ とまった！ ネコが みちを わたってる。この バスを どう おもう？", [
      ["I think it's safe because it stopped for the cat.", "ネコの ために とまったから、あんぜんだと おもう。", "Yes! Its cameras saw the cat.", "うん！ カメラが ネコを みたんだね。"],
      ["I think a person should drive because I'm a little scared.", "ちょっと こわいから、ひとが うんてん した ほうが いいと おもう。", "I see your point. But it never drives fast.", "その きもち、わかるよ。でも ぜったいに スピードを ださないんだ。"],
      ["I think it's 〇〇 because it has cameras.", "カメラが あるから、〇〇 だと おもう。", "Yes, its cameras are always watching.", "うん、カメラが いつも みて いるんだ。"],
    ]),
  ], ["Here's our stop! Let's go see the Sun Tower!", "ついたよ！ サンタワーを みに いこう！"]),

  L(874, "riko", [
    T("Let's pretend I'm Nova. Beep! Look at that tall, shiny tower. It's the Sun Tower! What does the guidebook say about it?", "わたしが ノバの つもりね。ピッ！ あの たかくて ぴかぴかの タワーを みて。サンタワーよ！ ガイドブックには なんて かいて ある？", [
      ["That building makes its own energy.", "あの ビルは じぶんで エネルギーを つくります。", "Yes! It doesn't need power from outside. Beep!", "そう！ そとから でんきを もらわなくて いいの。ピッ！"],
      ["It makes its own energy! Wow!", "じぶんで エネルギーを つくるんだって！ すごい！", "Yes! It's a very smart building. Beep!", "そう！ とても かしこい ビル なの。ピッ！"],
    ]),
    T("How does it make energy? Look at the solar panels and the wind turbines!", "どう やって エネルギーを つくるの かな？ ソーラーパネルと ふうしゃを みて！", [
      ["It's a building which makes energy from the sun.", "たいようから エネルギーを つくる ビル なんだね。", "Yes! The solar panels catch the sunlight.", "そう！ ソーラーパネルが たいようの ひかりを あつめるの。"],
      ["It's a building which makes energy from the sun and the wind.", "たいようと かぜから エネルギーを つくる ビル なんだね。", "That's right! It uses both!", "そのとおり！ りょうほう つかうの！"],
    ]),
    T("Now you can ask me a question!", "こんどは わたしに しつもん して いいよ！", [
      ["Where does the extra energy go?", "あまった エネルギーは どこへ いくの？", "Ooh, good question! Beep!", "わあ、いい しつもん！ ピッ！"],
      ["How tall is this building?", "この ビルは どれくらい たかいの？", "It's one hundred meters tall! Beep!", "100メートル あるのよ！ ピッ！"],
    ]),
    T("Here's a quiz. The tower makes extra energy. What happens to it?", "クイズよ。タワーは エネルギーを たくさん つくるの。あまった ぶんは どう なる？", [
      ["It goes to the houses.", "いえに おくられるよ。", "Right! It goes to three hundred homes today!", "せいかい！ きょうは 300けんの いえに おくられるの！"],
      ["It goes to the school!", "がっこうに おくられるよ！", "Good guess! But it goes to the houses. Three hundred homes today!", "いい よそう！ でも いえに おくられるの。きょうは 300けん！"],
    ]),
    T("What do you think about this building?", "この ビルを どう おもう？", [
      ["I think every building should have solar panels because they don't make smoke.", "けむりを ださないから、どの ビルにも ソーラーパネルが あると いいと おもう。", "I agree! Clean energy keeps the air fresh.", "さんせい！ きれいな エネルギーで くうきが きれいに なるね。"],
      ["I think it's great because it uses the sun and the wind.", "たいようと かぜを つかうから、すてきだと おもう。", "Yes! The sun and the wind are free!", "うん！ たいようも かぜも ただ だもんね！"],
      ["I think it's 〇〇 because it makes clean energy.", "きれいな エネルギーを つくるから、〇〇 だと おもう。", "Yes! Clean energy is so important.", "うん！ きれいな エネルギーって とても たいせつ。"],
    ]),
  ], ["Let's tell everyone about the Sun Tower!", "みんなに サンタワーの こと、おしえて あげよう！"]),

  L(875, "kiko", [
    T("Let's pretend I'm Nova. Beep! I'm a visitor today, and you're my tour guide. Can you show me around?", "わたしが ノバの つもりね。ピッ！ きょう わたしは おきゃくさんで、きみが ツアーガイドよ。あんない して くれる？", [
      ["Sure! Please follow me. Here we are!", "いいよ！ ついて きて ください。つきました！", "Beep! That was fast!", "ピッ！ はやかったね！"],
      ["OK! Please follow me. This way!", "うん！ ついて きて ください。こっちです！", "Beep! I'm right behind you!", "ピッ！ すぐ うしろに いるよ！"],
    ]),
    T("Wow, look at these trees! What is this place?", "わあ、この きを みて！ ここは どこ？", [
      ["This is a park that has solar trees.", "ここは ソーラーツリーが ある こうえんです。", "Solar trees? So cool! Beep!", "ソーラーツリー？ かっこいい！ ピッ！"],
      ["This is Solar Tree Park! Their leaves are solar panels.", "ここは ソーラーツリーこうえんです！ はっぱが ソーラーパネルなんです。", "Wow! They look so shiny!", "わあ！ すごく ぴかぴか してる！"],
    ]),
    T("Why do you like this park?", "どうして この こうえんが すきなの？", [
      ["I like it because the trees give shade.", "きが ひかげを つくって くれるから すきです。", "Shade is nice on a hot day!", "あつい ひは ひかげが うれしいね！"],
      ["I like it because you can charge bikes here.", "ここで じてんしゃを じゅうでん できるから すきです。", "Charge bikes? How smart!", "じてんしゃを じゅうでん？ かしこい！"],
      ["I like it because 〇〇.", "〇〇 だから すきです。", "That's a nice reason!", "すてきな りゆう だね！"],
    ]),
    T("This tour is fun! What do you say next, guide?", "この ツアー、たのしい！ ガイドさん、つぎは なんて いう？", [
      ["Do you have any questions?", "なにか しつもんは ありますか？", "Hmm, not now. Maybe later! Beep!", "うーん、いまは ないかな。あとで きくね！ ピッ！"],
      ["Any questions? You can ask me anything!", "しつもんは ありますか？ なんでも きいて ください！", "OK! Maybe later. Beep!", "わかった！ あとで きくね。ピッ！"],
    ]),
    T("Now let's switch! I'm the guide, and I know all about solar trees. Do you have any questions?", "こんどは こうたい しよう！ わたしが ガイドね。ソーラーツリーの こと、なんでも しってるよ。なにか しつもんは ありますか？", [
      ["Yes! What do the solar trees do?", "はい！ ソーラーツリーは なにを するんですか？", "They give shade, and they make electricity!", "ひかげを つくって、でんきも つくるのよ！"],
      ["Yes! How many solar trees are there?", "はい！ ソーラーツリーは なんぼん あるんですか？", "Twenty! And they all make electricity.", "20ぽん！ ぜんぶ でんきを つくるのよ。"],
    ]),
    T("Which do you like better, solar trees or real trees?", "ソーラーツリーと ほんものの き、どっちが すき？", [
      ["I like real trees better because birds can live in them.", "とりが すめるから、ほんものの きの ほうが すき。", "I see your point! This park has both kinds.", "その かんがえ、わかるよ！ この こうえんには りょうほう あるの。"],
      ["I like solar trees better because they make electricity.", "でんきを つくるから、ソーラーツリーの ほうが すき。", "Yes! They're very useful.", "うん！ とても やくに たつよね。"],
      ["I like both! They're both useful.", "どっちも すき！ どっちも やくに たつもん。", "Me too! This park has both kinds.", "わたしも！ この こうえんには りょうほう あるの。"],
    ]),
  ], ["Thank you for the wonderful tour! Beep!", "すてきな ツアーを ありがとう！ ピッ！"]),

  L(876, "birimo", [
    T("Let's pretend I'm Ms. Lin. Hello! Welcome to my game studio! Can you introduce me to your friends?", "ぼくが リンさんの つもりね。こんにちは！ わたしの ゲームスタジオへ ようこそ！ おともだちに わたしを しょうかい して くれる？", [
      ["Sure! This is Ms. Lin. She's a person who designs games.", "いいよ！ こちらは リンさん。ゲームを つくる ひと だよ。", "Thank you! Nice to meet you all!", "ありがとう！ みなさん、はじめまして！"],
      ["Sure! This is Ms. Lin. She designs games.", "いいよ！ こちらは リンさん。ゲームを つくって いるんだよ。", "That's right! I make games for kids.", "そのとおり！ こどもの ための ゲームを つくって いるの。"],
    ]),
    T("Do you have any questions about my job?", "わたしの しごとに ついて、なにか しつもんは ある？", [
      ["Yes! What does a game designer do?", "うん！ ゲームデザイナーって なにを するの？", "I think of new games and make them!", "あたらしい ゲームを かんがえて、つくるのよ！"],
      ["Yes! Do you play games every day?", "うん！ まいにち ゲームを するの？", "Yes, I do! I test them every day.", "ええ、するわ！ まいにち ためして いるの。"],
    ]),
    T("Look at this photo. That's my teacher, Ms. Park. Ask me about her!", "この しゃしんを みて。わたしの せんせいの パクさんよ。パクさんの こと、きいてみて！", [
      ["What does she do?", "その ひとは なにを して いるの？", "She designs games, too! She taught me a lot.", "パクさんも ゲームを つくって いるの！ いろいろ おしえて くれたのよ。"],
      ["Where does she work?", "その ひとは どこで はたらいて いるの？", "She works in a big studio by the sea.", "うみの そばの おおきな スタジオで はたらいて いるの。"],
    ]),
    T("Now tell your friends about my job. What's important in my job?", "こんどは おともだちに わたしの しごとを せつめい してね。わたしの しごとで だいじな ことは なに？", [
      ["Her job is to make games fun and fair.", "リンさんの しごとは ゲームを たのしくて ずるの ない ものに する ことだよ。", "Yes! Fun and fair. That's very important!", "そう！ たのしくて ずるが ない。それが とても だいじ なの！"],
      ["She makes games and tests them with children.", "ゲームを つくって、こどもたちと ためして いるんだよ。", "That's right! Kids help me a lot.", "そのとおり！ こどもたちが たくさん てつだって くれるの。"],
    ]),
    T("What kind of game is fun for you?", "きみには どんな ゲームが たのしい？", [
      ["I think puzzle games are fun because I like thinking.", "かんがえるのが すきだから、パズルゲームが たのしいと おもう。", "Me too! Puzzles are great for your brain.", "わたしも！ パズルは あたまに いいのよ。"],
      ["I think team games are fun because we can play together.", "みんなで あそべるから、チームで する ゲームが たのしいと おもう。", "Yes! Playing together is the best.", "うん！ いっしょに あそぶのが いちばんね。"],
      ["I think 〇〇 games are fun because I can play with my friends.", "ともだちと あそべるから、〇〇 の ゲームが たのしいと おもう。", "Thanks! I'll remember that for my next game.", "ありがとう！ つぎの ゲームの ために おぼえて おくわ。"],
    ]),
  ], ["Thank you for visiting! And remember, take a break when you play!", "きて くれて ありがとう！ それから、あそぶ ときは やすみを とってね！"]),

  L(877, "haru", [
    T("Let's pretend I'm Nova. Beep! Welcome to the City Helper Center! What do you want to know?", "ぼくが ノバの つもりね。ピッ！ まちの おしごとセンターへ ようこそ！ なにが しりたい？", [
      ["Who helps us when we're sick?", "びょうきの とき、だれが たすけて くれるの？", "Doctors do! Look, there's a doctor over there.", "おいしゃさんだよ！ みて、あそこに おいしゃさんが いる。"],
      ["Who helps us when there's a fire?", "かじの とき、だれが たすけて くれるの？", "Firefighters do! Look at their red truck!", "しょうぼうしさんだよ！ あの あかい くるまを みて！"],
    ]),
    T("Beep! Quiz time! Who works at a hospital?", "ピッ！ クイズの じかん！ びょういんで はたらくのは だれ？", [
      ["Doctors and nurses do.", "おいしゃさんと かんごしさんだよ。", "Right! They take care of sick people.", "せいかい！ びょうきの ひとの せわを するんだ。"],
      ["Doctors do! Nurses work there, too.", "おいしゃさん！ かんごしさんも はたらいて いるよ。", "That's right! They work together.", "そのとおり！ いっしょに はたらいて いるんだ。"],
    ]),
    T("Now tell me. What do doctors do?", "じゃあ おしえて。おいしゃさんは なにを するの？", [
      ["Doctors are people who help sick people.", "おいしゃさんは びょうきの ひとを たすける ひとたち だよ。", "Yes! They keep us healthy.", "そう！ ぼくたちを げんきに して くれるんだ。"],
      ["They help sick people get better.", "びょうきの ひとを なおして くれるよ。", "That's right! Beep!", "そのとおり！ ピッ！"],
    ]),
    T("And what about firefighters?", "じゃあ、しょうぼうしさんは？", [
      ["Firefighters are people who put out fires.", "しょうぼうしさんは ひを けす ひとたち だよ。", "Yes! Whoosh! They're so brave.", "そう！ シュー！ とても ゆうかん なんだ。"],
      ["They put out fires and save people!", "ひを けして、ひとを たすけるよ！", "Yes! They're real heroes.", "うん！ ほんものの ヒーロー だね。"],
    ]),
    T("Which job do you think is the most important?", "どの しごとが いちばん たいせつだと おもう？", [
      ["I think doctors have the most important job because they keep us healthy.", "わたしたちを げんきに して くれるから、おいしゃさんの しごとが いちばん たいせつだと おもう。", "I see your point! But every helper is important.", "その かんがえ、わかるよ！ でも どの しごとも たいせつ なんだ。"],
      ["I think firefighters have the most important job because they save lives.", "いのちを すくうから、しょうぼうしさんの しごとが いちばん たいせつだと おもう。", "They do! They're very brave.", "そうだね！ とても ゆうかん だもん。"],
      ["I think 〇〇 have the most important job because they help people.", "ひとを たすけるから、〇〇 の しごとが いちばん たいせつだと おもう。", "Good reason! Every helper is important.", "いい りゆう！ どの しごとも たいせつ なんだ。"],
    ]),
  ], ["Every helper makes our city better! Beep!", "どの おしごとの ひとも、まちを よく して くれるんだね！ ピッ！"]),

  L(878, "riko", [
    T("Let's pretend I'm Tess. Hi! This is my robot dog, Sprocket. Woof! Can you introduce me to your friends?", "わたしが テスの つもりね。こんにちは！ これは わたしの ロボットいぬ、スプロケットよ。ワン！ おともだちに わたしを しょうかい して くれる？", [
      ["Sure! This is the girl who invented the robot dog.", "いいよ！ この こが ロボットいぬを はつめいした おんなのこ だよ。", "Thank you! Sprocket says hi, too!", "ありがとう！ スプロケットも こんにちはって！"],
      ["Sure! This is Tess. She invented Sprocket!", "いいよ！ こちらは テス。スプロケットを はつめいしたんだよ！", "Ha ha! Sprocket is wagging his tail!", "あはは！ スプロケットが しっぽを ふってる！"],
    ]),
    T("Do you want to ask me something?", "わたしに なにか ききたい？", [
      ["Yes! When did you make it?", "うん！ いつ つくったの？", "I built Sprocket last year. I was ten!", "きょねん スプロケットを つくったの。10さい だったわ！"],
      ["Yes! Was it easy?", "うん！ かんたん だった？", "No, it wasn't easy at all!", "ううん、ぜんぜん かんたんじゃ なかったわ！"],
    ]),
    T("It was hard. Sprocket fell down a lot! What do you do when something is hard?", "たいへん だったの。スプロケットは なんども ころんだのよ！ きみは むずかしい とき どう する？", [
      ["I keep trying. When I learned to swim, I made many mistakes, but I didn't give up.", "やりつづけるよ。およぎを ならった とき、たくさん まちがえたけど、あきらめなかった。", "Me too! Mistakes help me learn.", "わたしも！ まちがいから まなべるのよ。"],
      ["I practice a lot. I fell off my bike many times, but I didn't give up.", "たくさん れんしゅう するよ。じてんしゃで なんども ころんだけど、あきらめなかった。", "Wow! Now you can ride well, right?", "すごい！ いまは じょうずに のれるんでしょう？"],
      ["I ask my friends for help.", "ともだちに てつだって もらうよ。", "Good idea! Friends are a big help.", "いい かんがえ！ ともだちは とても たよりに なるよね。"],
    ]),
    T("Why is it important to keep trying?", "どうして やりつづける ことが たいせつ なのかな？", [
      ["Because mistakes help us learn.", "まちがいから まなべる から。", "Yes! That's what I always say!", "そう！ わたしも いつも そう いってるの！"],
      ["Because I feel so happy when I finally do it!", "やっと できた とき、すごく うれしい から！", "I know that feeling! It's the best!", "その きもち、わかる！ さいこう だよね！"],
      ["I think it's important because 〇〇.", "〇〇 だから たいせつだと おもう。", "That's a good reason!", "いい りゆう だね！"],
    ]),
    T("Now you're the inventor! Pretend you made a robot. When did you make it?", "こんどは きみが はつめいかよ！ ロボットを つくった つもりに なってね。いつ つくったの？", [
      ["I made it when I was ten.", "10さいの ときに つくったよ。", "Wow! That's just like me!", "わあ！ わたしと おなじ！"],
      ["I made it last year. It's a robot cat!", "きょねん つくったよ。ロボットの ネコ なんだ！", "A robot cat? Sprocket wants to meet it!", "ロボットの ネコ？ スプロケットが あいたいって！"],
    ]),
  ], ["Keep inventing, and never give up!", "これからも はつめいを つづけてね。ぜったいに あきらめないでね！"]),

  L(879, "kiko", [
    T("Let's pretend I'm Nova. Beep! Let's play Who Am I? I wear a uniform, and I help people. Who am I?", "わたしが ノバの つもりね。ピッ！「わたしは だれでしょう？」を しよう！ わたしは せいふくを きて、ひとを たすけます。わたしは だれ？", [
      ["Are you a police officer?", "けいさつかんですか？", "Good guess! Police officers help people, too. But I put out fires. I'm a firefighter!", "いい よそう！ けいさつかんも ひとを たすけるね。でも わたしは ひを けすのよ。しょうぼうしです！"],
      ["Give me one more hint, please.", "もう 1つ ヒントを ください。", "OK! I put out fires. I'm a firefighter!", "いいよ！ ひを けすのよ。しょうぼうしです！"],
      ["Are you a firefighter?", "しょうぼうしですか？", "That's right! Whoosh! Beep!", "せいかい！ シュー！ ピッ！"],
    ]),
    T("Next one! I get up very early every day. Who am I?", "つぎの もんだい！ わたしは まいにち とても はやく おきます。わたしは だれ？", [
      ["Give me one more hint, please.", "もう 1つ ヒントを ください。", "OK! I make fresh bread. I'm a baker!", "いいよ！ やきたての パンを つくるの。パンやさんです！"],
      ["Are you a farmer?", "のうかの ひとですか？", "Good guess! Farmers get up early, too. But I make bread. I'm a baker!", "いい よそう！ のうかの ひとも はやく おきるね。でも わたしは パンを つくるのよ。パンやさんです！"],
      ["Are you a baker?", "パンやさんですか？", "That's right! Fresh bread for everyone!", "せいかい！ みんなに やきたての パンを！"],
    ]),
    T("Now it's your turn. Give me a quiz!", "こんどは きみの ばん。わたしに クイズを だして！", [
      ["I'm a person who works at night and keeps you safe.", "わたしは よるに はたらいて、みんなを まもる ひとです。", "Hmm. Are you a police officer?", "うーん。けいさつかんですか？"],
      ["I'm a person who grows vegetables.", "わたしは やさいを そだてる ひとです。", "Hmm. Are you a farmer?", "うーん。のうかの ひとですか？"],
    ]),
    T("Beep! Am I right?", "ピッ！ あたり？", [
      ["That's right!", "せいかい！", "Yay! I got it! Beep!", "やった！ あたった！ ピッ！"],
      ["That's right! You're good at this!", "せいかい！ クイズが とくい なんだね！", "Thank you! It was a fun quiz.", "ありがとう！ たのしい クイズ だったよ。"],
    ]),
    T("Which job do you think is the coolest?", "どの しごとが いちばん かっこいいと おもう？", [
      ["I think an astronaut is the coolest because space is so big.", "うちゅうは とても ひろいから、うちゅうひこうしが いちばん かっこいいと おもう。", "Me too! I want to see the Earth from space!", "わたしも！ うちゅうから ちきゅうを みて みたいな！"],
      ["I think a baker is the coolest because fresh bread is delicious.", "やきたての パンは おいしいから、パンやさんが いちばん かっこいいと おもう。", "Yum! I agree!", "おいしいよね！ さんせい！"],
      ["I think 〇〇 is the coolest because the job looks fun.", "しごとが たのしそう だから、〇〇 が いちばん かっこいいと おもう。", "That's a great reason! Beep!", "すてきな りゆう だね！ ピッ！"],
    ]),
  ], ["Who Am I? is so much fun! Let's play again!", "「わたしは だれでしょう？」って すごく たのしい！ また やろうね！"]),

  L(880, "birimo", [
    T("Let's pretend I'm Nova. Beep! Welcome to the Future Job Fair! Look at all these posters. Which one do you like?", "ぼくが ノバの つもりね。ピッ！ みらいの しごとフェアへ ようこそ！ ポスターが いっぱい あるよ。どれが すき？", [
      ["I like the ocean cleaner poster!", "うみを きれいに する ひとの ポスターが すき！", "Me too! A clean sea is so important.", "ぼくも！ きれいな うみって とても たいせつ。"],
      ["I like the space farmer poster!", "うちゅうの のうかの ポスターが すき！", "Ooh! Farming in space! Beep!", "わあ！ うちゅうで のうぎょう！ ピッ！"],
    ]),
    T("In the future, there will be new jobs. What kind of jobs will there be?", "みらいには あたらしい しごとが できるよ。どんな しごとが あると おもう？", [
      ["In the future, there will be people who take care of robots.", "みらいには ロボットの せわを する ひとが いると おもう。", "Yes! Robots will need doctors, too!", "うん！ ロボットにも おいしゃさんが ひつように なるね！"],
      ["In the future, there will be people who clean the ocean.", "みらいには うみを きれいに する ひとが いると おもう。", "Good idea! The sea will be so clean.", "いい かんがえ！ うみが とても きれいに なるね。"],
      ["In the future, there will be people who 〇〇.", "みらいには 〇〇 ひとが いると おもう。", "Interesting idea! Beep!", "おもしろい かんがえ！ ピッ！"],
    ]),
    T("Why do you think so?", "どうして そう おもうの？", [
      ["Because the world will change a lot.", "せかいが たくさん かわる から。", "That's true! New things need new helpers.", "そうだね！ あたらしい ものには あたらしい てつだいが いるね。"],
      ["Because we'll have new problems to solve.", "とかなきゃ いけない あたらしい もんだいが でて くる から。", "Good thinking! People are great problem solvers.", "いい かんがえ！ ひとは もんだいを とくのが とくい だもんね。"],
      ["Because 〇〇.", "〇〇 だから。", "I see! Good reason.", "なるほど！ いい りゆう だね。"],
    ]),
    T("Now ask me about my dream!", "こんどは ぼくの ゆめを きいてみて！", [
      ["What do you want to be?", "なにに なりたいの？", "I want to be a robot doctor! Beep!", "ロボットの おいしゃさんに なりたい！ ピッ！"],
      ["What's your dream job?", "ゆめの しごとは なに？", "A robot doctor! I want to help my robot friends!", "ロボットの おいしゃさん！ ロボットの ともだちを たすけたいんだ！"],
    ]),
    T("Now you tell me. What do you want to be?", "こんどは きみの ばん。なにに なりたい？", [
      ["I want to be a space farmer because I like plants.", "しょくぶつが すきだから、うちゅうの のうかに なりたい。", "A space farmer! You can grow food on the moon!", "うちゅうの のうか！ つきで たべものを そだてられるね！"],
      ["I want to be an ocean cleaner. I want a clean sea.", "うみを きれいに する ひとに なりたい。きれいな うみが いいな。", "What a dream! The fish will be so happy.", "すてきな ゆめ！ さかなたちが とても よろこぶね。"],
      ["I want to be 〇〇 because it's exciting.", "わくわく するから、〇〇 に なりたい。", "That's a wonderful dream!", "すてきな ゆめ だね！"],
    ]),
    T("Do you think your dream will come true?", "きみの ゆめ、かなうと おもう？", [
      ["Yes! I'll study hard.", "うん！ いっしょうけんめい べんきょう する。", "Beep! I believe in you!", "ピッ！ きみを しんじてるよ！"],
      ["I hope so! I'll do my best every day.", "そう だと いいな！ まいにち がんばる。", "You can do it! Beep!", "きみなら できるよ！ ピッ！"],
    ]),
  ], ["The future will be full of wonderful jobs! Beep!", "みらいは すてきな しごとで いっぱいに なるね！ ピッ！"]),

  L(881, "haru", [
    T("Let's pretend I'm Tess. Hi! Look at Mr. Shell on Hill Street. He's stopping again. Can you ask him what's wrong?", "ぼくが テスの つもりね。こんにちは！ ヒルどおりの シェルさんを みて。また とまってる。どう したのか きいて くれる？", [
      ["Sure! Excuse me. What's the problem?", "いいよ！ すみません。なにが こまって いるんですか？", "He's pointing at his bags and the hill.", "シェルさん、ふくろと さかを ゆびさしてる。"],
      ["OK! Excuse me, Mr. Shell. Are you OK?", "うん！ すみません、シェルさん。だいじょうぶですか？", "He says he's tired. He's pointing at his bags.", "つかれたって。ふくろを ゆびさしてるよ。"],
    ]),
    T("So, what do you think? Why does he stop so much?", "それで、どう おもう？ どうして なんども とまるの かな？", [
      ["Because the hill is steep, and the bags are heavy.", "さかが きゅうで、ふくろが おもい から。", "I think so, too. Poor Mr. Shell!", "ぼくも そう おもう。シェルさん、たいへん だね！"],
      ["I think the bags are the problem because he walks fine without them.", "ふくろが ないと ふつうに あるけるから、ふくろが もんだいだと おもう。", "Good point! The bags are too heavy.", "いい ところに きが ついたね！ ふくろが おもすぎるんだ。"],
    ]),
    T("Let's think bigger. Many older people live on this hill. What's the big problem?", "もっと ひろく かんがえよう。この さかには おとしよりが たくさん すんで いるよ。おおきな もんだいは なに？", [
      ["The problem is that older people can't carry heavy bags.", "もんだいは、おとしよりが おもい ふくろを はこべない ことだよ。", "Yes! That's a big problem for our city.", "そう！ まちに とって おおきな もんだい だね。"],
      ["The problem is that the hill is too steep for them.", "もんだいは、さかが おとしよりには きゅう すぎる ことだよ。", "That's true. Walking up is hard for them.", "そうだね。のぼるのは たいへん だよね。"],
    ]),
    T("Can you give me an example?", "れいを 1つ おしえて くれる？", [
      ["Sure! My grandma can't carry heavy rice bags.", "いいよ！ うちの おばあちゃんは おもい おこめの ふくろが はこべないの。", "Oh, that's hard for her.", "そうか、それは たいへん だね。"],
      ["Sure! Older people stop a lot on stairs, too.", "いいよ！ おとしよりは かいだんでも よく とまるよ。", "That's true. Stairs are hard, too.", "そうだね。かいだんも たいへん だね。"],
    ]),
    T("Inventors always start with a problem. What should we do now?", "はつめいかは いつも もんだいから はじめるんだ。いまから なにを したら いい？", [
      ["Let's find a way to help.", "たすける ほうほうを みつけよう。", "Yes! We can do it together.", "うん！ いっしょなら できるよ。"],
      ["Let's make an invention for Mr. Shell!", "シェルさんの ために はつめいを しよう！", "Wonderful idea! I can't wait!", "すてきな かんがえ！ まちきれない！"],
    ]),
  ], ["Come to my lab tomorrow with your ideas!", "あした アイデアを もって、わたしの けんきゅうしつに きてね！"]),

  L(882, "riko", [
    T("Let's pretend I'm Tess. Welcome to my lab! Mr. Shell needs help with his heavy bags. Let's think together!", "わたしが テスの つもりね。けんきゅうしつへ ようこそ！ シェルさんは おもい ふくろで こまって いるの。いっしょに かんがえよう！", [
      ["OK! Do you have any ideas?", "うん！ なにか アイデアは ある？", "Hmm. How about balloons? The bags can fly up the hill!", "うーん。ふうせんは どう？ ふくろが さかの うえまで とんで いけるよ！"],
      ["Sure! What's your idea?", "いいよ！ きみの アイデアは？", "My idea? Balloons! The bags can fly up the hill!", "わたしの アイデア？ ふうせん！ ふくろが さかの うえまで とんで いけるよ！"],
    ]),
    T("What do you think about my balloon idea?", "わたしの ふうせんの アイデア、どう おもう？", [
      ["That's fun, but balloons are a problem on windy days.", "たのしいけど、かぜが つよい ひは ふうせんが こまるね。", "Oh, you're right. The bags could fly away!", "あっ、そうね。ふくろが とんで いっちゃうかも！"],
      ["It's fun! But the bags might fall down.", "たのしい！ でも ふくろが おちちゃうかも。", "Oh no! That's dangerous.", "たいへん！ それは あぶないね。"],
    ]),
    T("Now it's your turn. Do you have any ideas?", "こんどは きみの ばん。なにか アイデアは ある？", [
      ["Yes! How about a robot arm?", "うん！ ロボットの うでは どう？", "A robot arm can lift heavy bags! Nice!", "ロボットの うでなら おもい ふくろも もちあげられる！ いいね！"],
      ["Yes! How about a little cart?", "うん！ ちいさな カートは どう？", "A cart? That can help, too!", "カート？ それも やくに たつね！"],
    ]),
    T("Here's a big question. How can Mr. Shell walk up the hill with nothing in his hands?", "おおきな しつもん。シェルさんが てに なにも もたずに さかを のぼるには、どう したら いい？", [
      ["My idea is a bag that follows you.", "わたしの アイデアは、ついて くる かばん。", "A bag that follows you? Wow!", "ついて くる かばん？ すごい！"],
      ["My idea is a bag that walks up the hill by itself.", "わたしの アイデアは、じぶんで さかを のぼる かばん。", "A walking bag? So fun!", "あるく かばん？ おもしろい！"],
    ]),
    T("I know! Let's add a little camera to it, so it can see Mr. Shell!", "そうだ！ ちいさな カメラを つけて、シェルさんが みえるように しよう！", [
      ["That's a great idea! Let's draw it.", "それは すごい アイデア！ えに かいて みよう。", "OK! I'll get some paper and pencils.", "うん！ かみと えんぴつを もって くるね。"],
      ["Good idea! Let's make a model, too.", "いい かんがえ！ もけいも つくろう。", "Yes! I have some boxes and wheels.", "うん！ はこと タイヤが あるよ。"],
    ]),
  ], ["Small ideas can help a lot!", "ちいさな アイデアでも おおきな たすけに なるね！"]),

  L(883, "kiko", [
    T("Let's pretend I'm Nova. Beep! Look, this is the Follow-Me Bag. Ask me about it!", "わたしが ノバの つもりね。ピッ！ みて、これが「ついて くる かばん」よ。きいてみて！", [
      ["How does it work?", "どう やって うごくの？", "Let's find out together! Look at the design card.", "いっしょに しらべよう！ せっけいの カードを みて。"],
      ["What's inside it?", "なかには なにが はいってるの？", "Let's find out! Look at the design card.", "しらべて みよう！ せっけいの カードを みて。"],
    ]),
    T("Look at the picture. What does it have?", "えを みて。なにが ついてる？", [
      ["It has a small camera and four wheels.", "ちいさな カメラと タイヤが 4つ ついてるよ。", "Yes! I see them! Beep!", "うん！ みえた！ ピッ！"],
      ["It has four wheels and a camera!", "タイヤが 4つと、カメラが ついてる！", "Right! The camera is very small.", "そう！ カメラは とても ちいさいの。"],
    ]),
    T("How does it find Mr. Shell?", "どう やって シェルさんを みつけるの？", [
      ["It uses sensors to find you.", "センサーを つかって ひとを みつけるよ。", "Sensors! I have sensors, too! Beep!", "センサー！ わたしにも センサーが あるよ！ ピッ！"],
      ["It uses a wrist band. Mr. Shell wears it.", "てくびの バンドを つかうよ。シェルさんが つけるの。", "A wrist band! How smart!", "てくびの バンド！ かしこい！"],
    ]),
    T("What happens when Mr. Shell walks?", "シェルさんが あるくと どう なるの？", [
      ["When you walk, it moves. When you stop, it stops.", "あるくと うごいて、とまると とまるよ。", "Like a puppy! Beep!", "こいぬ みたい！ ピッ！"],
      ["It follows him up the hill!", "シェルさんに ついて さかを のぼるよ！", "Wow! He doesn't have to carry anything!", "すごい！ なにも もたなくて いいんだね！"],
    ]),
    T("Beep! Is there a machine like this at your house?", "ピッ！ きみの いえにも こういう きかいは ある？", [
      ["Yes! We have a robot vacuum. It uses sensors to find walls.", "うん！ ロボットそうじきが あるよ。センサーで かべを みつけるの。", "Smart! It doesn't bump into the walls!", "かしこい！ かべに ぶつからないんだね！"],
      ["Yes! Our rice cooker has a timer. It cooks rice in the morning.", "うん！ うちの すいはんきには タイマーが あるよ。あさ ごはんを たくの。", "A timer! Then breakfast is ready!", "タイマー！ それなら あさごはんが できてるね！"],
      ["No, but I want a robot that cleans my room!", "ううん、でも へやを そうじ する ロボットが ほしいな！", "Ha ha! Me too! Beep!", "あはは！ わたしも！ ピッ！"],
    ]),
  ], ["Let's write our ideas on the design card!", "せっけいの カードに アイデアを かこう！"]),

  L(884, "birimo", [
    T("Let's pretend I'm Tess. Hi! I heard you tested the Follow-Me Bag on Hill Street. How was it?", "ぼくが テスの つもりね。こんにちは！ ヒルどおりで「ついて くる かばん」を ためしたんだって？ どう だった？", [
      ["It didn't work well, so we changed the design.", "うまく いかなかったから、せっけいを かえたよ。", "Oh, really? Tell me everything!", "えっ、ほんと？ ぜんぶ きかせて！"],
      ["It was bad at first! The bag went into a garden.", "さいしょは だめ だった！ かばんが にわに はいっちゃったの。", "Into a garden? Oh no!", "にわに？ たいへん！"],
    ]),
    T("So, what went wrong?", "それで、なにが いけなかったの？", [
      ["It followed a cat!", "ネコに ついて いっちゃったの！", "A cat? Ha ha! The camera saw the cat!", "ネコ？ あはは！ カメラが ネコを みたんだね！"],
      ["The camera saw a cat, and the bag followed it!", "カメラが ネコを みて、かばんが ネコに ついて いったの！", "Oh no! Silly bag!", "あらら！ おばかな かばん！"],
    ]),
    T("How did you fix it?", "どう やって なおしたの？", [
      ["We turned off the camera and used only the wrist band.", "カメラを けして、てくびの バンド だけを つかったよ。", "Smart! The wrist band always knows where Mr. Shell is.", "かしこい！ てくびの バンドなら いつも シェルさんの ばしょが わかるね。"],
      ["We changed the design. Now it uses only the wrist band.", "せっけいを かえたの。いまは てくびの バンド だけを つかうよ。", "Good choice! No more cats!", "いい やりかた！ もう ネコは おわない！"],
    ]),
    T("Then what happened?", "それから どう なったの？", [
      ["We said, \"Let's try again.\" This time, it worked!", "「もう いちど やって みよう」って いったの。こんどは うまく いったよ！", "Hooray! You didn't give up!", "やったー！ あきらめなかったんだね！"],
      ["We tested it again, and Mr. Shell didn't stop once!", "もう いちど ためしたら、シェルさんは 1かいも とまらなかったよ！", "Wow! What teamwork!", "すごい！ すばらしい チームワーク！"],
    ]),
    T("My robot dog test went wrong yesterday, too!", "わたしの ロボットいぬの テストも、きのう しっぱい したの！", [
      ["Oh no! What went wrong?", "えっ！ なにが いけなかったの？", "Sprocket ran after a ball! So I added a stop button.", "スプロケットが ボールを おいかけちゃったの！ だから ストップボタンを つけたよ。"],
      ["Really? Did you fix it?", "ほんと？ なおしたの？", "Yes! I added a stop button. Now he comes back!", "うん！ ストップボタンを つけたの。いまは ちゃんと もどって くるよ！"],
    ]),
  ], ["Mistakes help us make things better. Let's keep testing!", "しっぱいが ものを よく して くれるんだね。これからも ためして いこう！"]),

  L(885, "haru", [
    T("Let's pretend I'm Nova, a judge. Beep! Welcome to the Invention Pitch! Your team is next. Are you ready?", "ぼくが しんさいんの ノバの つもりね。ピッ！ はつめい プレゼンたいかいへ ようこそ！ つぎは きみの チームだよ。じゅんびは いい？", [
      ["Yes! I'm ready!", "うん！ じゅんび できたよ！", "Wonderful! You can start now.", "すばらしい！ はじめて いいよ。"],
      ["Yes, but I'm a little nervous.", "うん、でも ちょっと きんちょう してる。", "Take a deep breath. You can do it!", "おおきく いきを すって。きみなら できるよ！"],
    ]),
    T("Beep! Tell me about your invention!", "ピッ！ きみの はつめいを おしえて！", [
      ["Hello, judges! This is an invention that helps older people carry bags.", "しんさいんの みなさん、こんにちは！ これは おとしよりが ふくろを はこぶのを たすける はつめいです。", "Interesting! Beep!", "おもしろい！ ピッ！"],
      ["This is the Follow-Me Bag. It follows you up the hill!", "これは「ついて くる かばん」です。さかを ついて のぼります！", "A bag that follows you? Wow!", "ついて くる かばん？ すごい！"],
    ]),
    T("How does it work?", "どう やって うごくの？", [
      ["Let me show you how it works. Mr. Shell, please walk.", "うごきかたを おみせします。シェルさん、あるいて ください。", "Wow! It's following him up the hill!", "わあ！ シェルさんに ついて さかを のぼってる！"],
      ["It uses sensors to find you. When you walk, it moves.", "センサーで ひとを みつけます。あるくと うごきます。", "Very clever! Beep!", "とても かしこい！ ピッ！"],
    ]),
    T("Why is your invention important?", "どうして きみの はつめいは たいせつ なの？", [
      ["Because older people can't carry heavy bags up the hill.", "おとしよりは おもい ふくろを もって さかを のぼれない から。", "I see. That's a real problem.", "なるほど。それは ほんとうに こまるね。"],
      ["I think it's important because older people can go out more.", "おとしよりが もっと でかけられるから、たいせつだと おもいます。", "That's a kind idea. Beep!", "やさしい かんがえ だね。ピッ！"],
    ]),
    T("Beep! I see. Is there anything else?", "ピッ！ なるほど。ほかに なにか ある？", [
      ["Thank you for listening. Do you have any questions?", "きいて くれて ありがとう ございました。なにか しつもんは ありますか？", "Yes, I have one question.", "うん、しつもんが 1つ あるよ。"],
      ["That's all. Thank you for listening!", "いじょうです。きいて くれて ありがとう ございました！", "Wonderful! Now I have one question.", "すばらしい！ じゃあ、しつもんが 1つ あるよ。"],
    ]),
    T("What happens in the rain?", "あめの ひは どう なるの？", [
      ["Good question. I think it's OK because the bag is waterproof.", "いい しつもんですね。かばんは みずに つよいので、だいじょうぶだと おもいます。", "Waterproof! That's smart. Beep!", "みずに つよい！ かしこいね。ピッ！"],
      ["It's OK! The bag is waterproof.", "だいじょうぶです！ かばんは みずに つよいんです。", "Perfect! It's ready for any weather.", "ばっちり！ どんな てんきでも だいじょうぶ だね。"],
    ]),
  ], ["What a wonderful pitch! Beep!", "すばらしい プレゼン だったよ！ ピッ！"]),

  L(886, "riko", [
    T("Let's pretend I'm Nova. Beep! Ask me anything about robots.", "わたしが ノバの つもりね。ピッ！ ロボットの こと、なんでも きいてね。", [
      ["What do you think about robots?", "ロボットの こと、どう おもう？", "I love robots! I'm a robot! Beep!", "ロボット だいすき！ わたし ロボット だもん！ ピッ！"],
      ["What are the good points?", "いい ところは なに？", "Robots are strong, and they're fast! Beep!", "ロボットは ちからもちで、はやいの！ ピッ！"],
    ]),
    T("Now I'll ask you. What are the good points of robots?", "こんどは わたしが きくね。ロボットの いい ところは なに？", [
      ["They can do hard jobs for us.", "わたしたちの かわりに たいへんな しごとが できるよ。", "Yes! Like carrying heavy things.", "そう！ おもい ものを はこぶ とかね。"],
      ["They can do dangerous jobs, like fighting fires.", "かじを けす みたいな、あぶない しごとが できるよ。", "That's true! Robots can be very brave.", "そうね！ ロボットは とても ゆうかんに なれるの。"],
    ]),
    T("Robots have problems, too. What's one good point and one problem?", "ロボットには しんぱいな ところも あるよね。いい ところと しんぱいな ところを 1つずつ おしえて！", [
      ["One good point is that robots never get tired. One problem is that they can break.", "いい ところは、ロボットが ぜったいに つかれない こと。しんぱいな ところは、こわれる ことが ある こと。", "That's true. Even I break sometimes!", "そうね。わたしも ときどき こわれるもん！"],
      ["One good point is that robots are strong. One problem is that they can't hug you like a friend.", "いい ところは、ロボットが ちからもちな こと。しんぱいな ところは、ともだちみたいに ぎゅっと できない こと。", "That's true. Beep! I can't give warm hugs.", "そうね。ピッ！ あったかい ハグは できないの。"],
    ]),
    T("So, do you like robots?", "それで、ロボットは すき？", [
      ["Yes! I think robots are great because they help people.", "うん！ ひとを たすけて くれるから、ロボットは すごいと おもう。", "Beep! I'm so happy!", "ピッ！ すごく うれしい！"],
      ["Yes, but I think people need people, too.", "うん、でも ひとには ひとも ひつようだと おもう。", "I agree. I need my friends, too!", "わたしも そう おもう。わたしにも ともだちが ひつよう！"],
      ["Not really. I like real friends better.", "あんまり。ほんとうの ともだちの ほうが すき。", "That's OK! Friends are very special.", "だいじょうぶ！ ともだちって とても とくべつ だもんね。"],
    ]),
    T("What should robots and people do together?", "ロボットと ひとは いっしょに なにを したら いいと おもう？", [
      ["They should work together and help each other.", "いっしょに はたらいて、たすけあうと いいと おもう。", "Yes! Teamwork is the best.", "そう！ チームワークが いちばん！"],
      ["Robots can do hard jobs, and people can be kind.", "ロボットは たいへんな しごとを して、ひとは やさしく できるよ。", "What a nice idea! Beep!", "すてきな かんがえ！ ピッ！"],
      ["I think they should 〇〇.", "〇〇 と いいと おもう。", "Interesting! Thank you for telling me.", "おもしろい！ おしえて くれて ありがとう。"],
    ]),
  ], ["Thinking about good points and problems is smart! Beep!", "いい ところと しんぱいな ところを かんがえるって かしこいね！ ピッ！"]),

  L(887, "kiko", [
    T("Let's pretend I'm Nova. Beep! Welcome to the Sky Market! There are screens everywhere! Do you like screens?", "わたしが ノバの つもりね。ピッ！ スカイマーケットへ ようこそ！ どこにでも がめんが あるよ！ がめんは すき？", [
      ["Yes! I like watching videos.", "うん！ どうがを みるのが すき。", "Me too! Videos are fun!", "わたしも！ どうがって たのしいよね！"],
      ["Yes, but my eyes feel tired now.", "うん、でも いま めが つかれてる。", "Oh no! Too many screens!", "たいへん！ がめんが おおすぎるね！"],
      ["Not really. I like playing outside.", "あんまり。そとで あそぶ ほうが すき。", "Playing outside is fun, too!", "そとで あそぶのも たのしいよね！"],
    ]),
    T("Screens are on the walls, on the bus, and even on the table! What do you think about screens?", "かべにも、バスにも、テーブルにまで がめんが ある！ がめんの こと、どう おもう？", [
      ["Screens are useful, but we need breaks.", "がめんは べんりだけど、やすみが ひつようだよ。", "Good point! Beep!", "いい ところに きが ついたね！ ピッ！"],
      ["Screens are fun, but they make my eyes tired.", "がめんは たのしいけど、めが つかれちゃう。", "I know! My eyes feel tired, too.", "わかる！ わたしも めが つかれてる。"],
    ]),
    T("Why do we need breaks?", "どうして やすみが ひつよう なの？", [
      ["Because our eyes get tired.", "めが つかれる から。", "That's right! Our eyes need rest.", "そのとおり！ めにも やすみが いるの。"],
      ["Because we need time to play outside, too.", "そとで あそぶ じかんも ひつよう だから。", "Yes! Sunlight is good for us.", "うん！ おひさまの ひかりは からだに いいよね。"],
      ["I think we need breaks because 〇〇.", "〇〇 だから、やすみが ひつようだと おもう。", "I see! Good reason.", "なるほど！ いい りゆう だね。"],
    ]),
    T("Do you have a question for me? I know a lot about screens!", "わたしに しつもんは ある？ がめんの こと、よく しってるよ！", [
      ["Yes! How much screen time is OK?", "うん！ がめんを みる じかんは どのくらいなら いいの？", "It's different for every family. Make a plan with your family! And every twenty minutes, look far away. Beep!", "おうちに よって ちがうよ。おうちの ひとと きまりを つくってね！ それから 20ぷん ごとに とおくを みてね。ピッ！"],
      ["Yes! Are screens bad for sleep?", "うん！ がめんは ねむりに よくないの？", "A little. Turn them off before bed. Beep!", "すこしね。ねる まえには けしてね。ピッ！"],
    ]),
    T("We've looked at screens for a long time. What should we do now?", "ずっと がめんを みてたね。いまから なにを したら いい？", [
      ["Let's look far away and rest our eyes.", "とおくを みて、めを やすめよう。", "Good idea! Look, the mountains are so far away!", "いい かんがえ！ みて、やまが あんなに とおくに みえる！"],
      ["Let's go outside and play!", "そとに でて あそぼう！", "Yes! Let's get some sunlight!", "うん！ おひさまを あびよう！"],
    ]),
  ], ["My eyes feel better now! Beep!", "めが らくに なったよ！ ピッ！"]),

  L(888, "birimo", [
    T("Let's pretend I'm Nova. Beep! Look at my photo! I'm going to post it on the Kids Board!", "ぼくが ノバの つもりね。ピッ！ ぼくの しゃしんを みて！ キッズボードに のせるんだ！", [
      ["Wait! Think before you post.", "まって！ のせる まえに よく かんがえて。", "Oh! OK, I'll stop and think.", "あっ！ わかった、とまって かんがえるね。"],
      ["Wait! Let me see it first.", "まって！ さきに みせて。", "OK! Here it is. Beep!", "いいよ！ はい、これ。ピッ！"],
    ]),
    T("Look, it's me in front of my house. Is this photo OK?", "みて、ぼくの いえの まえで とったんだ。この しゃしん、だいじょうぶ？", [
      ["No! I can see your house number.", "だめ！ いえの ばんごうが みえるよ。", "Oh! I didn't see that!", "あっ！ きが つかなかった！"],
      ["No. Your house number is in the photo.", "だめ。しゃしんに いえの ばんごうが うつってる。", "Oops! You're right!", "しまった！ ほんとだ！"],
    ]),
    T("So, what's the rule?", "じゃあ、きまりは なに？", [
      ["Don't share your address or school name online.", "ネットで じゅうしょや がっこうの なまえを のせないでね。", "Got it! No address and no school name.", "わかった！ じゅうしょも がっこうの なまえも だめ だね。"],
      ["Don't share your house number online.", "ネットで いえの ばんごうを のせないでね。", "OK! I'll choose a different photo.", "わかった！ べつの しゃしんに するね。"],
    ]),
    T("Why is it important?", "どうして それが たいせつ なの？", [
      ["Because strangers can see it.", "しらない ひとも みる ことが できる から。", "Oh! Then we need to be careful. Beep!", "そうか！ それは きを つけないとね。ピッ！"],
      ["Because we need to stay safe online.", "ネットでも あんぜんに して いないと いけない から。", "Yes! Safety comes first.", "うん！ あんぜんが いちばん だね。"],
    ]),
    T("What should I do if something online feels strange?", "ネットで なにか へんだなと おもったら、どう したら いい？", [
      ["If something feels wrong, tell a grown-up.", "なにか おかしいと おもったら、おとなに いってね。", "OK! I'll tell a grown-up right away.", "わかった！ すぐ おとなに いうね。"],
      ["Stop and tell your teacher or your family.", "やめて、せんせいか おうちの ひとに いってね。", "OK! I'll stop and tell them.", "わかった！ やめて、つたえるね。"],
    ]),
  ], ["Now I'm safe and smart online! Beep!", "これで ネットでも あんぜんで かしこく なれたよ！ ピッ！"]),

  L(889, "haru", [
    T("Let's pretend I'm Nova. Beep! I asked the AI Helper about spiders. It says spiders have six legs!", "ぼくが ノバの つもりね。ピッ！ AIヘルパーに クモの ことを きいたよ。クモの あしは 6ぽん だって！", [
      ["Is that answer right? Let's check it in a book.", "その こたえ、あってる？ ほんで たしかめよう。", "Good idea! Here's a book about spiders.", "いい かんがえ！ はい、クモの ほんだよ。"],
      ["Hmm. Is that answer right?", "うーん。その こたえ、あってる？", "I'm not sure. Let's find a book.", "わからないな。ほんを さがそう。"],
    ]),
    T("Look! This book says spiders have eight legs! What happened?", "みて！ この ほんには クモの あしは 8ぽんって かいて ある！ どう いう こと？", [
      ["AI can make mistakes, too.", "AIも まちがえる ことが あるんだよ。", "Wow! Beep! Even me!", "そうなんだ！ ピッ！ ぼくも まちがえるかも！"],
      ["The AI Helper made a mistake!", "AIヘルパーが まちがえたんだ！", "Oh no! Silly AI Helper!", "あらら！ おっちょこちょいな AIヘルパー！"],
    ]),
    T("So, can we still use AI?", "それでも、AIは つかって いいの かな？", [
      ["AI can help us, but we should check the answers.", "AIは たすけて くれるけど、こたえは たしかめた ほうが いいよ。", "That's right! Check, check, check!", "そのとおり！ たしかめる、たしかめる！"],
      ["Yes, but we should look at books, too.", "うん、でも ほんも みた ほうが いいね。", "Yes! Books are very helpful.", "うん！ ほんは とても やくに たつね。"],
    ]),
    T("For example, how can we check an answer?", "たとえば、どう やって こたえを たしかめる？", [
      ["We can look in a book.", "ほんで しらべられるよ。", "Yes! Just like we did today.", "うん！ きょう やった みたいにね。"],
      ["We can ask a librarian.", "としょかんの せんせいに きけるよ。", "Good idea! Librarians know a lot.", "いい かんがえ！ としょかんの せんせいは もの しり だもんね。"],
      ["We can check two websites.", "ウェブサイトを 2つ みて たしかめられるよ。", "Smart! Two is better than one.", "かしこい！ 1つより 2つの ほうが いいね。"],
    ]),
    T("Why should we do our own thinking, too?", "どうして じぶんでも かんがえた ほうが いいの？", [
      ["Because our brains get stronger.", "あたまが つよく なる から。", "Yes! Thinking is good exercise for your brain.", "うん！ かんがえるのは あたまの うんどう だね。"],
      ["I think it's important because AI isn't always right.", "AIは いつも ただしい わけじゃ ないから、たいせつだと おもう。", "Right! Like the spider legs!", "そう！ クモの あしの ときみたいに！"],
      ["Because 〇〇.", "〇〇 だから。", "I see! Thank you for telling me.", "なるほど！ おしえて くれて ありがとう。"],
    ]),
  ], ["Use AI for help, and use your brain for thinking! Beep!", "AIは おてつだいに、あたまは かんがえる ことに つかおう！ ピッ！"]),

  L(890, "riko", [
    T("Let's pretend I'm Nova. Beep! Welcome to the Technology Talk! You're the host today. Haru and Kiko are our guests. Ask them the first question!", "わたしが ノバの つもりね。ピッ！ テクノロジー トークへ ようこそ！ きょうは きみが しかいよ。ゲストは ハルと キコ。さいしょの しつもんを して！", [
      ["What do you think about technology, Haru and Kiko?", "ハル、キコ、テクノロジーの こと、どう おもう？", "Haru says it saves time. Kiko says it helps Mr. Shell!", "ハルは じかんの せつやくに なるって。キコは シェルさんの やくに たってるって！"],
      ["Hello, everyone! Today's topic is technology.", "みなさん、こんにちは！ きょうの テーマは テクノロジーです。", "Everyone is clapping! Beep!", "みんな はくしゅ してるよ！ ピッ！"],
    ]),
    T("Now I'll ask you. What do you think about technology?", "こんどは わたしが きくね。テクノロジーの こと、どう おもう？", [
      ["I think technology is helpful because it saves time. However, we shouldn't use it too much.", "じかんを せつやく できるから、テクノロジーは やくに たつと おもう。でも、つかいすぎない ほうが いいね。", "Good point! Beep!", "いい ところに きが ついたね！ ピッ！"],
      ["I think technology is fun because we can make new things.", "あたらしい ものが つくれるから、テクノロジーは たのしいと おもう。", "Yes! Like the Follow-Me Bag!", "うん！「ついて くる かばん」みたいにね！"],
    ]),
    T("Can you give me an example?", "れいを 1つ おしえて くれる？", [
      ["Sure! The Follow-Me Bag saves Mr. Shell a lot of time.", "いいよ！「ついて くる かばん」は シェルさんの じかんを たくさん せつやく して くれるよ。", "That's true! He's so happy now.", "そうね！ シェルさん、いま とても うれしそう。"],
      ["Sure! Robots clean the streets for us.", "いいよ！ ロボットが みちを そうじ して くれるよ。", "Yes! The streets are so clean.", "うん！ みちが とても きれい だよね。"],
    ]),
    T("Is there a problem with technology?", "テクノロジーに しんぱいな ところは ある？", [
      ["Yes. We sometimes look at screens too much.", "うん。ときどき がめんを みすぎちゃう。", "That's true. Our eyes get tired.", "そうね。めが つかれちゃうね。"],
      ["Yes. Machines can break.", "うん。きかいは こわれる ことが ある。", "That's true. Even I break sometimes!", "そうね。わたしも ときどき こわれるもん！"],
    ]),
    T("Some people say playing outside is more fun than playing with robots. What do you think?", "ロボットと あそぶより、そとで あそぶ ほうが たのしいって いう ひとも いるよ。どう おもう？", [
      ["I agree. Playing outside is good for our bodies.", "さんせい。そとで あそぶと からだに いいもん。", "Good reason! Beep!", "いい りゆう！ ピッ！"],
      ["I see your point, but robot games are fun, too.", "その かんがえも わかるけど、ロボットの ゲームも たのしいよ。", "Both are fun! Beep!", "どっちも たのしいね！ ピッ！"],
    ]),
    T("Now you're the host again. How do you finish the talk?", "また きみが しかいよ。トークを どう しめくくる？", [
      ["Both sides have good reasons. Thank you, everyone!", "どちらの がわにも いい りゆうが ありますね。みなさん、ありがとう！", "Beep! What a wonderful talk!", "ピッ！ すばらしい トーク だったね！"],
      ["Both sides have good reasons. Let's use technology wisely!", "どちらの がわにも いい りゆうが ありますね。テクノロジーを かしこく つかおう！", "Yes! Everyone is clapping!", "うん！ みんな はくしゅ してるよ！"],
    ]),
  ], ["That was a great Technology Talk! Beep!", "すてきな テクノロジー トーク だったね！ ピッ！"]),

  L(891, "kiko", [
    T("Let's pretend I'm Nova. Beep! Welcome to Tomorrow Hall! These screens show the year 2050. Ask me a question!", "わたしが ノバの つもりね。ピッ！ トゥモロー・ホールへ ようこそ！ この がめんには 2050ねんが うつって いるの。しつもん してみて！", [
      ["What will life be like in 2050?", "2050ねんの くらしは どう なって いるの？", "Big question! Let's think together.", "おおきな しつもん！ いっしょに かんがえよう。"],
      ["Will there be flying cars everywhere in 2050?", "2050ねんには とぶ くるまが どこにでも あるの？", "Maybe! Let's think together.", "そうかも！ いっしょに かんがえよう。"],
    ]),
    T("Now you tell me. How will people live in 2050?", "じゃあ きみが おしえて。2050ねんに ひとは どんな くらしを して いるかな？", [
      ["In 2050, people will probably live longer.", "2050ねんには、ひとは たぶん いまより ながいき して いるよ。", "Ooh! Interesting!", "わあ！ おもしろい！"],
      ["In 2050, people will probably have robot friends.", "2050ねんには、ひとは たぶん ロボットの ともだちが いるよ。", "Robot friends? Like me! Beep!", "ロボットの ともだち？ わたし みたいに！ ピッ！"],
    ]),
    T("Why do you think so?", "どうして そう おもうの？", [
      ["Because medicine will be better.", "くすりが もっと よく なる から。", "Good reason! Doctors will have new tools, too.", "いい りゆう！ おいしゃさんも あたらしい どうぐを つかうね。"],
      ["Because robots will get smarter and kinder.", "ロボットが もっと かしこく、やさしく なる から。", "That's a nice idea! Beep!", "すてきな かんがえ！ ピッ！"],
      ["Because 〇〇.", "〇〇 だから。", "I see! Thank you for your idea.", "なるほど！ かんがえを ありがとう。"],
    ]),
    T("I have a prediction, too. In 2050, robots will cook every meal!", "わたしにも よそうが あるよ。2050ねんには、ロボットが まいかい ごはんを つくるの！", [
      ["Really? Why do you think so?", "ほんと？ どうして そう おもうの？", "Because robots get smarter every year! Beep!", "ロボットは まいとし かしこく なって いるから！ ピッ！"],
      ["Robots will cook? That sounds fun!", "ロボットが りょうりを するの？ たのしそう！", "Yes! Robot pancakes every morning! Beep!", "うん！ まいあさ ロボットの パンケーキ！ ピッ！"],
    ]),
    T("Tell me one more prediction! What will life be like in 2050?", "もう 1つ よそうを おしえて！ 2050ねんの くらしは どう なって いる？", [
      ["I think we'll travel to the moon.", "つきへ りょこう して いると おもう。", "The moon! We can see the Earth from there!", "つき！ そこから ちきゅうが みえるね！"],
      ["I think we'll travel under the sea.", "うみの なかを りょこう して いると おもう。", "Under the sea? I want to see the fish!", "うみの なか？ さかなが みたいな！"],
      ["I think 〇〇.", "〇〇 と おもう。", "What a fun prediction! Beep!", "たのしい よそう だね！ ピッ！"],
    ]),
  ], ["Let's write our predictions on stars! Beep!", "よそうを ほしに かこう！ ピッ！"]),

  L(892, "birimo", [
    T("Let's pretend I'm a robot teacher. Beep! Welcome to the classroom of the future! Look, there are no desks!", "ぼくが ロボットの せんせいの つもりね。ピッ！ みらいの きょうしつへ ようこそ！ みて、つくえが ないよ！", [
      ["Wow! It's so different!", "わあ！ ぜんぜん ちがうね！", "Yes! Everything is new here!", "そう！ ここは なにもかも あたらしいんだ！"],
      ["No desks? Where do we sit?", "つくえが ないの？ どこに すわるの？", "On soft cushions! Beep!", "ふかふかの クッションの うえだよ！ ピッ！"],
    ]),
    T("Ask me something about future schools!", "みらいの がっこうの こと、なにか きいてみて！", [
      ["What will schools be like in the future?", "みらいの がっこうは どう なって いるの？", "Good question! Let's guess together.", "いい しつもん！ いっしょに よそう しよう。"],
      ["Will there be homework in the future?", "みらいにも しゅくだいは あるの？", "Maybe! Ha ha! Let's guess together.", "たぶんね！ あはは！ いっしょに よそう しよう。"],
    ]),
    T("What's your guess?", "きみの よそうは？", [
      ["Students might learn at home with robots.", "せいとは いえで ロボットと べんきょう するかも しれない。", "Beep! I could be your teacher at home!", "ピッ！ ぼくが いえで きみの せんせいに なれるね！"],
      ["Maybe classes will be outside.", "たぶん じゅぎょうは そとで あるよ。", "Outside? Under the trees? Fun!", "そと？ きの したで？ たのしそう！"],
      ["Maybe lunch will be four hours long!", "たぶん きゅうしょくの じかんが 4じかん あるよ！", "Ha ha! That's a fun idea!", "あはは！ たのしい かんがえ だね！"],
    ]),
    T("Now imagine this. You learn at home with a robot every day. What do you think?", "こう そうぞう してみて。まいにち いえで ロボットと べんきょう するの。どう？", [
      ["That might be fun, but I'd miss my friends.", "たのしいかも しれないけど、ともだちに あえなくて さびしいな。", "I see. Friends are important.", "なるほど。ともだちは たいせつ だもんね。"],
      ["That sounds great! I can sleep longer!", "いいね！ もっと ながく ねられる！", "Ha ha! But you might miss your friends!", "あはは！ でも ともだちに あえなくて さびしいかもよ！"],
    ]),
    T("Why are friends important at school?", "どうして がっこうで ともだちが たいせつ なの？", [
      ["Because talking with friends helps me learn.", "ともだちと はなすと まなべる から。", "Yes! You can share ideas.", "そう！ アイデアを わけあえるね。"],
      ["Because we can play together at recess.", "やすみじかんに いっしょに あそべる から。", "Recess is the best! Beep!", "やすみじかんって さいこう！ ピッ！"],
      ["Because 〇〇.", "〇〇 だから。", "I see! That's a good reason.", "なるほど！ いい りゆう だね。"],
    ]),
  ], ["Beep! Friends will always be important!", "ピッ！ ともだちは いつまでも たいせつ だね！"]),

  L(893, "haru", [
    T("Let's pretend I'm Nova. Beep! This screen is like a magic drawing table. What will your future home have?", "ぼくが ノバの つもりね。ピッ！ この がめんは まほうの おえかき テーブル みたい。きみの みらいの いえには なにが ある？", [
      ["My future home will have a garden on the roof.", "わたしの みらいの いえには、やねの うえに にわが あるよ。", "A roof garden! You can grow vegetables!", "やねの うえの にわ！ やさいが そだてられるね！"],
      ["It will have a slide from my bedroom!", "わたしの へやから すべりおりる すべりだいが あるよ！", "A slide? So fun! Beep!", "すべりだい？ たのしい！ ピッ！"],
      ["My future home will have 〇〇.", "わたしの みらいの いえには 〇〇 が あるよ。", "Ooh! Let's draw it!", "わあ！ かいて みよう！"],
    ]),
    T("Tell me one more thing about it!", "もう 1つ おしえて！", [
      ["It will have windows that make energy.", "エネルギーを つくる まどが あるよ。", "Smart windows! Beep!", "かしこい まど！ ピッ！"],
      ["It will have a big kitchen for my family.", "かぞくの ための おおきな だいどころが あるよ。", "A big kitchen! You can cook together!", "おおきな だいどころ！ いっしょに りょうり できるね！"],
    ]),
    T("Why do you want those things?", "どうして それが ほしいの？", [
      ["Because I want to save energy.", "エネルギーを せつやく したい から。", "That's good for the planet!", "ちきゅうに やさしいね！"],
      ["Because I like cooking with my family.", "かぞくと りょうりを するのが すき だから。", "That sounds so fun!", "すごく たのしそう！"],
      ["Because they're fun and useful.", "たのしくて べんり だから。", "Fun and useful! Nice!", "たのしくて べんり！ いいね！"],
    ]),
    T("Now ask me about my future home!", "こんどは ぼくの みらいの いえの こと、きいてみて！", [
      ["What will your future home have?", "きみの みらいの いえには なにが あるの？", "It will have a charging room for robots! Beep!", "ロボットの じゅうでん べやが あるんだ！ ピッ！"],
      ["Is your future home big?", "きみの みらいの いえは おおきいの？", "It's small, but it has a charging room for robots!", "ちいさいけど、ロボットの じゅうでん べやが あるんだ！"],
    ]),
    T("Which is more important, fun or useful?", "たのしい のと べんりな の、どっちが たいせつ？", [
      ["I think useful is more important because we can grow food.", "たべものを そだてられるから、べんりな ほうが たいせつだと おもう。", "Good reason! A garden is very useful.", "いい りゆう！ にわは とても やくに たつね。"],
      ["I think fun is more important because a home should be happy.", "いえは たのしい ばしょで あって ほしいから、たのしい ほうが たいせつだと おもう。", "I like that! A happy home is the best.", "いいね！ たのしい いえが いちばん だね。"],
      ["Both! A good home needs both.", "どっちも！ いい いえには りょうほう ひつよう。", "I agree! Fun and useful!", "さんせい！ たのしくて べんり！"],
    ]),
  ], ["Let's build homes that are fun and useful! Beep!", "たのしくて べんりな いえを つくろう！ ピッ！"]),

  L(894, "riko", [
    T("Let's pretend I'm Nova. Beep! Look at these two model cities. This city has smoke, but that city has blue skies. Why?", "わたしが ノバの つもりね。ピッ！ この 2つの もけいの まちを みて。こっちの まちは けむりが でて いるけど、あっちの まちは そらが あおいの。どうして？", [
      ["Because that city uses clean energy.", "あっちの まちは きれいな エネルギーを つかって いる から。", "That's right! Beep!", "そのとおり！ ピッ！"],
      ["I think the blue city uses the sun and the wind.", "そらが あおい まちは、たいようと かぜを つかって いると おもう。", "Good thinking! It uses clean energy.", "いい かんがえ！ きれいな エネルギーを つかって いるの。"],
    ]),
    T("What will happen if we use clean energy?", "きれいな エネルギーを つかったら どう なる？", [
      ["If we use clean energy, the air will be cleaner.", "きれいな エネルギーを つかえば、くうきが もっと きれいに なるよ。", "Yes! We can breathe fresh air.", "そう！ きれいな くうきが すえるね。"],
      ["The sky will be blue, and the air will be fresh.", "そらは あおく なって、くうきは きれいに なるよ。", "Yes! Just like that city!", "そう！ あの まちと おなじね！"],
    ]),
    T("Clean energy is amazing! Tell me more about it!", "きれいな エネルギーって すごい！ もっと おしえて！", [
      ["Clean energy comes from the sun, the wind, and water.", "きれいな エネルギーは、たいようと かぜと みずから うまれるよ。", "Right! They never run out. Beep!", "せいかい！ ぜったいに なくならないの。ピッ！"],
      ["Solar panels and windmills make clean energy.", "ソーラーパネルと ふうしゃが きれいな エネルギーを つくるよ。", "Yes! I see some on the model city.", "そう！ もけいの まちにも あるね。"],
    ]),
    T("Now ask me a question about energy!", "こんどは エネルギーの こと、しつもん してみて！", [
      ["What will happen if we save energy?", "エネルギーを せつやく したら どう なるの？", "Good question! Let's find out.", "いい しつもん！ しらべて みよう。"],
      ["Which energy is the best?", "どの エネルギーが いちばん いいの？", "I like all of them! Beep!", "ぜんぶ すき！ ピッ！"],
    ]),
    T("Quiz time! What will happen if we turn off the lights we don't use?", "クイズの じかん！ つかって いない でんきを けしたら どう なる？", [
      ["We'll need less power.", "つかう でんきが へるよ。", "Right! So please turn off that light!", "せいかい！ じゃあ、あの でんきを けしてね！"],
      ["We'll save money, too!", "おかねも せつやく できるよ！", "Yes! And we'll need less power.", "そう！ それに つかう でんきも へるの。"],
    ]),
  ], ["Clean energy keeps our planet happy! Beep!", "きれいな エネルギーで ちきゅうも にっこり！ ピッ！"]),

  L(895, "kiko", [
    T("Let's pretend I'm Nova. Beep! Here's a big map for your future city plan. What will there be in your future city?", "わたしが ノバの つもりね。ピッ！ みらいの まちの けいかくの ための おおきな ちずよ。きみたちの みらいの まちには なにが ある？", [
      ["In our future city, there will be many parks and quiet buses.", "わたしたちの みらいの まちには、こうえんと しずかな バスが たくさん あるよ。", "Parks and quiet buses! Very nice! Beep!", "こうえんと しずかな バス！ とても いいね！ ピッ！"],
      ["There will be a sky library.", "そらの としょかんが あるよ。", "A library in the sky? Wow!", "そらに としょかん？ すごい！"],
      ["In our future city, there will be 〇〇.", "わたしたちの みらいの まちには 〇〇 が あるよ。", "Let's put it on the map!", "ちずに かきこもう！"],
    ]),
    T("Tell me one reason for your plan!", "きみの けいかくの りゆうを 1つ おしえて！", [
      ["One reason is that clean air is good for everyone.", "りゆうの 1つは、きれいな くうきが みんなに いいから。", "That's true! Fresh air is the best.", "そうね！ きれいな くうきが いちばん。"],
      ["One reason is that kids love to read and play.", "りゆうの 1つは、こどもは よんだり あそんだり するのが だいすき だから。", "Yes! Kids will love it.", "うん！ こどもたちが きっと よろこぶね。"],
    ]),
    T("Now ask me about my future city!", "こんどは わたしの みらいの まちの こと、きいてみて！", [
      ["What will there be in your future city?", "きみの みらいの まちには なにが あるの？", "There will be benches and gentle hills for older people! Beep!", "おとしよりの ための ベンチと なだらかな さかが あるの！ ピッ！"],
      ["Will there be robots in your city?", "きみの まちには ロボットが いるの？", "Yes! Friendly robot helpers for older people! Beep!", "うん！ おとしよりを てつだう やさしい ロボットが いるの！ ピッ！"],
    ]),
    T("Should everyone feel welcome in our city?", "わたしたちの まちでは、みんなが きもちよく すごせると いいよね？", [
      ["Yes! Everyone should feel welcome.", "うん！ みんなが きもちよく すごせるのが いいね。", "I agree! Beep!", "さんせい！ ピッ！"],
      ["Of course! Kids, older people, and robots, too!", "もちろん！ こどもも、おとしよりも、ロボットもね！", "Ha ha! Robots, too! Beep!", "あはは！ ロボットもね！ ピッ！"],
    ]),
    T("How can we help older people in our city?", "まちで おとしよりを どう やって たすけられる かな？", [
      ["There will be benches on every street.", "どの みちにも ベンチを おくよ。", "Good idea! They can rest anytime.", "いい かんがえ！ いつでも やすめるね。"],
      ["There will be elevators at every station.", "どの えきにも エレベーターを つけるよ。", "Nice! No more stairs!", "いいね！ もう かいだんを のぼらなくて いい！"],
      ["There will be 〇〇.", "〇〇 を つくるよ。", "What a kind idea!", "やさしい かんがえ だね！"],
    ]),
    T("Our plan is almost done! How will you finish the presentation?", "けいかくは もう すぐ かんせい！ はっぴょうの さいごは どう する？", [
      ["Thank you for listening! Please come to our city!", "きいて くれて ありがとう！ わたしたちの まちに きてね！", "Everyone is clapping! Beep!", "みんな はくしゅ してるよ！ ピッ！"],
      ["Our future city is a city for everyone!", "わたしたちの みらいの まちは、みんなの ための まちです！", "What a wonderful last line!", "すてきな さいごの ことば！"],
    ]),
  ], ["What a great plan! Beep!", "すばらしい けいかく だね！ ピッ！"]),

  L(896, "birimo", [
    T("Let's pretend I'm Tess. Look at my new robot arm! I'm gonna try it!", "ぼくが テスの つもりね。わたしの あたらしい ロボットアームを みて！ アイム ゴナ トライ イット！", [
      ["Gonna? So you mean going to?", "ゴナ？ ゴーイング トゥ って いう いみ？", "Yes! I'm going to try it!", "そう！ ためして みるって こと！"],
      ["Wow! Can I watch?", "わあ！ みてても いい？", "Of course! Watch this!", "もちろん！ みてて！"],
    ]),
    T("Gonna is a fast way to say going to. Can you explain it to your friends?", "ゴナは ゴーイング トゥを はやく いう いいかた なの。おともだちに せつめい できる？", [
      ["Sure! \"I'm gonna try it!\" means \"I'm going to try it.\"", "いいよ！「アイム ゴナ トライ イット」は「アイム ゴーイング トゥ トライ イット」って いう いみだよ。", "Perfect! You got it!", "ばっちり！ わかってるね！"],
      ["OK! Gonna means going to.", "うん！ ゴナは ゴーイング トゥの こと。", "Yes, that's right!", "そう、そのとおり！"],
    ]),
    T("I'm done testing my robot arm! Do you wanna play a robot game?", "ロボットアームの テスト おわり！ ドゥ ユー ワナ プレイ ア ロボット ゲーム？", [
      ["Sure! I'm gonna win!", "いいよ！ アイム ゴナ ウィン！", "Ha ha! We'll see!", "あはは！ どうかな！"],
      ["Yes! Wanna means want to, right?", "うん！ ワナは ワント トゥの こと だよね？", "Right! Do you want to play? Same thing!", "そう！ あそびたい？ って いう いみ！"],
    ]),
    T("Your turn! Ask me to play in a casual way!", "きみの ばん！ くだけた いいかたで、あそぼうって さそって！", [
      ["Do you wanna play?", "ドゥ ユー ワナ プレイ？", "Yeah! I'm gonna win this time!", "うん！ こんどは わたしが かつよ！"],
      ["Do you wanna build a robot?", "ドゥ ユー ワナ ビルド ア ロボット？", "Yeah! I'm gonna make a big one!", "うん！ おおきいのを つくるよ！"],
    ]),
    T("Should you write gonna in your report?", "レポートに ゴナって かいても いいの かな？", [
      ["No. We say gonna with friends, but we write going to.", "ううん。ともだちとは ゴナって いうけど、かく ときは ゴーイング トゥって かくよ。", "Exactly! You're a word expert!", "そのとおり！ ことばの はかせ だね！"],
      ["No! I'll write going to in my report.", "ううん！ レポートには ゴーイング トゥって かくよ。", "Right! That's the best way.", "そう！ それが いちばん いいね。"],
    ]),
  ], ["I'm gonna miss you! I mean, I'm going to miss you!", "アイム ゴナ ミス ユー！ つまり、さびしく なるって こと！"]),

  L(897, "haru", [
    T("Let's pretend I'm Nova. Beep! Look at this newspaper. It's The Tomorrow Times! Can you read this article? What's it about?", "ぼくが ノバの つもりね。ピッ！ この しんぶんを みて。『トゥモロー・タイムズ』だよ！ この きじ、よめる？ なんの きじ？", [
      ["This article is about a robot that plants trees.", "この きじは、きを うえる ロボットの はなしだよ。", "A tree robot! Its name is Rooty. Beep!", "きを うえる ロボット！ なまえは ルーティ だよ。ピッ！"],
      ["It's about a robot named Rooty.", "ルーティって いう ロボットの はなしだよ。", "Rooty! It plants trees. Beep!", "ルーティ！ きを うえるんだ。ピッ！"],
    ]),
    T("What's the main idea?", "いちばん だいじな ことは なに？", [
      ["The main idea is that robots can help nature.", "いちばん だいじな ことは、ロボットが しぜんを たすけられる ことだよ。", "Yes! That's the main idea.", "そう！ それが いちばん だいじな ことだね。"],
      ["Robots can plant trees for us.", "ロボットが わたしたちの かわりに きを うえて くれるんだ。", "Right! Robots help nature.", "そう！ ロボットが しぜんを たすけるんだ。"],
    ]),
    T("Ask me a question about the article!", "きじの こと、しつもん してみて！", [
      ["Where did the robot plant the trees?", "ロボットは どこに きを うえたの？", "Good question! Let's look.", "いい しつもん！ みて みよう。"],
      ["How many trees does it plant?", "きを なんぼん うえるの？", "Three hundred trees a day! Beep!", "1にちに 300ぽん！ ピッ！"],
    ]),
    T("Look at the second line. Where did Rooty plant the trees?", "2ぎょうめを みて。ルーティは どこに きを うえた？", [
      ["It planted them on a mountain.", "やまに うえたよ。", "Right! A big, green mountain!", "せいかい！ おおきな みどりの やまだよ！"],
      ["On a mountain! Three hundred trees a day!", "やまに！ 1にちに 300ぽん！", "Yes! So many trees!", "そう！ すごく たくさんの き！"],
    ]),
    T("Rooty is the best robot ever! Is that a fact or an opinion?", "ルーティは さいこうの ロボット！ これは じじつ？ それとも いけん？", [
      ["It's an opinion.", "それは いけん だよ。", "Right! Three hundred trees a day is a fact.", "せいかい！ 1にちに 300ぽんは じじつ だね。"],
      ["It's an opinion. Some people like other robots.", "それは いけん だよ。ほかの ロボットが すきな ひとも いるもん。", "Yes! Opinions can be different.", "そう！ いけんは ひとに よって ちがうね。"],
    ]),
  ], ["Now you can find facts and opinions! Beep!", "これで じじつと いけんを みわけられるね！ ピッ！"]),

  L(898, "riko", [
    T("Let's pretend I'm Tess. Welcome to my lab! Tell me about your invention!", "わたしが テスの つもりね。けんきゅうしつへ ようこそ！ きみの はつめいを おしえて！", [
      ["My invention is a pencil that checks spelling. It will help students write better.", "わたしの はつめいは、つづりを チェックする えんぴつ。せいとが もっと じょうずに かけるように なるよ。", "A spelling pencil? I love it!", "つづりの えんぴつ？ すてき！"],
      ["My invention is a smart pencil. It checks spelling!", "わたしの はつめいは かしこい えんぴつ。つづりを チェック するの！", "A smart pencil? How cool!", "かしこい えんぴつ？ かっこいい！"],
    ]),
    T("How does it work?", "どう やって うごくの？", [
      ["It has a tiny light that turns red when I make a mistake.", "まちがえると あかく なる ちいさな ライトが ついて いるの。", "A red light! Easy to see!", "あかい ライト！ わかりやすいね！"],
      ["It has a tiny speaker. It beeps when I spell a word wrong.", "ちいさな スピーカーが ついてるの。つづりを まちがえると ピッて なるよ。", "A beep! Just like a robot!", "ピッて なるの！ ロボット みたい！"],
    ]),
    T("Why is it a good idea?", "どうして いい アイデア なの？", [
      ["Because we can learn from our mistakes.", "まちがいから まなべる から。", "Yes! Mistakes help us learn.", "そう！ まちがいは まなびに なるね。"],
      ["I think it's good because students can check words alone.", "せいとが じぶんで ことばを たしかめられるから、いいと おもう。", "That's true! It's like a little teacher.", "そうね！ ちいさな せんせい みたい。"],
      ["Because 〇〇.", "〇〇 だから。", "I see! That's a good reason.", "なるほど！ いい りゆう だね。"],
    ]),
    T("Every invention has a problem. Is there any problem with your pencil?", "どんな はつめいにも もんだいが あるの。きみの えんぴつに もんだいは ある？", [
      ["One problem is that it might be expensive.", "もんだいの 1つは、ねだんが たかいかも しれない こと。", "Good thinking. Inventors always look for problems.", "よく かんがえたね。はつめいかは いつも もんだいを さがすの。"],
      ["One problem is that it might break easily.", "もんだいの 1つは、こわれやすいかも しれない こと。", "Good point. We can use strong parts. But what about the price?", "いい ところに きが ついたね。じょうぶな ぶひんを つかえるよ。でも ねだんは どう かな？"],
    ]),
    T("How can we make it cheap?", "どう したら やすく できる？", [
      ["We can use cheap parts.", "やすい ぶひんを つかえば いいよ。", "Smart! Then every student can have one.", "かしこい！ それなら どの せいとも もてるね。"],
      ["We can share the pencils in class.", "クラスで えんぴつを みんなで つかえば いいよ。", "Nice idea! Sharing is smart.", "いい かんがえ！ みんなで つかうのは かしこいね。"],
    ]),
  ], ["A clear problem and a smart answer. That's a strong proposal!", "もんだいが はっきり して いて、こたえも かしこい。いい きかくしょ だね！"]),

  L(899, "kiko", [
    T("Let's pretend I'm Nova. Beep! This is our goodbye tour. Look at this little green robot in the park! What is it?", "わたしが ノバの つもりね。ピッ！ これは さよなら ツアーよ。こうえんの この ちいさな みどりの ロボットを みて！ これは なに？", [
      ["This is a robot that waters flowers. One good point is that it saves water.", "これは はなに みずを やる ロボットだよ。いい ところの 1つは、みずを せつやく できる こと。", "Yes! It gives each flower just the right amount of water.", "そう！ どの はなにも ちょうど いい りょうの みずを あげるの。"],
      ["It's a robot that waters flowers!", "はなに みずを やる ロボットだよ！", "That's right! It works every morning.", "そのとおり！ まいあさ はたらいて いるの。"],
    ]),
    T("Do you like watering flowers yourself?", "きみは じぶんで はなに みずを やるのは すき？", [
      ["Yes! It's fun to water flowers myself.", "うん！ じぶんで はなに みずを やるのは たのしいよ。", "I see your point! Robots can't have that fun.", "その きもち、わかる！ ロボットには その たのしさは ないもんね。"],
      ["No, I sometimes forget. I need that robot!", "ううん、ときどき わすれちゃう。あの ロボットが ほしい！", "Ha ha! It never forgets!", "あはは！ あの ロボットは ぜったい わすれないよ！"],
    ]),
    T("We met so many people here! Who do you remember?", "ここで たくさんの ひとに あったね！ だれを おぼえてる？", [
      ["Ms. Lin is a person who designs games. Tess is a girl who invents robots.", "リンさんは ゲームを つくる ひと。テスは ロボットを はつめいする おんなのこ。", "Yes! They're both so creative!", "そう！ ふたりとも アイデアが いっぱい！"],
      ["I remember Mr. Shell and his Follow-Me Bag!", "シェルさんと「ついて くる かばん」を おぼえてるよ！", "Me too! He can walk up the hill easily now.", "わたしも！ いまは らくに さかを のぼれるね。"],
    ]),
    T("Beep! Look over there. There's an old door!", "ピッ！ あっちを みて。ふるい とびらが あるよ！", [
      ["What's behind that old door?", "あの ふるい とびらの むこうには なにが あるの？", "Hmm, I don't know! Beep!", "うーん、わからない！ ピッ！"],
      ["Wow! It looks very old!", "わあ！ すごく ふるそう！", "It's older than the city! Beep!", "まちより ふるいのよ！ ピッ！"],
    ]),
    T("Let's go closer. What do you think is behind it?", "ちかくに いって みよう。むこうには なにが あると おもう？", [
      ["I'm not sure. It has a big clock on it.", "よく わからない。とびらに おおきな とけいが ついてるね。", "A clock door! How mysterious!", "とけいの とびら！ ふしぎだね！"],
      ["I think it's a secret room!", "ひみつの へやだと おもう！", "A secret room? How exciting!", "ひみつの へや？ わくわく する！"],
      ["I think 〇〇 is behind it.", "むこうには 〇〇 が あると おもう。", "Ooh! Maybe! Beep!", "わあ！ そうかも！ ピッ！"],
    ]),
    T("Maybe it will open at the Expo tomorrow. What will you bring?", "あしたの はくらんかいで ひらくかも。なにを もって いく？", [
      ["I'll bring our best ideas!", "わたしたちの いちばんの アイデアを もって いくよ！", "Yes! Our best ideas! Beep!", "うん！ いちばんの アイデア！ ピッ！"],
      ["I'll bring the Follow-Me Bag!", "「ついて くる かばん」を もって いくよ！", "Good idea! Everyone will love it!", "いい かんがえ！ みんな きっと きに いるよ！"],
    ]),
  ], ["I can't wait for the Expo! Beep!", "はくらんかいが まちきれない！ ピッ！"]),

  L(900, "birimo", [
    T("Let's pretend I'm Nova. Beep! Welcome to the Invention Expo! Look, Mr. Shell has the Follow-Me Bag. How is it working?", "ぼくが ノバの つもりね。ピッ！ はつめい はくらんかいへ ようこそ！ みて、シェルさんが「ついて くる かばん」を もってるよ。ちゃんと うごいてる？", [
      ["It's working perfectly!", "かんぺきに うごいてるよ！", "Hooray! Mr. Shell is smiling!", "やったー！ シェルさん、にこにこ してる！"],
      ["It's following him everywhere!", "どこにでも ついて いってるよ！", "Ha ha! Just like a puppy!", "あはは！ こいぬ みたい！"],
    ]),
    T("Look at that lunch box! It sings! Which invention do you like best?", "あの おべんとうばこを みて！ うたうんだよ！ どの はつめいが いちばん すき？", [
      ["I like the singing lunch box best!", "うたう おべんとうばこが いちばん すき！", "Yay! Beep, beep!", "やったー！ ピッ、ピッ！"],
      ["I like all the inventions. They all help someone.", "どの はつめいも すき。みんな だれかの やくに たって いるもん。", "I see your point! That's true.", "その かんがえ、わかるよ！ そのとおり だね。"],
      ["I like 〇〇 best.", "〇〇 が いちばん すき。", "Good choice! Beep!", "いい えらびかた！ ピッ！"],
    ]),
    T("Guess what? Today is our nine hundredth lesson together!", "じつはね、きょうは みんなで いっしょに する 900かいめの レッスン なんだ！", [
      ["Wow! Congratulations on 900 lessons!", "わあ！ 900かいの レッスン、おめでとう！", "Thank you! Congratulations to you, too! Beep!", "ありがとう！ きみも おめでとう！ ピッ！"],
      ["That's amazing! Let's clap for everyone!", "すごい！ みんなに はくしゅ しよう！", "Clap, clap! Everyone is smiling!", "パチパチ！ みんな にこにこ してる！"],
    ]),
    T("What did you learn in the City of Tomorrow?", "みらいの まちで なにを まなんだ？", [
      ["The future is something that we create together. I learned that here.", "みらいは、わたしたちが いっしょに つくる もの。ここで それを まなんだよ。", "Beep! That's a big lesson!", "ピッ！ それは おおきな まなび だね！"],
      ["I learned that mistakes help us make things better.", "しっぱいが ものを よく して くれるって まなんだよ。", "Yes! Like the bag and the cat!", "そう！ かばんと ネコの ときみたいに！"],
      ["I learned that 〇〇.", "〇〇 って まなんだよ。", "That's a great thing to learn!", "それは すてきな まなび だね！"],
    ]),
    T("Why do you think so?", "どうして そう おもうの？", [
      ["Because we all worked together on the Follow-Me Bag.", "みんなで いっしょに「ついて くる かばん」を つくった から。", "Yes! Everyone helped!", "そう！ みんなが てつだったね！"],
      ["Because our first test went wrong, but the second one worked.", "さいしょの テストは しっぱい したけど、2かいめは うまく いった から。", "That's right! You didn't give up!", "そのとおり！ あきらめなかったね！"],
      ["Because 〇〇.", "〇〇 だから。", "I see! Good reason.", "なるほど！ いい りゆう だね。"],
    ]),
    T("Beep! Listen! Tick, tock, tick, tock!", "ピッ！ きいて！ チクタク、チクタク！", [
      ["Look! The clock door is opening!", "みて！ とけいの とびらが ひらいて いる！", "Wow! I see a long, shiny hallway!", "わあ！ ながくて ぴかぴかの ろうかが みえる！"],
      ["The door is open! It's the Corridor of Time!", "とびらが ひらいた！ ときの かいろうだ！", "The Corridor of Time! Beep!", "ときの かいろう！ ピッ！"],
    ]),
  ], ["Let's go in together!", "いっしょに はいろう！"]),
];
