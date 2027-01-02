/**
 * run20 A: ワールド29（L841〜870・かんがえる とうだい）の ロールプレイ台本。
 * 小5（4〜6 ターン）。ほとんど 5 ターン、ふりかえり・はっぴょうの L845・L850・L855・L860・L865・L869・L870 は 6 ターン。
 * 相手の セリフの あとに 子どもが こたえ、相手は その こたえに 反応する。
 * 日本語は ひらがな・カタカナ だけ（ワールド1〜22 と そろえる）。
 */
import { L, T, type LessonRolePlay } from "./helpers";

export const WORLD_29: LessonRolePlay[] = [
  L(841, "haru", [
    T("Let's pretend I'm Captain Pell. Ahoy! You found my lighthouse! Can you read the sign on the door?", "ぼくが ペルせんちょうって ことに しよう。おーい！ ぼくの とうだいを みつけたね！ ドアの かんばん、よめる？", [
      ["Sure! Welcome to the Lighthouse of Ideas!", "いいよ！ かんがえる とうだいへ ようこそ！", "That's right! Come in, my friend!", "そのとおり！ さあ はいって！"],
      ["Yes! It says, “Welcome to the Lighthouse of Ideas!”", "うん！「かんがえる とうだいへ ようこそ！」って かいて あるよ！", "Yes! Come in, come in!", "そう！ さあ どうぞ、はいって！"],
    ]),
    T("There's a small sign under it, too. What does it say?", "その したにも ちいさな かんばんが あるよ。なんて かいて ある？", [
      ["This light shines when people share ideas.", "この ひかりは みんなが かんがえを わかちあうと かがやく。", "Right! Sharing ideas makes it shine.", "そのとおり！ かんがえを わかちあうと ひかるんだ。"],
      ["Let me read it. This light shines when people share ideas.", "よんで みるね。この ひかりは みんなが かんがえを わかちあうと かがやく。", "Nice reading! That's my favorite sign.", "じょうずに よめたね！ ぼくの おきにいりの かんばん なんだ。"],
    ]),
    T("But look up at the top. The light is very weak. Ask me about it!", "でも てっぺんを みて。ひかりが とても よわいんだ。それに ついて きいて みて！", [
      ["Why is the light so weak?", "どうして ひかりが そんなに よわいの？", "Good question! Look at the rocks for a clue.", "いい しつもん！ いわの ほうに ヒントが あるよ。"],
      ["Why is the light so weak? Is it broken?", "どうして ひかりが そんなに よわいの？ こわれてるの？", "No, it isn't broken. Look at the rocks for a clue.", "ううん、こわれて ないよ。いわの ほうに ヒントが あるよ。"],
    ]),
    T("See the animals there? Some argue, and some say nothing. So, why is the light weak?", "あそこの どうぶつたち、みえる？ いいあらそう こも いれば、なにも いわない こも いる。じゃあ、どうして ひかりが よわいの？", [
      ["Because nobody shares ideas now.", "いまは だれも かんがえを わかちあわないから。", "Yes, that's it! The animals stopped talking kindly.", "そう、それだよ！ どうぶつたちが やさしく はなさなく なったんだ。"],
      ["I think it's weak because nobody shares ideas now.", "いまは だれも かんがえを わかちあわないから よわいんだと おもう。", "Exactly! The animals stopped sharing.", "そのとおり！ どうぶつたちが わかちあうのを やめちゃったんだ。"],
    ]),
    T("Oh dear. What can we do? What do you think?", "こまったなあ。どう したら いいかな？ きみは どう おもう？", [
      ["I think we can help because we're good at listening.", "わたしたちは きくのが じょうずだから、てつだえると おもう。", "Listening! What a kind idea.", "きくこと！ やさしい かんがえ だね。"],
      ["I think we should share lots of ideas because the light needs them.", "ひかりには かんがえが ひつようだから、たくさん わかちあうと いいと おもう。", "Yes! More ideas, more light!", "そう！ かんがえが ふえれば、ひかりも ふえる！"],
      ["I think 〇〇 because it can help.", "〇〇 が いいと おもう。やくに たつから。", "Interesting! Let's try it.", "おもしろい！ やって みよう。"],
    ]),
  ], ["Let's make this light shine again!", "この ひかりを また かがやかせよう！"]),

  L(842, "riko", [
    T("Let's pretend I'm Captain Pell. Ahoy! This is my dog, Anchor. Ask me about pets!", "わたしが ペルせんちょうって ことに しよう。おーい！ この こは わたしの いぬ、アンカー。ペットの こと きいて みて！", [
      ["Which animal makes a good pet?", "どの どうぶつが いい ペットに なる？", "Good question! I think dogs make great pets.", "いい しつもん！ いぬは すてきな ペットに なると おもうよ。"],
      ["Is Anchor a good pet?", "アンカーは いい ペット？", "Yes, he is! I think dogs make great pets.", "うん、そうだよ！ いぬは すてきな ペットに なると おもう。"],
    ]),
    T("Look at Anchor. He always stays near me. Why do you think dogs are great pets?", "アンカーを みて。いつも わたしの そばに いるの。どうして いぬは すてきな ペットだと おもう？", [
      ["I think dogs are great pets because they're loyal.", "いぬは ちゅうじつだから、すてきな ペットだと おもう。", "Loyal! Yes, Anchor waits for me every day.", "ちゅうじつ！ そう、アンカーは まいにち わたしを まってるの。"],
      ["Because they love to play.", "あそぶのが だいすき だから。", "That's true! Anchor plays ball all day.", "ほんとうだね！ アンカーは 1にちじゅう ボールで あそぶの。"],
    ]),
    T("Now I'll ask you. Which animal makes a good pet?", "こんどは わたしが きくね。どの どうぶつが いい ペットに なる？", [
      ["I think cats are great pets because they're calm.", "ねこは おちついてるから、すてきな ペットだと おもう。", "Cats! They're so calm and quiet.", "ねこ！ とても おちついてて しずかだよね。"],
      ["I think rabbits are great pets because they're gentle.", "うさぎは おだやかだから、すてきな ペットだと おもう。", "Rabbits! So soft and gentle.", "うさぎ！ ふわふわで おだやかだよね。"],
      ["I think 〇〇 are great pets because they're cute.", "〇〇 は かわいいから、すてきな ペットだと おもう。", "Oh, that's a nice choice!", "わあ、いい チョイス だね！"],
    ]),
    T("Here's my secret. I think cats are great pets, too, not just dogs! Ask me why!", "ひみつを おしえるね。いぬ だけじゃ なくて、ねこも すてきな ペットだと おもうの！ なぜか きいて みて！", [
      ["Why do you think so?", "どうして そう おもうの？", "Because they sleep quietly next to you.", "そばで しずかに ねるから。"],
      ["Really? Why do you think so?", "ほんと？ どうして そう おもうの？", "Yes! Because they sleep quietly on my bed.", "うん！ わたしの ベッドで しずかに ねるから。"],
    ]),
    T("Now tell me another reason about your animal. Why do you think so?", "こんどは きみが えらんだ どうぶつの りゆうを もう 1つ おしえて。どうして そう おもうの？", [
      ["Because they're friendly.", "ひとなつっこい から。", "Friendly pets make everyone happy.", "ひとなつっこい ペットは みんなを しあわせに するね。"],
      ["Because they're fun to play with.", "いっしょに あそぶと たのしい から。", "Playing with a pet is the best.", "ペットと あそぶのは さいこう だよね。"],
      ["Because 〇〇.", "〇〇 だから。", "That's a nice reason!", "すてきな りゆう だね！"],
    ]),
  ], ["Anchor and I love talking about pets!", "アンカーも わたしも ペットの はなしが だいすき！"]),

  L(843, "kiko", [
    T("Let's pretend I'm Captain Pell. Ahoy! I think dogs are loyal. Do you agree?", "わたしが ペルせんちょうって ことに しよう。おーい！ いぬは ちゅうじつだと おもうの。きみも そう おもう？", [
      ["Yes! For example, my dog waits for me every day.", "うん！ たとえば、うちの いぬは まいにち わたしを まってるよ。", "Every day? What a loyal dog!", "まいにち？ なんて ちゅうじつな いぬ！"],
      ["Yes! For example, Anchor waits for you every day.", "うん！ たとえば、アンカーは まいにち あなたを まってるよ。", "That's true! He waits at the door for me.", "ほんとうだね！ ドアの ところで わたしを まってるの。"],
    ]),
    T("Here's my example. Anchor sits by the door every morning. What do you think of my example?", "わたしの れいは これ。アンカーは まいあさ ドアの そばに すわってるの。わたしの れい、どう おもう？", [
      ["That's a great example!", "すごく いい れい だね！", "Thank you! An example makes an opinion strong.", "ありがとう！ れいが あると いけんが つよく なるの。"],
      ["That's a great example! Now I can see it.", "すごく いい れい だね！ ようすが よく わかるよ。", "Thank you! That's why I use examples.", "ありがとう！ だから れいを つかうんだ。"],
    ]),
    T("Now tell me your opinion about cats. And give me an example!", "こんどは ねこに ついての きみの いけんを おしえて。れいも つけてね！", [
      ["Cats are clean. For example, they wash their faces every day.", "ねこは きれいずき。たとえば、まいにち かおを あらうよ。", "Their faces? So clean!", "かおを？ ほんとに きれいずき！"],
      ["Cats are funny. For example, they sleep in little boxes.", "ねこは おもしろい。たとえば、ちいさな はこの なかで ねるよ。", "Ha ha! That's so cute!", "あはは！ すごく かわいい！"],
      ["I think cats are 〇〇.", "ねこは 〇〇 だと おもう。", "I see! That's an interesting opinion.", "そっか！ おもしろい いけん だね。"],
    ]),
    T("Tell me one more good thing about cats, with an example!", "ねこの いい ところを もう 1つ、れいを つけて おしえて！", [
      ["For example, they're very quiet at night.", "たとえば、よるは とても しずか だよ。", "Quiet cats! Anchor barks sometimes.", "しずかな ねこ！ アンカーは ときどき ほえるの。"],
      ["For example, they don't need a walk.", "たとえば、さんぽが いらないよ。", "That's true! Anchor needs two walks a day.", "ほんとうだね！ アンカーは 1にち 2かい さんぽが いるの。"],
    ]),
    T("Now, which do you like better, cats or dogs?", "じゃあ、ねこと いぬ、どっちが すき？", [
      ["I like dogs better. They're fun. For example, they play ball with me.", "いぬの ほうが すき。たのしいよ。たとえば、いっしょに ボールで あそんで くれるよ。", "Anchor will be so happy to hear that!", "アンカーが きいたら すごく よろこぶよ！"],
      ["I like cats better. They're sweet. For example, they sit on my lap.", "ねこの ほうが すき。かわいいよ。たとえば、ひざの うえに すわって くれるよ。", "Aww! That sounds so warm.", "わあ！ あったかそう。"],
      ["I like both cats and dogs!", "ねこも いぬも りょうほう すき！", "Me too! Both are wonderful.", "わたしも！ どっちも すてき。"],
    ]),
  ], ["Examples make our opinions strong!", "れいが あると いけんが つよく なるね！"]),

  L(844, "birimo", [
    T("Let's pretend I'm Captain Pell. Ahoy! I like cats very much. Ask me a question!", "ぼくが ペルせんちょうって ことに しよう。おーい！ ぼくは ねこが だいすき なんだ。しつもん して みて！", [
      ["Why do you like cats?", "どうして ねこが すきなの？", "Because they're so soft! Now I'll ask you.", "ふわふわ だから！ こんどは ぼくが きくね。"],
      ["Really? Why do you like cats?", "ほんと？ どうして ねこが すきなの？", "Yes! Because they purr so softly. Now I'll ask you.", "うん！ やさしく ゴロゴロ いうから。こんどは ぼくが きくね。"],
    ]),
    T("Why do you like cats?", "きみは どうして ねこが すきなの？", [
      ["I have two reasons.", "りゆうが 2つ あるよ。", "Two reasons? Tell me!", "2つも？ おしえて！"],
      ["Good question! I have two reasons.", "いい しつもん！ りゆうが 2つ あるよ。", "Wow, two! I'm listening.", "わあ、2つも！ きいてるよ。"],
    ]),
    T("What are your two reasons?", "その 2つの りゆうは なに？", [
      ["One reason is that cats are quiet. Another reason is that they're easy to care for.", "1つは、ねこは しずか だから。もう 1つは、せわが かんたん だから。", "Quiet and easy! Two strong reasons!", "しずかで かんたん！ つよい りゆうが 2つ！"],
      ["One reason is that cats are soft. Another reason is that they're fun to watch.", "1つは、ねこは ふわふわ だから。もう 1つは、みて いて たのしい から。", "Soft and fun! I agree!", "ふわふわで たのしい！ さんせい！"],
    ]),
    T("I like dogs, too. Do you like dogs?", "ぼくは いぬも すきなんだ。きみは いぬが すき？", [
      ["Yes! Dogs are great, too. One reason is that they love to play.", "うん！ いぬも すてき。1つの りゆうは、あそぶのが だいすき だから。", "They do! Anchor plays ball all day.", "そうだね！ アンカーは 1にちじゅう ボールで あそぶよ。"],
      ["Yes. One reason is that dogs are smart.", "うん。1つの りゆうは、いぬは かしこい から。", "Smart! Anchor can open the door!", "かしこい！ アンカーは ドアを あけられるんだ！"],
    ]),
    T("Do you have another reason?", "ほかにも りゆうは ある？", [
      ["Yes! Another reason is that dogs are loyal.", "うん！ もう 1つの りゆうは、いぬは ちゅうじつ だから。", "Loyal! Anchor waits for me every day.", "ちゅうじつ！ アンカーは まいにち ぼくを まってるよ。"],
      ["Yes! Another reason is that they're fun to walk with.", "うん！ もう 1つの りゆうは、いっしょに さんぽすると たのしい から。", "I love walking Anchor on the beach, too!", "ぼくも アンカーと はまべを さんぽするのが だいすき！"],
    ]),
  ], ["Two reasons make an opinion strong!", "りゆうが 2つ あると いけんが つよく なるね！"]),

  L(845, "haru", [
    T("Let's pretend I'm Captain Pell. Welcome to the lamp room! What do you think is fun?", "ぼくが ペルせんちょうって ことに しよう。ランプの へやへ ようこそ！ きみは なにが たのしいと おもう？", [
      ["I think reading is fun.", "よむのが たのしいと おもう。", "Reading! Me too.", "どくしょ！ ぼくも。"],
      ["I think drawing is fun.", "えを かくのが たのしいと おもう。", "Drawing! How nice.", "えを かくこと！ いいね。"],
      ["I think 〇〇 is fun.", "〇〇 が たのしいと おもう。", "Oh, that sounds fun!", "わあ、たのしそう！"],
    ]),
    T("Tell me why! Give me one reason.", "どうしてか おしえて！ りゆうを 1つ いってね。", [
      ["One reason is that it makes me happy.", "1つの りゆうは、しあわせな きもちに なる から。", "Happy is a great reason!", "しあわせ、すてきな りゆう だね！"],
      ["One reason is that I can learn new things.", "1つの りゆうは、あたらしい ことが まなべる から。", "Learning new things is exciting!", "あたらしい ことを まなぶのは わくわく するね！"],
    ]),
    T("For example? Tell me an example!", "たとえば？ れいを おしえて！", [
      ["For example, I do it every weekend with my friends.", "たとえば、まいしゅうまつ ともだちと やってるよ。", "With your friends! That sounds fun.", "ともだちと！ たのしそう。"],
      ["For example, I did it all day last Sunday.", "たとえば、この まえの にちようびは 1にちじゅう やったよ。", "All day? You really love it!", "1にちじゅう？ ほんとに だいすき なんだね！"],
    ]),
    T("Now I'll share my idea. I think sailing is fun because I can see dolphins!", "こんどは ぼくの かんがえを はなすね。ふねに のるのが たのしいと おもう。イルカが みられるから！", [
      ["Thank you for sharing your idea!", "かんがえを はなして くれて ありがとう！", "You're welcome! Look, the light is getting brighter!", "どういたしまして！ みて、ひかりが あかるく なって きたよ！"],
      ["Dolphins! Thank you for sharing your idea!", "イルカ！ かんがえを はなして くれて ありがとう！", "You're welcome! Oh, look! The light is brighter!", "どういたしまして！ あっ、みて！ ひかりが あかるく なった！"],
    ]),
    T("Kiko wrote her opinion on this card. Read it aloud for us!", "キコが この カードに いけんを かいたよ。こえに だして よんで みて！", [
      ["I think reading is fun. One reason is that books take us to new places. For example, I visited a dragon island in a story.", "よむのは たのしいと おもう。1つの りゆうは、ほんが あたらしい ばしょに つれて いって くれる から。たとえば、おはなしの なかで ドラゴンの しまに いったよ。", "Wow! The first lens is shining!", "わあ！ 1つめの レンズが かがやいてる！"],
      ["I think reading is fun. One reason is that books take us to new places.", "よむのは たのしいと おもう。1つの りゆうは、ほんが あたらしい ばしょに つれて いって くれる から。", "Wow! Look, the first lens is shining!", "わあ！ みて、1つめの レンズが かがやいてる！"],
    ]),
    T("Great reading! Now you ask me a question!", "じょうずに よめたね！ こんどは きみが ぼくに しつもん して！", [
      ["What do you think is fun?", "あなたは なにが たのしいと おもう？", "Sailing, of course! And I think watching the stars is fun, too!", "もちろん ふねに のる こと！ それに、ほしを みるのも たのしいと おもう！"],
      ["Captain Pell, what do you think is fun?", "ペルせんちょう、なにが たのしいと おもう？", "Sailing, of course! I think cooking fish soup is fun, too. It smells so good!", "もちろん ふねに のる こと！ さかなの スープを つくるのも たのしいと おもう。すごく いい においが するんだ！"],
    ]),
  ], ["Five more lenses to go! Let's keep sharing!", "レンズは あと 5つ！ もっと わかちあおう！"]),

  L(846, "riko", [
    T("Let's pretend I'm Captain Pell. Welcome to my library! I think reading is fun!", "わたしが ペルせんちょうって ことに しよう。わたしの としょしつへ ようこそ！ よむのは たのしいと おもうの！", [
      ["I agree with you. Reading is fun.", "あなたに さんせい。よむのは たのしいね。", "I'm glad you agree!", "おなじ かんがえで うれしい！"],
      ["I agree with you. I read every night.", "あなたに さんせい。まいばん よんでるよ。", "Every night? Wonderful!", "まいばん？ すてき！"],
    ]),
    T("Why do you think so?", "どうして そう おもうの？", [
      ["Because I can learn about the sea.", "うみの ことが まなべる から。", "The sea! I love sea books, too.", "うみ！ わたしも うみの ほんが すき。"],
      ["Because books take me to new places.", "ほんが あたらしい ばしょに つれて いって くれる から。", "Yes! Books are like ships.", "そう！ ほんって ふね みたいだね。"],
      ["Because 〇〇.", "〇〇 だから。", "That's a nice reason!", "すてきな りゆう だね！"],
    ]),
    T("I think books are better at night. Do you agree with me?", "ほんは よるの ほうが いいと おもうの。わたしに さんせい？", [
      ["Yes, I do. Books are cozy at night.", "うん、さんせい。よるの ほんは ほっと するね。", "Cozy! With a warm blanket, too.", "ほっと する！ あったかい もうふも あるとね。"],
      ["Yes, I do. Books and snacks are better at night!", "うん、さんせい。ほんも おやつも よるの ほうが いいね！", "Ha ha! Snacks make it even better.", "あはは！ おやつが あると もっと いいね。"],
    ]),
    T("Now you tell me an opinion. Then ask me!", "こんどは きみが いけんを いって。それから わたしに きいて！", [
      ["I think stories are exciting. Do you agree with me?", "おはなしは わくわく すると おもう。わたしに さんせい？", "Yes, I do! Stories make my heart jump.", "うん、さんせい！ おはなしで むねが どきどき するの。"],
      ["I think the library is cozy. Do you agree with me?", "この としょしつは いごこちが いいと おもう。わたしに さんせい？", "Yes, I do! I can sit here all day.", "うん、さんせい！ 1にちじゅう ここに いられるよ。"],
    ]),
    T("I love stories about the sea. They're full of ships and whales!", "わたしは うみの おはなしが だいすき。ふねや クジラが いっぱい でて くるの！", [
      ["Me too! I love stories about the sea.", "わたしも！ うみの おはなしが だいすき。", "We agree again!", "また おなじ かんがえ だね！"],
      ["Me too! I love the whales the most.", "わたしも！ クジラが いちばん すき。", "Whales are so big and gentle!", "クジラって おおきくて やさしいよね！"],
    ]),
  ], ["Reading together is the best!", "いっしょに よむのが さいこう！"]),

  L(847, "kiko", [
    T("Let's pretend I'm Gus the seagull. The mountains are more fun! The mountains!", "わたしが カモメの ガスって ことに しよう。やまの ほうが たのしい！ やまだよ！", [
      ["Can you give us a reason?", "りゆうを おしえて くれる？", "OK! Because the air is fresh and cool up there.", "いいよ！ うえの ほうは くうきが きれいで すずしい から。"],
      ["Why do you think so?", "どうして そう おもうの？", "Because the air is fresh and cool up there!", "うえの ほうは くうきが きれいで すずしい から！"],
    ]),
    T("Do you agree with me?", "きみも そう おもう？", [
      ["Yes! I think the mountains are more fun because we can hike.", "うん！ ハイキングが できるから、やまの ほうが たのしいと おもう。", "Hike! Yes! We agree!", "ハイキング！ そう！ おなじ かんがえ だね！"],
      ["I see your point, but I think the beach is more fun.", "いいたい ことは わかるけど、うみべの ほうが たのしいと おもう。", "Hmm, OK. That's a kind way to say it.", "うーん、わかった。やさしい いいかた だね。"],
    ]),
    T("Oh, listen. Gale is shouting, “Beach! Beach!” What should we say?", "あっ、きいて。ゲイルが「うみべ！ うみべ！」って さけんでる。なんて いったら いい？", [
      ["Let's listen to each other.", "おたがいの はなしを きこう。", "You're right. I'll stop shouting, too.", "そうだね。わたしも さけぶのを やめる。"],
      ["Let's listen to each other. Then nobody gets angry.", "おたがいの はなしを きこう。そう すれば だれも おこらないよ。", "Good idea. Gale is quiet now.", "いい かんがえ。ゲイルも しずかに なったよ。"],
    ]),
    T("OK, I'm listening. Now tell me your choice. The mountains or the beach?", "よし、きいてるよ。きみは どっちに する？ やま？ それとも うみべ？", [
      ["I think the beach is more fun because I love swimming.", "およぐのが だいすき だから、うみべの ほうが たのしいと おもう。", "Swimming! I see your point.", "およぐこと！ いいたい ことは わかるよ。"],
      ["I think the mountains are more fun because we can hike.", "ハイキングが できるから、やまの ほうが たのしいと おもう。", "Yes! Let's hike together!", "そう！ いっしょに ハイキング しよう！"],
      ["I like both because 〇〇.", "〇〇 だから、りょうほう すき。", "Both? That's nice, too!", "りょうほう？ それも いいね！"],
    ]),
    T("Why? Give me one more reason!", "どうして？ りゆうを もう 1つ おしえて！", [
      ["Because we can have picnics there.", "そこで ピクニックが できる から。", "Picnics! I love picnics.", "ピクニック！ だいすき。"],
      ["Because it's fun with my family.", "かぞくと いっしょだと たのしい から。", "Family trips are the best!", "かぞくで でかけるのは さいこう！"],
    ]),
  ], ["Nobody is shouting now. That feels nice!", "もう だれも さけんで いないね。いい きもち！"]),

  L(848, "birimo", [
    T("Let's pretend I'm Gale. Hi! The beach is more fun than the mountains, right?", "ぼくが ゲイルって ことに しよう。やあ！ うみべの ほうが やまより たのしいよね？", [
      ["I'm not sure about that.", "それは どうかな。", "Not sure? That's OK!", "わからない？ だいじょうぶ！"],
      ["I'm not sure about that. The mountains are fun, too.", "それは どうかな。やまも たのしいよ。", "Hmm, mountains are fun, too, I guess.", "うーん、やまも たのしい かもね。"],
    ]),
    T("Why aren't you sure?", "どうして わからないの？", [
      ["Because the beach and the mountains are both fun.", "うみべも やまも どっちも たのしい から。", "Both? I understand.", "どっちも？ わかるよ。"],
      ["Because I like swimming and hiking.", "およぐのも ハイキングも すき だから。", "Swimming and hiking! You like both!", "およぐのと ハイキング！ どっちも すき なんだね！"],
    ]),
    T("Now you ask me a hard question!", "こんどは きみが ぼくに むずかしい しつもんを して！", [
      ["Which is better, cake or ice cream?", "ケーキと アイスクリーム、どっちが いい？", "Oh no! I can't pick! I love them both.", "ええっ！ えらべない！ どっちも だいすき。"],
      ["Which is better, summer or winter?", "なつと ふゆ、どっちが いい？", "Oh, that's a hard one! I like them both.", "うわあ、むずかしい！ どっちも すき。"],
    ]),
    T("Your turn! Which is better for you?", "きみの ばん！ きみは どっちが いい？", [
      ["Hmm, it's hard to decide.", "うーん、きめるのが むずかしい。", "See? It's hard for everyone!", "ね？ みんな むずかしいんだよ！"],
      ["Both are nice. I can't choose.", "どっちも いいね。えらべないよ。", "Me neither! It's OK.", "ぼくも えらべない！ だいじょうぶ。"],
      ["I like 〇〇 better.", "〇〇 の ほうが すき。", "Oh, you can choose! Nice.", "わあ、えらべるんだね！ いいね。"],
    ]),
    T("Let's go back to the beach and the mountains. Can you choose now?", "うみべと やまの はなしに もどろう。いまなら えらべる？", [
      ["Yes! I think the beach is better because I love swimming.", "うん！ およぐのが だいすき だから、うみべの ほうが いいと おもう。", "Hooray! The beach wins!", "やったー！ うみべの かち！"],
      ["Yes! I think the mountains are better because the air is cool.", "うん！ くうきが すずしい から、やまの ほうが いいと おもう。", "Hmm, Gus will be happy!", "うーん、ガスが よろこぶね！"],
      ["I can't. It's still hard to decide.", "えらべない。まだ きめるのが むずかしい。", "That's OK. Take your time.", "だいじょうぶ。ゆっくり かんがえてね。"],
    ]),
  ], ["It's OK to take your time!", "じっくり かんがえて いいんだよ！"]),

  L(849, "haru", [
    T("Let's pretend I'm Gus. Phew, it's hot! What's your favorite season?", "ぼくが ガスって ことに しよう。ふう、あついね！ きみの すきな きせつは？", [
      ["Summer is the best season because we can swim.", "およげるから、なつが いちばん いい きせつ。", "Swimming! I agree with you!", "およぐこと！ ぼくも おなじ！"],
      ["I like winter because I can make a snowman.", "ゆきだるまが つくれるから、ふゆが すき。", "Winter? Brr! But snowmen are fun.", "ふゆ？ ぶるぶる！ でも ゆきだるまは たのしいね。"],
      ["I like 〇〇 because it's fun.", "たのしい から、〇〇 が すき。", "Oh, nice!", "わあ、いいね！"],
    ]),
    T("I think summer is the best season. We can eat ice cream every day! Do you agree?", "ぼくは なつが いちばん いい きせつだと おもう。まいにち アイスが たべられる！ きみも そう おもう？", [
      ["I partly agree. Summer is fun, but it's too hot.", "いちぶは さんせい。なつは たのしいけど、あつすぎる。", "Too hot? Well, that's true today!", "あつすぎる？ うん、きょうは ほんとに そうだね！"],
      ["Yes! I love ice cream, too.", "うん！ わたしも アイス だいすき。", "Yum! Ice cream friends!", "おいしいよね！ アイス なかま！"],
      ["No. I think spring is better.", "ううん。はるの ほうが いいと おもう。", "Spring? It's nice, too.", "はる？ それも いいね。"],
    ]),
    T("And summer has long days and lots of festivals!", "それに、なつは ひが ながくて、おまつりも たくさん ある！", [
      ["That's true, but I don't like the bugs.", "それは そうだけど、むしが にがてなんだ。", "Bugs? Oh, I see your point.", "むし？ ああ、いいたい ことは わかるよ。"],
      ["That's true. I love summer festivals!", "そうだね。なつの おまつり だいすき！", "Me too! The fireworks are so pretty!", "ぼくも！ はなびが すごく きれい！"],
    ]),
    T("Lots of people don't like summer bugs. Why do you think that is?", "なつの むしが いやな ひとは おおいね。どうしてだと おもう？", [
      ["Because they bite me at night.", "よるに さされる から。", "Oh, mosquitoes! That's a good point.", "ああ、カの ことだね！ それは たしかに。"],
      ["Because I'm scared of big bugs.", "おおきな むしが こわい から。", "Big bugs? Yes, they're scary.", "おおきな むし？ うん、こわいね。"],
    ]),
    T("Every season has good parts and hard parts. What do you like best about summer?", "どの きせつにも いい ところと たいへんな ところが あるね。なつの どこが いちばん すき？", [
      ["I like summer festivals the best.", "なつの おまつりが いちばん すき。", "Festivals! I love the food stands.", "おまつり！ ぼくは やたいが だいすき。"],
      ["I like swimming in the sea.", "うみで およぐのが すき。", "Swimming! That's the best part.", "およぐこと！ それが いちばんだね。"],
      ["I like 〇〇 the best.", "〇〇 が いちばん すき。", "That sounds fun!", "たのしそう！"],
    ]),
  ], ["Summer is fun, but let's find some shade!", "なつは たのしいけど、ひかげを さがそう！"]),

  L(850, "riko", [
    T("Let's pretend I'm Captain Pell. Welcome to the Agree or Disagree Game! First sentence. Summer is the best season!", "わたしが ペルせんちょうって ことに しよう。さんせい・はんたい ゲームへ ようこそ！ さいしょの ぶん。なつが いちばん いい きせつ！", [
      ["I agree because summer vacation is long.", "なつやすみが ながいから さんせい。", "Long vacations are great!", "ながい おやすみは いいよね！"],
      ["I disagree because it's too hot.", "あつすぎる から はんたい。", "Too hot? That's true!", "あつすぎる？ たしかに！"],
      ["I agree because 〇〇.", "〇〇 だから さんせい。", "I see! That's a good reason.", "なるほど！ いい りゆう だね。"],
    ]),
    T("Listen. Gus says summer, and Gale says winter. What can you say to them?", "きいて。ガスは なつ、ゲイルは ふゆって いってる。ふたりに なんて いえる？", [
      ["Both ideas are good!", "どちらの いけんも いいね！", "What kind words! They're smiling now.", "やさしい ことば！ ふたりとも にっこり してる。"],
      ["Both ideas are good! Let's not fight.", "どちらの いけんも いいね！ けんかは やめよう。", "Yes! Now they're laughing together.", "そう！ ふたりで わらってるよ。"],
    ]),
    T("Next sentence. Spring is the best season!", "つぎの ぶん。はるが いちばん いい きせつ！", [
      ["I agree because the flowers are pretty.", "はなが きれいだから さんせい。", "Pretty flowers! Good reason.", "きれいな はな！ いい りゆう。"],
      ["I disagree because winter is my favorite season.", "ふゆが いちばん すきな きせつ だから はんたい。", "Winter! I love skating in winter.", "ふゆ！ わたしは ふゆの スケートが だいすき。"],
    ]),
    T("Why? Tell me one more reason!", "どうして？ りゆうを もう 1つ おしえて！", [
      ["Because I have fun with my family in that season.", "その きせつは かぞくと たのしく すごせる から。", "Family fun! That's a lovely reason.", "かぞくで たのしく！ すてきな りゆう。"],
      ["Because there are fun events.", "たのしい イベントが ある から。", "Events! Like festivals and parties.", "イベント！ おまつりや パーティー だね。"],
      ["Because 〇〇.", "〇〇 だから。", "That's a new reason!", "あたらしい りゆう だね！"],
    ]),
    T("Last sentence. Rainy days are fun!", "さいごの ぶん。あめの ひは たのしい！", [
      ["I agree because I can jump in puddles.", "みずたまりで ジャンプ できるから さんせい。", "Splash! That sounds fun.", "バシャッ！ たのしそう。"],
      ["I disagree because I can't play outside.", "そとで あそべないから はんたい。", "That's true. Rain can be boring.", "そうだね。あめは たいくつな ことも あるね。"],
    ]),
    T("Look! The second lens is shining! What made it shine, do you think?", "みて！ 2つめの レンズが かがやいてる！ なにが ひからせたと おもう？", [
      ["I think kind words made it shine.", "やさしい ことばが ひからせたと おもう。", "Yes! Kind words make the light shine.", "そう！ やさしい ことばが ひかりを かがやかせるの。"],
      ["I think sharing our ideas made it shine.", "かんがえを わかちあったから ひかったと おもう。", "Exactly! We shared so many ideas.", "そのとおり！ たくさん わかちあったね。"],
    ]),
  ], ["What a fun game! Let's play again soon.", "たのしい ゲーム だったね！ また すぐ やろう。"]),

  L(851, "kiko", [
    T("Let's pretend I'm Captain Pell. The island festival is coming! What should we make for it?", "わたしが ペルせんちょうって ことに しよう。しまの おまつりが ちかづいてる！ なにを つくろうか？", [
      ["I think we should make paper lanterns because they shine at night.", "よるに ひかるから、ちょうちんを つくると いいと おもう。", "Paper lanterns! The harbor will be bright.", "ちょうちん！ みなとが あかるく なるね。"],
      ["I think we should make a big kite because it's fun.", "たのしい から、おおきな たこを つくると いいと おもう。", "A big kite! The wind is strong here.", "おおきな たこ！ ここは かぜが つよいからね。"],
      ["I think we should make 〇〇 because it's fun.", "たのしい から、〇〇 を つくると いいと おもう。", "Oh, that's a new idea!", "わあ、あたらしい アイデア！"],
    ]),
    T("Hmm. And what do you think about paper lanterns?", "うーん。じゃあ、ちょうちんは どう おもう？", [
      ["I think they're beautiful.", "きれいだと おもう。", "Yes, they're like little moons.", "うん、ちいさな つき みたいだね。"],
      ["I think they're great because they're bright.", "あかるいから、すてきだと おもう。", "Bright and warm! I like them, too.", "あかるくて あったかい！ わたしも すき。"],
    ]),
    T("Now ask me my opinion!", "こんどは わたしの いけんを きいて！", [
      ["What do you think about paper lanterns?", "ちょうちんに ついて どう おもう？", "I think they're perfect for a lighthouse island!", "とうだいの しまに ぴったりだと おもう！"],
      ["What do you think, Captain Pell?", "ペルせんちょうは どう おもう？", "I think lanterns and a kite are both fun!", "ちょうちんも たこも どっちも たのしいと おもう！"],
    ]),
    T("OK, now I'm me again, not Captain Pell! Ask me, too!", "よし、いまは ペルせんちょう じゃ なくて、もとの わたしに もどったよ！ わたしにも きいて！", [
      ["What do you think, Kiko?", "キコは どう おもう？", "I really like lanterns. But a big kite is fun, too!", "わたしは ちょうちんが すごく すき。でも おおきな たこも たのしいよ！"],
      ["What do you think about kites, Kiko?", "キコは たこに ついて どう おもう？", "Kites are fun! But lanterns are pretty, too.", "たこは たのしい！ でも ちょうちんも きれいだよ。"],
    ]),
    T("Look, Birimo and Anchor are here, too. Let's ask them!", "みて、ビリモと アンカーも きてる。ふたりにも きいて みよう！", [
      ["How about you, Birimo and Anchor?", "ビリモと アンカーは どう？", "Birimo wants a giant cake! And Anchor says, “Woof!”", "ビリモは おおきな ケーキが いいって！ アンカーは「ワン！」だって。"],
      ["How about you, Anchor?", "アンカーは どう？", "Woof! I think Anchor wants a big bone.", "ワン！ アンカーは おおきな ほねが いいみたい。"],
    ]),
  ], ["So many good ideas! Let's think about them all.", "いい アイデアが いっぱい！ ぜんぶ かんがえて みよう。"]),

  L(852, "birimo", [
    T("Let's pretend I'm Captain Pell. We need to choose the festival food. Will you be the chair today?", "ぼくが ペルせんちょうって ことに しよう。おまつりの たべものを きめなくちゃ。きょうは きみが しかいを して くれる？", [
      ["Sure! Let's hear from everyone.", "いいよ！ みんなの いけんを きこう。", "Everyone, please listen to our chair!", "みんな、しかいの はなしを きいてね！"],
      ["OK! Let's hear from everyone, one by one.", "うん！ みんなの いけんを ひとりずつ きこう。", "One by one! That's fair.", "ひとりずつ！ それなら こうへい だね。"],
    ]),
    T("What do you say next, chair?", "しかいさん、つぎは なんて いう？", [
      ["Who wants to go first?", "だれから はなしたい？", "Gus is waving his wing! He thinks fish sandwiches are the best.", "ガスが はねを ふってる！ さかなの サンドイッチが いちばんだって。"],
      ["Who wants to go first? Raise your hand!", "だれから はなしたい？ てを あげて！", "Gus raised his wing first! He wants fish sandwiches.", "ガスが さいしょに はねを あげた！ さかなの サンドイッチが いいって。"],
    ]),
    T("Now Gale wants to talk. What do you say?", "こんどは ゲイルが はなしたいって。なんて いう？", [
      ["Thank you, Gus. Next, Gale, please.", "ありがとう、ガス。つぎは ゲイル、おねがい。", "Gale says rice balls are better because they're easy to carry.", "ゲイルは はこびやすいから おにぎりの ほうが いいって。"],
      ["Thank you, Gus. Next, Gale, please. Go ahead!", "ありがとう、ガス。つぎは ゲイル、おねがい。はなして！", "Gale thinks rice balls are better. They're easy to carry!", "ゲイルは おにぎりの ほうが いいって。はこびやすいから！"],
    ]),
    T("Now I'll be the chair for a minute. Who wants to share an idea?", "こんどは ぼくが ちょっとだけ しかいを するね。アイデアを はなしたい ひとは？", [
      ["I do!", "はい！", "OK! Go ahead.", "よし！ どうぞ。"],
      ["I do! I have a good idea.", "はい！ いい アイデアが あるよ。", "A good idea? Go ahead!", "いい アイデア？ どうぞ！"],
    ]),
    T("What do you think we should eat at the festival?", "おまつりで なにを たべると いいと おもう？", [
      ["I think we should make pizza because everyone loves it.", "みんな だいすき だから、ピザを つくると いいと おもう。", "Pizza! Everyone will come!", "ピザ！ みんな くるね！"],
      ["I think fish sandwiches are the best because they're tasty.", "おいしいから、さかなの サンドイッチが いちばんだと おもう。", "Gus will be so happy!", "ガスが すごく よろこぶね！"],
      ["I think we should make 〇〇 because it's tasty.", "おいしいから、〇〇 を つくると いいと おもう。", "Yum! That's a tasty idea.", "おいしそう！ いい アイデア。"],
    ]),
  ], ["You're a great chair! Nobody is shouting.", "きみは すてきな しかいさん！ だれも さけんで いないね。"]),

  L(853, "haru", [
    T("Let's pretend I'm Captain Pell. Today, let's talk about decorations. I think we should put flags on the lighthouse!", "ぼくが ペルせんちょうって ことに しよう。きょうは かざりの はなしを しよう。とうだいに はたを つけると いいと おもう！", [
      ["Can I say something?", "ちょっと いっても いい？", "Of course! Go ahead.", "もちろん！ どうぞ。"],
      ["Excuse me. Can I say something?", "すみません。ちょっと いっても いい？", "Sure! Tell me.", "いいよ！ はなして。"],
    ]),
    T("What's your idea?", "きみの アイデアは？", [
      ["I think lanterns on the boats are better because they shine at night.", "よるに ひかるから、ふねに ちょうちんを つける ほうが いいと おもう。", "Lanterns on the boats! I like that.", "ふねに ちょうちん！ いいね。"],
      ["I think we should hang shells because they're pretty.", "きれいだから、かいがらを かざると いいと おもう。", "Shells! There are lots on the beach.", "かいがら！ はまに たくさん あるよ。"],
      ["I think we should 〇〇 because it's pretty.", "きれいだから、〇〇 すると いいと おもう。", "Oh, that's an interesting idea!", "わあ、おもしろい アイデア！"],
    ]),
    T("Why? Tell me one more reason.", "どうして？ りゆうを もう 1つ おしえて。", [
      ["Because they look nice from the sea.", "うみから みて きれい だから。", "From the sea! The sailors will love them.", "うみから！ ふなのりさんたちが よろこぶね。"],
      ["Because everyone can see them from far away.", "とおくからでも みんなに みえる から。", "That's true! They're easy to see.", "ほんとうだね！ みつけやすいね。"],
    ]),
    T("Oh, Gale is raising his wing. He says, “Can I say something?”", "あっ、ゲイルが はねを あげてる。「ちょっと いっても いい？」だって。", [
      ["Sure, go ahead.", "もちろん、どうぞ。", "Gale says seagulls can hang lanterns on the rocks!", "ゲイルは カモメが いわに ちょうちんを かけられるって！"],
      ["Sure, go ahead, Gale.", "もちろん、ゲイル、どうぞ。", "Gale says seagulls can put lanterns on the rocks!", "ゲイルは カモメが いわに ちょうちんを おけるって！"],
    ]),
    T("So many ideas! Anything else?", "アイデアが いっぱい！ ほかには？", [
      ["Can I add one more thing? Let's do both flags and lanterns!", "もう 1つ つけたしても いい？ はたも ちょうちんも りょうほう やろう！", "Both! That's a great plan.", "りょうほう！ すてきな けいかく。"],
      ["Can I add one more thing? We can make paper flags together.", "もう 1つ つけたしても いい？ いっしょに かみの はたを つくれるよ。", "Together! I love that idea.", "いっしょに！ その アイデア だいすき。"],
    ]),
  ], ["Our lighthouse will look so pretty!", "ぼくたちの とうだい、すごく きれいに なるね！"]),

  L(854, "riko", [
    T("Let's pretend I'm Captain Pell. Let's choose a place for our picnic. Where do you want to go?", "わたしが ペルせんちょうって ことに しよう。ピクニックの ばしょを きめよう。どこに いきたい？", [
      ["I want to go to the park because we can sit in the shade.", "こかげに すわれるから、こうえんに いきたい。", "The park! It has big trees.", "こうえん！ おおきな きが あるね。"],
      ["I like the beach because we can play in the sand.", "すなで あそべるから、うみべが すき。", "The beach! Sandcastles!", "うみべ！ すなの おしろ！"],
      ["I like the garden because there are lots of flowers.", "はなが たくさん あるから、にわが すき。", "The garden! It smells so sweet.", "にわ！ あまい においが するね。"],
    ]),
    T("We have three ideas: the park, the beach, and the garden. How can we decide?", "アイデアは 3つ。こうえん、うみべ、にわ。どう やって きめる？", [
      ["Let's vote!", "たすうけつで きめよう！", "Good idea! First, the park. Six hands!", "いい かんがえ！ まず こうえん。6にん！"],
      ["Let's vote. Raise your hand if you like the park.", "たすうけつで きめよう。こうえんが いい ひとは てを あげて。", "Six hands for the park!", "こうえんは 6にん！"],
    ]),
    T("Now ask about the beach!", "こんどは うみべに ついて きいて。", [
      ["Raise your hand if you like the beach.", "うみべが いい ひとは てを あげて。", "Three hands for the beach. And one for the garden.", "うみべは 3にん。にわは ひとり。"],
      ["Next, raise your hand if you like the beach.", "つぎは、うみべが いい ひとは てを あげて。", "Three for the beach, and one for the garden.", "うみべは 3にん、にわは ひとり。"],
    ]),
    T("Oh, Anchor was sleeping! Can you tell him what happened?", "あっ、アンカーが ねてたの！ なにが あったか おしえて あげて くれる？", [
      ["Sure! We said, “Let's vote.” Most people chose the park.", "いいよ！「たすうけつで きめよう」って いったの。いちばん おおかったのは こうえん。", "Woof! Anchor looks happy.", "ワン！ アンカー、うれしそう。"],
      ["Sure! Most people chose the park. It's decided!", "いいよ！ いちばん おおかったのは こうえん。きまり！", "Woof! Anchor wags his tail.", "ワン！ アンカーが しっぽを ふってる。"],
    ]),
    T("Then the park it is! Let's pack our lunch boxes!", "じゃあ、こうえんに けってい！ おべんとうを つめよう！", [
      ["Hooray!", "やったー！", "I'll bring the rice balls!", "わたしは おにぎりを もって いくね！"],
      ["Hooray! I can't wait!", "やったー！ まちきれない！", "Me neither! It'll be fun.", "わたしも！ たのしく なるね。"],
    ]),
  ], ["The beach was a good idea, too. Maybe next time!", "うみべも いい アイデア だったね。また こんどね！"]),

  L(855, "kiko", [
    T("Let's pretend I'm Captain Pell. Let's have a class meeting! What's your idea for the school trip?", "わたしが ペルせんちょうって ことに しよう。クラス かいぎを しよう！ えんそくの いきさき、きみの アイデアは？", [
      ["I'd like to go to the aquarium because I love sea animals.", "うみの いきものが だいすき だから、すいぞくかんに いきたいな。", "Sea animals! Dolphins and sharks!", "うみの いきもの！ イルカや サメ！"],
      ["I'd like to go to the farm because they have fresh ice cream.", "できたての アイスが あるから、ぼくじょうに いきたいな。", "Fresh ice cream! Yum!", "できたての アイス！ おいしそう！"],
      ["I'd like to go to 〇〇 because it's fun.", "たのしい から、〇〇 に いきたいな。", "Oh, that sounds fun!", "わあ、たのしそう！"],
    ]),
    T("Why? Tell me one more reason.", "どうして？ りゆうを もう 1つ おしえて。", [
      ["Because we can learn a lot there.", "そこで たくさん まなべる から。", "Learning is fun on a trip!", "えんそくで まなぶのは たのしいね！"],
      ["Because my friends want to go, too.", "ともだちも いきたがってる から。", "Going with friends is the best!", "ともだちと いくのが いちばん！"],
    ]),
    T("Now you can be the chair! How do you start the meeting?", "こんどは きみが しかいだよ！ かいぎを どう はじめる？", [
      ["Today's topic is our school trip. What do you think?", "きょうの ぎだいは えんそくです。みなさんは どう おもいますか？", "Nice start! Hands are going up.", "いい はじまり！ てが あがって きたよ。"],
      ["Hello, everyone! Today's topic is our school trip. What do you think?", "みなさん、こんにちは！ きょうの ぎだいは えんそくです。どう おもいますか？", "What a friendly start!", "すごく やさしい はじまりかた！"],
    ]),
    T("Many people want to talk. Who should talk next?", "はなしたい ひとが たくさん いるよ。つぎは だれに する？", [
      ["Let's hear from Kiko.", "キコの いけんを きこう。", "Oh, me? OK, I'll be myself for a minute! I like the science museum.", "えっ、わたし？ よし、ちょっとだけ もとの わたしに もどるね！ わたしは かがくかんが いいな。"],
      ["Let's hear from Captain Pell.", "ペルせんちょうの いけんを きこう。", "Thank you! I'd like to go to the science museum.", "ありがとう！ わたしは かがくかんに いきたいな。"],
    ]),
    T("We can try experiments there. What do you think about the science museum?", "そこでは じっけんが できるの。かがくかんに ついて どう おもう？", [
      ["I think the science museum is better.", "かがくかんの ほうが いいと おもう。", "Great! Experiments are so exciting!", "やったね！ じっけんは すごく わくわく するよ！"],
      ["I think the aquarium is better.", "すいぞくかんの ほうが いいと おもう。", "That's OK! The aquarium is fun, too.", "だいじょうぶ！ すいぞくかんも たのしいよ。"],
      ["I think 〇〇 is better.", "〇〇 の ほうが いいと おもう。", "I see. Thank you for your opinion.", "なるほど。いけんを ありがとう。"],
    ]),
    T("Everyone has spoken. How do we finish the meeting?", "みんな はなしたね。かいぎを どう おわらせる？", [
      ["Let's vote.", "たすうけつで きめよう。", "OK! Most people chose the aquarium! Look, the third lens is shining!", "よし！ いちばん おおかったのは すいぞくかん！ みて、3つめの レンズが かがやいてる！"],
      ["Thank you, everyone. Let's vote.", "みなさん、ありがとう。たすうけつで きめよう。", "Most people chose the aquarium! Look, the third lens is shining!", "いちばん おおかったのは すいぞくかん！ みて、3つめの レンズが かがやいてる！"],
    ]),
  ], ["What a great meeting! Everyone shared an idea.", "すてきな かいぎ だったね！ みんなが アイデアを はなしたよ。"]),

  L(856, "birimo", [
    T("Let's pretend I'm Captain Pell. Ahoy! The new lens is so cool!", "ぼくが ペルせんちょうって ことに しよう。おーい！ あたらしい レンズは すごく クール だね！", [
      ["What do you mean by \"cool\"?", "「クール」って どういう いみ？", "Here, it means great! It's so bright.", "ここでは「すごい」って いみだよ！ とても あかるい からね。"],
      ["Cool? It's warm! What do you mean by \"cool\"?", "クール？ あったかいよ！「クール」って どういう いみ？", "Ha ha! Here, it means great, not cold.", "あはは！ ここでは「つめたい」じゃ なくて「すごい」って いみ。"],
    ]),
    T("So, what does cool mean here?", "じゃあ、ここでは クールって どういう いみ？", [
      ["Oh, it means great!", "そっか、「すごい」って いみだね！", "You got it!", "そのとおり！"],
      ["Oh, it means great! I think it's great because it's bright.", "そっか、「すごい」って いみだね！ あかるいから すごいと おもう。", "Yes! Bright and cool!", "そう！ あかるくて クール！"],
    ]),
    T("Now let's go down to the galley for some tea!", "さあ、ギャレーに おりて おちゃを のもう！", [
      ["What does galley mean?", "ギャレーって どういう いみ？", "Good question! Look inside and guess.", "いい しつもん！ なかを みて あててね。"],
      ["Galley? What do you mean by \"galley\"?", "ギャレー？「ギャレー」って どういう いみ？", "Ha ha! Look inside and guess.", "あはは！ なかを みて あててね。"],
    ]),
    T("Look! There's a stove and a big teapot. So, what does galley mean?", "みて！ コンロと おおきな ティーポットが あるよ。じゃあ、ギャレーって どういう いみ？", [
      ["It means a kitchen on a ship.", "ふねの だいどころって いみだね。", "Correct! Sailors cook here.", "せいかい！ ふなのりは ここで りょうりを するんだ。"],
      ["I think it means a kitchen on a ship.", "ふねの だいどころって いみだと おもう。", "Yes! And maybe there's cake!", "そう！ ケーキも あるかも！"],
    ]),
    T("Sailors call the floor the deck. So the deck is the floor of a ship, right?", "ふなのりは ゆかを デッキって よぶんだ。つまり デッキは ふねの ゆか、だよね？", [
      ["Right.", "そうだね。", "Now you can talk like a sailor!", "これで ふなのり みたいに はなせるね！"],
      ["Right. I want to walk on the deck!", "そうだね。デッキを あるいて みたい！", "Let's walk on it after tea!", "おちゃの あとで あるこう！"],
    ]),
  ], ["Sailor words are fun to learn!", "ふなのりの ことばを おぼえるのは たのしいね！"]),

  L(857, "haru", [
    T("Let's pretend I'm Captain Pell. Listen! Thick fog comes after lunch tomorrow!", "ぼくが ペルせんちょうって ことに しよう。きいて！ あしたの おひるの あとに こい きりが くるんだ！", [
      ["So you mean we should start early?", "つまり、はやく はじめた ほうが いいって こと？", "Exactly! We must finish before the fog.", "そのとおり！ きりの まえに おわらせなくちゃ。"],
      ["Fog? So you mean we should start early?", "きり？ つまり、はやく はじめた ほうが いいって こと？", "Yes! The fog makes it hard to see.", "そう！ きりで みえにくく なるんだ。"],
    ]),
    T("What time should we start? What do you think?", "なんじに はじめると いいかな？ きみは どう おもう？", [
      ["I think we should start at seven because we need breakfast first.", "さきに あさごはんが いるから、7じに はじめると いいと おもう。", "Seven! Breakfast is important.", "7じ！ あさごはんは だいじ だね。"],
      ["I think we should start at six because we have lots to do.", "やる ことが たくさん あるから、6じに はじめると いいと おもう。", "Six! That's very early.", "6じ！ すごく はやいね。"],
      ["I think we should start at 〇〇.", "〇〇 に はじめると いいと おもう。", "OK! Let's think about it.", "わかった！ かんがえて みよう。"],
    ]),
    T("And we need breakfast before we start, right?", "それに、はじめる まえに あさごはんも いるよね？", [
      ["Yes, exactly.", "うん、そのとおり。", "Good! Breakfast gives us energy.", "よし！ あさごはんで げんきが でるね。"],
      ["Yes, exactly. Breakfast comes first!", "うん、そのとおり。あさごはんが さき！", "Ha ha! I agree.", "あはは！ さんせい。"],
    ]),
    T("Hmm. So you mean we should get up at four?", "うーん。つまり、4じに おきた ほうが いいって こと？", [
      ["Not quite. I mean we should finish before lunch.", "ちょっと ちがうよ。おひるの まえに おわらせた ほうが いいって こと。", "I see! Before lunch, before the fog.", "なるほど！ おひるの まえ、きりの まえ だね。"],
      ["Not quite. I mean we should start early, but not too early.", "ちょっと ちがうよ。はやく はじめた ほうが いいけど、はやすぎない ほうが いいって こと。", "Ha ha! Not too early. I understand.", "あはは！ はやすぎない、だね。わかったよ。"],
    ]),
    T("Here's the plan. We finish before lunch, then we can have a picnic inside!", "けいかくは これ。おひるの まえに おわらせて、それから なかで ピクニックが できる！", [
      ["Got it!", "わかった！", "Great! The fog won't stop us.", "よし！ きりにも まけないね。"],
      ["Got it! A picnic after work!", "わかった！ しごとの あとは ピクニック！", "Yes! I'll make sandwiches.", "そう！ ぼくが サンドイッチを つくるよ。"],
    ]),
  ], ["Good plan! See you early tomorrow.", "いい けいかく！ あしたの あさ はやくに あおうね。"]),

  L(858, "riko", [
    T("Let's pretend I'm Captain Pell. It's festival morning! How can you help today?", "わたしが ペルせんちょうって ことに しよう。おまつりの あさだよ！ きょうは どう てつだって くれる？", [
      ["I can help with the decorations. For example, I can hang lanterns.", "かざりを てつだえるよ。たとえば、ちょうちんを かけられる。", "Lanterns! That's a big help.", "ちょうちん！ すごく たすかる。"],
      ["I can help with the food. For example, I can carry the baskets.", "たべものを てつだえるよ。たとえば、かごを はこべる。", "The baskets! They're heavy, so thanks.", "かご！ おもいから たすかる。"],
      ["I can help. For example, I can 〇〇.", "てつだえるよ。たとえば、〇〇 が できる。", "Wonderful! That will help.", "すばらしい！ たすかるよ。"],
    ]),
    T("For example? Tell me one more example!", "たとえば？ れいを もう 1つ おしえて！", [
      ["For example, I can put flags on the boats.", "たとえば、ふねに はたを つけられるよ。", "Flags on the boats! So colorful.", "ふねに はた！ カラフル だね。"],
      ["For example, I can sweep the steps.", "たとえば、かいだんを そうじ できるよ。", "All ninety-nine steps? You're so kind!", "99だん ぜんぶ？ やさしいね！"],
    ]),
    T("I think the seagulls are the best helpers!", "わたしは カモメが いちばんの おてつだいさんだと おもう！", [
      ["Could you give me an example?", "れいを あげて くれる？", "Sure! They can fly flags to the top of the rocks.", "いいよ！ はたを もって、いわの てっぺんまで とんで いけるの。"],
      ["Really? Could you give me an example?", "ほんと？ れいを あげて くれる？", "Yes! For example, they can watch the boats from the sky.", "うん！ たとえば、そらから ふねを みはれるの。"],
    ]),
    T("Now it's your turn. Could you give me an example of how we can help them?", "こんどは きみの ばん。わたしたちが カモメを どう てつだえるか、れいを あげて くれる？", [
      ["Sure. For example, we can carry flags to the rocks.", "いいよ。たとえば、いわまで はたを はこべるよ。", "Flags on the rocks! The boats can see them.", "いわに はた！ ふねから みえるね。"],
      ["Sure. For example, we can give them some fish.", "いいよ。たとえば、さかなを あげられるよ。", "Ha ha! They'll love that.", "あはは！ カモメたち、よろこぶね。"],
    ]),
    T("And Anchor helps, too. For example, he carries the lantern basket in his mouth!", "アンカーも てつだうよ。たとえば、ちょうちんの かごを くちに くわえて はこぶの！", [
      ["That's a great example. Thank you!", "それは いい れいだね。ありがとう！", "You're welcome! He never drops it.", "どういたしまして！ ぜったいに おとさないの。"],
      ["Wow! Does he ever drop it?", "わあ！ おとす ことは ある？", "Never! He's very careful.", "いちども ない！ とても ていねい なの。"],
    ]),
  ], ["Every helper is special!", "てつだう ひとは みんな とくべつ！"]),

  L(859, "kiko", [
    T("Let's pretend I'm Captain Pell. Here's a card from the Question Box. What is the most important thing in a meeting?", "わたしが ペルせんちょうって ことに しよう。しつもんばこの カードだよ。かいぎで いちばん だいじな ことは なに？", [
      ["That's a good question. Let me think.", "いい しつもん だね。ちょっと かんがえさせて。", "Sure. Take your time.", "うん。ゆっくりで いいよ。"],
      ["Hmm, give me a second.", "うーん、ちょっと まって。", "OK! I'll wait.", "いいよ！ まってるね。"],
    ]),
    T("So, what do you think?", "それで、どう おもう？", [
      ["I'm not sure, but I think listening is the most important.", "よく わからないけど、きく ことが いちばん だいじだと おもう。", "Listening! That's a wise answer.", "きくこと！ かしこい こたえ だね。"],
      ["I think being kind is the most important.", "やさしく する ことが いちばん だいじだと おもう。", "Being kind! I like that answer.", "やさしく する こと！ その こたえ、すき。"],
      ["I think 〇〇 is the most important.", "〇〇 が いちばん だいじだと おもう。", "I see. That's an interesting answer.", "なるほど。おもしろい こたえ だね。"],
    ]),
    T("Why do you think so?", "どうして そう おもうの？", [
      ["Because then everyone can share ideas.", "そう すれば みんなが かんがえを わかちあえる から。", "Yes! That makes the light brighter.", "そう！ それで ひかりが あかるく なるね。"],
      ["Because people feel happy and safe.", "みんなが うれしくて あんしん できる から。", "Happy and safe! Good reason.", "うれしくて あんしん！ いい りゆう。"],
    ]),
    T("Next card! Why do boats need a lighthouse?", "つぎの カード！ どうして ふねには とうだいが ひつようなの？", [
      ["Hmm, give me a second. Because the sea is very dark at night!", "うーん、ちょっと まって。よるの うみは とても くらい から！", "That's right! The light shows the way.", "そのとおり！ ひかりが みちを おしえるの。"],
      ["Because they need to see the rocks.", "いわを みる ひつようが ある から。", "Yes! Rocks are dangerous for boats.", "そう！ いわは ふねに とって あぶないの。"],
    ]),
    T("Last card! What makes a good friend?", "さいごの カード！ いい ともだちって どんな ひと？", [
      ["That's a good question. I think a good friend listens to you.", "いい しつもん だね。いい ともだちは はなしを きいて くれる ひとだと おもう。", "So true! Like you.", "ほんとに そうだね！ きみ みたいに。"],
      ["I'm not sure, but I think a good friend is kind.", "よく わからないけど、いい ともだちは やさしい ひとだと おもう。", "Kind friends are the best!", "やさしい ともだちが いちばん！"],
    ]),
  ], ["Great answers! Hard questions are fun, too.", "すてきな こたえ！ むずかしい しつもんも たのしいね。"]),

  L(860, "birimo", [
    T("Let's pretend I'm Captain Pell. Ahoy, reporter! Ask me about my life in the lighthouse!", "ぼくが ペルせんちょうって ことに しよう。やあ、きしゃさん！ とうだいの くらしに ついて きいて みて！", [
      ["What's the best part of your job?", "おしごとで いちばん いい ところは なに？", "Ha ha! Try to guess first!", "あはは！ まずは あてて みて！"],
      ["Captain Pell, what's the best part of your job?", "ペルせんちょう、おしごとで いちばん いい ところは なに？", "Good question! Can you guess first?", "いい しつもん！ まずは あてて みて？"],
    ]),
    T("What do you think it is?", "なんだと おもう？", [
      ["Seeing the boats come home safely?", "ふねが ぶじに かえって くるのを みる こと？", "Yes! You got it!", "そう！ あたり！"],
      ["I think it's seeing the boats come home safely.", "ふねが ぶじに かえって くるのを みる ことだと おもう。", "That's right!", "そのとおり！"],
      ["Is it 〇〇?", "〇〇 かな？", "Good guess! But it's seeing the boats come home safely.", "いい よそう！ でも ふねが ぶじに かえって くるのを みる こと なんだ。"],
    ]),
    T("I love that part the most. I think a lighthouse is a friend for boats!", "そこが いちばん すきなんだ。とうだいは ふねの ともだちだと おもう！", [
      ["Why do you think so? Can you tell me more?", "どうして そう おもうの？ もっと おしえて くれる？", "Because families wait for them. My light helps them come home.", "かぞくが まってる から。ぼくの ひかりで かえって こられるんだ。"],
      ["Why do you think so?", "どうして そう おもうの？", "Because my light helps them in the dark.", "くらい ときに ぼくの ひかりが たすけるから。"],
    ]),
    T("Once, a little boat got lost in the fog!", "まえに、ちいさな ふねが きりの なかで まいごに なったんだ！", [
      ["That's interesting! What happened next?", "おもしろい！ それから どう なったの？", "I turned on the big light, and the boat found the way!", "おおきな ライトを つけたら、ふねは みちが わかったんだ！"],
      ["Oh no! What happened next?", "たいへん！ それから どう なったの？", "I rang the bell and turned on the light. The boat came home!", "かねを ならして ライトを つけたんだ。ふねは かえって きたよ！"],
    ]),
    T("Now I'll ask you a question. What's the best part of your day?", "こんどは ぼくが しつもん するね。きみの 1にちで いちばん いい ときは？", [
      ["The best part is playing with my friends.", "いちばん いいのは ともだちと あそぶ こと。", "Friends! That sounds fun.", "ともだち！ たのしそう。"],
      ["I think it's dinner time because my family talks a lot.", "かぞくが たくさん はなすから、ばんごはんの じかんだと おもう。", "Family talk at dinner! How warm.", "ばんごはんで かぞくと おしゃべり！ あったかいね。"],
      ["The best part is 〇〇.", "いちばん いいのは 〇〇。", "Oh, nice!", "わあ、いいね！"],
    ]),
    T("Why do you think so? Tell me more!", "どうして そう おもうの？ もっと おしえて！", [
      ["Because we laugh a lot together.", "いっしょに たくさん わらう から。", "Laughing is the best!", "わらうのが いちばん！"],
      ["Because I can relax.", "のんびり できる から。", "Relaxing is important, too.", "のんびり するのも だいじ だね。"],
      ["Because 〇〇.", "〇〇 だから。", "Thank you for telling me!", "おしえて くれて ありがとう！"],
    ]),
  ], ["Great questions, reporter! Look, the fourth lens is shining!", "すてきな しつもん だったよ、きしゃさん！ みて、4つめの レンズが かがやいてる！"]),

  L(861, "haru", [
    T("Let's pretend I'm Pip, the reporter. Let's sort facts and opinions for The Lighthouse News! Tell me a fact about cats!", "ぼくが きしゃの ピップって ことに しよう。とうだい しんぶんの ために じじつと いけんを わけよう！ ねこの じじつを 1つ おしえて！", [
      ["\"Cats sleep a lot\" is a fact.", "「ねこは たくさん ねる」は じじつ。", "Yes! We can check that.", "そう！ たしかめられるね。"],
      ["\"Cats have whiskers\" is a fact.", "「ねこには ひげが ある」は じじつ。", "Right! Everyone can see them.", "そのとおり！ だれでも みられるね。"],
    ]),
    T("Now tell me an opinion about cats!", "こんどは ねこに ついての いけんを おしえて！", [
      ["\"Cats are the cutest animals\" is an opinion.", "「ねこは いちばん かわいい どうぶつ」は いけん。", "Yes! Some people think dogs are cuter.", "そう！ いぬの ほうが かわいいと おもう ひとも いるね。"],
      ["\"Cats are the best pets\" is an opinion.", "「ねこは いちばん いい ペット」は いけん。", "Right! People have different ideas.", "そのとおり！ ひとに よって かんがえが ちがうね。"],
    ]),
    T("Here's a card from my notebook. Ask me about it!", "これは ぼくの ノートの カード。きいて みて！", [
      ["Is this a fact or an opinion?", "これは じじつ？ それとも いけん？", "Let me read it. Cake is the best food in the world! That's an opinion!", "よんで みるね。ケーキは せかいで いちばんの たべもの！ これは いけん だね！"],
      ["Is this card a fact or an opinion?", "この カードは じじつ？ それとも いけん？", "It says, “Cake is the best food!” Ha ha, that's an opinion!", "「ケーキは いちばんの たべもの！」だって。あはは、いけん だね！"],
    ]),
    T("Now you try. Penguins can't fly. Is this a fact or an opinion?", "こんどは きみが やって みて。ペンギンは とべない。これは じじつ？ それとも いけん？", [
      ["It's a fact. We can check it.", "じじつ だよ。たしかめられるから。", "Correct! We can check it in a book.", "せいかい！ ほんで たしかめられるね。"],
      ["It's a fact. I saw it in a book.", "じじつ だよ。ほんで みたよ。", "Good! A book is a good way to check.", "いいね！ ほんは たしかめるのに いい ほうほう。"],
    ]),
    T("What's your favorite animal? Tell me a fact about it, too!", "きみの すきな どうぶつは？ その じじつも おしえて！", [
      ["My favorite is dogs. \"Dogs can swim\" is a fact.", "いぬが いちばん すき。「いぬは およげる」は じじつ。", "Swimming dogs! That's a fun fact.", "およぐ いぬ！ おもしろい じじつ だね。"],
      ["I like rabbits. \"Rabbits have long ears\" is a fact.", "うさぎが すき。「うさぎの みみは ながい」は じじつ。", "Long ears! Everyone can see that.", "ながい みみ！ だれでも わかるね。"],
      ["My favorite is 〇〇.", "いちばん すきなのは 〇〇。", "Nice! Let's find a fact about it.", "いいね！ その じじつを さがそう。"],
    ]),
  ], ["Facts and opinions are both important!", "じじつも いけんも どっちも たいせつ！"]),

  L(862, "riko", [
    T("Let's pretend I'm Pip. I want to paint the newsroom door. Which color is the best?", "わたしが ピップって ことに しよう。しんぶんの へやの ドアを ぬりたいの。どの いろが いちばん いい？", [
      ["It's just my opinion, but I think green is the best color.", "これは わたしの いけん だけど、みどりが いちばん いい いろだと おもう。", "Green! Like the trees.", "みどり！ きの いろ みたい。"],
      ["It's just my opinion, but I think yellow is the best color.", "これは わたしの いけん だけど、きいろが いちばん いい いろだと おもう。", "Yellow! Like the sun.", "きいろ！ たいよう みたい。"],
      ["It's just my opinion, but I think 〇〇 is the best color.", "これは わたしの いけん だけど、〇〇 が いちばん いい いろだと おもう。", "Thank you for your opinion!", "いけんを ありがとう！"],
    ]),
    T("Why? Tell me your reason.", "どうして？ りゆうを おしえて。", [
      ["Because it makes me feel calm.", "おちついた きもちに なる から。", "Calm is nice for a newsroom.", "しんぶんの へやには おちつく いろが いいね。"],
      ["Because it looks bright and cheerful.", "あかるくて げんきに みえる から。", "Cheerful! I like that.", "げんき！ いいね。"],
    ]),
    T("Hmm, I think red is the best color. It's so strong!", "うーん、わたしは あかが いちばん いい いろだと おもう。すごく つよい かんじ！", [
      ["I respect your opinion. I like blue.", "あなたの いけんを だいじに するよ。わたしは あおが すき。", "Blue is nice, too. Like the sea!", "あおも いいね。うみ みたい！"],
      ["I respect your opinion. Red is nice, too.", "あなたの いけんも だいじに するよ。あかも いいね。", "Thank you! You're very kind.", "ありがとう！ やさしいね。"],
    ]),
    T("Birimo says, “Brown is the best color, because it looks like chocolate cake!”", "ビリモが「ちゃいろが いちばん いい いろ。チョコレートケーキ みたい だから！」だって。", [
      ["Is that a fact?", "それって じじつ？", "Ha ha! Birimo says, “No, it's just for fun!”", "あはは！ ビリモは「ちがうよ、ただ たのしいから いっただけ！」だって。"],
      ["Ha ha! Is that a fact?", "あはは！ それって じじつ？", "Birimo says, “No! I'm just hungry.”", "ビリモは「ちがうよ！ おなかが すいてる だけ。」だって。"],
    ]),
    T("Now I'll ask you. Your color is the best. Is that a fact?", "こんどは わたしが きくね。きみの いろが いちばん。それって じじつ？", [
      ["No, it's just my opinion.", "ううん、わたしの いけん だよ。", "That's right! Opinions can be different.", "そのとおり！ いけんは ひとに よって ちがうね。"],
      ["No, it's just my opinion. Everyone likes different colors.", "ううん、わたしの いけん だよ。すきな いろは みんな ちがうから。", "Exactly! That's why we have a poll.", "そのとおり！ だから アンケートを とるの。"],
    ]),
  ], ["I'll count the votes later!", "あとで ひょうを かぞえるね！"]),

  L(863, "kiko", [
    T("Let's pretend I'm Pip. Big news! There's a giant cake under the lighthouse!", "わたしが ピップって ことに しよう。大ニュース！ とうだいの したに おおきな ケーキが あるよ！", [
      ["Is that true? Where did you read that?", "それ ほんとう？ どこで よんだの？", "On a note at the harbor! Here it is.", "みなとの メモで！ これだよ。"],
      ["A giant cake? Is that true? Where did you read that?", "おおきな ケーキ？ それ ほんとう？ どこで よんだの？", "I read it on a note at the harbor. Look!", "みなとの メモで よんだの。みて！"],
    ]),
    T("Here's the note. Hmm, it's hard to read!", "これが その メモ。うーん、よみにくい！", [
      ["Let's check it together.", "いっしょに たしかめよう。", "OK! Oh, look! It says lake, not cake!", "うん！ あっ、みて！ ケーキ じゃ なくて みずうみ だって！"],
      ["Let's check it together. Can I see it?", "いっしょに たしかめよう。みせて くれる？", "Sure! Oh no! It says lake, not cake!", "いいよ！ あれっ！ ケーキ じゃ なくて みずうみ だって！"],
    ]),
    T("A lake, not a cake! Which is better, a cake or a lake?", "ケーキ じゃ なくて みずうみ！ ケーキと みずうみ、どっちが いい？", [
      ["I think a lake is better because boats can sail on it.", "ふねが うかべられるから、みずうみの ほうが いいと おもう。", "Little boats on a lake! So pretty.", "みずうみに ちいさな ふね！ きれいだね。"],
      ["I think a cake is better because I can eat it!", "たべられるから、ケーキの ほうが いいと おもう！", "Ha ha! I see your point.", "あはは！ いいたい ことは わかるよ。"],
    ]),
    T("Now let's switch! You tell me some news, and I'll check it!", "こんどは こうたい しよう！ きみが ニュースを はなして、わたしが たしかめるね！", [
      ["Good idea! Big news! A whale is in the harbor!", "いい かんがえ！ 大ニュース！ みなとに クジラが いるよ！", "A whale? Really?", "クジラ？ ほんとう？"],
      ["Good idea! Big news! Anchor found a treasure box!", "いい かんがえ！ 大ニュース！ アンカーが たからばこを みつけたよ！", "A treasure box? Really?", "たからばこ？ ほんとう？"],
    ]),
    T("Hmm. Where did you read that?", "うーん。どこで よんだの？", [
      ["I read it on a note at the harbor.", "みなとの メモで よんだよ。", "A note again? Let's go and look at it!", "また メモ？ みに いこう！"],
      ["I saw it on a sign at the beach.", "はまべの かんばんで みたよ。", "A sign? Let's go and check it!", "かんばん？ たしかめに いこう！"],
    ]),
  ], ["Let's always check the news before we share it!", "ニュースは はなす まえに いつも たしかめようね！"]),

  L(864, "birimo", [
    T("Let's pretend I'm Pip. Look at this ad in The Lighthouse News! Read the top line and ask me!", "ぼくが ピップって ことに しよう。とうだい しんぶんの この こうこくを みて！ いちばん うえの ぎょうを よんで、ぼくに きいて！", [
      ["\"This is the best toy ever!\" Is it a fact?", "「これは さいこうの おもちゃ！」それって じじつ？", "No, it's an opinion. We can't check it.", "ううん、いけん だよ。たしかめられないからね。"],
      ["It says, \"This is the best toy ever!\" Is it a fact?", "「これは さいこうの おもちゃ！」って かいて ある。それって じじつ？", "Hmm, no. It's an opinion. Nobody can check it.", "うーん、ちがうね。いけん だよ。だれも たしかめられない。"],
    ]),
    T("Read the next line. What do you think?", "つぎの ぎょうを よんで。どう おもう？", [
      ["\"It spins for three minutes.\" We can check that with a clock.", "「3ぷんかん まわります。」それは とけいで たしかめられるね。", "Yes! That's a fact.", "そう！ それは じじつ だね。"],
      ["\"It spins for three minutes.\" That's a fact.", "「3ぷんかん まわります。」それは じじつ。", "Right! We can time it.", "そのとおり！ じかんを はかれるね。"],
    ]),
    T("Here's the last line. Read it to me!", "これが さいごの ぎょう。よんで みて！", [
      ["\"Everyone loves it!\"", "「みんな だいすき！」", "Everyone? Hmm, can we check that?", "みんな？ うーん、たしかめられるかな？"],
      ["It says, \"Everyone loves it!\"", "「みんな だいすき！」って かいて あるよ。", "Everyone in the world? Wow!", "せかいじゅうの みんな？ わあ！"],
    ]),
    T("Now I'm the toy seller! It's the coolest toy in the world! Buy it now!", "こんどは ぼくが おもちゃやさん！ せかいで いちばん かっこいい おもちゃ だよ！ いますぐ かって！", [
      ["Hmm, that's an opinion.", "うーん、それは いけん だね。", "Oh! You're a smart shopper.", "おっと！ かしこい おきゃくさん だね。"],
      ["Hmm, that's an opinion. Show me the facts!", "うーん、それは いけん だね。じじつを みせて！", "OK, OK! It spins for three minutes.", "わかった、わかった！ 3ぷんかん まわるよ。"],
    ]),
    T("Why do ads use big words, do you think?", "どうして こうこくは おおげさな ことばを つかうと おもう？", [
      ["I think ads use big words because they want to sell things.", "ものを うりたいから、こうこくは おおげさな ことばを つかうと おもう。", "Yes! So let's look for the facts first.", "そう！ だから まず じじつを さがそう。"],
      ["Because they want us to buy toys.", "わたしたちに おもちゃを かって ほしい から。", "Right! Big words make us want things.", "そのとおり！ おおげさな ことばで ほしく なるんだね。"],
    ]),
  ], ["Facts help us decide. Smart shoppers!", "じじつが あると きめやすいね。かしこい おきゃくさん！"]),

  L(865, "haru", [
    T("Let's pretend I'm Pip. Welcome to the Fact Check Team presentation! What's your first sentence?", "ぼくが ピップって ことに しよう。じじつチェックたいの はっぴょうへ ようこそ！ さいしょの ぶんは？", [
      ["\"Puffins can dive under the water.\" That's a fact. We checked it in a book.", "「パフィンは みずの なかに もぐれる。」これは じじつ。ほんで たしかめたよ。", "A book! Good checking.", "ほん！ よく たしかめたね。"],
      ["\"Seagulls eat fish.\" That's a fact. We checked it in a book.", "「カモメは さかなを たべる。」これは じじつ。ほんで たしかめたよ。", "Fish! Gus would agree.", "さかな！ ガスも そうだって いうね。"],
    ]),
    T("Next one. The lighthouse has ninety-nine steps. Is that a fact?", "つぎ。とうだいの かいだんは 99だん。それは じじつ？", [
      ["Yes! That's a fact.", "うん！ それは じじつ。", "Ninety-nine! That's a big number.", "99！ おおきな かずだね。"],
      ["Yes, it is. We checked it.", "うん、そうだよ。ちゃんと たしかめたよ。", "Wow, ninety-nine! That's a lot of steps.", "わあ、99だん！ たくさん あるね。"],
    ]),
    T("How did you check it?", "どうやって たしかめたの？", [
      ["We asked Captain Pell.", "ペルせんちょうに きいたよ。", "Captain Pell knows his lighthouse best!", "ペルせんちょうは じぶんの とうだいを いちばん よく しってるね！"],
      ["We asked Captain Pell, and we counted them.", "ペルせんちょうに きいて、それから かぞえたよ。", "Two ways to check! Very smart.", "2つの ほうほうで たしかめた！ かしこいね。"],
    ]),
    T("Captain Pell is the best keeper. What about this sentence?", "ペルせんちょうは さいこうの とうだいもり。この ぶんは どう？", [
      ["That's an opinion, and that's OK.", "それは いけん。それで いいんだよ。", "Right! Opinions are OK.", "そのとおり！ いけんでも いいんだね。"],
      ["That's an opinion, and that's OK. I think so, too!", "それは いけん。それで いいんだよ。わたしも そう おもう！", "Me too!", "ぼくも！"],
    ]),
    T("Why do you think he's the best keeper?", "どうして かれが さいこうの とうだいもりだと おもう？", [
      ["I think so because he's always kind.", "いつも やさしい から、そう おもう。", "Always kind! I totally agree.", "いつも やさしい！ ほんとに そう おもう。"],
      ["Because he keeps the boats safe.", "ふねを まもって いる から。", "Yes! The boats come home safely.", "そう！ ふねが ぶじに かえって くるね。"],
    ]),
    T("Now I'll share my fact. Puffins sleep on the water!", "こんどは ぼくの じじつを はなすね。パフィンは みずの うえで ねるんだ！", [
      ["How did you check it?", "どうやって たしかめたの？", "I watched them early in the morning! Look, the fifth lens is shining!", "あさ はやくに みて いたんだ！ みて、5つめの レンズが かがやいてる！"],
      ["Really? How did you check it?", "ほんと？ どうやって たしかめたの？", "I asked a puffin! Ha ha, just kidding. I read it in a book. Look, the fifth lens is shining!", "パフィンに きいたんだ！ あはは、じょうだん。ほんで よんだよ。みて、5つめの レンズが かがやいてる！"],
    ]),
  ], ["What a great presentation, Fact Check Team!", "すてきな はっぴょう だったね、じじつチェックたい！"]),

  L(866, "riko", [
    T("Let's pretend I'm Captain Pell. Today's topic is homework. You can ask the big question!", "わたしが ペルせんちょうって ことに しよう。きょうの テーマは しゅくだい。きみが だいじな しつもんを してね！", [
      ["Should we have homework on weekends?", "しゅうまつに しゅくだいは あった ほうが いい？", "That's a big question! Let's hear from everyone.", "だいじな しつもん だね！ みんなの いけんを きこう。"],
      ["Here's the question. Should we have homework on weekends?", "しつもんです。しゅうまつに しゅくだいは あった ほうが いい？", "Good question! Let's think about it.", "いい しつもん！ かんがえて みよう。"],
    ]),
    T("You first. What's your opinion?", "まずは きみから。きみの いけんは？", [
      ["I think we should, because practice makes us better.", "あった ほうが いいと おもう。れんしゅうすると じょうずに なるから。", "Practice! That's a strong reason.", "れんしゅう！ つよい りゆう だね。"],
      ["I think we shouldn't, because we need time to play.", "ない ほうが いいと おもう。あそぶ じかんが ひつようだから。", "Time to play! I see.", "あそぶ じかん！ なるほど。"],
    ]),
    T("For example? Give me an example.", "たとえば？ れいを おしえて。", [
      ["For example, I practice spelling on Saturdays.", "たとえば、どようびに スペルの れんしゅうを してるよ。", "Every Saturday? Wonderful!", "まいしゅう どようび？ すばらしい！"],
      ["For example, I play soccer on weekends.", "たとえば、しゅうまつは サッカーを してるよ。", "Soccer! That's fun, too.", "サッカー！ それも たのしいね。"],
    ]),
    T("I think homework every weekend is a good idea. Practice is important!", "わたしは まいしゅうまつ しゅくだいが あるのは いい かんがえだと おもう。れんしゅうは たいせつ！", [
      ["I see your point, but we need time to rest.", "いいたい ことは わかるけど、やすむ じかんも ひつようだよ。", "Rest! Yes, that's important, too.", "やすむ こと！ うん、それも たいせつ だね。"],
      ["I agree. Practice makes us better.", "さんせい。れんしゅうすると じょうずに なるよ。", "We think the same way!", "おなじ かんがえ だね！"],
    ]),
    T("How about a little homework, like ten minutes?", "10ぷんくらいの すこしの しゅくだいは どう？", [
      ["That's a good idea!", "それは いい かんがえ！", "Ten minutes, then playtime!", "10ぷん やったら、あそびの じかん！"],
      ["I partly agree. Ten minutes is OK, but not on Sundays.", "いちぶは さんせい。10ぷんなら いいけど、にちようびは いや。", "No homework on Sundays! Fair enough.", "にちようびは しゅくだい なし！ それで いいね。"],
    ]),
  ], ["Both ideas are good. We listened to each other well!", "どっちの かんがえも いいね。おたがいの はなしを よく きけたね！"]),

  L(867, "kiko", [
    T("Let's pretend I'm Captain Pell. Today's topic is a class pet. Ask the big question!", "わたしが ペルせんちょうって ことに しよう。きょうの テーマは クラスの ペット。だいじな しつもんを してね！", [
      ["Should our school have a class pet?", "がっこうで クラスの ペットを かった ほうが いいかな？", "That's a big question!", "だいじな しつもん だね！"],
      ["OK! Should our school have a class pet?", "うん！ がっこうで クラスの ペットを かった ほうが いいかな？", "Good! Let's talk about it.", "いいね！ はなしあおう。"],
    ]),
    T("Tell me your opinion first!", "まずは きみの いけんを おしえて！", [
      ["I think so. We can learn to be responsible.", "そう おもう。せきにんを もつ ことが まなべるよ。", "Responsible! That's a good point.", "せきにん！ いい ポイント だね。"],
      ["I'm not sure about that. Caring for a pet is hard.", "それは どうかな。ペットの おせわは たいへんだよ。", "Hard? I see.", "たいへん？ なるほど。"],
    ]),
    T("Why? Tell me one more reason.", "どうして？ りゆうを もう 1つ おしえて。", [
      ["Because we can take turns and care for it together.", "じゅんばんに いっしょに おせわが できる から。", "Taking turns! That's fair.", "じゅんばん！ こうへい だね。"],
      ["Because some kids are scared of animals.", "どうぶつが こわい こも いる から。", "Oh, that's true. I didn't think of that.", "ああ、たしかに。それは かんがえて なかった。"],
    ]),
    T("Hmm. Anchor is a great dog, but caring for a pet is hard!", "うーん。アンカーは すてきな いぬ だけど、ペットの おせわは たいへんなの！", [
      ["What do you mean by \"hard\"?", "「たいへん」って どういう いみ？", "Good question! Think about summer vacation.", "いい しつもん！ なつやすみの ことを かんがえて みて。"],
      ["Hard? Can you tell me more?", "たいへん？ もっと おしえて くれる？", "Sure! Think about summer vacation.", "いいよ！ なつやすみの ことを かんがえて みて。"],
    ]),
    T("Who can feed it during summer vacation? Why is it hard?", "なつやすみの あいだ、だれが えさを あげるの？ どうして たいへんなの？", [
      ["Because a pet needs care every day, even on holidays.", "ペットは まいにち、おやすみの ひでも おせわが いる から。", "Exactly! Every single day.", "そのとおり！ まいにち かならず。"],
      ["I think it's hard because the school is closed.", "がっこうが しまってる から、たいへんだと おもう。", "Yes! Nobody is at school.", "そう！ がっこうに だれも いないもんね。"],
    ]),
  ], ["Both ideas are good. Let's find more facts!", "どっちの かんがえも いいね。もっと じじつを しらべよう！"]),

  L(868, "birimo", [
    T("Let's pretend I'm Pip. I need opinion paragraphs for the last page! How do I write one?", "ぼくが ピップって ことに しよう。さいごの ページに のせる いけんぶんが ほしいんだ！ どう やって かくの？", [
      ["First, write your opinion. Then, give two reasons.", "まず、じぶんの いけんを かいて。つぎに、りゆうを 2つ かいてね。", "Opinion, then two reasons. Got it!", "いけん、つぎに りゆう 2つ。わかった！"],
      ["It's easy! First, write your opinion. Then, give two reasons.", "かんたんだよ！ まず、じぶんの いけんを かいて。つぎに、りゆうを 2つ かいてね。", "Easy? Great! I'll try.", "かんたん？ よかった！ やって みる。"],
    ]),
    T("Can you read me your paragraph?", "きみの いけんぶんを よんで くれる？", [
      ["Sure! I think we should read every day. First, it's fun. Second, we learn new words. So, let's read together!", "いいよ！ まいにち よむと いいと おもう。1つめ、たのしい。2つめ、あたらしい ことばを おぼえる。だから、いっしょに よもう！", "Wonderful! That's a strong paragraph.", "すばらしい！ つよい いけんぶん だね。"],
      ["Sure! I think we should play outside. First, it's fun. Second, it's healthy. So, let's play!", "いいよ！ そとで あそぶと いいと おもう。1つめ、たのしい。2つめ、けんこうに いい。だから、あそぼう！", "Wonderful! I want to play outside now.", "すばらしい！ いますぐ そとで あそびたく なった。"],
    ]),
    T("Now here's mine. I think we should eat cake every day. First, it's sweet. Second, it's sweet!", "こんどは ぼくの。まいにち ケーキを たべると いいと おもう。1つめ、あまい。2つめ、あまい！", [
      ["Ha ha! I partly agree. You need a different second reason.", "あはは！ いちぶは さんせい。2つめは ちがう りゆうが いるよ。", "Oops! Let me think again.", "おっと！ もう いちど かんがえるね。"],
      ["Cake is great, but you need a different reason.", "ケーキは いいけど、ちがう りゆうが いるよ。", "Oh, you're right! Let me think.", "あっ、そうだね！ かんがえて みる。"],
    ]),
    T("OK! Second, it makes everyone smile! How should I end it?", "よし！ 2つめ、みんなを えがおに する！ さいごは どう しめくくれば いい？", [
      ["Say your opinion again.", "もう いちど じぶんの いけんを いって。", "So, let's eat cake every day! Like that?", "だから、まいにち ケーキを たべよう！ こんな かんじ？"],
      ["Say your opinion again. It makes the paragraph strong.", "もう いちど じぶんの いけんを いって。いけんぶんが つよく なるよ。", "Strong like cake! I'll do it.", "ケーキ みたいに つよく！ そう するね。"],
    ]),
    T("Your turn to ask me. Do you have a question about your paragraph?", "こんどは きみが きく ばん。じぶんの いけんぶんに ついて しつもんは ある？", [
      ["Yes. How should I end it?", "うん。さいごは どう しめくくれば いい？", "End with your opinion again, just like you told me!", "きみが おしえて くれた とおり、もう いちど いけんを いって おわろう！"],
      ["Yes. Can I add an example?", "うん。れいを たしても いい？", "Sure! An example makes it even stronger.", "もちろん！ れいが あると もっと つよく なるよ。"],
    ]),
  ], ["Our paragraphs are ready for the newspaper!", "いけんぶんが しんぶんに のせられるね！"]),

  L(869, "haru", [
    T("Let's pretend I'm Captain Pell. Welcome to the goodbye tour! Let's go to the lamp room first!", "ぼくが ペルせんちょうって ことに しよう。さよなら けんがくへ ようこそ！ まずは ランプの へやに いこう！", [
      ["I see your point, but I have a different idea.", "いいたい ことは わかるけど、ちがう アイデアが あるの。", "A different idea? Tell me!", "ちがう アイデア？ おしえて！"],
      ["Wait! Can I say something?", "まって！ ちょっと いい？", "Of course! Go ahead.", "もちろん！ どうぞ。"],
    ]),
    T("Where should we start?", "どこから はじめる？", [
      ["Let's start at the library, because it's on the first floor.", "1かいに あるから、としょしつから はじめよう。", "The library! Good thinking.", "としょしつ！ いい かんがえ。"],
      ["Let's start at the library, because there are old sea maps.", "ふるい うみの ちずが あるから、としょしつから はじめよう。", "The maps! I love them, too.", "ちず！ ぼくも だいすき。"],
    ]),
    T("The library is on the first floor, right?", "としょしつは 1かい だよね？", [
      ["Yes, that's right.", "うん、そうだよ。", "Then we can walk up, one floor at a time.", "それなら 1かいずつ のぼって いけるね。"],
      ["Yes! It's next to the front door.", "うん！ げんかんの となりだよ。", "Right! It's easy to find.", "そうだね！ すぐ みつかるね。"],
    ]),
    T("OK! Books first, then tea in the galley, then the lamp room!", "よし！ まず ほん、それから ギャレーで おちゃ、さいごに ランプの へや！", [
      ["So you mean we should visit the library first?", "つまり、さいしょに としょしつに いった ほうが いいって こと？", "Yes, that's right! Your idea was great.", "そう、そのとおり！ きみの アイデアは すてき だったよ。"],
      ["So you mean the lamp room is last?", "つまり、ランプの へやは さいご なの？", "Yes! The best view comes last.", "そう！ いちばんの ながめは さいごに ね。"],
    ]),
    T("Here we are in the library! What do you want to see?", "としょしつに ついたよ！ なにが みたい？", [
      ["I want to see the old maps.", "ふるい ちずが みたい。", "Here they are! This one shows the rainbow bridge.", "ここに あるよ！ これは にじの はしの ちず。"],
      ["I want to read the sea stories.", "うみの おはなしが よみたい。", "Here's my favorite one, about a brave whale.", "これが ぼくの おきにいり。ゆうかんな クジラの はなし。"],
      ["I want to see 〇〇.", "〇〇 が みたい。", "Let's look for it together!", "いっしょに さがそう！"],
    ]),
    T("Now we're at the top, in the lamp room. Look at the view! This is the end of our tour!", "いまは てっぺんの ランプの へや。ながめを みて！ これで けんがくは おしまい。", [
      ["Thank you for the tour, Captain Pell!", "あんない して くれて ありがとう、ペルせんちょう！", "You're welcome! You disagreed kindly and decided together.", "どういたしまして！ やさしく はんたいして、いっしょに きめられたね。"],
      ["Thank you for the tour, Captain Pell! The view is amazing!", "あんない して くれて ありがとう、ペルせんちょう！ ながめが すごい！", "You're welcome! I can see the whole island from here.", "どういたしまして！ ここから しま ぜんぶが みえるよ。"],
    ]),
  ], ["What a wonderful tour together!", "いっしょに すてきな けんがくが できたね！"]),

  L(870, "riko", [
    T("Let's pretend I'm Captain Pell. Welcome back to my lighthouse! What did you learn here?", "わたしが ペルせんちょうって ことに しよう。わたしの とうだいへ おかえり！ ここで なにを まなんだ？", [
      ["Sharing ideas makes the light brighter!", "かんがえを わけあうと、ひかりが もっと あかるく なる！", "Yes! That's the secret of this lighthouse.", "そう！ それが この とうだいの ひみつ。"],
      ["We learned to listen to each other.", "おたがいの はなしを きく ことを まなんだよ。", "Listening is so important!", "きく ことは とても たいせつ！"],
    ]),
    T("What was the most fun for you? Tell me with a reason.", "きみは なにが いちばん たのしかった？ りゆうも おしえて。", [
      ["I think the Agree or Disagree Game was the most fun because everyone talked.", "みんなが はなしたから、さんせい・はんたい ゲームが いちばん たのしかったと おもう。", "Yes! Everyone shared their ideas.", "そう！ みんなが かんがえを はなしたね。"],
      ["I think the class meeting was the most fun because we voted.", "たすうけつを したから、クラス かいぎが いちばん たのしかったと おもう。", "Voting was exciting!", "たすうけつ、わくわく したね！"],
      ["I think 〇〇 was the most fun because it was exciting.", "わくわく したから、〇〇 が いちばん たのしかったと おもう。", "Oh, that was fun, too!", "わあ、それも たのしかったね！"],
    ]),
    T("Why? Tell me one more reason.", "どうして？ りゆうを もう 1つ おしえて。", [
      ["Because I made new friends.", "あたらしい ともだちが できた から。", "New friends! How wonderful.", "あたらしい ともだち！ すてき。"],
      ["Because I said my opinion in English.", "えいごで じぶんの いけんを いえた から。", "In English! You should be proud.", "えいごで！ じしんを もって いいよ。"],
      ["Because 〇〇.", "〇〇 だから。", "That's a nice reason!", "すてきな りゆう だね！"],
    ]),
    T("All six lenses are shining! The beam goes far over the sea!", "6つの レンズが ぜんぶ かがやいてる！ ひかりの すじが うみの ずっと むこうまで のびてる！", [
      ["Look! What's that city?", "みて！ あの まちは なに？", "A city? Hmm, I've never seen it before!", "まち？ うーん、いままで みた ことが ない！"],
      ["Wow! What's that city?", "わあ！ あの まちは なに？", "A shining city! I don't know it!", "かがやく まち！ わたしは しらないよ！"],
    ]),
    T("Look, there are letters in the beam! What's its name?", "みて、ひかりの なかに もじが ある！ なまえは なに？", [
      ["It's the City of Tomorrow!", "みらい都市だよ！", "The City of Tomorrow! How wonderful!", "みらい都市！ すてき！"],
      ["I think it's the City of Tomorrow!", "みらい都市だと おもう！", "The City of Tomorrow! It looks so bright!", "みらい都市！ とても あかるく みえるね！"],
    ]),
    T("Then this is goodbye, my friend. Anchor is wagging his tail!", "じゃあ、これで おわかれ だね。アンカーが しっぽを ふってるよ！", [
      ["Thank you, Captain Pell! Thank you, Anchor!", "ありがとう、ペルせんちょう！ ありがとう、アンカー！", "You're welcome! Keep sharing your ideas!", "どういたしまして！ これからも かんがえを わけあってね！"],
      ["Thank you, Captain Pell! Thank you, Anchor! I'll miss you.", "ありがとう、ペルせんちょう！ ありがとう、アンカー！ さびしく なるよ。", "We'll miss you, too! Keep sharing your ideas!", "わたしたちも さびしいよ！ これからも かんがえを わけあってね！"],
    ]),
  ], ["Sharing ideas makes the light brighter. Never forget it!", "かんがえを わけあうと、ひかりが もっと あかるく なる。わすれないでね！"]),
];
