/**
 * run20 A: ワールド39（L1141〜1170・せかいの 円卓）の ロールプレイ台本。
 * 小6（ステージ4・4〜6 ターン）。ほとんど 5 ターン、
 * ふりかえり・はっぴょう・ワールドの おわりの L1145・L1150・L1155・L1160・L1165・L1169・L1170 は 6 ターン。
 * 目標の「A ― B」を 子どもが りょうほう いう ため「Now let's switch!」を はさむ L1141・L1142・L1143・L1144・L1162 も 6 ターン（5ターン 18・6ターン 12）。
 * 相手の セリフの あとに こどもが こたえ、相手は その こたえに 反応する。
 * 日本語は ひらがな・カタカナ だけ（ワールド1〜22 と そろえる）。
 */
import { L, T, type LessonRolePlay } from "./helpers";

export const WORLD_39: LessonRolePlay[] = [
  L(1141, "haru", [
    T("Let's pretend I'm Orbit, the floating globe. I'm the chair of the Round Table. Welcome to my hall! What do you see?", "ぼくは うかぶ ちきゅうぎの オービットって ことに しよう。ぼくは えんたくの ぎちょう だよ。ぼくの かいぎじょうへ ようこそ！ なにが みえる？", [
      ["Wow! Children from every continent sit at this table.", "わあ！ この テーブルには どの たいりくからも こどもが すわって いるんだね。", "That's right! Every voice counts here.", "そのとおり！ ここでは みんなの こえが たいせつ なんだ。"],
      ["A huge table with a world map on it!", "せかいちずが のった おおきな テーブル！", "Yes! The whole world fits on this table.", "そう！ この テーブルに せかいが まるごと のって いるんだ。"],
      ["I see a talking globe! That's you!", "しゃべる ちきゅうぎが みえる！ あなたの ことだね！", "Ha ha, yes! I float over the table all day.", "あはは、そう！ ぼくは 1にちじゅう テーブルの うえに うかんで いるんだ。"],
    ]),
    T("Look at the children around the table. Each one has a name card. Ask me about someone!", "テーブルの まわりの こどもたちを みて。みんな なふだを もって いるよ。だれかの ことを きいて みて！", [
      ["Which continent is Amina from?", "アミナは どの たいりくの しゅっしん？", "She's from Africa. Her town has a new well!", "アフリカ だよ。アミナの まちには あたらしい いどが あるんだ！"],
      ["Which continent is Priya from?", "プリヤは どの たいりくの しゅっしん？", "She's from Asia. She helps on a library bus!", "アジア だよ。としょかんバスの おてつだいを して いるんだ！"],
      ["Which continent is Tiago from?", "ティアゴは どの たいりくの しゅっしん？", "South America! His uncle grows carrots there.", "みなみアメリカ！ ティアゴの おじさんが そこで にんじんを そだてて いるんだ。"],
    ]),
    T("Now look over there. One chair has no name card. Do you have a question?", "こんどは あそこを みて。なふだの ない いすが 1つ あるよ。なにか しつもんは ある？", [
      ["Yes. Why is that chair empty?", "うん。どうして あの いすは あいて いるの？", "Good question! Look at the map behind it. It's all white and icy.", "いい しつもん！ うしろの ちずを みて。まっしろで こおりだらけ だよ。"],
      ["Yes! Is someone late?", "うん！ だれか ちこく して いるの？", "Nobody is late! Look at the map behind the chair. It's white and icy.", "だれも ちこく して いないよ！ いすの うしろの ちずを みて。まっしろで こおりだらけ だよ。"],
    ]),
    T("That's Antarctica! Tell me why nobody sits in that chair!", "あれは なんきょく だよ！ じゃあ、どうして あの いすには だれも すわって いないのか おしえて！", [
      ["No children live in Antarctica, but the penguins send their hello!", "なんきょくには こどもが すんで いないけど、ペンギンが こんにちはって いって いるよ！", "Ha ha! That's right. The penguins are our friends, too.", "あはは！ そのとおり。ペンギンも ぼくたちの ともだち だよ。"],
      ["Because it's too cold for people to live there.", "ひとが すむには さむすぎる から。", "Right! Only scientists stay there to do research.", "そうだね！ けんきゅうの ために かがくしゃが いる だけ なんだ。"],
    ]),
    T("Now let's switch! You're Orbit, and I'm a new visitor. Hello, Orbit! Which continent is Tiago from? Oh, and tell me about that empty chair!", "こんどは こうたい！ きみが オービットで、ぼくが あたらしい おきゃくさん。こんにちは、オービット！ ティアゴは どの たいりくの しゅっしん？ あっ、それと あの あいて いる いすの ことも おしえて！", [
      ["He's from South America. No children live in Antarctica, but the penguins send their hello!", "ティアゴは みなみアメリカの しゅっしん だよ。なんきょくには こどもが すんで いないけど、ペンギンが こんにちはって いって いるよ！", "Penguins! How cute! I'll wave to them.", "ペンギン！ かわいい！ てを ふって あげよう。"],
      ["He's from South America. That chair is for Antarctica, and nobody lives there.", "ティアゴは みなみアメリカの しゅっしん だよ。あの いすは なんきょくの せきで、そこには だれも すんで いないの。", "Oh, I see. It's a chair for the penguins!", "そっか。ペンギンの ための いす なんだね！"],
    ]),
    T("Let's switch back! I'm Orbit again. Which continent do you want to learn about first? Why?", "また こうたい！ ぼくは また オービット。さいしょに どの たいりくの ことを しりたい？ どうして？", [
      ["I want to learn about Oceania, because I love the sea.", "オセアニアの ことを しりたい。うみが だいすき だから。", "The sea! Liam lives near a beach in Oceania.", "うみ！ リアムは オセアニアの はまべの ちかくに すんで いるよ。"],
      ["I want to learn about Africa, because I want to see Amina's well.", "アフリカの ことを しりたい。アミナの いどを みたい から。", "Great! Amina will be so happy to tell you about it.", "いいね！ アミナは よろこんで おしえて くれるよ。"],
      ["I want to learn about South America, because I want to meet Tiago.", "みなみアメリカの ことを しりたい。ティアゴに あいたい から。", "Tiago loves visitors! He'll tell you all about his home.", "ティアゴは おきゃくさんが だいすき！ ふるさとの ことを いっぱい おしえて くれるよ。"],
    ]),
  ], ["Every voice counts at the Round Table. Let's start our journey around the world!", "えんたくでは みんなの こえが たいせつ。せかいを めぐる たびを はじめよう！"]),

  L(1142, "riko", [
    T("Let's pretend I'm Sam. Look at this buffet lunch! People leave so much food on their plates. Do you know how much food is wasted?", "わたしは サムって ことに しよう。この バイキングの ランチを みて！ みんな おさらに たくさん のこして いるの。どのくらいの たべものが すてられて いるか しってる？", [
      ["Yes. About one third of food is wasted.", "うん。たべものの やく 3ぶんの 1が むだに なって いるんだよ。", "That's right. That's so much food!", "そのとおり。すごい りょうよね！"],
      ["No. Is it a lot?", "ううん。たくさん なの？", "Yes. About one third of all food is wasted!", "そうなの。たべもの ぜんたいの やく 3ぶんの 1が むだに なって いるのよ！"],
    ]),
    T("Let's try to waste less today. I'm the lunch helper. Here are your noodles. This plate is really full. Is this OK for you?", "きょうは むだを へらして みよう。わたしは きゅうしょくの かかり。はい、めんよ。この おさら、すごく もりもり なの。これで いい？", [
      ["No. Can I have a smaller serving, please?", "ううん。すこし へらして もらえますか？", "Of course! Here's a smaller plate.", "もちろん！ はい、すくなめの おさらよ。"],
      ["Yes, thank you! I'm really hungry today.", "うん、ありがとう！ きょうは すごく おなかが すいて いるの。", "OK! But next time, try a smaller serving.", "わかった！ でも つぎは すくなめも ためして みてね。"],
    ]),
    T("Why is a smaller serving a good idea?", "どうして すくなめに するのは いい かんがえ なの？", [
      ["Because I can finish it all.", "ぜんぶ たべきれる から。", "Right! Then nothing goes to waste.", "そうね！ そう すれば なにも むだに ならないわ。"],
      ["Because I can get more later if I'm still hungry.", "まだ おなかが すいて いたら、あとで おかわり できる から。", "Exactly! Seconds are always OK.", "そのとおり！ おかわりは いつでも だいじょうぶ。"],
    ]),
    T("Now let's switch! You're the lunch helper, and I'm a kid in line. Can I have a smaller serving, please?", "こんどは こうたい！ きみが きゅうしょくの かかりで、わたしが ならんで いる こ。すこし へらして もらえますか？", [
      ["Sure. You can come back for more.", "いいよ。おかわり しに きてね。", "Thanks! I'll finish every bite.", "ありがとう！ ひとくちも のこさないね。"],
      ["Of course! Here you go. Enjoy your lunch.", "もちろん！ はい どうぞ。ランチを たのしんでね。", "Thanks! This is just right for me.", "ありがとう！ わたしに ちょうど いい りょうだわ。"],
    ]),
    T("Let's switch back! I'm Sam again. Look, there's still some rice left in the pot. Ask me a question about it!", "また こうたい！ わたしは また サム。みて、おなべに まだ ごはんが のこって いるわ。それに ついて しつもん して みて！", [
      ["What can we do with leftovers?", "のこりもので なにが できる？", "Good question! Let's think together.", "いい しつもん！ いっしょに かんがえよう。"],
      ["Can we eat the rice tomorrow?", "その ごはん、あした たべられる？", "Yes, we can! But plain rice is a little boring.", "ええ、たべられるわ！ でも しろい ごはん だけだと ちょっと あきちゃう。"],
    ]),
    T("What can we cook with leftover rice?", "のこった ごはんで なにが つくれる？", [
      ["We can make fried rice!", "チャーハンが つくれるよ！", "Yum! My grandma makes it all the time.", "おいしそう！ わたしの おばあちゃんも よく つくるの。"],
      ["We can make rice balls for lunch!", "おべんとうに おにぎりが つくれるよ！", "Great idea! Rice balls are easy to carry.", "いい かんがえ！ おにぎりは もちはこびやすいものね。"],
    ]),
  ], ["About one third of food is wasted, but we can help. Let's start at home and at school!", "たべものの やく 3ぶんの 1が むだに なって いるけど、わたしたちにも できる ことが ある。いえと がっこうから はじめよう！"]),

  L(1143, "kiko", [
    T("Let's pretend I'm Amina. This is a photo of my town. When my mom was a girl, she walked for water every morning. Ask me about it!", "わたしは アミナって ことに しよう。これは わたしの まちの しゃしん。おかあさんが こどもの ころ、まいあさ みずを くみに あるいて いたの。それに ついて きいて みて！", [
      ["How far did she walk?", "どのくらい とおくまで あるいたの？", "Very far! It took hours every day.", "とても とおくまで！ まいにち なんじかんも かかったの。"],
      ["Every morning? That sounds so tiring!", "まいあさ？ すごく つかれそう！", "It was! She was always tired at school.", "そうなの！ がっこうでは いつも つかれて いたわ。"],
    ]),
    T("Many places are like my mom's old village. Do you know how many people have this problem?", "おかあさんの むかしの むらの ような ところは たくさん あるの。どのくらいの ひとが この もんだいを かかえて いるか しってる？", [
      ["Yes. Millions of people don't have clean water nearby.", "うん。なんびゃくまんにんもの ひとの ちかくに きれいな みずが ないんだよ。", "That's right. It's a big problem.", "そのとおり。おおきな もんだい なの。"],
      ["No. Is it a lot of people?", "ううん。たくさんの ひと なの？", "Yes. Millions of people still walk far for water.", "ええ。なんびゃくまんにんもの ひとが いまも とおくまで みずを くみに いくの。"],
    ]),
    T("But last year, my town built a new well with a pump. Ask me about my town now!", "でも きょねん、わたしの まちに ポンプつきの あたらしい いどが できたの。いまの まちの ことを きいて みて！", [
      ["What changed?", "なにが かわったの？", "A lot! Look at this new photo.", "たくさん かわったわ！ この あたらしい しゃしんを みて。"],
      ["Is the well far from your house?", "いどは あなたの いえから とおいの？", "No! It's just down the street.", "ううん！ すぐ そこの みちの さき なの。"],
    ]),
    T("Now let's switch! You're Amina, and I'm a visitor. I heard your mom walked for water as a girl. How far did she walk?", "こんどは こうたい！ きみが アミナで、わたしが おきゃくさん。おかあさんは こどもの ころ、みずを くみに あるいて いたんだってね。どのくらい とおくまで あるいたの？", [
      ["She walked a long way every morning.", "まいあさ とても とおくまで あるいたの。", "Every morning? Wow, she was so strong!", "まいあさ？ わあ、とても つよい ひと だったのね！"],
      ["Very far! She carried a heavy bucket for hours.", "とても とおく！ おもい バケツを なんじかんも はこんだの。", "A heavy bucket? That must have been hard!", "おもい バケツ？ たいへん だったでしょうね！"],
    ]),
    T("And what about now? What changed?", "それで、いまは どう？ なにが かわったの？", [
      ["Now the water is close to our homes.", "いまは みずが わたしたちの いえの ちかくに あるの。", "That's wonderful! Life must be so much easier.", "すてき！ くらしが ずっと らくに なったでしょうね。"],
      ["We have a new well with a pump. It's right in town!", "ポンプつきの あたらしい いどが あるの。まちの なかに あるんだよ！", "A pump! That sounds like fun, too!", "ポンプ！ たのしそうでも あるわね！"],
    ]),
    T("Let's switch back! I'm Amina again. Now kids have more time for school and play. Why do you think the well is important?", "また こうたい！ わたしは また アミナ。いまでは こどもたちに がっこうや あそびの じかんが ふえたの。どうして いどが たいせつ だと おもう？", [
      ["Because girls and boys can go to school now.", "いまは おんなのこも おとこのこも がっこうに いける から。", "Yes! Learning changes everything.", "そう！ まなぶ ことで なにもかも かわるの。"],
      ["Because clean water keeps people healthy.", "きれいな みずで みんなが げんきで いられる から。", "That's true. Fewer kids get sick now.", "そうね。いまは びょうきに なる こが へったの。"],
    ]),
  ], ["Thank you for listening! If world news ever worries you, talk to a grown-up you trust.", "きいて くれて ありがとう！ せかいの ニュースで しんぱいに なったら、しんらい できる おとなに はなしてね。"]),

  L(1144, "birimo", [
    T("Let's pretend I'm Priya. Beep beep! This is my library bus. It visits five villages every Saturday. Do you want to come inside?", "ぼくは プリヤって ことに しよう。ブッブー！ これが ぼくの としょかんバス。まいしゅう どようびに 5つの むらを まわるんだ。なかに はいって みる？", [
      ["Yes! Wow, there are books everywhere!", "うん！ わあ、どこを みても ほんが いっぱい！", "Ha ha! We have books for every age.", "あはは！ どの としの こにも ほんが あるんだ。"],
      ["Yes, please! It looks so cool!", "うん、ぜひ！ すごく かっこいい！", "Thanks! Come on in.", "ありがとう！ どうぞ はいって。"],
    ]),
    T("Some kids in these villages don't go to school. Do you have a question about that?", "この むらの こどもの なかには がっこうに いって いない こも いるんだ。それに ついて しつもんは ある？", [
      ["Yes. Why can't some children go to school?", "うん。どうして がっこうに いけない こどもが いるの？", "There are a few reasons. Let's think about them together.", "りゆうは いくつか あるんだ。いっしょに かんがえて みよう。"],
      ["Yes. Do they want to go to school?", "うん。その こたちは がっこうに いきたいの？", "Yes, they really do! But it's hard for them.", "うん、とっても いきたいんだ！ でも むずかしいんだよ。"],
    ]),
    T("Now let's switch! You're Priya, and I'm a visitor. I want to know why some children can't go to school. Tell me!", "こんどは こうたい！ きみが プリヤで、ぼくが おきゃくさん。どうして がっこうに いけない こどもが いるのか しりたいな。おしえて！", [
      ["Some live too far away. The walk to school takes hours.", "がっこうから とおすぎる ところに すんで いる こが いるの。がっこうまで あるいて なんじかんも かかるんだ。", "Hours? So the bus brings the books to them!", "なんじかんも？ だから バスが ほんを とどけるんだね！"],
      ["Some have to help their families at home.", "いえで かぞくの てつだいを しなければ ならない こが いるの。", "That's hard. They want to learn, too.", "たいへんだね。その こたちも まなびたいのに。"],
    ]),
    T("Let's switch back! I'm Priya again. Do you think it's fair that some kids can't go to school?", "また こうたい！ ぼくは また プリヤ。がっこうに いけない こが いるのって こうへい だと おもう？", [
      ["No. Every child should be able to go to school.", "ううん。どの こどもも がっこうに いけるように するべき だよ。", "I agree! That's why I help on this bus.", "ぼくも そう おもう！ だから この バスで てつだって いるんだ。"],
      ["No, it's not fair. Everyone wants to learn.", "ううん、こうへい じゃ ない。みんな まなびたいもの。", "You're right. Learning is for everyone.", "そのとおり。まなぶ ことは みんなの もの だよ。"],
    ]),
    T("Kids borrow books from my bus every week. Ask me a question!", "こどもたちは まいしゅう ぼくの バスで ほんを かりるんだ。しつもん して みて！", [
      ["What book would you borrow?", "あなたなら どんな ほんを かりる？", "A comic about animals! Stories make learning fun.", "どうぶつの まんが！ おはなしだと まなぶのが たのしく なるんだ。"],
      ["How many books are on the bus?", "バスには ほんが なんさつ あるの？", "About three hundred! There's something for everyone.", "だいたい 300さつ！ だれにでも ぴったりの ほんが あるよ。"],
    ]),
    T("Now look at the shelves. What book would you borrow? Why?", "こんどは たなを みて。きみなら どんな ほんを かりる？ どうして？", [
      ["A book about stars, because I want to learn about space.", "ほしの ほん。うちゅうの ことを しりたい から。", "Great choice! Space is full of surprises.", "いいね！ うちゅうは びっくりで いっぱい だよ。"],
      ["A book about dogs, because I love animals.", "いぬの ほん。どうぶつが だいすき だから。", "Good one! We have lots of animal books.", "いいね！ どうぶつの ほんは たくさん あるよ。"],
      ["A book about 〇〇, because it sounds fun.", "〇〇 の ほん。たのしそう だから。", "Nice! You can find that on the bus, too.", "いいね！ それも バスに あるよ。"],
    ]),
  ], ["Beep beep! Thanks for visiting my library bus. Books really are for everyone!", "ブッブー！ としょかんバスに きて くれて ありがとう。ほんは ほんとうに みんなの もの だね！"]),

  L(1145, "haru", [
    T("Let's pretend I'm Orbit. Welcome to your presentation! Your map has so many pins. What do the blue pins show?", "ぼくは オービットって ことに しよう。きみの はっぴょうへ ようこそ！ きみの ちずには ピンが いっぱい だね。あおい ピンは なにを あらわして いるの？", [
      ["They show clean water.", "きれいな みずを あらわして いるよ。", "Clean water! I see blue pins in many places.", "きれいな みず！ あおい ピンが いろんな ところに あるね。"],
      ["They show places that need clean water, like Amina's old village.", "アミナの むかしの むらの ような、きれいな みずが ひつような ところを あらわして いるよ。", "I see. That's an important pin.", "なるほど。たいせつな ピン だね。"],
    ]),
    T("And what do the green and yellow pins show?", "それじゃあ、みどりと きいろの ピンは なにを あらわして いるの？", [
      ["Green pins show food, and yellow pins show learning.", "みどりの ピンは たべもの、きいろの ピンは まなび だよ。", "Food and learning. That's very clear!", "たべものと まなび。とても わかりやすいね！"],
      ["Green is for food. Yellow is for learning, like Priya's library bus.", "みどりは たべもの。きいろは まなび。プリヤの としょかんバス みたいにね。", "Good! I can see the tiny bus on your map.", "いいね！ ちずの うえに ちいさな バスが みえるよ。"],
    ]),
    T("Look at the green pins. They're everywhere! What can you say about that?", "みどりの ピンを みて。どこにでも あるね！ それに ついて なにが いえる？", [
      ["This challenge affects many countries.", "この かだいは たくさんの くにに えいきょう して いるんだ。", "Exactly! Food is a challenge all over the world.", "そのとおり！ たべものは せかいじゅうの かだい なんだ。"],
      ["Food waste happens all over the world.", "たべものの むだは せかいじゅうで おきて いるんだ。", "That's right. It's a big challenge.", "そうだね。おおきな かだい だよ。"],
    ]),
    T("Now let's switch! You're Orbit, and I'm the presenter. Ask me about the map!", "こんどは こうたい！ きみが オービットで、ぼくが はっぴょうする ひと。ちずの ことを きいて みて！", [
      ["What do the blue pins show?", "あおい ピンは なにを あらわして いるの？", "They show clean water. There are so many pins!", "きれいな みずを あらわして いるよ。ピンが たくさん あるね！"],
      ["Which challenge is the biggest?", "どの かだいが いちばん おおきい？", "Maybe food, because it affects so many countries.", "たぶん たべもの かな。とても たくさんの くにに えいきょう して いるから。"],
    ]),
    T("Let's switch back! I'm Orbit again. Now I have a question for you. Which challenge is the biggest? Why?", "また こうたい！ ぼくは また オービット。こんどは ぼくから きみに しつもん。どの かだいが いちばん おおきい？ どうして？", [
      ["Maybe clean water, because everyone needs water.", "たぶん きれいな みず かな。みんな みずが ひつよう だから。", "Good point. Nobody can live without water.", "いい ところに きが ついたね。みずが なければ だれも いきられないもんね。"],
      ["Maybe learning, because books can change a child's whole life.", "たぶん まなび かな。ほんは こどもの じんせいを まるごと かえられる から。", "That's a strong reason!", "それは つよい りゆう だね！"],
      ["Maybe food, because one third of food is wasted.", "たぶん たべもの かな。たべものの 3ぶんの 1が むだに なって いる から。", "Good point. That number surprised me, too.", "いい ところに きが ついたね。その かずには ぼくも びっくり したよ。"],
    ]),
    T("Wait, look! The first lantern is glowing! What's happening?", "まって、みて！ 1つめの ランタンが ひかって いる！ なにが おきて いるの？", [
      ["The Lantern of Knowing lit up!", "しる ランタンが ともったんだ！", "Yes! You know so much more about our world now.", "そう！ きみは せかいの ことを もっと たくさん しったんだね。"],
      ["We did it! The first lantern is shining!", "やった！ 1つめの ランタンが かがやいて いる！", "Well done! Five more lanterns to go.", "よく できたね！ ランタンは あと 5つ だよ。"],
    ]),
  ], ["The Lantern of Knowing is shining! Let's keep learning about our world together!", "しる ランタンが かがやいて いるよ！ これからも いっしょに せかいの ことを まなぼう！"]),

  L(1146, "riko", [
    T("Let's pretend I'm Tiago's uncle. Welcome to my carrot field! Look at this one. It has two legs! What do you think of it?", "わたしは ティアゴの おじさんって ことに しよう。わたしの にんじんばたけへ ようこそ！ これを みて。あしが 2ほん あるんだ！ どう おもう？", [
      ["Ha ha! It looks like it's dancing!", "あはは！ おどって いる みたい！", "That's what Tiago says, too!", "ティアゴも おなじ ことを いうよ！"],
      ["It's so funny! I love it.", "すごく おもしろい！ だいすき。", "Me too! It's one of my favorites.", "わたしも だよ！ おきにいりの 1ぽん なんだ。"],
    ]),
    T("But some shops only want straight carrots. So carrots like this are hard to sell. Do you have a question?", "でも まっすぐな にんじんしか ほしがらない おみせも あるんだ。だから こういう にんじんは うりにくいんだよ。なにか しつもんは ある？", [
      ["Yes. How long does it take to grow a carrot?", "うん。にんじんを そだてるのに どのくらい かかるの？", "Good question! Farming takes a lot of patience.", "いい しつもんだ！ のうぎょうには とても にんたいが いるんだよ。"],
      ["Yes. Do funny-shaped carrots taste different?", "うん。かたちの おもしろい にんじんは あじが ちがうの？", "Good question! Many people ask me that.", "いい しつもんだ！ たくさんの ひとに きかれるよ。"],
    ]),
    T("Now let's switch! You're the farmer, and I'm a visitor. How long does it take to grow a carrot? And do funny-shaped carrots taste different?", "こんどは こうたい！ きみが のうかの ひとで、わたしが おきゃくさん。にんじんを そだてるのに どのくらい かかるの？ それに、かたちの おもしろい にんじんは あじが ちがうの？", [
      ["About three months. No, they taste just as sweet.", "だいたい 3かげつ。ううん、おなじ くらい あまいよ。", "Just as sweet? Then I want to try one!", "おなじ くらい あまいの？ じゃあ 1ぽん たべて みたい！"],
      ["About three months! And no, the taste is the same.", "だいたい 3かげつ！ それに、あじは おなじ だよ。", "Three months? That's a lot of work!", "3かげつも？ たいへんな しごと なんだね！"],
    ]),
    T("Let's switch back! I'm Tiago's uncle again. I worked for months, and the rabbits almost ate them! How do these carrots look to a farmer?", "また こうたい！ わたしは また ティアゴの おじさん。なんかげつも はたらいて、ウサギに たべられそうに なったんだ！ のうかの ひとには この にんじんが どう みえると おもう？", [
      ["From the farmer's point of view, every carrot is precious.", "のうかの ひとの たちばから みると、どの にんじんも たいせつ なんだ。", "Yes! Every carrot took so much work.", "そう！ どの にんじんも とても てまが かかって いるんだ。"],
      ["They look like treasure, because you worked so hard.", "たからもの みたいに みえるよ。おじさんが すごく がんばった から。", "Treasure! That's just how I feel.", "たからもの！ まさに そんな きもち なんだ。"],
    ]),
    T("What would you do with funny-shaped carrots? Why?", "きみなら かたちの おもしろい にんじんを どう する？ どうして？", [
      ["I'd make carrot soup, because the shape doesn't matter in soup.", "にんじんスープを つくる。スープなら かたちは かんけい ない から。", "Smart! Nobody can see the shape in soup.", "かしこい！ スープなら かたちは だれにも みえないね。"],
      ["I'd sell them at a lower price, because people love a good deal.", "やすい ねだんで うる。みんな おとくなのが すき だから。", "Good idea! Then they won't go to waste.", "いい かんがえ！ それなら むだに ならないね。"],
      ["I'd give them funny names, because kids would want to eat them.", "おもしろい なまえを つける。こどもが たべたく なる から。", "Ha ha! The Dancing Carrot! I love it.", "あはは！ おどる にんじん！ いいね。"],
    ]),
  ], ["Thank you for visiting my field! Every carrot is precious, even the dancing ones!", "わたしの はたけに きて くれて ありがとう！ どの にんじんも たいせつ。おどる にんじんもね！"]),

  L(1147, "kiko", [
    T("Let's pretend I'm Sam's aunt. Welcome to my grocery store! Sometimes I have to throw away good food. Do you have a question?", "わたしは サムの おばさんって ことに しよう。わたしの しょくりょうひんてんへ ようこそ！ ときどき まだ たべられる ものを すてなければ ならないの。なにか しつもんは ある？", [
      ["Yes. Why would a shop throw away good food?", "うん。どうして おみせは まだ たべられる ものを すてるの？", "Good question. Let's look at the apples together.", "いい しつもん。いっしょに りんごを みて みましょう。"],
      ["Yes. Is the food bad?", "うん。その たべものは わるく なって いるの？", "No, it's still good! Let's look at the apples together.", "いいえ、まだ だいじょうぶ なのよ！ いっしょに りんごを みて みましょう。"],
    ]),
    T("Look at these apples. Customers pick the shiny ones and leave the spotty ones. So why do you think shops throw away food?", "この りんごを みて。おきゃくさんは ピカピカの りんごを えらんで、てんてんの ある りんごを のこすの。じゃあ、どうして おみせは たべものを すてると おもう？", [
      ["Shops throw away food because customers want perfect fruit.", "おきゃくさんが かんぺきな くだものを ほしがる から、おみせは たべものを すてるんだ。", "Exactly. Nobody picks the spotty apples.", "そのとおり。てんてんの ある りんごは だれも えらばないの。"],
      ["Because the spotty apples don't sell.", "てんてんの ある りんごが うれない から。", "Right. They stay on the shelf for days.", "そうね。なんにちも たなに のこったままに なるの。"],
    ]),
    T("Now let's switch! You're the shop owner, and I'm a customer. Why would a shop throw away good food?", "こんどは こうたい！ きみが おみせの ひとで、わたしが おきゃくさん。どうして おみせは まだ たべられる ものを すてるの？", [
      ["Because some customers only want shiny apples.", "ピカピカの りんごしか ほしがらない おきゃくさんも いる から。", "Oh! I always pick the shiny ones. Sorry!", "あっ！ わたし、いつも ピカピカの ほうを えらんでた。ごめんなさい！"],
      ["Because some people don't buy food when the date is close.", "ひづけが ちかいと かわない ひとも いる から。", "I see. I always check the date label, too.", "なるほど。わたしも いつも ひづけの ラベルを みるわ。"],
    ]),
    T("Let's switch back! I'm Sam's aunt again. Now I sell Wonky Veggie Boxes! They're cheaper, and they sell out every Friday. Ask me about them!", "また こうたい！ わたしは また サムの おばさん。いまは「ふぞろい やさいの はこ」を うって いるの！ やすくて、まいしゅう きんようびに うりきれるのよ。はこの ことを きいて みて！", [
      ["What's inside the box?", "はこの なかには なにが はいって いるの？", "Lots of veggies! I'll show you.", "やさいが いっぱい！ みせて あげるわ。"],
      ["How much is one box?", "1はこ いくら？", "Just five dollars! Customers love it.", "たった 5ドル！ おきゃくさんに だいにんき なの。"],
    ]),
    T("Here's a box. Open it! What do you see?", "はい、はこよ。あけて みて！ なにが みえる？", [
      ["Carrots, potatoes and tomatoes in funny shapes.", "へんな かたちの にんじんと じゃがいもと トマト。", "Yes! They look funny, but they taste great.", "そう！ みためは おもしろいけど、とても おいしいのよ。"],
      ["A carrot with two legs! And a heart-shaped potato!", "あしが 2ほんの にんじん！ それに ハートの かたちの じゃがいも！", "Ha ha! Those are my favorites.", "あはは！ それ、わたしの おきにいり なの。"],
    ]),
  ], ["Shops and customers can both help. Thanks for visiting my shop!", "おみせも おきゃくさんも どちらも てつだえるのね。わたしの おみせに きて くれて ありがとう！"]),

  L(1148, "birimo", [
    T("Let's pretend I'm Liam. Here's my water bottle. It's plastic, and it's so light! What do you think about plastic?", "ぼくは リアムって ことに しよう。これが ぼくの すいとう。プラスチックで、すごく かるいんだ！ プラスチックに ついて どう おもう？", [
      ["Plastic is useful. However, it can harm the sea.", "プラスチックは べんり。でも、うみを きずつける ことも あるんだ。", "Good point. You talked about both sides!", "いい ところに きが ついたね。りょうほうの めんを はなせたね！"],
      ["It's handy. It's light and cheap!", "べんりだよ。かるくて やすいもん！", "Yes! It keeps food fresh, too.", "そう！ たべものを しんせんに たもつ ことも できるよ。"],
    ]),
    T("Look at this photo of my beach. We're all wearing gloves! My class did a beach clean-up last Saturday. Ask me about it!", "ぼくの はまべの この しゃしんを みて。みんな てぶくろを して いるよ！ この まえの どようびに クラスで かいがん そうじを したんだ。それに ついて きいて みて！", [
      ["What did you find on the beach?", "はまべで なにを みつけたの？", "Lots of plastic. It was everywhere!", "プラスチックが いっぱい。どこにでも あったんだ！"],
      ["Why did you wear gloves?", "どうして てぶくろを したの？", "Our teachers gave them to us. It was important!", "せんせいたちが くれたんだ。だいじな ことだったんだよ！"],
    ]),
    T("Now let's switch! You're Liam, and I'm a reporter. What did you find on the beach?", "こんどは こうたい！ きみが リアムで、ぼくが きしゃ。はまべで なにを みつけたの？", [
      ["We found bottle caps and straws.", "ペットボトルの ふたと ストローを みつけたよ。", "Oh no! Turtles might think they're food.", "たいへん！ カメが たべものと まちがえるかも しれないね。"],
      ["We found old plastic bags and fishing nets.", "ふるい ビニールぶくろと りょうの あみを みつけたよ。", "That's terrible for sea animals.", "うみの いきものに とって ひどいね。"],
    ]),
    T("I see gloves in your photo, too. Tell me why you wore them!", "しゃしんに てぶくろも うつって いるね。どうして てぶくろを したのか おしえて！", [
      ["To keep our hands safe.", "てを まもる ため だよ。", "Smart! Some trash can be sharp.", "かしこい！ ごみの なかには とがった ものも あるからね。"],
      ["Because there was broken glass on the sand.", "すなの うえに われた ガラスが あったから。", "Oh! Gloves were a good idea.", "わあ！ てぶくろを して よかったね。"],
    ]),
    T("Let's switch back! I'm Liam again. So should we stop using plastic?", "また こうたい！ ぼくは また リアム。じゃあ、プラスチックを つかうのを やめる べき かな？", [
      ["No, not all of it. But we could bring our own bottles.", "ううん、ぜんぶ じゃ ない。でも じぶんの すいとうを もって いく ことは できるよ。", "Good idea! Fewer bottles means a cleaner sea.", "いい かんがえ！ ボトルが へれば うみも きれいに なるね。"],
      ["Yes, some of it. We can use fewer straws and bags.", "うん、いくらかは ね。ストローや ふくろを へらせるよ。", "Good thinking. Small changes help the sea.", "よく かんがえたね。ちいさな へんかが うみを たすけるんだ。"],
    ]),
  ], ["Thanks for talking with me! Let's keep our beaches clean for the turtles!", "はなして くれて ありがとう！ カメの ために はまべを きれいに しよう！"]),

  L(1149, "haru", [
    T("Let's pretend I'm Orbit. Here are your survey results! The question was, Do you recycle more now? Forty people answered. Ask me about the results!", "ぼくは オービットって ことに しよう。これが きみの アンケートの けっか だよ！ しつもんは「まえより リサイクル して いますか？」。40にんが こたえたんだ。けっかに ついて きいて みて！", [
      ["How many people said yes?", "なんにんが「はい」と こたえたの？", "Good question! Look at your tally chart.", "いい しつもん！ きみの せいの じの ひょうを みて。"],
      ["Did most people say yes?", "ほとんどの ひとが「はい」と こたえたの？", "Let's check! Look at your tally chart.", "たしかめよう！ きみの せいの じの ひょうを みて。"],
    ]),
    T("Count the marks on your chart. How many people said yes?", "ひょうの しるしを かぞえて。なんにんが「はい」と こたえた？", [
      ["Thirty people said yes.", "30にんが「はい」と こたえたよ。", "Thirty out of forty. That's a lot!", "40にん ちゅう 30にん。たくさんだね！"],
      ["Thirty! And ten people said no.", "30にん！ それに 10にんが「いいえ」と こたえたよ。", "Good counting!", "よく かぞえたね！"],
    ]),
    T("So does everyone recycle more now?", "じゃあ、みんな まえより リサイクル して いるの？", [
      ["No. It seems that more people are recycling.", "ううん。リサイクル する ひとが ふえて いる みたい。", "Good. You didn't say everyone.", "いいね。「みんな」とは いわなかったね。"],
      ["No, not everyone. Ten people said no.", "ううん、みんなでは ないよ。10にんが「いいえ」と こたえたもの。", "Right. We have to be careful with our words.", "そうだね。ことばには きを つけないとね。"],
    ]),
    T("Here's another result. Only twenty people turn off the water when they brush their teeth. Ask me something about it!", "べつの けっかも あるよ。はを みがく ときに みずを とめる ひとは 20にん だけ。それに ついて なにか きいて みて！", [
      ["What does this result mean?", "この けっかは どういう こと？", "Good question! Let's think about it together.", "いい しつもん！ いっしょに かんがえて みよう。"],
      ["Is that a lot?", "それって おおいの？", "Not really. It's only half of the people.", "そうでも ないよ。ひとの はんぶん だけ なんだ。"],
    ]),
    T("Half of the people leave the water running. What do you think this result means?", "はんぶんの ひとが みずを だしっぱなしに して いるんだ。この けっかは どういう いみだと おもう？", [
      ["This might mean that we can save more water.", "もっと みずを せつやく できるって いう ことかも しれない。", "Yes! Might is a nice, careful word.", "そう！「かも しれない」は いいきらない、いい いいかた だね。"],
      ["It seems that many people forget to turn off the water.", "みずを とめるのを わすれる ひとが おおい みたい。", "Good. That's a careful way to say it.", "いいね。いいきらない いいかた だよ。"],
    ]),
  ], ["You talked about the results so carefully. Great job!", "けっかに ついて いいきらずに、よく かんがえて はなせたね。よく できました！"]),

  L(1150, "riko", [
    T("Let's pretend I'm Orbit. Welcome to your presentation! I see four posters. Let's start with the first one. What's the farmer's point of view?", "わたしは オービットって ことに しよう。きみの はっぴょうへ ようこそ！ ポスターが 4まい あるわね。1まいめから はじめましょう。のうかの ひとの たちばは どう？", [
      ["Every carrot is precious.", "どの にんじんも たいせつ。", "Yes! Even the funny-shaped ones.", "そう！ へんな かたちの ものもね。"],
      ["Funny-shaped carrots are still good food.", "へんな かたちの にんじんも ちゃんとした たべもの。", "That's true. They taste just as sweet.", "そうね。おなじ くらい あまいもの。"],
    ]),
    T("And what about the shop's point of view?", "それじゃあ、おみせの たちばは どう？", [
      ["It's hard to sell food that doesn't look perfect.", "かんぺきに みえない たべものは うりにくいんだ。", "I see. The shop has a hard job, too.", "なるほど。おみせも たいへん なのね。"],
      ["Shops throw away food because customers want perfect fruit.", "おきゃくさんが かんぺきな くだものを ほしがる から、おみせは たべものを すてるんだ。", "That's sad, but it's true.", "かなしいけど、ほんとうの ことね。"],
    ]),
    T("Now connect your ideas. How will you finish your presentation?", "こんどは アイデアを つなげて。はっぴょうを どう しめくくる？", [
      ["Sharing extra food helps people. Moreover, it saves money. Therefore, we should share extra food.", "あまった たべものを わけると ひとの やくに たつ。そのうえ、おかねの せつやくにも なる。だから、あまった たべものを わけあう べき だよ。", "What a strong ending! Your ideas fit together well.", "すごく つよい しめくくり！ アイデアが うまく つながって いるわ。"],
      ["Less plastic is good for the sea. Therefore, we should bring our own bags.", "プラスチックが へると うみに いい。だから、じぶんの ふくろを もって いく べき だよ。", "Good! The turtles will be happy.", "いいわね！ カメが よろこぶわ。"],
    ]),
    T("Now let's switch! You're Orbit, and I'm a presenter. Ask me about my posters!", "こんどは こうたい！ きみが オービットで、わたしが はっぴょうする ひと。わたしの ポスターの ことを きいて みて！", [
      ["What's the farmer's point of view?", "のうかの ひとの たちばは どう？", "Every carrot is precious! The farmer worked hard for months.", "どの にんじんも たいせつ！ のうかの ひとは なんかげつも がんばったの。"],
      ["Who can share extra food?", "あまった たべものは だれが わけられる？", "Shops can share extra bread!", "おみせは あまった パンを わけられるわ！"],
    ]),
    T("Let's switch back! I'm Orbit again. What about the shops and families? Who can share extra food?", "また こうたい！ わたしは また オービット。おみせや かぞくは どう？ あまった たべものは だれが わけられる？", [
      ["Shops and families can share it.", "おみせも かぞくも わけられるよ。", "Both! That's a great answer.", "どっちも！ すばらしい こたえね。"],
      ["Families can share extra fruit with their neighbors.", "かぞくは あまった くだものを ごきんじょさんと わけられるよ。", "Nice! Neighbors will love that.", "いいわね！ ごきんじょさんも よろこぶわ。"],
    ]),
    T("Wait, look! The second lantern is glowing with rainbow light! What do you want to say?", "まって、みて！ 2つめの ランタンが にじいろに ひかって いる！ なんて いいたい？", [
      ["The Lantern of Many Views lit up!", "いろいろな みかたの ランタンが ともった！", "Yes! Two lanterns are shining now!", "そう！ これで ランタンが 2つ かがやいて いるわ！"],
      ["We did it! Every point of view helped.", "やった！ どの たちばも やくに たったね。", "You're right. Many views make one strong idea.", "そうね。いろいろな みかたが 1つの つよい アイデアに なるのね。"],
    ]),
  ], ["Two lanterns are shining! Let's look at the world from many points of view!", "ランタンが 2つ かがやいて いるわ！ これからも いろいろな たちばから せかいを みて みよう！"]),
  L(1151, "kiko", [
    T("Let's pretend I'm Orbit. Today we'll learn about debates! Do you know what a debate is?", "わたしは オービットって ことに しよう。きょうは ディベートに ついて まなぶわよ！ ディベートって なにか しってる？", [
      ["Yes. In a debate, two teams share different opinions.", "うん。ディベートでは 2つの チームが ちがう いけんを つたえあうんだよ。", "That's right! One team says yes, and the other team says no.", "そのとおり！ かたほうの チームは さんせい、もう かたほうは はんたい なの。"],
      ["No. Is it the same as an argument?", "ううん。くちげんかと おなじ なの？", "Not at all! In a debate, we listen and take turns.", "ぜんぜん ちがうわ！ ディベートでは よく きいて、じゅんばんに はなすの。"],
    ]),
    T("Rule two: take turns. Rule four: always give a reason. Do you have a question about the rules?", "ルール2、じゅんばんに はなす。ルール4、かならず りゆうを いう。ルールに ついて しつもんは ある？", [
      ["Yes. How long can each person speak?", "うん。ひとりが どのくらい はなせるの？", "Good question! Look at my timer.", "いい しつもん！ わたしの タイマーを みて。"],
      ["Yes. What if I don't agree with someone?", "うん。だれかの いけんに さんせい できない ときは どう するの？", "Good question! There's a special rule for that.", "いい しつもん！ それには とくべつな ルールが あるの。"],
    ]),
    T("Here's the timer. Beep, beep! It rings after sixty seconds. So, how long can each person speak?", "これが タイマーよ。ピッ、ピッ！ 60びょうで なるの。じゃあ、ひとりが どのくらい はなせる？", [
      ["One minute.", "1ぷん。", "Right! Short and clear is best.", "そうよ！ みじかく はっきりが いちばん。"],
      ["One minute! That's not very long.", "1ぷん！ あまり ながく ないね。", "True! So choose your best reason.", "そうね！ だから いちばん いい りゆうを えらんでね。"],
    ]),
    T("And here's the most important rule. Disagree with ideas, not people. OK?", "そして これが いちばん たいせつな ルール。ひとでは なく、いけんに はんたい しよう。いい？", [
      ["Got it.", "わかった。", "Great! Be kind to people, but tough on ideas.", "いいわね！ ひとには やさしく、いけんには きびしくね。"],
      ["I see. That sounds fair.", "なるほど。こうへい だね。", "Yes! Everyone feels safe that way.", "そう！ そう すれば みんなが あんしん できるの。"],
    ]),
    T("Now let's switch! You're Orbit, and I'm a new member. Tell me one important rule. Why is it important?", "こんどは こうたい！ きみが オービットで、わたしが あたらしい メンバー。たいせつな ルールを 1つ おしえて。 どうして たいせつ なの？", [
      ["Disagree with ideas, not people. It's important because we're all friends.", "ひとでは なく、いけんに はんたい しよう。みんな ともだち だから たいせつ なんだよ。", "Got it! I'll be kind to people.", "わかった！ ひとには やさしく するね。"],
      ["Always give a reason, because that makes your opinion strong.", "かならず りゆうを いう こと。そう すれば いけんが つよく なる から。", "Got it! I'll think of good reasons.", "わかった！ いい りゆうを かんがえるね。"],
    ]),
  ], ["Let's switch back! I'm Orbit again. Now you know the rules. Every voice counts!", "また こうたい！ わたしは また オービット。これで ルールが わかったわね。みんなの こえが たいせつ！"]),

  L(1152, "birimo", [
    T("Let's pretend I'm Orbit. Today's debate topic is, “Schools should have gardens.” Which side are you on?", "ぼくは オービットって ことに しよう。きょうの ディベートの テーマは「がっこうに はたけを つくる べき」。きみは どっちの がわ？", [
      ["We're the yes team.", "わたしたちは さんせいチーム だよ。", "The yes team! Then you'll speak first.", "さんせいチーム！ じゃあ さきに はなしてね。"],
      ["We're the no team.", "わたしたちは はんたいチーム だよ。", "The no team! But let's practice the yes side first.", "はんたいチーム！ でも まずは さんせいの がわを れんしゅう しよう。"],
    ]),
    T("Let's try the yes team's part. Say your claim!", "さんせいチームの ぶぶんを やって みよう。しゅちょうを いって！", [
      ["We believe that schools should have gardens.", "わたしたちは、がっこうに はたけを つくる べきだと かんがえます。", "Nice and clear! That's a strong claim.", "はっきり して いるね！ つよい しゅちょう だよ。"],
      ["Every school needs a garden!", "どの がっこうにも はたけが ひつよう！", "Good! Short and strong.", "いいね！ みじかくて つよい。"],
    ]),
    T("But why gardens? Why not a bigger playground?", "でも どうして はたけ なの？ どうして もっと ひろい こうてい じゃ ないの？", [
      ["Because gardens teach us about food.", "はたけで たべものの ことを まなべる から。", "Good point! That's a strong reason.", "いい ところに きが ついたね！ つよい りゆう だよ。"],
      ["Because kids can grow vegetables and eat them.", "こどもが やさいを そだてて たべられる から。", "Yum! That sounds like fun.", "おいしそう！ たのしそう だね。"],
      ["I think gardens are good for our bodies.", "はたけは からだに いいと おもう。", "I see. You move a lot in a garden!", "なるほど。はたけでは よく からだを うごかすもんね！"],
    ]),
    T("Now let's switch! You're Orbit, and I'm on a team. Ask me about my team!", "こんどは こうたい！ きみが オービットで、ぼくが チームの メンバー。ぼくの チームの ことを きいて みて！", [
      ["Which side are you on?", "あなたは どっちの がわ？", "I'm on the no team! I'm going to be tough.", "ぼくは はんたいチーム！ てごわいよ。"],
      ["What's your team's claim?", "あなたの チームの しゅちょうは なに？", "A bigger playground is better than a garden!", "はたけより ひろい こうていの ほうが いい！"],
    ]),
    T("Let's switch back! I'm Orbit again. Remember, be tough on ideas, but kind to people. Now say the yes team's claim one more time, nice and strong!", "また こうたい！ ぼくは また オービット。いけんには きびしく、ひとには やさしくね。さあ、さんせいチームの しゅちょうを もう いちど、はっきり つよく いって！", [
      ["Schools should have gardens.", "がっこうに はたけを つくる べき。", "Great! I can tell you really believe it.", "いいね！ ほんとうに そう おもって いるのが つたわるよ。"],
      ["We strongly believe that gardens can help everyone.", "はたけは みんなの やくに たつと、わたしたちは つよく かんがえます。", "Wow, so strong! The judges will listen.", "わあ、つよい！ しんぱんも ちゃんと きいて くれるよ。"],
    ]),
  ], ["Great claim! Next time, get your reasons ready. The debate is coming!", "すてきな しゅちょう！ つぎは りゆうを じゅんび しよう。ディベートは もうすぐ だよ！"]),

  L(1153, "haru", [
    T("Let's pretend I'm on the no team, and you're on the yes team. Your claim is ready. What are your reasons?", "ぼくは はんたいチームで、きみは さんせいチームって ことに しよう。しゅちょうは できたね。りゆうは なに？", [
      ["Our first point is that gardens teach us about food.", "1つめの ポイントは、はたけで たべものの ことを まなべる こと。", "OK. That's a good start.", "なるほど。いい スタート だね。"],
      ["Our first point is that kids love to grow things.", "1つめの ポイントは、こどもは ものを そだてるのが だいすき だって こと。", "Kids do like that. OK.", "たしかに こどもは すきだね。わかった。"],
    ]),
    T("I need more than that. Can you give an example?", "それだけじゃ わからないな。れいを あげて くれる？", [
      ["Sure. At Tiago's school, children grow beans.", "いいよ。ティアゴの がっこうでは、こどもたちが まめを そだてて いるよ。", "Oh, and I heard they cook them for lunch, too.", "あっ、それを きゅうしょくで りょうり するとも きいたよ。"],
      ["Sure. Some kids try new vegetables because they grew them.", "いいよ。じぶんで そだてたから あたらしい やさいを たべて みる こも いるよ。", "That's a good example. It's hard to argue with.", "いい れいだね。はんろん しにくいな。"],
    ]),
    T("Now let's switch! I'm on the yes team now, and you're on the no team. Our first point is that gardens teach us about food. Ask me something!", "こんどは こうたい！ こんどは ぼくが さんせいチームで、きみが はんたいチーム。1つめの ポイントは、はたけで たべものの ことを まなべる こと。なにか きいて みて！", [
      ["Can you give an example?", "れいを あげて くれる？", "Sure. At Tiago's school, kids cook the beans they grow.", "いいよ。ティアゴの がっこうでは、そだてた まめを こどもたちが りょうり するんだ。"],
      ["What's your second point?", "2つめの ポイントは なに？", "Our second point? Gardens keep us healthy!", "2つめの ポイント？ はたけで けんこうに なれる こと！"],
    ]),
    T("Let's switch back! I'm on the no team again. OK, I heard your first point. What's your second point?", "また こうたい！ ぼくは また はんたいチーム。よし、1つめの ポイントは きいたよ。2つめの ポイントは なに？", [
      ["Gardens are good for our bodies.", "はたけは からだに いいんだ。", "Good point. But just wait, we'll think of an answer!", "いい ポイント だね。でも まってて、こたえを かんがえるから！"],
      ["Gardens give us fresh air and exercise.", "はたけで きれいな くうきと うんどうが えられるんだ。", "Fresh air? OK, that's a good point.", "きれいな くうき？ うん、いい ポイント だね。"],
    ]),
    T("Tell me more about your second point. Why is it true?", "2つめの ポイントを もっと くわしく おしえて。どうして そう いえるの？", [
      ["Because we move a lot when we dig and water the plants.", "つちを ほったり みずを やったり すると、たくさん からだを うごかす から。", "That's true. Gardening is real exercise!", "たしかに。はたけしごとは ほんものの うんどう だね！"],
      ["Because we eat the fresh vegetables we grow.", "そだてた しんせんな やさいを たべる から。", "Fresh vegetables are healthy. Good evidence!", "しんせんな やさいは からだに いいね。いい しょうこ だ！"],
    ]),
  ], ["Clear points with good examples. A judge would love that!", "はっきりした ポイントと いい れい。しんぱんも きっと よろこぶよ！"]),

  L(1154, "riko", [
    T("Let's pretend I'm Orbit on the yes team, and you're on the no team. Schools should have gardens because gardens teach us about food. What's your rebuttal?", "わたしは さんせいチームの オービットで、きみは はんたいチームって ことに しよう。はたけで たべものの ことを まなべるから、がっこうに はたけを つくる べきよ。きみの はんろんは？", [
      ["We disagree because gardens take a lot of time.", "はたけは とても じかんが かかるので、わたしたちは はんたい です。", "I see. But students can take turns watering the plants.", "なるほど。でも せいとが じゅんばんに みずやりを すれば いいわ。"],
      ["We disagree because gardens need a lot of water.", "はたけは たくさん みずが いるので、わたしたちは はんたい です。", "Good point. But we can collect rainwater.", "いい ポイントね。でも あまみずを ためられるわ。"],
    ]),
    T("So, do you have another point?", "それで、ほかの ポイントは ある？", [
      ["Yes. Good point, but what about summer vacation?", "うん。いい ポイント だけど、なつやすみは どう するの？", "Oh, that's a tough question. Nobody is at school then.", "あっ、むずかしい しつもんね。その ときは だれも がっこうに いないもの。"],
      ["Yes. Gardens need a lot of space, too.", "うん。はたけには ひろい ばしょも いるよ。", "That's true. Some schools are small.", "たしかに。ちいさい がっこうも あるわね。"],
    ]),
    T("Now let's switch! You're on the yes team, and I'm on the no team. Good point, but what about summer vacation?", "こんどは こうたい！ きみが さんせいチームで、わたしが はんたいチーム。いい ポイント だけど、なつやすみは どう するの？", [
      ["Maybe families could help.", "かぞくが てつだえるかも しれないよ。", "Families? That could work!", "かぞく？ それなら うまく いくかも！"],
      ["Maybe students could take turns in summer, too.", "なつも せいとが じゅんばんに できるかも しれないよ。", "In summer, too? That's a lot to ask!", "なつも？ それは たいへんそう！"],
    ]),
    T("Let's switch back! I'm Orbit on the yes team again. So you think big gardens are too hard. Ask me a question!", "また こうたい！ わたしは また さんせいチームの オービット。おおきな はたけは たいへんだと おもうのね。わたしに しつもん して みて！", [
      ["What could students do instead?", "かわりに せいとは なにが できる？", "Good question! Let's think of something small.", "いい しつもん！ ちいさな ことを かんがえて みよう。"],
      ["Who will water the plants?", "だれが しょくぶつに みずを やるの？", "Students can take turns, with a teacher.", "せいとが せんせいと いっしょに じゅんばんに やれるわ。"],
    ]),
    T("Here's my question for you. If a school has no space for a garden, what could students do?", "こんどは わたしから しつもん。はたけの ばしょが ない がっこうなら、せいとは なにが できる？", [
      ["They could grow herbs in pots.", "うえきばちで ハーブを そだてられるよ。", "Herbs in pots! Small, easy and useful.", "うえきばちの ハーブ！ ちいさくて、かんたんで、やくに たつわね。"],
      ["They could plant flowers in boxes by the windows.", "まどの そばの はこに はなを うえられるよ。", "Window boxes! Pretty and easy.", "まどべの はこ！ きれいで かんたんね。"],
    ]),
  ], ["You answered ideas, not people. That's a great debate!", "ひとでは なく いけんに こたえられたわね。すばらしい ディベート！"]),

  L(1155, "kiko", [
    T("Let's pretend I'm Orbit, the timer. Welcome to our mini debate! You're on the yes team. Yes team, please begin!", "わたしは タイマーの オービットって ことに しよう。ミニ ディベートへ ようこそ！ きみは さんせいチーム。さんせいチーム、はじめて ください！", [
      ["We believe that schools should have gardens, because gardens teach us about food.", "はたけで たべものの ことを まなべるので、わたしたちは がっこうに はたけを つくる べきだと かんがえます。", "Beep! Time's up. Great start!", "ピッ！ じかんです。すばらしい スタート！"],
      ["Gardens help us learn about food and nature.", "はたけで たべものや しぜんの ことを まなべます。", "Beep! Clear and short!", "ピッ！ はっきりして みじかいわ！"],
    ]),
    T("The no team says, “We disagree because gardens take a lot of time, especially in summer.” What do you say?", "はんたいチームは「はたけは じかんが かかる、とくに なつは」と いって いるわ。きみは なんて いう？", [
      ["Good point, but we can plant vegetables that grow before summer.", "いい ポイント だけど、なつの まえに そだつ やさいを うえれば いいよ。", "Smart! Radishes and lettuce grow really fast.", "かしこい！ ラディッシュや レタスは とても はやく そだつのよ。"],
      ["Good point, but families could help in summer.", "いい ポイント だけど、なつは かぞくが てつだえるよ。", "That's a fair answer.", "フェアな こたえね。"],
    ]),
    T("Now let's switch! You're Orbit, the timer, and I'm on the yes team. Beep! My time is up. What do you say next?", "こんどは こうたい！ きみが タイマーの オービットで、わたしが さんせいチーム。ピッ！ わたしの じかんは おわり。つぎに なんて いう？", [
      ["Thank you. Now, the other team, please.", "ありがとう。では、あいての チーム どうぞ。", "OK! I'll sit down and listen.", "わかった！ すわって きくわね。"],
      ["Time's up! Next team, it's your turn.", "じかんです！ つぎの チーム、あなたたちの ばん です。", "OK! I'll be quiet now.", "わかった！ しずかに するわね。"],
    ]),
    T("Let's try the start again. I'm on the yes team, and I'm ready!", "はじめを もう いちど やって みよう。わたしは さんせいチームで、じゅんび できたわ！", [
      ["Yes team, please begin.", "さんせいチーム、はじめて ください。", "We believe that gardens help everyone!", "はたけは みんなの やくに たつと、わたしたちは かんがえます！"],
      ["OK, start now. You have one minute.", "では はじめて。1ぷん あります。", "Thanks! Gardens teach us about food!", "ありがとう！ はたけで たべものの ことを まなべます！"],
    ]),
    T("Let's switch back! I'm Orbit again. The debate is over. What do you say to the other team?", "また こうたい！ わたしは また オービット。ディベートは おわり。あいての チームに なんて いう？", [
      ["Thank you for a great debate.", "すばらしい ディベートを ありがとう。", "What fair play! The other team is smiling.", "なんて フェアプレー！ あいての チームも にこにこ して いるわ。"],
      ["Great debate, everyone! You had strong reasons.", "みんな、すばらしい ディベート だったね！ つよい りゆう だったよ。", "How kind! Everyone is shaking hands.", "やさしいわね！ みんな あくしゅ して いるわ。"],
    ]),
    T("Now let's switch one more time! I'm on the other team. I just said, “Thank you for a great debate.” What do you say back?", "もう いちど こうたい！ わたしは あいての チーム。いま「すばらしい ディベートを ありがとう」って いったの。きみは なんて かえす？", [
      ["Thank you, too!", "こちらこそ ありがとう！", "Your reasons were really strong.", "きみの りゆうは ほんとうに つよかったわ。"],
      ["It was fun! You made me think.", "たのしかった！ たくさん かんがえさせられたよ。", "Me too! Let's do it again someday.", "わたしも！ いつか また やろうね。"],
    ]),
  ], ["Let's switch back! I'm Orbit again. Look! The Lantern of Debate is shining! What a fair debate!", "また こうたい！ わたしは また オービット。みて！ ディベートの ランタンが かがやいて いるわ！ なんて フェアな ディベート！"]),

  L(1156, "birimo", [
    T("Let's pretend I'm Sam. Food waste is a big problem. Do you have a question for me?", "ぼくは サムって ことに しよう。たべものの むだは おおきな もんだい なんだ。ぼくに なにか しつもんは ある？", [
      ["Yes. What can we do about it?", "うん。わたしたちに なにが できる？", "Good question! Let's think of solutions together.", "いい しつもん！ いっしょに かいけつさくを かんがえよう。"],
      ["Yes. How much food is wasted?", "うん。どのくらいの たべものが むだに なって いるの？", "About one third! So we need solutions.", "およそ 3ぶんの 1！ だから かいけつさくが ひつよう なんだ。"],
    ]),
    T("So, what can we do about food waste?", "それで、たべものの むだに ついて なにが できる？", [
      ["We can share extra food with people who need it.", "あまった たべものを ひつような ひとと わけあえるよ。", "Yes! That's why I started my sharing fridge.", "そう！ だから ぼくは わけあい れいぞうこを はじめたんだ。"],
      ["One solution is to share extra food.", "1つの かいけつさくは、あまった たべものを わけあう こと だよ。", "Great! Anyone can take food from my sharing fridge.", "いいね！ ぼくの わけあい れいぞうこからは だれでも たべものを もらえるよ。"],
      ["We can take smaller servings.", "すくなめに とる ことが できるよ。", "Good idea! Less on the plate means less in the trash.", "いい かんがえ！ おさらの りょうが へれば、すてる りょうも へるね。"],
    ]),
    T("My sharing fridge is at the community center. But some people have a worry. What if the food goes bad?", "ぼくの わけあい れいぞうこは こうみんかんに あるんだ。でも しんぱいして いる ひとも いるよ。たべものが わるく なったら どう する？", [
      ["Grown-ups can check it every day.", "おとなが まいにち チェック できるよ。", "That's what we do! It keeps everyone safe.", "ぼくたちも そう して いるよ！ それで みんな あんしん なんだ。"],
      ["We can write the date on all the food.", "ぜんぶの たべものに ひづけを かけば いいよ。", "Good idea! Then everyone knows how old it is.", "いい かんがえ！ それなら いつの ものか みんな わかるね。"],
    ]),
    T("Now let's pretend you're a visitor at my fridge. Do you have a worry?", "こんどは きみが ぼくの れいぞうこに きた おきゃくさんって ことに しよう。なにか しんぱいな ことは ある？", [
      ["Yes. What if the food goes bad?", "うん。たべものが わるく なったら どう するの？", "Don't worry! Grown-ups look at the food every morning.", "だいじょうぶ！ まいあさ おとなが たべものを みて いるよ。"],
      ["Yes. What if someone takes too much?", "うん。だれかが とりすぎたら どう するの？", "Take what you need, and leave some for others. That's our rule!", "ひつような ぶんだけ とって、ほかの ひとの ぶんを のこす。それが ルール なんだ！"],
    ]),
    T("Great questions! So, what's your idea for our school?", "いい しつもん だったね！ それで、がっこうの ための きみの アイデアは？", [
      ["One solution is to have a sharing shelf at school.", "1つの かいけつさくは、がっこうに わけあい だなを おく こと だよ。", "A sharing shelf! I love that idea.", "わけあい だな！ その アイデア、だいすき。"],
      ["We could make posters about the sharing fridge.", "わけあい れいぞうこの ポスターを つくれるよ。", "Posters would help more people find it!", "ポスターが あれば もっと たくさんの ひとが みつけられるね！"],
    ]),
  ], ["Great thinking! A good solution thinks about safety, too.", "よく かんがえたね！ いい かいけつさくは あんぜんの ことも かんがえるんだ。"]),

  L(1157, "haru", [
    T("Let's pretend I'm Nadia. My town has Dark Sky Hour. Families turn off the lights they don't need for one hour. What do you think?", "ぼくは ナディアって ことに しよう。ぼくの まちには「くらい そらの 1じかん」が あるんだ。かぞくが いらない あかりを 1じかん けすんだよ。どう おもう？", [
      ["If everyone turned off the lights, we would save energy.", "もし みんなが あかりを けしたら、エネルギーを せつやく できるね。", "Exactly! That's why we do it.", "そのとおり！ だから ぼくたちは やって いるんだ。"],
      ["That sounds cool! We could see the stars.", "かっこいい！ ほしが みえるね。", "Yes! The sky fills up with stars.", "そう！ そらが ほしで いっぱいに なるんだ。"],
    ]),
    T("Do you have any questions about Dark Sky Hour?", "「くらい そらの 1じかん」に ついて なにか しつもんは ある？", [
      ["Yes. Isn't it dangerous in the dark?", "うん。くらいと あぶなく ないの？", "Good question! Some people worry about that.", "いい しつもん！ それを しんぱい する ひとも いるんだ。"],
      ["Yes. What do families do in the dark?", "うん。くらい なかで かぞくは なにを するの？", "They tell stories and look at the stars!", "おはなしを したり、ほしを みたり するんだ！"],
    ]),
    T("Now let's switch! You're Nadia, and I'm a visitor. Isn't it dangerous in the dark?", "こんどは こうたい！ きみが ナディアで、ぼくが おきゃくさん。くらいと あぶなく ないの？", [
      ["The lights on busy roads stay on.", "くるまの おおい みちの あかりは ついた まま だよ。", "Oh, good. So people stay safe.", "よかった。それなら みんな あんぜん だね。"],
      ["No. People use flashlights when they walk outside.", "ううん。そとを あるく ときは かいちゅうでんとうを つかうよ。", "Flashlights! That's a smart idea.", "かいちゅうでんとう！ かしこい かんがえ だね。"],
    ]),
    T("Let's switch back! I'm Nadia again. Now let's think of more ideas. Ask me a what if question!", "また こうたい！ ぼくは また ナディア。もっと アイデアを かんがえよう。「もし ～したら？」の しつもんを して みて！", [
      ["What would happen if everyone unplugged their chargers?", "もし みんなが じゅうでんきを コンセントから ぬいたら どう なる？", "Good question! Chargers use a little energy even when no phone is on them.", "いい しつもん！ じゅうでんきは でんわを つないで いなくても すこし エネルギーを つかうんだ。"],
      ["What would happen if everyone walked to school?", "もし みんなが あるいて がっこうに いったら どう なる？", "We would have cleaner air!", "くうきが きれいに なるね！"],
    ]),
    T("Now you tell me. What would happen if everyone unplugged their chargers?", "こんどは きみが おしえて。もし みんなが じゅうでんきを ぬいたら どう なる？", [
      ["We would save even more energy!", "もっと たくさん エネルギーを せつやく できるよ！", "Yes! Small things add up.", "そう！ ちいさな ことが つみかさなるんだ。"],
      ["If everyone did it, we would use less electricity.", "もし みんなが やったら、でんきを つかう りょうが へるよ。", "That's right! Every plug counts.", "そのとおり！ プラグ 1つ 1つが たいせつ なんだ。"],
    ]),
  ], ["And if everyone looked up during Dark Sky Hour, we would see so many stars!", "それに「くらい そらの 1じかん」に みんなが そらを みあげたら、たくさんの ほしが みえるよ！"]),

  L(1158, "riko", [
    T("Let's pretend I'm Liam. There are so many problems in the world. Sometimes I feel worried. Do you ever feel like that?", "わたしは リアムって ことに しよう。せかいには もんだいが たくさん あるよね。ときどき しんぱいに なるんだ。きみも そう かんじる こと ある？", [
      ["Yes, sometimes. But small actions can make a big difference.", "うん、ときどき。でも ちいさな こうどうでも おおきな ちがいを うみだせるよ。", "You're right. That makes me feel better.", "そうだね。それを きいて きもちが らくに なったよ。"],
      ["Yes. Then I talk to a grown-up I trust.", "うん。そういう ときは しんらい できる おとなに はなすよ。", "That's a good idea. Talking helps.", "それは いい かんがえ だね。はなすと らくに なるよね。"],
      ["No, not really. I think kids can help, too.", "ううん、あまり。こどもにも てつだえると おもう。", "I like that. Kids can help!", "いいね。こどもにも てつだえる！"],
    ]),
    T("I don't have to fix the whole world. But I want to help. What can I do?", "せかいを ぜんぶ なおさなくて いいんだよね。でも てつだいたいな。わたしに なにが できる？", [
      ["You can turn off the faucet when you brush your teeth.", "はを みがく ときに じゃぐちを しめれば いいよ。", "That's easy! I'll try it tonight.", "かんたん だね！ こんや やって みる。"],
      ["You can bring your own water bottle.", "じぶんの すいとうを もって いけば いいよ。", "Good idea! I already have one.", "いい かんがえ！ もう もって いるよ。"],
    ]),
    T("Now let's switch! You're Liam, and I'm a friend. Ask me a question!", "こんどは こうたい！ きみが リアムで、わたしが ともだち。しつもん して みて！", [
      ["What can I do?", "わたしに なにが できる？", "You can use scrap paper for notes.", "メモには うらがみを つかえるよ。"],
      ["Do small things really help?", "ちいさな ことって ほんとうに やくに たつの？", "Of course! Every little bit counts.", "もちろん！ どんなに ちいさくても たいせつ なんだよ。"],
    ]),
    T("Let's switch back! I'm Liam again. But do small things really help?", "また こうたい！ わたしは また リアム。でも ちいさな ことって ほんとうに やくに たつの？", [
      ["Yes, they add up.", "うん、つみかさなるんだよ。", "They add up? Oh, I see!", "つみかさなる？ あっ、なるほど！"],
      ["Yes! If everyone in our class turns off the faucet, that's twenty faucets.", "うん！ クラス みんなで じゃぐちを しめれば、じゃぐち 20こぶん だよ。", "Twenty faucets! That's a lot of water.", "じゃぐち 20こぶん！ たくさんの みずだね。"],
    ]),
    T("So what's one small thing you'll do this week?", "それじゃあ、こんしゅう きみが する ちいさな ことを 1つ おしえて。", [
      ["I'll turn off the faucet when I brush my teeth.", "はを みがく ときに じゃぐちを しめるよ。", "Great! That will save so much water.", "いいね！ たくさんの みずが せつやく できるよ。"],
      ["I'll use scrap paper for my notes.", "メモに うらがみを つかうよ。", "Nice! Paper comes from trees, after all.", "いいね！ かみは きから できて いるもんね。"],
      ["I'll turn off the lights I don't need.", "いらない でんきを けすよ。", "Good one! That saves energy every day.", "いいね！ まいにち エネルギーの せつやくに なるよ。"],
    ]),
  ], ["Small actions add up! And if world news worries you, talk to a grown-up you trust.", "ちいさな こうどうは つみかさなる！ それに、せかいの ニュースで しんぱいに なったら、しんらい できる おとなに はなしてね。"]),

  L(1159, "kiko", [
    T("Let's pretend I'm Sam. My sharing fridge is the best idea! We don't need anything else. What do you think?", "わたしは サムって ことに しよう。わけあい れいぞうこが いちばんの アイデアよ！ ほかには なにも いらないわ。どう おもう？", [
      ["Your fridge is great. Let's combine our ideas.", "れいぞうこは すてき。わたしたちの アイデアを あわせよう。", "Combine them? I'm listening.", "あわせる？ きかせて。"],
      ["Why choose only one?", "どうして 1つ だけ えらぶの？", "Well, my fridge is the best!", "だって、わたしの れいぞうこが いちばん だもの！"],
      ["My poster idea is good, too!", "わたしの ポスターの アイデアも いいよ！", "Your poster? I'm not sure about that.", "きみの ポスター？ それは どうかしら。"],
    ]),
    T("Why do we need your idea? Tell me!", "どうして きみの アイデアが いるの？ おしえて！", [
      ["Because a poster shows people where the fridge is.", "ポスターで れいぞうこが どこに あるか わかる から。", "Oh! People can't use it if they can't find it.", "あっ！ みつけられなければ つかえないものね。"],
      ["Because a catchy song helps people remember the fridge.", "おぼえやすい うたが あれば、みんな れいぞうこを わすれない から。", "A song! People do remember songs.", "うた！ うたって たしかに おぼえるわね。"],
    ]),
    T("Well, I still like my fridge best. Tell me what's good about using more ideas!", "うーん、やっぱり わたしは れいぞうこが いちばん すき。アイデアを いくつも つかうと なにが いいのか おしえて！", [
      ["Our ideas can help each other.", "アイデアどうしが たすけあえるんだよ。", "Help each other? I like the sound of that.", "たすけあう？ すてきな ひびきね。"],
      ["The fridge saves food, and the poster brings people.", "れいぞうこが たべものの むだを へらして、ポスターが ひとを よぶんだよ。", "Oh, I see. Every idea gets a job!", "そっか。どの アイデアにも やくめが あるのね！"],
    ]),
    T("Now let's pretend you're my little brother. You made a robot that eats leftovers. Everyone else's idea has a job now. Is anything missing?", "こんどは きみが わたしの おとうとって ことに しよう。きみは のこりものを たべる ロボットを つくったの。ほかの みんなの アイデアには やくめが できたわ。なにか たりない ものは ある？", [
      ["Yes! What about my robot?", "うん！ ぼくの ロボットは？", "Good question! Let's find a job for it.", "いい しつもん！ やくめを さがして あげよう。"],
      ["Yes! My robot needs a job, too.", "うん！ ロボットにも やくめが ほしい。", "You're right. Let's think about it.", "そうね。かんがえて みよう。"],
    ]),
    T("Now you're you again. My brother keeps asking, What about my robot? What can we tell him?", "こんどは もとの きみに もどってね。おとうとが「ぼくの ロボットは？」って ずっと きいて くるの。なんて いって あげられる？", [
      ["It can be on the poster!", "ポスターに のせられるよ！", "Great idea! He'll be so happy.", "いい アイデア！ おとうと、きっと よろこぶわ。"],
      ["It can dance while we sing the song!", "わたしたちが うたう あいだ、ロボットが おどれるよ！", "Ha ha! A dancing robot! He'll love that.", "あはは！ おどる ロボット！ おとうと、きっと よろこぶわ。"],
    ]),
  ], ["The fridge, the poster, the song and the robot make a great team. Our ideas really do help each other!", "れいぞうこ、ポスター、うた、ロボットで さいこうの チーム。アイデアって ほんとうに たすけあえるのね！"]),

  L(1160, "birimo", [
    T("Let's pretend I'm Amina. I heard you have a plan for a sharing fridge. Tell me about it!", "ぼくは アミナって ことに しよう。わけあい れいぞうこの けいかくが あるって きいたよ。おしえて！", [
      ["Our action plan has three steps.", "わたしたちの こうどう けいかくには 3つの ステップが あるよ。", "Three steps! I'm ready to hear them.", "3つの ステップ！ きく じゅんびは できてるよ。"],
      ["We want to open a sharing fridge in our town.", "わたしたちの まちに わけあい れいぞうこを ひらきたいの。", "That's wonderful! I'm ready to hear your plan.", "すてき！ けいかくを きく じゅんびは できてるよ。"],
    ]),
    T("So, what's step one?", "じゃあ、ステップ1は なに？", [
      ["We'll ask the community center.", "こうみんかんに きいて みるよ。", "Smart! They might have an old fridge.", "かしこい！ ふるい れいぞうこが あるかも しれないね。"],
      ["First, we'll find a good place for the fridge.", "まず、れいぞうこを おく いい ばしょを さがすよ。", "A good place is important.", "いい ばしょは たいせつ だね。"],
    ]),
    T("And what are steps two and three?", "それじゃあ、ステップ2と 3は？", [
      ["Step two: we'll make posters. Step three: we'll open the fridge with our families.", "ステップ2、ポスターを つくる。ステップ3、かぞくと いっしょに れいぞうこを ひらく。", "Your families will help, too? Wonderful!", "かぞくも てつだって くれるの？ すてき！"],
      ["We'll make posters and practice a song. Then we'll open the fridge!", "ポスターを つくって うたを れんしゅう する。それから れいぞうこを ひらくよ！", "A song! That's a fun way to share.", "うた！ たのしい しらせかた だね。"],
    ]),
    T("Now let's switch! You're Amina, and I'm on the fridge team. Our action plan has three steps. Ask me about it!", "こんどは こうたい！ きみが アミナで、ぼくが れいぞうこ チーム。ぼくたちの こうどう けいかくには 3つの ステップが あるよ。きいて みて！", [
      ["What's step one?", "ステップ1は なに？", "We'll talk to the people at the community center!", "こうみんかんの ひとと はなすんだ！"],
      ["What if nobody uses it?", "もし だれも つかわなかったら どう するの？", "Good question! I'm not sure yet.", "いい しつもん！ まだ わからないや。"],
    ]),
    T("Let's switch back! I'm Amina again. Now I have a question for you. What if nobody uses it?", "また こうたい！ ぼくは また アミナ。こんどは ぼくから しつもん。もし だれも つかわなかったら どう する？", [
      ["We'll ask people why and change our plan.", "どうしてか みんなに きいて、けいかくを かえるよ。", "That makes sense. A plan can grow, too!", "なるほど。けいかくも そだつんだね！"],
      ["We'll make more posters and tell our neighbors.", "ポスターを もっと つくって、ごきんじょさんに しらせるよ。", "Good idea. More people will know about it.", "いい かんがえ。もっと たくさんの ひとに しって もらえるね。"],
    ]),
    T("Wait, look! The fourth lantern is shining! What do you want to say?", "まって、みて！ 4つめの ランタンが かがやいて いる！ なんて いいたい？", [
      ["The Lantern of Action lit up!", "こうどうの ランタンが ともった！", "Yes! Four lanterns are shining now!", "そう！ これで ランタンが 4つ かがやいて いるよ！"],
      ["Four lanterns! Every voice counts!", "ランタンが 4つ！ みんなの こえが たいせつ！", "That's right! Your plan made it shine.", "そのとおり！ きみの けいかくで ひかったんだ。"],
    ]),
  ], ["Your plan is ready! Good luck with your sharing fridge!", "けいかくは ばっちり！ わけあい れいぞうこ、がんばってね！"]),
  L(1161, "haru", [
    T("Let's pretend I'm Orbit. The conference is next week! Do you know the rule for presentations?", "ぼくは オービットって ことに しよう。かいぎは らいしゅう だよ！ はっぴょうの きまりを しってる？", [
      ["Yes. Each team will present for two minutes.", "うん。どの チームも 2ふんかん はっぴょう するんだよ。", "That's right. It's short, so choose your best idea.", "そのとおり。みじかいから、いちばん いい アイデアを えらんでね。"],
      ["No. Is there a time limit?", "ううん。じかんの せいげんは あるの？", "Yes. Each team has just two minutes.", "うん。どの チームも 2ふん だけ なんだ。"],
    ]),
    T("Your team is getting ready. Ask me something about the presentation!", "きみの チームは じゅんびちゅう だね。はっぴょうに ついて なにか きいて みて！", [
      ["How long is our presentation?", "わたしたちの はっぴょうは どのくらいの ながさ？", "Good question! Look at the rule card.", "いい しつもん！ きまりの カードを みて。"],
      ["What should we write on our cue cards?", "メモカードには なにを かけば いい？", "Good question! We'll talk about that soon.", "いい しつもん！ その ことは もうすぐ はなそう。"],
    ]),
    T("Now let's switch! You're Orbit, and I'm on a team. How long is our presentation?", "こんどは こうたい！ きみが オービットで、ぼくが チームの メンバー。ぼくたちの はっぴょうは どのくらいの ながさ？", [
      ["Two minutes, so let's practice with a stopwatch.", "2ふん。だから ストップウォッチで れんしゅう しよう。", "Good idea! I'll get the stopwatch.", "いい かんがえ！ ストップウォッチを もって くるね。"],
      ["Only two minutes. Choose your best idea.", "たった 2ふん。いちばん いい アイデアを えらんでね。", "OK! We'll talk about the sharing shelf.", "わかった！ わけあい だなの ことを はなすよ。"],
    ]),
    T("Next question. What should we write on our cue cards? Whole sentences?", "つぎの しつもん。メモカードには なにを かけば いい？ ぶんを ぜんぶ？", [
      ["Just key words.", "だいじな ことば だけ。", "Only key words? OK!", "だいじな ことば だけ？ わかった！"],
      ["No, just a few words for each idea.", "ううん、アイデアごとに すこしの ことば だけ。", "A few words. Got it!", "すこしの ことば だね。わかった！"],
    ]),
    T("Let's switch back! I'm Orbit again. Why is it better not to write whole sentences?", "また こうたい！ ぼくは また オービット。どうして ぶんを ぜんぶ かかない ほうが いいの？", [
      ["Because then I can look up at the audience.", "そう すれば きいて いる ひとたちの ほうを みられる から。", "Exactly! Looking at people helps them listen.", "そのとおり！ ひとの かおを みると、きいて もらいやすく なるんだ。"],
      ["Because reading long sentences sounds boring.", "ながい ぶんを よむと つまらなく きこえる から。", "True! Talking is better than reading.", "そうだね！ よむより はなす ほうが いいね。"],
    ]),
  ], ["Ready, set, go! Let's practice with the stopwatch one more time!", "よーい、スタート！ もう いちど ストップウォッチで れんしゅう しよう！"]),

  L(1162, "riko", [
    T("Let's pretend I'm Orbit. The hall is full of delegates. Are you ready to begin?", "わたしは オービットって ことに しよう。かいぎじょうは だいひょうで いっぱい。はじめる じゅんびは できた？", [
      ["Yes. I'm a little nervous, but I'm ready.", "うん。ちょっと きんちょう してる けど、だいじょうぶ。", "That's normal. Just look at a friendly face.", "ふつうの ことよ。やさしい かおを みると いいわ。"],
      ["Yes! I practiced a lot.", "うん！ たくさん れんしゅう したよ。", "Great! You'll do well.", "いいわね！ きっと うまく いくわ。"],
    ]),
    T("OK, the conference starts now. Say your opening words!", "では、かいぎを はじめます。かいかいの ことばを いって！", [
      ["Welcome, everyone. Today, we'll talk about food waste.", "みなさん、ようこそ。きょうは たべものの むだに ついて はなします。", "Wonderful! Everyone is listening.", "すばらしい！ みんな きいて いるわ。"],
      ["Hello, everyone! Thank you for coming from every corner of the world.", "みなさん、こんにちは！ せかいの あちこちから きて くれて ありがとう。", "What a warm welcome! Today's topic is food waste.", "なんて あたたかい あいさつ！ きょうの テーマは たべものの むだ ね。"],
    ]),
    T("Why is food waste an important topic?", "どうして たべものの むだは たいせつな テーマ なの？", [
      ["Because about one third of food is wasted.", "たべものの およそ 3ぶんの 1が むだに なって いる から。", "That's a big number. People will remember it.", "おおきな かずね。みんな おぼえて くれるわ。"],
      ["Because many people don't have enough food.", "じゅうぶんな たべものが ない ひとが たくさん いる から。", "That's true. Sharing can help.", "そうね。わけあう ことが たすけに なるわ。"],
    ]),
    T("Now let's switch! You're Orbit, and I'm the speaker. Ask me if I'm ready!", "こんどは こうたい！ きみが オービットで、わたしが はなす ひと。じゅんびが できたか きいて みて！", [
      ["Are you ready to begin?", "はじめる じゅんびは できた？", "Yes! My hands are shaking a bit, though.", "うん！ ちょっと てが ふるえて いるけどね。"],
      ["How are you feeling?", "いまの きもちは どう？", "A little nervous, but I'm OK.", "ちょっと きんちょう して いるけど、だいじょうぶ。"],
    ]),
    T("Now you're a delegate, and I'm the host. I'll say, “Thank you for coming from every corner of the world.” How will you answer?", "こんどは きみが だいひょうで、わたしが しゅさいしゃ。わたしが「せかいの あちこちから きて くれて ありがとう」って いうわね。きみは なんて こたえる？", [
      ["It's our pleasure.", "こちらこそ、こられて うれしいです。", "Wonderful! Have a seat, everyone.", "すてき！ みなさん、すわって ください。"],
      ["Thank you for having us!", "まねいて くれて ありがとう！", "You're very welcome!", "どう いたしまして！"],
    ]),
    T("Let's switch back! I'm Orbit again. Listen to all that applause! How do you feel now?", "また こうたい！ わたしは また オービット。あの はくしゅを きいて！ いまの きもちは？", [
      ["I'm so happy! But I spoke a bit too fast at the start.", "すごく うれしい！ でも さいしょは ちょっと はやく はなしすぎた。", "Maybe a little, but everyone was listening.", "すこし そうかもね。でも みんな ちゃんと きいて いたわ。"],
      ["I'm proud! I stayed calm.", "ほこらしい！ おちついて はなせたよ。", "You did it! What a great opening.", "やったわね！ すばらしい かいかい だったわ。"],
    ]),
  ], ["What a great opening! The conference has begun!", "すばらしい かいかい！ かいぎが はじまったわ！"]),

  L(1163, "kiko", [
    T("Let's pretend I'm Sam. It's your team's turn to present. The timer has started! What's your proposal?", "わたしは サムって ことに しよう。きみの チームの はっぴょうの ばんよ。タイマーが スタート した！ きみたちの ていあんは？", [
      ["We propose that every school has a sharing shelf. This will help reduce food waste.", "どの がっこうにも わけあい だなを おく ことを ていあん します。たべものの むだを へらすのに やくだちます。", "A sharing shelf! Tell me more.", "わけあい だな！ もっと おしえて。"],
      ["We want to put a sharing shelf in every school.", "どの がっこうにも わけあい だなを おきたいの。", "Interesting! I want to hear more.", "おもしろい！ もっと ききたいわ。"],
    ]),
    T("How does it work?", "どう やって つかうの？", [
      ["If you can't finish your food, you can put it on the shelf.", "たべきれない ものが あったら、たなに おけるよ。", "Oh, I see. Then someone hungry can take it.", "なるほど。そう したら おなかの すいた ひとが もらえるのね。"],
      ["If you have an extra banana, you can leave it for someone hungry.", "バナナが あまったら、おなかの すいた ひとの ために おいて おけるの。", "A banana for a hungry friend! Nice.", "おなかの すいた ともだちに バナナ！ いいわね。"],
    ]),
    T("Now let's switch! You're Sam, and I'm a presenter. Ask me about the shelf!", "こんどは こうたい！ きみが サムで、わたしが はっぴょうする ひと。たなの ことを きいて みて！", [
      ["How does it work?", "どう やって つかうの？", "Put your extra food on it, and someone hungry can take it.", "あまった たべものを おけば、おなかの すいた ひとが もらえるの。"],
      ["Why a shelf?", "どうして たな なの？", "Because it fits in any classroom!", "どの きょうしつにも おけるから！"],
    ]),
    T("Let's switch back! I'm Sam again. I have a question, too. Why a shelf? Why not a fridge?", "また こうたい！ わたしは また サム。わたしからも しつもん。どうして たな なの？ どうして れいぞうこ じゃ ないの？", [
      ["Because it's cheap and easy to make.", "やすくて かんたんに つくれる から。", "That's true. Almost every school could have one.", "たしかに。ほとんどの がっこうに おけそうね。"],
      ["Because a shelf is small, so it fits in any school.", "たなは ちいさいから、どの がっこうにも おける から。", "Small and simple. Good point!", "ちいさくて シンプル。いい ポイントね！"],
    ]),
    T("Beep! Orbit stopped the timer. Did you finish in two minutes?", "ピッ！ オービットが タイマーを とめたわ。2ふんで おわった？", [
      ["Yes! One minute and fifty-five seconds.", "うん！ 1ぷん 55びょう。", "Perfect timing! Well done.", "ぴったりの じかん！ よく できたわ。"],
      ["Yes, just barely! That was close.", "うん、ぎりぎり！ あぶなかった。", "Close, but you made it!", "ぎりぎりでも まにあったわね！"],
    ]),
  ], ["Great proposal! A sharing shelf could help schools all over the world.", "すばらしい ていあん！ わけあい だなは せかいじゅうの がっこうの やくに たちそうね。"]),

  L(1164, "birimo", [
    T("Let's pretend I'm Amina. I love your idea! But I have a question. Who will look after the shelf?", "ぼくは アミナって ことに しよう。きみたちの アイデア、だいすき！ でも しつもんが あるんだ。だれが たなの せわを するの？", [
      ["Students can take turns, with a teacher.", "せいとが せんせいと いっしょに じゅんばんに するよ。", "Taking turns. That sounds fair.", "じゅんばんに。こうへい だね。"],
      ["Each week, there are new shelf helpers.", "まいしゅう、あたらしい たなの とうばんが いるよ。", "New helpers every week! Nice.", "まいしゅう あたらしい とうばん！ いいね。"],
    ]),
    T("Now let's switch! You're a delegate, and I'm on the shelf team. We'll put extra food on the shelf every day! What do you think?", "こんどは こうたい！ きみが だいひょうで、ぼくが たなの チーム。まいにち あまった たべものを たなに おくんだ！ どう おもう？", [
      ["That's a great point. However, someone needs to look after the shelf.", "それは いい てんですね。でも、だれかが たなの せわを する ひつようが あります。", "Thanks! Don't worry. Students and a teacher will help.", "ありがとう！ だいじょうぶ。せいとと せんせいが てつだうよ。"],
      ["Who will look after the shelf?", "だれが たなの せわを するの？", "Good question! Students and teachers will help.", "いい しつもん！ せいとと せんせいが てつだうよ。"],
    ]),
    T("Do you have one more question for me?", "ぼくに もう 1つ しつもんは ある？", [
      ["Yes. What happens on Friday?", "うん。きんようびは どう なるの？", "Good question! The food can't stay all weekend.", "いい しつもん！ たべものを しゅうまつ ずっと おいて おけないもんね。"],
      ["Yes. What if the helpers forget?", "うん。とうばんが わすれたら どう するの？", "We'll put a helper chart next to the shelf!", "たなの となりに とうばんひょうを はるよ！"],
    ]),
    T("Let's switch back! I'm Amina again. Now tell me, what happens to the food on Friday?", "また こうたい！ ぼくは また アミナ。じゃあ おしえて、きんようびに たべものは どう なるの？", [
      ["The helpers give the food to the school kitchen.", "とうばんが たべものを がっこうの きゅうしょくしつに わたすよ。", "So almost nothing goes to waste. Great!", "それなら ほとんど なにも むだに ならないね。すごい！"],
      ["The helpers take the extra food to the community center.", "とうばんが あまった たべものを こうみんかんに もって いくよ。", "Nice! Someone there can use it.", "いいね！ そこで だれかが つかえるね。"],
    ]),
    T("Your plan sounds better and better! How do you feel about all these questions?", "きみたちの けいかく、どんどん よく なって いくね！ たくさん しつもんされて どんな きもち？", [
      ["I'm happy! Questions made our plan even better.", "うれしい！ しつもんの おかげで けいかくが もっと よく なったよ。", "That's true. Questions are like presents!", "そうだね。しつもんって プレゼント みたいだね！"],
      ["I'm glad you asked. Now our plan is stronger.", "きいて くれて よかった。けいかくが もっと しっかり したよ。", "I'm glad, too!", "ぼくも うれしいよ！"],
    ]),
  ], ["Great answers! Your sharing shelf plan is ready for the whole world.", "すばらしい こたえ！ きみたちの わけあい だなの けいかくは せかいに むけて じゅんび ばんたん だね。"]),

  L(1165, "haru", [
    T("Let's pretend I'm Orbit. Every team had a different plan: water, books, beaches and food. Is there one thing we can all agree on?", "ぼくは オービットって ことに しよう。どの チームも ちがう けいかくだったね。みず、ほん、ビーチ、たべもの。みんなが さんせい できる ことは 1つ ある？", [
      ["Yes. No food should go to waste.", "うん。たべものは 1つも むだに しては いけない。", "Good idea! Let's check with everyone.", "いい かんがえ！ みんなに きいて みよう。"],
      ["Yes! We all agree that pancakes are delicious!", "うん！ パンケーキが おいしいって ことには みんな さんせい！", "Ha ha! Nice try, but let's think bigger.", "あはは！ おしいけど、もっと おおきく かんがえよう。"],
    ]),
    T("Now find one idea for the whole table. Say it as a sentence for everyone!", "こんどは テーブルの みんなの ための アイデアを 1つ みつけて。みんなの ための ぶんに して いって！", [
      ["We all agree that no food should go to waste.", "たべものを むだに しては いけないと いう ことに、みんな さんせい します。", "Look! Amina and Liam are nodding.", "みて！ アミナと リアムが うなずいて いるよ。"],
      ["We all agree that every child needs clean water.", "どの こどもにも きれいな みずが ひつようだと いう ことに、みんな さんせい します。", "Yes! Everyone is nodding.", "そう！ みんな うなずいて いるよ。"],
    ]),
    T("But what about the farmers? Some shops won't buy their funny-shaped carrots. What do you say?", "でも のうかの ひとたちは どう？ へんな かたちの にんじんを かわない おみせも あるよ。きみは なんて いう？", [
      ["That's a great point. However, we can buy wonky veggie boxes.", "それは いい ポイント だね。でも、ふぞろい やさいの はこを かう ことが できるよ。", "Good answer! The farmers would like that.", "いい こたえ！ のうかの ひとも よろこぶね。"],
      ["That's a great point. However, funny-shaped carrots taste just as sweet.", "それは いい ポイント だね。でも、へんな かたちの にんじんも おなじ くらい あまいよ。", "True! The farmers will be glad to hear that.", "そうだね！ のうかの ひとが きいたら よろこぶよ。"],
    ]),
    T("Now let's switch! You're Orbit, and I'm a delegate. Look, we wrote our idea on a scroll. It's the Round Table Promise! Ask me the big question!", "こんどは こうたい！ きみが オービットで、ぼくが だいひょう。みて、ぼくたちの かんがえを まきものに かいたよ。「えんたくの やくそく」だよ！ だいじな しつもんを して みて！", [
      ["Is there one thing we can all agree on?", "みんなが さんせい できる ことは 1つ ある？", "Yes! Food is precious, so let's not waste it.", "うん！ たべものは たいせつ だから、むだに しないように しよう。"],
      ["Will you sign the promise?", "やくそくに サインして くれる？", "Sure! I'll write my name right here.", "もちろん！ ここに なまえを かくね。"],
    ]),
    T("Let's switch back! I'm Orbit again. Here's the Round Table Promise. Will you sign the promise?", "また こうたい！ ぼくは また オービット。これが「えんたくの やくそく」だよ。やくそくに サインして くれる？", [
      ["Of course! Here's my signature.", "もちろん！ はい、サインだよ。", "Wonderful! It looks great on the scroll.", "すてき！ まきものに よく にあって いるよ。"],
      ["Sure! I'll draw a big smiley face, too.", "いいよ！ おおきな にこにこ マークも かくね。", "Ha ha! That's a happy promise.", "あはは！ たのしい やくそく だね。"],
    ]),
    T("Oh, look! The fifth lantern is glowing! What's happening?", "あっ、みて！ 5つめの ランタンが ひかって いる！ なにが おきて いるの？", [
      ["The Lantern of Agreement lit up!", "ごういの ランタンが ともったんだ！", "Yes! It's so warm and golden.", "そう！ とても あたたかくて きんいろ だね。"],
      ["We did it! Every voice really counts.", "やった！ みんなの こえは ほんとうに たいせつ なんだね。", "It really does! Five lanterns are shining.", "ほんとうに そうだね！ ランタンが 5つ かがやいて いるよ。"],
    ]),
  ], ["Five lanterns are shining! We found one thing we all agree on.", "ランタンが 5つ かがやいて いる！ みんなが さんせい できる ことを 1つ みつけたね。"]),

  L(1166, "riko", [
    T("Let's pretend I'm Nadia. I brought two news articles about the street lights in my town. What do you notice?", "わたしは ナディアって ことに しよう。わたしの まちの がいとうに ついての ニュースきじを 2つ もって きたの。なにか きが つく？", [
      ["Article A and article B have different opinions.", "きじ A と きじ B は いけんが ちがうね。", "Yes! They don't agree at all.", "そう！ ぜんぜん いけんが あわないの。"],
      ["They're both about street lights at night.", "どちらも よるの がいとうの はなし だね。", "That's right. But they say different things.", "そのとおり。でも いって いる ことが ちがうの。"],
    ]),
    T("Do you have a question about the articles?", "きじに ついて しつもんは ある？", [
      ["Yes. What does article A say?", "うん。きじ A には なんて かいて あるの？", "Good question! Let's find out.", "いい しつもん！ しらべて みよう。"],
      ["Yes. Who wrote them?", "うん。だれが かいたの？", "Two people from my town. Both care about it a lot.", "わたしの まちの ふたりよ。どちらも まちを とても たいせつに おもって いるの。"],
      ["Yes. Which article do you agree with?", "うん。あなたは どっちの きじに さんせい？", "Good question! Let's read them first. Then you can tell me yours.", "いい しつもん！ まず いっしょに よもう。それから きみの いけんを きかせてね。"],
    ]),
    T("Here's article A. Read it with me. What does it say?", "これが きじ A。いっしょに よんで。なんて かいて ある？", [
      ["It says we should turn off some street lights.", "がいとうを いくつか けす べきだって かいて あるよ。", "Right. After midnight, to save energy and money.", "そう。よなかの 12じ すぎに、エネルギーと おかねを せつやく する ためにね。"],
      ["It says owls and bats need the dark.", "フクロウや コウモリには くらやみが ひつようだって かいて あるよ。", "Yes! And people could see more stars, too.", "そう！ それに ほしも もっと みえるのよ。"],
    ]),
    T("But article B makes a good point, too. People who walk home late need light to feel safe. What do you say to that?", "でも きじ B にも いい ポイントが あるの。よる おそく あるいて かえる ひとは、あんしん する ために あかりが いるのよ。それに ついて きみは なんて いう？", [
      ["Good point, but we could use sensor lights.", "いい ポイント だけど、センサーライトを つかえば いいよ。", "Sensor lights! They turn on only when someone comes.", "センサーライト！ ひとが きた ときだけ つくのね。"],
      ["Good point, but busy streets can keep their lights on.", "いい ポイント だけど、ひとの おおい みちは あかりを つけた ままに できるよ。", "That's a fair way to do it.", "それは こうへいな やりかたね。"],
    ]),
    T("So, which article do you agree with? Why?", "それで、きみは どっちの きじに さんせい？ どうして？", [
      ["I agree with parts of both, because both writers care about their town.", "どっちにも さんせい できる ところが あるよ。どっちの かいた ひとも まちを たいせつに おもって いる から。", "Me too. They both want a better town.", "わたしも。ふたりとも もっと いい まちに したいのよね。"],
      ["I agree with article A, because I want to see the stars.", "きじ A に さんせい。ほしが みたい から。", "The stars are beautiful here!", "ここの ほしは きれいよ！"],
      ["I agree with article B, because feeling safe comes first.", "きじ B に さんせい。あんしん できる ことが いちばん だから。", "That's a strong reason.", "それは つよい りゆうね。"],
    ]),
  ], ["Reading both sides helps us think. Thank you for reading with me!", "りょうほうを よむと よく かんがえられるわね。いっしょに よんで くれて ありがとう！"]),

  L(1167, "kiko", [
    T("Let's pretend I'm Liam. Let's write opinion essays about street lights. Remember to mention both sides. What's your first line?", "わたしは リアムって ことに しよう。がいとうに ついて いけんぶんを かこう。りょうほうの たちばに ふれるのを わすれないでね。きみの かきだしは？", [
      ["Some people think street lights should stay on all night. However, I believe we can turn some off.", "がいとうは ひとばんじゅう つけて おく べきだと かんがえる ひとも いる。でも、わたしは いくつかは けせると かんがえる。", "Nice! You showed both sides.", "いいね！ りょうほうの たちばを かいたね。"],
      ["Some people think we should turn off the lights. However, I believe safety is important.", "あかりを けす べきだと かんがえる ひとも いる。でも、わたしは あんぜんが たいせつだと かんがえる。", "Good! That's fair to both sides.", "いいね！ りょうほうに こうへい だね。"],
    ]),
    T("Why do you mention the other side first?", "どうして さきに はんたいの たちばを かくの？", [
      ["Because it's fair.", "こうへい だから。", "Fair? I like that.", "こうへい？ いいね。"],
      ["Because then people will listen to me, too.", "そう すれば みんなも わたしの いけんを きいて くれる から。", "Good thinking! People listen when you understand them.", "よく かんがえたね！ わかって もらえると ひとは きいて くれるもんね。"],
    ]),
    T("Now I'll read my essay to you. Ask me about it!", "こんどは わたしが いけんぶんを よむね。それに ついて きいて みて！", [
      ["Why do you mention the other side first?", "どうして さきに はんたいの たちばを かくの？", "To be fair to everyone!", "みんなに こうへいで いる ためだよ！"],
      ["What's your opinion?", "あなたの いけんは？", "Good question! I'll tell you now.", "いい しつもん！ いま おしえるね。"],
    ]),
    T("Here's my opinion. I think most street lights should stay on. What do you say?", "わたしの いけんは これ。ほとんどの がいとうは つけて おく べきだと おもうんだ。きみは なんて いう？", [
      ["That's a great point. However, we can save energy with sensor lights.", "それは いい ポイント だね。でも、センサーライトで エネルギーを せつやく できるよ。", "Sensor lights? That's smart!", "センサーライト？ かしこいね！"],
      ["That's a great point. However, owls and bats need the dark.", "それは いい ポイント だね。でも、フクロウや コウモリには くらやみが ひつよう だよ。", "True. I forgot about the animals.", "たしかに。どうぶつの ことを わすれて いたよ。"],
    ]),
    T("So, what's your opinion? Why?", "それで、きみの いけんは？ どうして？", [
      ["I think safety comes first. But sensor lights can keep us safe, too.", "あんぜんが いちばん だと おもう。でも センサーライトでも あんぜんに できるよ。", "You thought about both sides. Nice!", "りょうほうの たちばを かんがえたね。いいね！"],
      ["I think we can turn some lights off, because it saves energy.", "いくつかの あかりは けせると おもう。エネルギーの せつやくに なる から。", "Good! You gave a clear reason.", "いいね！ はっきりした りゆう だね。"],
    ]),
  ], ["Showing both sides makes an essay fair. That's what good writers do!", "りょうほうの たちばに ふれると、いけんぶんが こうへいに なる。それが いい かきての する ことだよ！"]),

  L(1168, "birimo", [
    T("Let's pretend I'm Priya. Let's write a message from the Round Table to the whole world. Do you have a question?", "ぼくは プリヤって ことに しよう。えんたくから せかいじゅうへの メッセージを かこう。なにか しつもんは ある？", [
      ["Yes. How should we start?", "うん。どう はじめれば いい？", "Good question! Let's think together.", "いい しつもん！ いっしょに かんがえよう。"],
      ["Yes. Who will read our message?", "うん。だれが わたしたちの メッセージを よむの？", "Children and grown-ups everywhere!", "せかいじゅうの こどもと おとな だよ！"],
    ]),
    T("So, how should we start?", "それで、どう はじめれば いい？", [
      ["Let's start with Dear world.", "「せかいの みなさんへ」で はじめよう。", "Dear world! I love it.", "「せかいの みなさんへ」！ いいね。"],
      ["Let's start with a big hello to everyone.", "みんなへの おおきな あいさつで はじめよう。", "A big hello sounds friendly!", "おおきな あいさつ、したしみやすいね！"],
    ]),
    T("Let's use Dear world. Now, what do we children want? Say the first sentence!", "「せかいの みなさんへ」を つかおう。じゃあ、ぼくたち こどもは なにを のぞんで いる？ さいしょの ぶんを いって！", [
      ["Dear world, we children want a cleaner and kinder planet.", "せかいの みなさんへ。わたしたち こどもは、もっと きれいで もっと やさしい ちきゅうを のぞんで います。", "It's short, and everyone can understand it!", "みじかくて、だれにでも わかるね！"],
      ["We want clean water and books for every child.", "どの こどもにも きれいな みずと ほんが あって ほしい。", "Good! That's what we learned here.", "いいね！ ここで まなんだ ことだね。"],
    ]),
    T("Our message has a wish now. Ask me a question about it!", "メッセージに ねがいが はいったね。それに ついて しつもん して みて！", [
      ["What should we add?", "なにを つけたせば いい？", "Good question! Let's think of something more.", "いい しつもん！ もっと なにか かんがえよう。"],
      ["Is it too short?", "みじかすぎる？", "No! Short is easy to read. But we can add more.", "ううん！ みじかいと よみやすいよ。でも もっと たせるね。"],
    ]),
    T("What else can we put in our message? Why?", "メッセージに ほかに なにを いれられる？ どうして？", [
      ["Something hopeful, like Amina's new well, because people are already helping.", "アミナの あたらしい いど みたいな、きぼうの もてる こと。もう たすけて いる ひとが いる から。", "Yes! Hopeful news gives people energy.", "そう！ きぼうの もてる ニュースは みんなを げんきに するね。"],
      ["A promise to turn off lights we don't need, because a message needs action.", "いらない あかりを けす やくそく。メッセージには こうどうが ひつよう だから。", "A promise! That makes it stronger.", "やくそく！ それで もっと つよく なるね。"],
    ]),
  ], ["Our message is ready! I'll draw a smiley face at the end.", "メッセージが できたね！ さいごに にこにこ マークを かくよ。"]),

  L(1169, "haru", [
    T("Let's pretend I'm Tiago. This is our goodbye walk. Look, there's the world map of challenges! What did you learn here?", "ぼくは ティアゴって ことに しよう。これは さよならの さんぽ だよ。ほら、せかいの かだいマップが ある！ ここで なにを まなんだ？", [
      ["I learned that different ideas make a plan better.", "ちがう アイデアが けいかくを もっと よく するって ことを まなんだよ。", "Me too. Your fridge plan got better with every idea.", "ぼくも。きみたちの れいぞうこの けいかくは アイデアが ふえる たびに よく なったね。"],
      ["I learned about water, food and school around the world.", "せかいの みずや たべものや がっこうの ことを まなんだよ。", "So did I. The map shows so much.", "ぼくも。この ちずには いろんな ことが のって いるね。"],
    ]),
    T("What was the hardest part? Why?", "いちばん むずかしかったのは なに？ どうして？", [
      ["The debate, because I had to listen to the other side.", "ディベート。はんたいの たちばの はなしを きかなければ いけなかった から。", "It was hard, but it made us think.", "むずかしかったけど、よく かんがえる ことが できたね。"],
      ["The presentation, because I was so nervous.", "はっぴょう。すごく きんちょう した から。", "But you did it! I was proud of you.", "でも やりとげたね！ ぼくも ほこらしかったよ。"],
    ]),
    T("I think the presentation was the most important part. What do you say?", "ぼくは はっぴょうが いちばん たいせつ だったと おもうな。きみは どう？", [
      ["Good point, but the debate taught us to listen.", "いい ポイント だけど、ディベートで きく ことを まなんだよ。", "Fair enough! Both were important.", "たしかに！ どっちも たいせつ だったね。"],
      ["Good point, but the action plan was important, too.", "いい ポイント だけど、こうどう けいかくも たいせつ だったよ。", "You're right. Without a plan, nothing happens.", "そうだね。けいかくが なければ なにも はじまらないね。"],
    ]),
    T("So, what do we believe now?", "それで、いま ぼくたちは なにを しんじて いる？", [
      ["We believe that every point of view matters.", "わたしたちは、どの みかたも だいじだと しんじて いるよ。", "That's the most important lesson of the Round Table.", "それが えんたくで いちばん だいじな まなび だね。"],
      ["We believe that kids can make a difference.", "わたしたちは、こどもでも せかいを かえられると しんじて いるよ。", "Yes! Small actions add up.", "そう！ ちいさな こうどうが つみかさなるんだ。"],
    ]),
    T("Now let's switch! You're Tiago, and I'm a visitor. Thank you for sharing your story. It was really amazing!", "こんどは こうたい！ きみが ティアゴで、ぼくが おきゃくさん。おはなしを きかせて くれて ありがとう。ほんとうに すばらしかったよ！", [
      ["It was a pleasure.", "どう いたしまして、うれしかったよ。", "I'll never forget your story.", "きみの おはなし、ぜったい わすれないよ。"],
      ["Thanks for listening! Come visit my town someday.", "きいて くれて ありがとう！ いつか まちに あそびに きてね。", "I'd love to!", "ぜひ いきたい！"],
    ]),
    T("Let's switch back! I'm Tiago again. I'm going home tomorrow. Do you want to ask me or tell me anything?", "また こうたい！ ぼくは また ティアゴ。あした いえに かえるんだ。ぼくに ききたい ことや いいたい ことは ある？", [
      ["Yes. What did you learn here?", "うん。ここで なにを まなんだ？", "I learned that every voice counts!", "みんなの こえが たいせつ だって ことを まなんだよ！"],
      ["Yes. Thank you for sharing your story.", "うん。おはなしを きかせて くれて ありがとう。", "It was a pleasure! I'll miss you.", "どう いたしまして、うれしかったよ！ さみしく なるよ。"],
      ["Yes! I'll miss you. Let's write letters.", "うん！ さみしく なるよ。てがみを かこうね。", "Yes! I'll send you a photo of my uncle's carrots.", "うん！ おじさんの にんじんの しゃしんを おくるね。"],
    ]),
  ], ["Every point of view matters. Goodbye for now, Round Table!", "どの みかたも だいじ。またね、えんたく！"]),

  L(1170, "riko", [
    T("Let's pretend I'm Orbit. Welcome to the closing ceremony! What's your hope for the future?", "わたしは オービットって ことに しよう。へいかいしきへ ようこそ！ きみの みらいへの ねがいは なに？", [
      ["I hope every child can go to school.", "すべての こどもが がっこうに いけると いいな。", "What a wonderful hope.", "なんて すてきな ねがい。"],
      ["I hope every school will have a sharing shelf.", "どの がっこうにも わけあい だなが あると いいな。", "Then no food will go to waste!", "そう したら たべものが むだに ならないわね！"],
      ["I hope for clean seas and bright stars.", "きれいな うみと かがやく ほしを ねがって いるよ。", "Beautiful! The turtles and owls would agree.", "すてき！ カメも フクロウも さんせい するわね。"],
    ]),
    T("Why is that your hope?", "どうして それが きみの ねがい なの？", [
      ["Because I learned so much at the Round Table.", "えんたくで たくさん まなんだ から。", "And you shared so much, too.", "それに きみも たくさん わけて くれたわ。"],
      ["Because I want a kinder world for everyone.", "みんなに とって もっと やさしい せかいに したい から。", "That's the best kind of hope.", "それは いちばん すてきな ねがいね。"],
    ]),
    T("What part of our journey do you remember most? Give me an example!", "わたしたちの たびで いちばん おぼえて いるのは どこ？ れいを あげて！", [
      ["The debate. We disagreed with ideas, not people.", "ディベート。ひとでは なく いけんに はんたい したよね。", "That's true. You were tough, but kind.", "そうね。きびしいけど やさしかったわ。"],
      ["Learning about the world. Amina's well changed her whole town.", "せかいの ことを まなんだ こと。アミナの いどが まちを まるごと かえたんだ。", "Yes! Knowing is the first step.", "そう！ しる ことが さいしょの いっぽ なのよ。"],
      ["The sharing fridge plan. We combined all our ideas.", "わけあい れいぞうこの けいかく。みんなの アイデアを あわせたよね。", "Everyone's idea got a job!", "みんなの アイデアに やくめが あったわね！"],
    ]),
    T("Now let's switch! You're Orbit, and I'm a delegate. Ask me about the future!", "こんどは こうたい！ きみが オービットで、わたしが だいひょう。みらいの ことを きいて みて！", [
      ["What's your hope for the future?", "あなたの みらいへの ねがいは なに？", "I hope people keep listening to each other!", "みんなが これからも おたがいの はなしを きいて いけると いいな！"],
      ["What will you do when you go home?", "いえに かえったら なにを する？", "I'll share extra food with my neighbors!", "あまった たべものを ごきんじょさんと わけるわ！"],
    ]),
    T("Let's switch back! I'm Orbit again. Let's say our big message all together. Ready?", "また こうたい！ わたしは また オービット。みんなで だいじな メッセージを いいましょう。じゅんびは いい？", [
      ["Together, we can make the world a better place.", "いっしょなら、せかいを もっと よい ところに できる。", "Yes! Oh, wait! Something is happening!", "そう！ あっ、まって！ なにか おきて いるわ！"],
      ["Every voice counts, and every action helps.", "みんなの こえが たいせつで、どの こうどうも やくに たつ。", "So true! Oh, wait! Something is happening!", "ほんとうに そう！ あっ、まって！ なにか おきて いるわ！"],
    ]),
    T("The round table is full of light! What do you see?", "えんたくが ひかりで いっぱい！ なにが みえる？", [
      ["Look! The sixth lantern is shining!", "みて！ 6つめの ランタンが かがやいて いる！", "The Lantern of Hope lit up!", "きぼうの ランタンが ともったわ！"],
      ["All six lanterns are shining!", "6つの ランタンが ぜんぶ かがやいて いる！", "Every lantern is lit! What a sight!", "ランタンが ぜんぶ ともった！ なんて ながめ！"],
    ]),
  ], ["Look! A beam of light is rising to one bright star. That star shows where every journey began. I wonder what that means!", "みて！ ひかりの すじが 1つの あかるい ほしへ のぼって いく。あの ほしは すべての たびが はじまった ばしょを しめして いるの。どういう いみ なのかしら！"]),
];
