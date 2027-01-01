/**
 * run20 A: ワールド40（L1171〜1200・はじまりの ほし）の ロールプレイ台本。
 * 小6（ステージ4・4〜6 ターン）。5 ターン 9・6 ターン 21。
 * ふりかえり・はっぴょう・ワールドの おわりの L1175・L1180・L1185・L1190・L1195・L1199・L1200 は 6 ターン。
 * ほかの 6 ターンは、目標の「A ― B」で こどもが A と B の りょうほうを いう ため「Now let's switch!」や「Now you ask me」を はさんだ レッスン。
 * L1172 の 目標「…We said, Hello! I'm Haru.」・L1176 の「…I wrote in World 37.」は 目標の 文の なかの 引用なので、シミュレーションの
 *   「キャラの なまえを 名のる」「World N」の チェックから はずした（simulate.ts）。
 * L1192 は 相手（ビリモ）が はじめに クラスメート、turn4 から せんせいの やく（サプライズの 相談 → カードを わたす）。
 * 相手の セリフの あとに こどもが こたえ、相手は その こたえに 反応する。
 * 日本語は ひらがな・カタカナ だけ（ワールド1〜22 と そろえる）。
 */
import { L, T, type LessonRolePlay } from "./helpers";

export const WORLD_40: LessonRolePlay[] = [
  L(1171, "kiko", [
    T("Let's pretend I'm Celeste. I'm waiting for you at the top of the stairway of light. Welcome, travelers!", "わたしは セレストって ことに しよう。ひかりの かいだんの いちばん うえで まって いるわ。ようこそ、りょこうしゃさんたち！", [
      ["Hello! Who are you?", "こんにちは！ あなたは だれ？", "I'm Celeste, the keeper of this star. Shine on!", "わたしは セレスト。この ほしの ばんにん よ。かがやきつづけてね！"],
      ["Wow, the steps rang like bells! Who are you?", "わあ、かいだんが ベルみたいな おとを たてたよ！ あなたは だれ？", "I'm Celeste, the keeper. The bells ring for every traveler!", "わたしは ばんにんの セレスト。ベルは りょこうしゃが くるたびに ひびくのよ！"],
    ]),
    T("Look around. The grass is silver, and the lights float like fireflies. Do you know what this star shows?", "まわりを みて。くさは ぎんいろで、ひかりが ホタルみたいに うかんで いるでしょう。この ほしが なにを しめして いるか しってる？", [
      ["Yes! This star shows where every journey began.", "うん！ この ほしは、すべての たびが はじまった ばしょを しめして いるんだ。", "That's right! Your journey began here, too.", "そのとおり！ あなたたちの たびも ここから はじまったのよ。"],
      ["No. What does it show?", "ううん。なにを しめして いるの？", "This star shows where every journey began. Yours, too!", "この ほしは、すべての たびが はじまった ばしょを しめして いるの。あなたたちの たびもよ！"],
    ]),
    T("Now look up. This star has six rays, but they're all dim. Do you have a question?", "こんどは うえを みて。この ほしには ひかりの さきが 6つ あるけど、ぜんぶ くらいの。なにか しつもんは ある？", [
      ["Yes. Why are the six rays dim?", "うん。どうして 6つの ひかりの さきは くらいの？", "They're waiting for you to finish your last adventures.", "あなたたちが さいごの ぼうけんを おえるのを まって いるのよ。"],
      ["Yes! Why are the six rays dim? Are they sleeping?", "うん！ どうして 6つの ひかりの さきは くらいの？ ねて いるの？", "No, they're not sleeping. They're waiting for you to finish your last adventures.", "ううん、ねて いないわ。あなたたちが さいごの ぼうけんを おえるのを まって いるの。"],
    ]),
    T("Before the rays shine, I want to hear about your journey. Which adventure do you remember most? Why?", "ひかりが ともる まえに、あなたの たびの ことを ききたいな。どの ぼうけんが いちばん こころに のこってる？ どうして？", [
      ["I remember Deep Sea City most, because the glowing fish were so beautiful.", "しんかいの みやこが いちばん こころに のこってる。ひかる さかなが とても きれい だったから。", "Glowing fish under the sea! I can picture them.", "うみの なかの ひかる さかな！ めに うかぶわ。"],
      ["The Labyrinth of Tales, because I wrote my own story there.", "おとぎの めいきゅう。そこで じぶんの おはなしを かいたから。", "Your own story! How wonderful.", "じぶんの おはなし！ すてきね。"],
      ["I remember 〇〇 most, because it was so much fun.", "〇〇 が いちばん こころに のこってる。すごく たのしかったから。", "What a happy memory!", "たのしい おもいでね！"],
    ]),
    T("Tell me more about it!", "もっと くわしく おしえて！", [
      ["I made a lot of friends there, and we helped each other.", "そこで ともだちが たくさん できて、たすけあったんだ。", "Friends make every journey brighter.", "ともだちが いると、どんな たびも もっと あかるく なるわね。"],
      ["I was scared at first, but it was exciting in the end.", "さいしょは こわかったけど、さいごは わくわく したよ。", "Scared, then excited. That's a real adventure!", "こわくて、それから わくわく。それこそ ほんものの ぼうけんね！"],
    ]),
    T("Now let's switch! You're Celeste, and I'm a new traveler. Hello! Who are you? And why are the six rays dim?", "こんどは こうたい！ あなたが セレストで、わたしが あたらしい りょこうしゃ。こんにちは！ あなたは だれ？ それに、どうして 6つの ひかりの さきは くらいの？", [
      ["I'm Celeste, the keeper of the Star of Beginnings. They are waiting for you to finish your last adventures.", "わたしは セレスト、はじまりの ほしの ばんにん よ。あなたが さいごの ぼうけんを おえるのを まって いるの。", "Then let's finish them together!", "じゃあ いっしょに おえましょう！"],
      ["I'm Celeste, the keeper of the Star of Beginnings. The rays will shine soon, I promise!", "わたしは セレスト、はじまりの ほしの ばんにん よ。ひかりは もうすぐ ともるわ。やくそく する！", "I can't wait to see them shine!", "ひかるのを みるのが たのしみ！"],
    ]),
  ], ["Let's switch back! I'm Celeste again. Your last adventures start now. Shine on!", "また こうたい！ わたしは また セレスト。さいごの ぼうけんが いま はじまるわ。かがやきつづけてね！"]),

  L(1172, "birimo", [
    T("Let's pretend I'm Celeste. Look into the pool of starlight! It's showing a green forest and a little boy under a tree. What do you see?", "ぼくは セレストって ことに しよう。ほしの ひかりの いずみを のぞいて みて！ みどりの もりと、きの したの ちいさな おとこのこが うつって いるよ。なにが みえる？", [
      ["It's the Forest of Beginnings! Do you remember our first lesson? We said, “Hello! I'm Haru.”", "はじまりの もりだ！ さいしょの レッスン、おぼえてる？ わたしたち「Hello! I'm Haru.」って いったんだよ。", "I remember! That little boy is Haru, and he's waving hello.", "おぼえて いるよ！ あの ちいさな おとこのこは ハル。てを ふって あいさつ してるね。"],
      ["It's the Forest of Beginnings! That's Haru. He looks so small!", "はじまりの もりだ！ あれは ハルだよ。すごく ちいさい！", "He does! That was your very first lesson.", "ほんとだね！ あれが みんなの いちばん さいしょの レッスン だよ。"],
    ]),
    T("The pool remembers everything. Ask me a question about that day!", "いずみは なんでも おぼえて いるんだ。あの ひの ことを ぼくに きいて みて！", [
      ["What did Ms. Emma teach us?", "エマせんせいは わたしたちに なにを おしえて くれたっけ？", "Let's watch. She's pointing and smiling.", "みて みよう。せんせいが ゆびさして、にこにこ してるよ。"],
      ["What did we learn first?", "わたしたち、さいしょに なにを ならったっけ？", "Let's watch. The teacher is pointing and smiling.", "みて みよう。せんせいが ゆびさして、にこにこ してるよ。"],
    ]),
    T("Now everyone is running around the forest! So, what did she teach you?", "こんどは みんなが もりの なかを はしりまわってる！ じゃあ、せんせいは なにを おしえたの？", [
      ["She taught us four magic words: Look! Stop! Come here! Go!", "4つの まほうの ことばを おしえて くれたの。Look! Stop! Come here! Go!", "Yes! And you all ran everywhere!", "そう！ それで みんな あちこち はしったんだね！"],
      ["She taught us magic words, and we pointed and ran everywhere!", "まほうの ことばを おしえて くれて、みんなで ゆびさしたり、あちこち はしったり したの！", "Ha ha! I can see you running!", "あはは！ はしってるのが みえるよ！"],
    ]),
    T("Look at the fluffy one by the tree. It's yawning! Now it's jumping up! Ask me about it!", "きの そばの ふわふわを みて。あくびを してる！ あ、とびあがった！ ぼくに きいて みて！", [
      ["That's Birimo! How did Birimo feel?", "あれは ビリモだ！ ビリモは どんな きもち だったの？", "Good question! Let's watch it closely.", "いい しつもん！ よく みて みよう。"],
      ["Why is Birimo yawning?", "どうして ビリモは あくびを してるの？", "Maybe it was a long day! Let's watch it closely.", "ながい いちにち だったのかもね！ よく みて みよう。"],
    ]),
    T("Listen! It says, “I'm sleepy.” Then it says, “Yes! I'm happy now!” So, how did the fluffy one feel?", "きいて！「I'm sleepy.」って いってる。それから「Yes! I'm happy now!」って いったよ。じゃあ、あの ふわふわは どんな きもち だった？", [
      ["He was sleepy, but then he was happy!", "ねむかったけど、それから うれしく なったんだよ！", "Right! From sleepy to happy in one second!", "そのとおり！ いっしゅんで ねむいから うれしいに なったね！"],
      ["He felt sleepy first, and then he jumped up with joy!", "さいしょは ねむくて、それから よろこんで とびあがったの！", "Ha ha! What a funny little fluffy friend!", "あはは！ おもしろい ちいさな ふわふわの ともだちだね！"],
    ]),
    T("And how did you feel on your first day?", "それで、あなたは さいしょの ひ、どんな きもち だった？", [
      ["I was shy, but I was excited, too.", "はずかしかったけど、わくわくも してたよ。", "Shy and excited. That's how every journey starts!", "はずかしくて、わくわく。どんな たびも そうやって はじまるんだ！"],
      ["I was nervous, but the magic words made me happy.", "きんちょう してたけど、まほうの ことばで うれしく なったの。", "Magic words really are magic!", "まほうの ことばは ほんとうに まほう だね！"],
    ]),
  ], ["The forest was the beginning of everything. Thank you for sharing your memories!", "もりが すべての はじまり だったんだね。おもいでを きかせて くれて ありがとう！"]),

  L(1173, "haru", [
    T("Let's pretend I'm Celeste. Let's make a can-do list by the pool. How has your English changed?", "ぼくは セレストって ことに しよう。いずみの そばで できる ことリストを つくろう。あなたの えいごは どう かわった？", [
      ["I've learned so much since I started.", "はじめた ときから、ほんとうに たくさん まなんだよ。", "I can tell! Let's write that at the top of your list.", "わかるよ！ それを リストの いちばん うえに かこう。"],
      ["It's so much better! At first, I could only say hello.", "すごく よく なったよ！ さいしょは こんにちはしか いえなかったの。", "Look how far you've come!", "こんなに とおくまで きたんだね！"],
    ]),
    T("What can you do now?", "いまは なにが できる？", [
      ["I can read whole books in English.", "えいごで ほんを まるごと 1さつ よめるよ。", "Whole books! That's a big skill.", "ほんを まるごと！ それは すごい ちからだね。"],
      ["I can write stories, give speeches and talk about my feelings.", "おはなしを かいたり、スピーチを したり、きもちを はなしたり できるよ。", "Three skills at once! Wow!", "いっぺんに 3つも！ すごい！"],
      ["I can talk about 〇〇 in English.", "えいごで 〇〇 の ことを はなせるよ。", "That's a great skill to have!", "それは すてきな ちからだね！"],
    ]),
    T("Great list! Give me an example!", "いい リストだね！ れいを ひとつ おしえて！", [
      ["Last month, I finished a whole book about a dragon.", "せんげつ、ドラゴンの ほんを まるごと 1さつ よんだよ。", "A whole book! You must be proud.", "まるごと 1さつ！ きっと じまんだね。"],
      ["I wrote a story about a fox, and my friends loved it.", "キツネの おはなしを かいたら、ともだちが すごく よろこんで くれたの。", "I'd love to read it someday.", "いつか ぼくも よんで みたいな。"],
    ]),
    T("Here's another question. Have you ever given a presentation?", "もう 1つ しつもん。はっぴょうを した ことは ある？", [
      ["Yes, I've given one about deep-sea fish.", "うん、しんかいぎょに ついて はっぴょう した ことが あるよ。", "Deep-sea fish! What a cool topic.", "しんかいぎょ！ かっこいい テーマだね。"],
      ["Yes! I gave one about my town.", "うん！ じぶんの まちに ついて はっぴょう したよ。", "Your town! I'd love to visit it.", "あなたの まち！ いって みたいな。"],
    ]),
    T("Now let's switch! You're Celeste, and I'm a traveler. Ask me about my English!", "こんどは こうたい！ あなたが セレストで、ぼくが りょこうしゃ。ぼくの えいごの ことを きいて！", [
      ["What can you do now?", "いまは なにが できるの？", "I can read whole comic books in English!", "えいごの まんがを まるごと 1さつ よめるよ！"],
      ["Have you ever given a presentation?", "はっぴょうを した ことは ある？", "Yes, I've given one about the stars!", "うん、ほしに ついて はっぴょう した ことが あるよ！"],
    ]),
    T("Let's switch back! I'm Celeste again. Your list is so long! What do you want to learn next?", "また こうたい！ ぼくは また セレスト。あなたの リスト、すごく ながいね！ つぎは なにを まなびたい？", [
      ["I want to learn how to write a whole book in English.", "えいごで ほんを まるごと 1さつ かく ほうほうを まなびたい。", "Your own book! I'd love to read it.", "あなたの ほん！ よんで みたいな。"],
      ["I want to talk with people from other countries.", "ほかの くにの ひとと はなしたい。", "You'll make friends everywhere!", "どこでも ともだちが できるね！"],
    ]),
  ], ["Keep adding to your can-do list. You've improved so much!", "これからも できる ことリストを ふやして いこう。ほんとうに じょうずに なったね！"]),

  L(1174, "riko", [
    T("Let's pretend I'm Celeste. Look! The pool is showing many worlds. Which world did you like best? Why?", "わたしは セレストって ことに しよう。みて！ いずみに いろいろな ワールドが うつって いるわ。どの ワールドが いちばん すきだった？ どうして？", [
      ["My favorite world was the Labyrinth of Tales because I loved writing stories.", "いちばん すきだった ワールドは おとぎの めいきゅう。おはなしを かくのが だいすき だったから。", "I can see the maze of books in the pool!", "いずみに ほんの めいろが みえるわ！"],
      ["I liked Deep Sea City best. The glowing fish were amazing.", "しんかいの みやこが いちばん すきだった。ひかる さかなが すごかったの。", "They look like stars under the sea!", "うみの なかの ほし みたいね！"],
      ["My favorite world was 〇〇 because it was so much fun.", "いちばん すきだった ワールドは 〇〇。すごく たのしかったから。", "What a fun world!", "たのしい ワールドね！"],
    ]),
    T("The pool is changing. Now it shows a busy market full of food! What was the best part of that world?", "いずみの えが かわって きたわ。こんどは たべもの いっぱいの にぎやかな いちば！ その ワールドで いちばん よかった ところは？", [
      ["The best part was tasting food at the market!", "いちばん よかったのは、いちばで たべものを あじみ した こと！", "Yum! Everything smelled so good.", "おいしそう！ どれも いい においが したわね。"],
      ["The best part was talking with the shop owners.", "いちばん よかったのは、おみせの ひとと はなした こと。", "The shop owners were so friendly!", "おみせの ひとたち、とても やさしかったわね！"],
    ]),
    T("Tell me more!", "もっと おしえて！", [
      ["I tried dumplings, and they were so good.", "ぎょうざを たべて みたら、すごく おいしかったの。", "Dumplings! Now I'm hungry.", "ぎょうざ！ おなかが すいて きたわ。"],
      ["I learned how to ask for prices in English.", "えいごで ねだんの ききかたを おぼえたの。", "That's a useful skill!", "やくに たつ ちからね！"],
    ]),
    T("Now let's switch! You're Celeste, and I'm a traveler. Ask me about my journey!", "こんどは こうたい！ あなたが セレストで、わたしが りょこうしゃ。わたしの たびの ことを きいて！", [
      ["Which world did you like best?", "どの ワールドが いちばん すきだった？", "I liked the Highlands of the Heart best!", "わたしは こころの こうげんが いちばん すきだったわ！"],
      ["What was your favorite world?", "いちばん すきな ワールドは どこ だった？", "The Highlands of the Heart!", "こころの こうげん！"],
    ]),
    T("I learned how to listen to a sad friend there. Ask me one more question!", "そこで かなしんで いる ともだちの はなしの ききかたを まなんだの。もう 1つ しつもん して！", [
      ["What was the best part?", "いちばん よかった ところは？", "The best part was the green hills and the kind people.", "いちばん よかったのは、みどりの おかと やさしい ひとたち。"],
      ["Why was it your favorite?", "どうして そこが いちばん すきなの？", "Because it helped me become a better friend.", "もっと いい ともだちに なれたから。"],
    ]),
    T("Let's switch back! I'm Celeste again. Which world do you want to visit again someday?", "また こうたい！ わたしは また セレスト。いつか また いきたい ワールドは どこ？", [
      ["I want to visit Deep Sea City again, because I miss the glowing fish.", "しんかいの みやこに また いきたい。ひかる さかなに また あいたいから。", "The fish will be happy to see you!", "さかなたちも よろこぶわ！"],
      ["I want to visit every world again!", "ぜんぶの ワールドに また いきたい！", "Ha ha! That would be a long trip!", "あはは！ ながい たびに なるわね！"],
    ]),
  ], ["Every world in this pool is part of your story. Shine on!", "この いずみに うつる ワールドは どれも あなたの ものがたりの 1ページ。かがやきつづけてね！"]),

  L(1175, "kiko", [
    T("Let's pretend I'm Celeste. I'd love to hear about your journey timeline. Where does it start?", "わたしは セレストって ことに しよう。あなたたちの たびの ねんぴょうを ききたいな。どこから はじまるの？", [
      ["In the first year, we learned to say hello. By the third year, we could tell stories.", "1ねんめは、こんにちはを いえるように なった。3ねんめには、おはなしが できるように なったよ。", "From hello to stories! What a big step.", "こんにちはから おはなしまで！ おおきな いっぽね。"],
      ["It starts in the Forest of Beginnings, with our very first hello.", "はじまりの もりから はじまるよ。いちばん さいしょの こんにちはから。", "A little hello can start a big journey.", "ちいさな こんにちはが、おおきな たびの はじまりに なるのね。"],
    ]),
    T("What happened next?", "それから どう なったの？", [
      ["In the fourth year, we acted in plays at the Theater of Echoes.", "4ねんめは、ひびきの げきじょうで げきを したよ。", "Plays! You must have been brave on stage.", "げき！ ぶたいの うえで ゆうきを だしたのね。"],
      ["We visited lots of worlds and made new friends.", "いろいろな ワールドに いって、あたらしい ともだちが できたよ。", "New friends in every world. How lovely!", "どの ワールドにも あたらしい ともだち。すてきね！"],
    ]),
    T("Oh no, I always mix up the years. Give me a quiz about your timeline!", "どうしよう、わたし いつも なんねんめか ごちゃまぜに なっちゃうの。ねんぴょうの クイズを だして！", [
      ["What happened in the fifth year?", "5ねんめは なにが あった？", "Good question! I don't remember.", "いい しつもん！ おもいだせないわ。"],
      ["What happened in the fourth year?", "4ねんめは なにが あった？", "You acted in plays! I remember now.", "げきを したのよね！ いま おもいだしたわ。"],
    ]),
    T("Now help me. What happened in the fifth year?", "じゃあ たすけて。5ねんめは なにが あったの？", [
      ["We shared our opinions at the Lighthouse of Ideas.", "かんがえる とうだいで、いけんを はなしあったんだ。", "Opinions! I'm sure everyone had great ideas.", "いけん！ みんな すてきな アイデアが あったでしょうね。"],
      ["We gave speeches and listened to our friends' ideas.", "スピーチを して、ともだちの アイデアを きいたよ。", "Speaking and listening. Both are important!", "はなす ことも きく ことも、どっちも たいせつね！"],
    ]),
    T("And what did you do this year?", "それで、ことしは なにを したの？", [
      ["This year, we joined a children's conference.", "ことしは、こどもかいぎに さんか したよ。", "A conference! You've grown so much.", "かいぎ！ ほんとうに おおきく なったわね。"],
      ["This year, we came to the Star of Beginnings!", "ことしは、はじまりの ほしに きたよ！", "And I'm so glad you did!", "きて くれて ほんとうに うれしいわ！"],
    ]),
    T("Wait! Something is happening above us! What do you see?", "まって！ うえで なにかが おきてる！ なにが みえる？", [
      ["Look! The first ray is shining!", "みて！ 1つめの ひかりの さきが かがやいてる！", "It's so bright! You remembered every step of your journey.", "とても あかるいわ！ たびの いっぽ いっぽを ぜんぶ おぼえて いたのね。"],
      ["The Ray of Memories lit up! It's so bright!", "おもいでの ひかりが ともった！ すごく あかるい！", "Yes! You remembered every step of your journey.", "そう！ たびの いっぽ いっぽを ぜんぶ おぼえて いたのね。"],
    ]),
  ], ["One ray is shining, and five more to go. Shine on!", "ひかりが 1つ ともって、あと 5つ。かがやきつづけてね！"]),

  L(1176, "birimo", [
    T("Let's pretend I'm Celeste. Let's open your portfolio! What's in your portfolio?", "ぼくは セレストって ことに しよう。あなたの ポートフォリオを ひらこう！ なかには なにが はいってる？", [
      ["There are stories, letters, posters and recordings.", "おはなし、てがみ、ポスター、それに ろくおんが はいってるよ。", "So many! Six years of hard work.", "たくさん あるね！ 6ねんかんの がんばりだ。"],
      ["There are drawings, tests and my first English notebook.", "えや テスト、それに さいしょの えいごの ノートが はいってるよ。", "Your first notebook! What a treasure.", "さいしょの ノート！ たからものだね。"],
    ]),
    T("Now choose your best work. What is it?", "じゃあ いちばんの さくひんを えらんで。それは なに？", [
      ["This is the story I wrote in World 37.", "これは、ワールド37で かいた おはなしだよ。", "A story! I love stories.", "おはなし！ ぼく、おはなしが だいすき。"],
      ["This is the poster I made about my town.", "これは、じぶんの まちに ついて つくった ポスターだよ。", "So colorful! I want to visit your town.", "カラフルだね！ あなたの まちに いって みたいな。"],
      ["This is the 〇〇 I made.", "これは、わたしが つくった 〇〇 だよ。", "Wow, you made that yourself!", "わあ、じぶんで つくったんだね！"],
    ]),
    T("Why did you choose it?", "どうして それを えらんだの？", [
      ["Because I worked really hard on it, and people loved it.", "すごく がんばって つくったし、みんなが きに いって くれたから。", "Hard work and happy people. That's perfect!", "がんばりと、よろこんで くれる ひと。かんぺきだね！"],
      ["Because it shows how much my English has grown.", "わたしの えいごが どれだけ のびたか わかるから。", "It really does. You've grown so much!", "ほんとうに そうだね。すごく のびたよ！"],
    ]),
    T("Now let's switch! You're Celeste, and I'm a traveler with a portfolio. Ask me about it!", "こんどは こうたい！ あなたが セレストで、ぼくが ポートフォリオを もった りょこうしゃ。きいて みて！", [
      ["What's in your portfolio?", "ポートフォリオには なにが はいってるの？", "There are songs, maps and a pancake recipe card!", "うたと、ちずと、パンケーキの レシピカードが はいってるよ！"],
      ["What's your best work?", "いちばんの さくひんは なに？", "My best work is a pancake recipe card!", "ぼくの いちばんの さくひんは パンケーキの レシピカード！"],
    ]),
    T("Here's my recipe card from the Bustling Market. Look, it has syrup stains! Ask me one more question!", "これが にぎやかな いちばの レシピカード。みて、シロップの しみが ついてるよ！ もう 1つ しつもん して！", [
      ["Why did you choose it?", "どうして それを えらんだの？", "Because I made the fluffiest pancakes ever with it!", "これで せかいいち ふわふわの パンケーキを つくったから！"],
      ["Wow! How old is it?", "わあ！ それ、どのくらい まえの もの？", "It's four years old! That's how you know it's a classic.", "4ねんまえの もの だよ！ それが めいさくの しるし なんだ。"],
    ]),
    T("Let's switch back! I'm Celeste again. What will you add to your portfolio next?", "また こうたい！ ぼくは また セレスト。つぎは ポートフォリオに なにを いれる？", [
      ["I'll add a letter to my future self.", "みらいの じぶんへの てがみを いれるよ。", "What a wonderful idea!", "すてきな アイデアだね！"],
      ["I'll add a new story about this star.", "この ほしの あたらしい おはなしを いれるよ。", "I can't wait to read it!", "よむのが たのしみ！"],
    ]),
  ], ["Your portfolio shows how much you've grown. Shine on!", "あなたの ポートフォリオを みると、どれだけ おおきく なったか わかるよ。かがやきつづけてね！"]),

  L(1177, "haru", [
    T("Let's pretend I'm Celeste. Look at your Me Then, Me Now chart. How have you changed?", "ぼくは セレストって ことに しよう。あなたの「むかしの わたし、いまの わたし」の ひょうを みて。どう かわった？", [
      ["At first, I could only say hello. Now, I can give a speech in English.", "さいしょは、こんにちはしか いえなかった。いまは、えいごで スピーチが できるよ。", "From one word to a whole speech! Amazing.", "ひとことから スピーチまで！ すごいね。"],
      ["I've become more confident.", "まえより じしんが ついたよ。", "I can see it in your smile.", "えがおを みれば わかるよ。"],
    ]),
    T("Give me an example!", "れいを ひとつ おしえて！", [
      ["I used to be shy, but now I enjoy talking with new friends.", "まえは はずかしがりや だったけど、いまは あたらしい ともだちと はなすのが たのしいよ。", "That's a big change!", "それは おおきな へんかだね！"],
      ["I used to think English was too hard. Now I read books for fun.", "まえは えいごは むずかしすぎると おもってた。いまは たのしんで ほんを よんでるよ。", "Reading for fun! That's the best way to learn.", "たのしんで よむ！ それが いちばんの まなびかただね。"],
    ]),
    T("What helped you change?", "かわれたのは なんの おかげ？", [
      ["My friends helped me practice every day.", "ともだちが まいにち れんしゅうを てつだって くれたの。", "Good friends make us stronger.", "いい ともだちは ぼくたちを つよく して くれるね。"],
      ["I kept trying, even when I made mistakes.", "まちがえても、ずっと がんばりつづけたから。", "That takes real courage.", "それには ほんとうの ゆうきが いるよ。"],
    ]),
    T("Now it's your turn. Ask me about my chart!", "こんどは あなたの ばん。ぼくの ひょうの ことを きいて！", [
      ["How have you changed?", "あなたは どう かわった？", "I used to be very quiet. Now I love talking with travelers!", "まえは とても しずか だったんだ。いまは りょこうしゃと はなすのが だいすきだよ！"],
      ["What were you like at first?", "さいしょは どんな ふう だったの？", "I was very shy. Now I welcome everyone with a smile!", "とても はずかしがりや だったよ。いまは みんなを えがおで むかえて いるんだ！"],
    ]),
    T("What do you want to change next?", "つぎは なにを かえたい？", [
      ["I want to speak more smoothly.", "もっと すらすら はなしたいな。", "Keep practicing, and you will!", "れんしゅうを つづければ、きっと できるよ！"],
      ["I want to be brave enough to talk to anyone.", "だれとでも はなせる ゆうきが ほしいな。", "You're already braver than before!", "もう まえより ずっと ゆうかんだよ！"],
    ]),
  ], ["Me then, me now. You've changed so much, and you'll keep growing!", "むかしの あなた、いまの あなた。すごく かわったね。これからも もっと せいちょう するよ！"]),

  L(1178, "riko", [
    T("Let's pretend I'm Celeste. It's OK to be honest. What was the hardest part of your journey?", "わたしは セレストって ことに しよう。しょうじきに いって いいのよ。たびで いちばん むずかしかった ことは なに？", [
      ["The hardest part was speaking in front of people, but I kept going.", "いちばん むずかしかったのは ひとの まえで はなす こと だったけど、つづけたよ。", "That's not easy. I'm proud of you.", "それは かんたんじゃ ないわ。あなたを ほこりに おもう。"],
      ["The hardest part was past tense verbs. I used to say goed!", "いちばん むずかしかったのは むかしの かたち。まえは goed って いってたの！", "Ha ha! Lots of learners say that.", "あはは！ たくさんの ひとが そう いうのよ。"],
    ]),
    T("What helped you?", "なにが たすけに なったの？", [
      ["My friends helped me. They always cheered for me.", "ともだちが たすけて くれたの。いつも おうえん して くれたよ。", "What wonderful friends!", "すてきな ともだちね！"],
      ["My teacher helped me. She always said, “You can do it!”", "せんせいが たすけて くれたの。いつも「あなたなら できる！」って いって くれたよ。", "Those are powerful words.", "ちからの ある ことばね。"],
    ]),
    T("And how did you keep going?", "それで、どうやって つづけたの？", [
      ["I practiced a little every day.", "まいにち すこしずつ れんしゅう したの。", "A little every day really adds up.", "まいにち すこしずつが、おおきな ちからに なるのね。"],
      ["I told myself, Mistakes are OK.", "じぶんに「まちがえても だいじょうぶ」って いいきかせたの。", "That's a strong thing to say.", "つよい ことばね。"],
    ]),
    T("How did you feel when you finally did it?", "やっと できた とき、どんな きもち だった？", [
      ["I felt so proud!", "すごく ほこらしかった！", "You should be proud!", "ほこりに おもって いいのよ！"],
      ["I felt happy and a little surprised.", "うれしくて、ちょっと びっくり したよ。", "Surprised by your own courage!", "じぶんの ゆうきに びっくり したのね！"],
    ]),
    T("Now let's switch! You're Celeste, and I'm a traveler. My hardest part was waiting for my turn. Ask me about it!", "こんどは こうたい！ あなたが セレストで、わたしが りょこうしゃ。わたしが いちばん むずかしかったのは じゅんばんを まつ こと。きいて みて！", [
      ["What helped you?", "なにが たすけに なったの？", "My friends waited with me, so it was easier.", "ともだちが いっしょに まって くれたから、らくに なったの。"],
      ["How did you keep going?", "どうやって つづけたの？", "I counted to ten and took deep breaths.", "10まで かぞえて、しんこきゅう したの。"],
    ]),
    T("Let's switch back! I'm Celeste again. What would you tell someone who wants to give up?", "また こうたい！ わたしは また セレスト。あきらめたい ひとに なんて いって あげる？", [
      ["Keep going, because it gets easier.", "つづけて。だんだん らくに なるから。", "That's great advice.", "とても いい アドバイスね。"],
      ["Don't give up! Your friends will help you.", "あきらめないで！ ともだちが たすけて くれるよ。", "So true. Nobody has to do it alone.", "ほんとうね。ひとりで がんばらなくて いいのよ。"],
    ]),
  ], ["The hard parts made you stronger. Shine on!", "むずかしかった ことが あなたを つよく したのね。かがやきつづけてね！"]),

  L(1179, "kiko", [
    T("Let's pretend I'm a first-year student in the Forest of Beginnings. Hello! I just started English, and I'm so nervous!", "わたしは はじまりの もりの 1ねんせいって ことに しよう。こんにちは！ えいごを はじめた ばかりで、すごく きんちょう してるの！", [
      ["Don't worry! Everyone is nervous at first.", "しんぱい しないで！ さいしょは みんな きんちょう するよ。", "Really? That makes me feel better.", "ほんとう？ ちょっと あんしん した。"],
      ["Hello! Nice to meet you. You'll be fine!", "こんにちは！ よろしくね。きっと だいじょうぶ！", "Nice to meet you, too! Thanks.", "わたしも よろしくね！ ありがとう。"],
    ]),
    T("Can you give me some advice?", "なにか アドバイスを くれる？", [
      ["Sure! My advice is to listen to English every day.", "いいよ！ わたしの アドバイスは、まいにち えいごを きく こと。", "Every day? OK!", "まいにち？ わかった！"],
      ["Sure! My advice is to sing English songs.", "いいよ！ わたしの アドバイスは、えいごの うたを うたう こと。", "Songs? That sounds fun!", "うた？ たのしそう！"],
    ]),
    T("Why is that a good idea?", "どうして それが いいの？", [
      ["Because a little every day is easier than a lot once a week.", "1しゅうかんに 1かい たくさん やるより、まいにち すこしずつの ほうが らくだから。", "Oh, I see! A little at a time.", "そっか！ すこしずつ だね。"],
      ["Because it makes English fun and easy to remember.", "えいごが たのしく なって、おぼえやすく なるから。", "Fun and easy? I like that!", "たのしくて かんたん？ それ、いいね！"],
    ]),
    T("But I make so many mistakes. What should I do?", "でも わたし、まちがいが すごく おおいの。どう したら いい？", [
      ["Don't be afraid of mistakes. Everyone makes them.", "まちがいを こわがらないで。だれでも まちがえるよ。", "Even you? Wow, I feel better now.", "あなたも？ わあ、げんきが でて きた。"],
      ["It's OK! Mistakes help you learn.", "だいじょうぶ！ まちがいから まなべるよ。", "Really? Then I'll try my best.", "ほんとう？ じゃあ がんばって みる。"],
    ]),
    T("Thank you so much! Can you write an advice card for my whole class?", "ほんとうに ありがとう！ クラスの みんなに アドバイスカードを かいて くれる？", [
      ["Sure! What should new learners do? They should read aloud and sing songs.", "いいよ！ はじめたばかりの ひとは なにを したら いい？ こえに だして よんだり、うたを うたったり すると いいよ。", "Read aloud and sing! We can do that!", "こえに だして よんで、うたう！ それなら できる！"],
      ["Sure! Be brave, and have fun with English!", "いいよ！ ゆうきを だして、えいごを たのしんでね！", "Be brave and have fun! I love it!", "ゆうきを だして たのしむ！ だいすき！"],
    ]),
  ], ["I'll read your card every day. I'm not so nervous anymore!", "あなたの カードを まいにち よむね。もう そんなに きんちょう してないよ！"]),

  L(1180, "birimo", [
    T("Let's pretend I'm Celeste. Welcome to the portfolio showcase! Who wants to go first?", "ぼくは セレストって ことに しよう。ポートフォリオの はっぴょうかいへ ようこそ！ だれから いく？", [
      ["Me! Let me show you my portfolio.", "わたし！ わたしの ポートフォリオを みせるね。", "Great! Everyone is listening.", "いいね！ みんな きいて いるよ。"],
      ["I'll go first! I'm a little nervous, but I'm ready.", "わたしが さいしょに いく！ ちょっと きんちょう してるけど、じゅんびは できてるよ。", "You can do it! Everyone is listening.", "だいじょうぶ！ みんな きいて いるよ。"],
    ]),
    T("What's this first piece?", "この さいしょの さくひんは なに？", [
      ["This is my very first drawing, a fish.", "これは わたしの いちばん さいしょの え。さかなだよ。", "It's so tiny and cute!", "ちっちゃくて かわいいね！"],
      ["It's my first English notebook. My letters were so big!", "わたしの さいしょの えいごの ノートだよ。じが すごく おおきかったの！", "Ha ha! Big letters, big dreams!", "あはは！ おおきな じ、おおきな ゆめ！"],
    ]),
    T("And what does this next piece show?", "それで、つぎの さくひんは なにを しめして いるの？", [
      ["This shows that I can explain science in English.", "これは、わたしが えいごで かがくの せつめいが できる ことを しめして いるよ。", "Science in English! That's amazing.", "えいごで かがく！ すごいね。"],
      ["This shows that I can write a whole story.", "これは、わたしが おはなしを まるごと かける ことを しめして いるよ。", "A whole story! You've grown so much.", "おはなしを まるごと！ すごく せいちょう したね。"],
    ]),
    T("That's the end of your talk. Now ask the audience!", "これで はっぴょうは おしまい。こんどは きいて いる ひとに きいて みて！", [
      ["Do you have any questions?", "なにか しつもんは ありますか？", "I do! I have one.", "あるよ！ 1つ きいて いい？"],
      ["Thank you for listening! Any questions?", "きいて くれて ありがとう！ しつもんは ある？", "Yes! I have one.", "うん！ 1つ あるよ。"],
    ]),
    T("Which piece was the most fun to make? Why?", "どの さくひんを つくるのが いちばん たのしかった？ どうして？", [
      ["The presentation, because I got to draw lots of glowing fish.", "はっぴょう。ひかる さかなを いっぱい かけたから。", "Glowing fish! No wonder it was fun.", "ひかる さかな！ たのしいはずだね。"],
      ["My story, because I could use my imagination.", "わたしの おはなし。そうぞうりょくを つかえたから。", "Imagination makes everything fun!", "そうぞうりょくが あると なんでも たのしく なるね！"],
    ]),
    T("Now let's switch! You're the audience, and I'm a presenter. My first pancake was flat, but my last one was fluffy! Do you have any questions?", "こんどは こうたい！ あなたが きく ひとで、ぼくが はっぴょう する ひと。さいしょの パンケーキは ぺちゃんこ、さいごのは ふわふわ！ なにか しつもんは ある？", [
      ["Yes. Which piece was the most fun to make?", "うん。どの さくひんを つくるのが いちばん たのしかった？", "This recipe card, of course! The pancakes were delicious, too.", "もちろん この レシピカード！ パンケーキも おいしかったしね。"],
      ["Yes! How did your pancakes get so fluffy?", "うん！ どうやって パンケーキが そんなに ふわふわに なったの？", "I practiced every weekend!", "まいしゅうまつ れんしゅう したんだ！"],
    ]),
  ], ["Let's switch back! I'm Celeste again. Look! The second ray is shining! The Ray of Growth lit up!", "また こうたい！ ぼくは また セレスト。みて！ 2つめの ひかりの さきが かがやいてる！ せいちょうの ひかりが ともったよ！"]),

  L(1181, "kiko", [
    T("Let's pretend I'm the examiner. Good morning. Please sit down.", "わたしは めんせつかんって ことに しよう。おはよう ございます。どうぞ すわって ください。", [
      ["Thank you.", "ありがとう ございます。", "All right. Let's begin.", "はい。では はじめましょう。"],
      ["Good morning. I'm a little nervous.", "おはよう ございます。ちょっと きんちょう して います。", "That's OK. Take your time.", "だいじょうぶ ですよ。ゆっくりで いいですからね。"],
    ]),
    T("Please tell me about yourself.", "あなたの ことを おしえて ください。", [
      ["I love music. I play the flute, and I sing with my friends every week.", "おんがくが だいすき です。フルートを ふいて、まいしゅう ともだちと うたいます。", "Thank you. That sounds lovely.", "ありがとう ございます。すてき ですね。"],
      ["I love animals. I have a dog, and I walk him every morning.", "どうぶつが だいすき です。いぬを かって いて、まいあさ さんぽに つれて いきます。", "Thank you. Your dog must be happy.", "ありがとう ございます。いぬも きっと よろこんで いますね。"],
      ["I love 〇〇. I enjoy it with my friends every week.", "〇〇 が だいすき です。まいしゅう ともだちと たのしんで います。", "Thank you. That sounds fun.", "ありがとう ございます。たのしそう ですね。"],
    ]),
    T("What do you like doing in your free time?", "じゆうな じかんには なにを するのが すき ですか？", [
      ["I like swimming. I go to the pool every weekend.", "すいえいが すき です。まいしゅうまつ プールに いきます。", "Every weekend! You must be a strong swimmer.", "まいしゅうまつ！ きっと およぐのが じょうず なんですね。"],
      ["I like reading stories, because they take me to new places.", "おはなしを よむのが すき です。あたらしい ばしょに つれて いって くれるから です。", "What a nice reason.", "すてきな りゆう ですね。"],
    ]),
    T("Please tell me more.", "もう すこし くわしく おしえて ください。", [
      ["It makes me feel calm and happy.", "おちついて、しあわせな きもちに なります。", "I see. Thank you.", "なるほど。ありがとう ございます。"],
      ["I do it with my friends, so it's always fun.", "ともだちと いっしょに やるので、いつも たのしい です。", "Friends make everything more fun.", "ともだちが いると、なんでも もっと たのしく なりますね。"],
    ]),
    T("Now let's switch! You're the examiner, and I'm the student. Please start the interview!", "こんどは こうたい！ あなたが めんせつかんで、わたしが せいと。めんせつを はじめて ください！", [
      ["Please sit down. Please tell me about yourself.", "どうぞ すわって ください。あなたの ことを おしえて ください。", "Thank you. I love music, and I play the flute.", "ありがとう ございます。わたしは おんがくが だいすきで、フルートを ふきます。"],
      ["Good morning. Please tell me about yourself.", "おはよう ございます。あなたの ことを おしえて ください。", "Good morning. I love reading, and I write stories, too.", "おはよう ございます。よむのが だいすきで、おはなしも かきます。"],
    ]),
    T("I'm ready for the next question!", "つぎの しつもんも だいじょうぶ です！", [
      ["What do you like doing in your free time?", "じゆうな じかんには なにを するのが すき ですか？", "I like singing gentle songs, because they make me feel calm.", "やさしい うたを うたうのが すき です。きもちが おちつくから です。"],
      ["Can you tell me more?", "もう すこし くわしく おしえて くれますか？", "Sure! I enjoy it with my friends every week.", "はい！ まいしゅう ともだちと たのしんで います。"],
    ]),
  ], ["Let's switch back! I'm the examiner again. That's the end of our practice. You smiled and gave reasons. Well done!", "また こうたい！ わたしは また めんせつかん。れんしゅうは これで おしまい です。にっこり して、りゆうも いえましたね。よく できました！"]),

  L(1182, "riko", [
    T("Let's pretend I'm the examiner. Here's a picture card of a park. Look at the picture. What is the boy doing?", "わたしは めんせつかんって ことに しよう。こうえんの えカード です。えを みて ください。おとこのこは なにを して いますか？", [
      ["He's walking a dog. The dog looks really happy.", "いぬの さんぽを して います。いぬは とても うれしそう です。", "Good. You added how the dog feels.", "いい ですね。いぬの きもちも いえましたね。"],
      ["He's walking a dog with a red leash.", "あかい リードの いぬの さんぽを して います。", "Good. You even said the color.", "いい ですね。いろまで いえましたね。"],
    ]),
    T("What is the girl doing?", "おんなのこは なにを して いますか？", [
      ["She's reading a book under a tree.", "きの したで ほんを よんで います。", "Very clear.", "とても わかりやすい です。"],
      ["She's reading a book. Maybe it's an exciting story.", "ほんを よんで います。たぶん わくわく する おはなし です。", "Nice. You added your own idea.", "いい ですね。じぶんの かんがえも つけましたね。"],
    ]),
    T("Anything else?", "ほかには ありますか？", [
      ["She's smiling, so I think the story is funny.", "にこにこ して いるので、おもしろい おはなし だと おもいます。", "Good thinking.", "よく かんがえましたね。"],
      ["I think she likes the quiet park.", "しずかな こうえんが すきなんだと おもいます。", "That's a nice idea.", "すてきな かんがえ ですね。"],
    ]),
    T("How many children are flying a kite?", "たこを あげて いる こどもは なんにん ですか？", [
      ["There are two children. They're flying a kite.", "ふたり います。たこを あげて います。", "That's right. Good use of There are.", "そのとおり。There are が じょうずに つかえましたね。"],
      ["There are two children. Their kite looks like a fish!", "ふたり います。たこが さかなみたい です！", "Yes, a fish kite! And it's very high.", "そう、さかなの たこ！ とても たかく あがって いますね。"],
    ]),
    T("Now let's switch! You're the examiner, and I'm the student. Please ask me about the picture!", "こんどは こうたい！ あなたが めんせつかんで、わたしが せいと。えに ついて しつもん して ください！", [
      ["Look at the picture. What is the boy doing?", "えを みて ください。おとこのこは なにを して いますか？", "He's walking a dog. It has a red leash.", "いぬの さんぽを して います。あかい リードを つけて います。"],
      ["What is the girl doing?", "おんなのこは なにを して いますか？", "She's reading a book. She looks very happy.", "ほんを よんで います。とても たのしそう です。"],
    ]),
    T("I'm ready for another question!", "つぎの しつもんも どうぞ！", [
      ["How many children are flying a kite?", "たこを あげて いる こどもは なんにん ですか？", "There are two children. Their kite is very high!", "ふたり います。たこが とても たかく あがって います！"],
      ["What is the man doing?", "おとこの ひとは なにを して いますか？", "He's selling ice cream from a cart.", "やたいで アイスクリームを うって います。"],
    ]),
  ], ["Let's switch back! I'm the examiner again. Your answers were clear and full. Excellent!", "また こうたい！ わたしは また めんせつかん。こたえが わかりやすくて、くわしかった です。すばらしい！"]),

  L(1183, "kiko", [
    T("Let's pretend I'm the examiner. Here's your question. Do you think more people will ride bikes in the future? Why?", "わたしは めんせつかんって ことに しよう。では しつもん です。しょうらい、じてんしゃに のる ひとは ふえると おもいますか？ どうして ですか？", [
      ["Yes, I think so, because riding a bike is good for your health.", "はい、そう おもいます。じてんしゃに のるのは けんこうに いいから です。", "Good reason. Health is important.", "いい りゆう ですね。けんこうは たいせつ です。"],
      ["No, I don't think so, because some towns have a lot of steep hills.", "いいえ、そうは おもいません。きゅうな さかが たくさん ある まちも あるから です。", "Good point. Hills are hard to ride up.", "いい ところに きが つきましたね。さかを のぼるのは たいへん です。"],
    ]),
    T("Now give me a second reason. Please start with Second.", "では、2つめの りゆうを いって ください。Second で はじめて ください。", [
      ["Second, bikes don't make the air dirty.", "2つめに、じてんしゃは くうきを よごしません。", "That's true. Fresh air is good for everyone.", "そう ですね。きれいな くうきは みんなに いい ですね。"],
      ["Second, riding in the rain is hard.", "2つめに、あめの ひに のるのは たいへん です。", "That's true. Rainy days are a problem.", "そう ですね。あめの ひは こまりますね。"],
    ]),
    T("Good. Now let's try the other side. If you said yes, say no. If you said no, say yes!", "いい ですね。では はんたいの いけんも やって みましょう。はいと いった ひとは いいえ、いいえと いった ひとは はいで！", [
      ["I don't think so, because some towns have a lot of steep hills.", "そうは おもいません。きゅうな さかが たくさん ある まちも あるから です。", "Well done. You can see both sides.", "よく できました。りょうほうの いけんが わかりますね。"],
      ["I think so, because riding a bike is good for your health.", "そう おもいます。じてんしゃに のるのは けんこうに いいから です。", "Well done. You can see both sides.", "よく できました。りょうほうの いけんが わかりますね。"],
    ]),
    T("Now let's switch! You're the examiner, and I'm the student. Please ask me the question!", "こんどは こうたい！ あなたが めんせつかんで、わたしが せいと。しつもんを して ください！", [
      ["Do you think more people will ride bikes in the future? Why?", "しょうらい、じてんしゃに のる ひとは ふえると おもいますか？ どうして ですか？", "I think so, for two reasons. First, bike lanes are safe. Second, there are fewer traffic jams.", "そう おもいます。りゆうは 2つ です。1つめ、じてんしゃの みちは あんぜん です。2つめ、じゅうたいが へります。"],
      ["What's your opinion about bikes in the future?", "しょうらいの じてんしゃに ついて、あなたの いけんは？", "I think more people will ride them. Bikes are cheap, and bike lanes are safe.", "のる ひとは ふえると おもいます。じてんしゃは やすいし、じてんしゃの みちは あんぜん です。"],
    ]),
    T("That's my answer. Please ask me a follow-up question!", "これが わたしの こたえ です。つづきの しつもんを して ください！", [
      ["Why are bike lanes safe?", "どうして じてんしゃの みちは あんぜん なのですか？", "Because bikes and cars don't share the same road.", "じてんしゃと くるまが おなじ みちを はしらないから です。"],
      ["Can you give an example?", "れいを あげて くれますか？", "Sure. My town built a new bike lane by the river.", "はい。わたしの まちでは、かわぞいに あたらしい じてんしゃの みちが できました。"],
    ]),
  ], ["Let's switch back! I'm the examiner again. You gave a clear opinion and two reasons. Well done!", "また こうたい！ わたしは また めんせつかん。いけんが はっきり して いて、りゆうも 2つ いえましたね。よく できました！"]),

  L(1184, "birimo", [
    T("Let's pretend I'm the examiner. Oops, my mouth is full of pancake! Mmf, what's your mmf season?", "ぼくは めんせつかんって ことに しよう。おっと、くちの なかが パンケーキで いっぱい！ いひばん ふきな きへつは？", [
      ["Sorry. Could you say that again, please?", "すみません。もう いちど いって いただけますか？", "Oops! Let me swallow first.", "おっと！ まず のみこむね。"],
      ["Pardon? I couldn't hear you.", "え？ よく きこえなかった。", "Sorry! Let me swallow first.", "ごめんね！ まず のみこむね。"],
    ]),
    T("OK! What's your favorite season, and why?", "よし！ いちばん すきな きせつは なに？ それと、どうして？", [
      ["I'm not sure, but I think spring is the best season for a picnic.", "よく わからないけど、ピクニックには はるが いちばん いい きせつだと おもう。", "A picnic in spring! I'll bring the pancakes.", "はるの ピクニック！ ぼく、パンケーキを もって いくね。"],
      ["I like summer, because I can swim in the sea.", "なつが すき。うみで およげるから。", "Swimming in the sea! That sounds cool.", "うみで およぐ！ きもち よさそう。"],
    ]),
    T("Here's a hard one. If you could have any animal as a friend, which would you choose?", "こんどは むずかしいよ。もし どんな どうぶつとでも ともだちに なれるなら、どれを えらぶ？", [
      ["Let me see. That's a good question. I think I'd choose a dolphin.", "えっと。いい しつもんだね。イルカを えらぶと おもう。", "A dolphin! Nice choice.", "イルカ！ いい えらびかただね。"],
      ["Let me think. I'd choose a panda!", "かんがえさせて。パンダを えらぶ！", "A panda! So fluffy.", "パンダ！ ふわふわだね。"],
    ]),
    T("Why would you choose that animal?", "どうして その どうぶつを えらぶの？", [
      ["Because we could play together every day.", "まいにち いっしょに あそべるから。", "That sounds like a happy friendship.", "たのしい ともだち かんけいに なりそうだね。"],
      ["Because it's smart and very gentle.", "かしこくて、とても やさしいから。", "Smart and gentle. The perfect friend!", "かしこくて やさしい。さいこうの ともだちだね！"],
    ]),
    T("Now let's switch! You're the examiner, and I'm the student. Ask me something difficult!", "こんどは こうたい！ きみが めんせつかんで、ぼくが せいと。むずかしい ことを きいて！", [
      ["If you could have any animal as a friend, which would you choose?", "もし どんな どうぶつとでも ともだちに なれるなら、どれを えらぶ？", "Let me see. I'd choose a hamster, because it's tiny and cute!", "えっと。ハムスターを えらぶよ。ちいさくて かわいいから！"],
      ["What's your favorite season, and why?", "いちばん すきな きせつは なに？ それと、どうして？", "I'm not sure, but I think winter, because of hot pancakes!", "よく わからないけど、ふゆかな。あつあつの パンケーキが あるから！"],
    ]),
  ], ["Let's switch back! I'm the examiner again. Asking again and taking time to think are both smart moves!", "また こうたい！ ぼくは また めんせつかん。ききかえすのも、かんがえる じかんを もらうのも、どっちも かしこい やりかただよ！"]),

  L(1185, "haru", [
    T("Let's pretend I'm the examiner. Good morning. Please sit down. Please read this passage aloud.", "ぼくは めんせつかんって ことに しよう。おはよう ございます。どうぞ すわって ください。では、この ぶんしょうを こえに だして よんで ください。", [
      ["Thank you. OK. Every spring, the town of Brightfield holds a Kite Day.", "ありがとう ございます。はい。まいとし はるに、ブライトフィールドの まちでは カイトデーが ひらかれます。", "Very good. That was nice and clear.", "とても いい ですね。はっきり よめました。"],
      ["Thank you. I'm nervous, but OK. Every spring, the town of Brightfield holds a Kite Day.", "ありがとう ございます。きんちょう して いますが、よみます。まいとし はるに、ブライトフィールドの まちでは カイトデーが ひらかれます。", "Being nervous is normal. That was nice and clear!", "きんちょう するのは ふつう ですよ。はっきり よめました！"],
    ]),
    T("What does the town hold every spring?", "その まちでは まいとし はるに なにが ひらかれますか？", [
      ["It holds a Kite Day.", "カイトデーが ひらかれます。", "That's right.", "そのとおり です。"],
      ["A Kite Day! Everyone flies kites together.", "カイトデー です！ みんなで たこを あげます。", "Yes. That sounds fun.", "はい。たのしそう ですね。"],
    ]),
    T("Now look at this picture. What are the people doing?", "では、この えを みて ください。ひとびとは なにを して いますか？", [
      ["They're flying kites in the park.", "こうえんで たこを あげて います。", "Good.", "いい ですね。"],
      ["A girl is running with a red kite, and a boy is clapping.", "おんなのこが あかい たこを もって はしって いて、おとこのこが はくしゅ して います。", "Very good. That's a lot of detail.", "とても いい ですね。くわしく いえました。"],
    ]),
    T("Here's the last question. Do you think children should spend more time outside? Why?", "さいごの しつもん です。こどもは もっと そとで すごした ほうが いいと おもいますか？ どうして ですか？", [
      ["Yes, I think so, for two reasons. First, it keeps us healthy. Second, we can make new friends.", "はい、そう おもいます。りゆうは 2つ です。1つめ、げんきで いられます。2つめ、あたらしい ともだちが できます。", "Two clear reasons. Good.", "はっきりした りゆうが 2つ。いい ですね。"],
      ["Yes, because playing outside is fun and good for our bodies.", "はい。そとで あそぶのは たのしくて、からだに いいから です。", "I see. Good reason.", "なるほど。いい りゆう ですね。"],
    ]),
    T("Thank you. That's the end of the test. How do you feel now?", "ありがとう ございました。これで しけんは おわり です。いまの きもちは どう ですか？", [
      ["I was nervous, but I kept going. Now I'm happy!", "きんちょう したけど、さいごまで がんばったよ。いまは うれしい！", "You looked so calm. I'm proud of you!", "とても おちついて みえたよ。すごいね！"],
      ["I'm so relieved! I did my best.", "すごく ほっと した！ ぜんりょくを だしたよ。", "You really did your best!", "ほんとうに ぜんりょくを だしたね！"],
    ]),
    T("Now let's switch! You're the examiner, and I'm the student. Say an examiner's line to me!", "こんどは こうたい！ きみが めんせつかんで、ぼくが せいと。めんせつかんの セリフを ぼくに いって みて！", [
      ["Please read this passage aloud.", "この ぶんしょうを こえに だして よんで ください。", "OK. Every spring, the town of Brightfield holds a Kite Day.", "はい。まいとし はるに、ブライトフィールドの まちでは カイトデーが ひらかれます。"],
      ["Thank you. That's the end of the test.", "ありがとう ございました。これで しけんは おわり です。", "Thank you very much!", "ありがとう ございました！"],
      ["How do you feel now?", "いまの きもちは どう ですか？", "I was nervous, but I kept going!", "きんちょう したけど、さいごまで がんばりました！"],
    ]),
  ], ["Let's switch back! I'm the examiner again. Look up! The third ray is shining! The Ray of Courage lit up!", "また こうたい！ ぼくは また めんせつかん。うえを みて！ 3つめの ひかりの さきが かがやいてる！ ゆうきの ひかりが ともったよ！"]),

  L(1186, "riko", [
    T("Let's pretend I'm Celeste. Say a wish out loud, and a little light will rise from the pool. What do you hope to do someday?", "わたしは セレストって ことに しよう。ねがいごとを こえに だして いうと、いずみから ちいさな ひかりが のぼって くるの。いつか なにを したい？", [
      ["I hope to visit many countries someday.", "いつか たくさんの くにを おとずれたいな。", "Look, a blue light is rising!", "みて、あおい ひかりが のぼって くるわ！"],
      ["I hope to swim with dolphins.", "イルカと いっしょに およぎたいな。", "Look, a silver light is rising!", "みて、ぎんいろの ひかりが のぼって くるわ！"],
      ["I hope to 〇〇 someday.", "いつか 〇〇 したいな。", "Look, a new light is rising!", "みて、あたらしい ひかりが のぼって くるわ！"],
    ]),
    T("What a pretty light! Tell me more about your wish!", "きれいな ひかり！ その ねがいの ことを もっと おしえて！", [
      ["I want to see new places and meet new people.", "あたらしい ばしょを みて、あたらしい ひとに あいたいの。", "That sounds exciting!", "わくわく するわね！"],
      ["I want to learn more about the world.", "せかいの ことを もっと しりたいの。", "The world is full of surprises.", "せかいは おどろきで いっぱいよ。"],
    ]),
    T("Do you want to go abroad someday?", "いつか がいこくに いきたい？", [
      ["Yes! I want to go to many countries.", "うん！ たくさんの くにに いきたい。", "I hope your wish comes true.", "その ねがいが かなうと いいわね。"],
      ["Yes, maybe when I'm older.", "うん、おとなに なったら かな。", "There's plenty of time.", "じかんは たっぷり あるわ。"],
    ]),
    T("Why do you want to go abroad?", "どうして がいこくに いきたいの？", [
      ["Because I want to learn about other cultures.", "ほかの くにの ぶんかを しりたいから。", "Every culture has its own stories.", "どの ぶんかにも その くにの おはなしが あるのよ。"],
      ["Because I want to try food from around the world.", "せかいじゅうの たべものを たべて みたいから。", "Yum! There's so much to taste.", "おいしそう！ あじわう ものが たくさん あるわね。"],
    ]),
    T("Now let's switch! You're Celeste, and I'm a traveler. I want to go abroad someday! Ask me about my wish!", "こんどは こうたい！ あなたが セレストで、わたしが りょこうしゃ。わたし、いつか がいこくに いきたいの！ わたしの ねがいの ことを きいて！", [
      ["What do you hope to do someday?", "いつか なにを したいの？", "I hope to read stories in many languages!", "たくさんの ことばで おはなしを よみたいの！"],
      ["Why do you want to go abroad?", "どうして がいこくに いきたいの？", "Because I want to read stories in other languages.", "ほかの ことばで おはなしを よみたいから。"],
    ]),
    T("Let's switch back! I'm Celeste again. Look how many lights are dancing above us! How do they make you feel?", "また こうたい！ わたしは また セレスト。みて、うえで こんなに たくさんの ひかりが おどってる！ どんな きもちに なる？", [
      ["They make me feel hopeful and happy.", "きぼうが わいて、うれしく なる。", "Me too. Hope is a beautiful light.", "わたしも。きぼうは きれいな ひかりね。"],
      ["They make me excited about the future.", "みらいが たのしみに なる。", "Your future is shining already!", "あなたの みらいは もう かがやいて いるわ！"],
    ]),
  ], ["Every wish is a little light. Shine on!", "ねがいごとは どれも ちいさな ひかり。かがやきつづけてね！"]),

  L(1187, "kiko", [
    T("Let's pretend I'm Celeste. Close your eyes and imagine you're twenty. When you're twenty, what would you like to do?", "わたしは セレストって ことに しよう。めを とじて、20さいの じぶんを おもいうかべて。20さいに なったら、なにを したい？", [
      ["By the time I'm twenty, I'd like to speak three languages.", "20さいに なる ころには、3つの ことばを はなせるように なりたいな。", "Three languages! That's a big goal.", "3つの ことば！ おおきな もくひょうね。"],
      ["I'd like to study sea animals at a university.", "だいがくで うみの いきものを けんきゅう したいな。", "Sea animals! The ocean is full of mysteries.", "うみの いきもの！ うみは ふしぎで いっぱいね。"],
      ["I'd like to 〇〇 when I'm twenty.", "20さいに なったら 〇〇 したいな。", "That sounds wonderful!", "すてきね！"],
    ]),
    T("Why would you like to do that?", "どうして それを したいの？", [
      ["Because I want to talk with people all over the world.", "せかいじゅうの ひとと はなしたいから。", "You'll have friends everywhere.", "どこにでも ともだちが できるわね。"],
      ["Because I love it, and it sounds exciting.", "だいすき だし、わくわく するから。", "Doing what you love is the best.", "すきな ことを するのが いちばんね。"],
    ]),
    T("What will you be like at twenty?", "20さいの あなたは どんな ふうに なってる？", [
      ["I'll probably be taller, but I'll still love music.", "たぶん せが たかく なってるけど、いまと おなじで おんがくが すきだと おもう。", "Some things never change. That's nice.", "かわらない ものも あるのね。すてき。"],
      ["I'll probably be more confident, but I'll still love reading.", "たぶん もっと じしんが ついてるけど、いまと おなじで ほんが すきだと おもう。", "A confident reader. I like that!", "じしんの ある どくしょか。いいわね！"],
    ]),
    T("What else would you like to do?", "ほかには なにを したい？", [
      ["I'd like to travel around the world.", "せかいじゅうを りょこう したいな。", "Don't forget to send me a postcard!", "わたしにも えはがきを おくってね！"],
      ["I'd like to teach English to young children.", "ちいさな こどもたちに えいごを おしえたいな。", "You'd be a kind teacher.", "やさしい せんせいに なりそうね。"],
    ]),
    T("Now let's switch! You're Celeste, and I'm a traveler. Ask me about my future!", "こんどは こうたい！ あなたが セレストで、わたしが りょこうしゃ。わたしの みらいの ことを きいて！", [
      ["What would you like to do when you're older?", "おとなに なったら なにを したい？", "I'd like to teach music to young children.", "ちいさな こどもたちに おんがくを おしえたいの。"],
      ["What will you be like?", "どんな ふうに なってると おもう？", "I'll probably be taller, but I'll still love the flute!", "たぶん せが たかく なってるけど、フルートは ずっと すきだと おもう！"],
    ]),
  ], ["Let's switch back! I'm Celeste again. Remember, dreams can grow and change, just like you!", "また こうたい！ わたしは また セレスト。ゆめは あなたと おなじように、そだったり かわったり するのよ！"]),

  L(1188, "birimo", [
    T("Let's pretend I'm Celeste. Look at these moving pictures! People are using English everywhere. How do you want to use English in the future?", "ぼくは セレストって ことに しよう。この うごく えを みて！ いろんな ところで ひとが えいごを つかって いるよ。しょうらい えいごを どう つかいたい？", [
      ["I want to use English to make friends all over the world.", "えいごを つかって、せかいじゅうに ともだちを つくりたい。", "Friends all over the world! How wonderful.", "せかいじゅうに ともだち！ すてきだね。"],
      ["I want to use English to read books from other countries.", "えいごを つかって、ほかの くにの ほんを よみたい。", "So many books are waiting for you!", "たくさんの ほんが きみを まって いるよ！"],
      ["I want to use English to 〇〇.", "えいごを つかって 〇〇 したい。", "That's a great way to use English!", "すてきな えいごの つかいかただね！"],
    ]),
    T("Can you give an example?", "れいを あげて くれる？", [
      ["Sure! I'd like to have a pen pal in another country.", "いいよ！ ほかの くにに ペンパルが ほしいな。", "A pen pal! Letters from far away are exciting.", "ペンパル！ とおくからの てがみって わくわく するね。"],
      ["Sure! I want to help travelers when they get lost.", "いいよ！ みちに まよった りょこうしゃを たすけたいな。", "How kind! They'll be so thankful.", "やさしいね！ きっと すごく かんしゃ されるよ。"],
    ]),
    T("Look, a translator is turning a story into another language. What kind of job would you like?", "みて、ほんやくかが おはなしを ほかの ことばに かえて いるよ。どんな しごとを したい？", [
      ["I'd like to be a translator.", "ほんやくかに なりたいな。", "A translator! You could share stories with the world.", "ほんやくか！ せかいに おはなしを とどけられるね。"],
      ["I'd like to be a scientist and share my findings in English.", "かがくしゃに なって、みつけた ことを えいごで つたえたいな。", "A scientist! The world needs your ideas.", "かがくしゃ！ せかいには きみの アイデアが ひつようだよ。"],
      ["I'd like to be a 〇〇.", "〇〇 に なりたいな。", "What a great dream!", "すてきな ゆめだね！"],
    ]),
    T("Why would you like that job?", "どうして その しごとが したいの？", [
      ["Because I love stories and languages.", "おはなしも ことばも だいすき だから。", "That's the perfect reason.", "ぴったりの りゆうだね。"],
      ["Because I want to help people around the world.", "せかいじゅうの ひとの やくに たちたいから。", "You have a big heart.", "きみは こころが ひろいね。"],
    ]),
    T("Now let's switch! You're Celeste, and I'm a traveler. Ask me about English and my future!", "こんどは こうたい！ きみが セレストで、ぼくが りょこうしゃ。えいごと ぼくの みらいの ことを きいて！", [
      ["How do you want to use English?", "えいごを どう つかいたい？", "I want to use English to order pancakes everywhere!", "えいごを つかって、どこででも パンケーキを ちゅうもん したい！"],
      ["What kind of job would you like?", "どんな しごとを したい？", "I'd like to be a pancake chef in every world!", "どの ワールドでも パンケーキの シェフに なりたい！"],
    ]),
  ], ["Let's switch back! I'm Celeste again. English can open so many doors for you. Shine on!", "また こうたい！ ぼくは また セレスト。えいごは きみの ために たくさんの とびらを ひらいて くれるよ。かがやきつづけてね！"]),

  L(1189, "haru", [
    T("Let's pretend I'm Celeste. Let's write letters to your future self. I'll keep them safe inside the star. How will you start your letter?", "ぼくは セレストって ことに しよう。みらいの じぶんに てがみを かこう。ほしの なかに だいじに しまって おくよ。てがみは どう はじめる？", [
      ["Dear me in ten years, I hope you still love learning.", "10ねんごの わたしへ。いまも まなぶ ことが だいすきだと いいな。", "What a lovely first line!", "すてきな かきだしだね！"],
      ["Dear me in ten years, I hope you're happy and healthy.", "10ねんごの わたしへ。しあわせで げんきだと いいな。", "That's a kind wish for yourself.", "じぶんへの やさしい ねがいだね。"],
    ]),
    T("What questions will you ask your future self?", "みらいの じぶんに どんな しつもんを する？", [
      ["Are you still swimming every weekend? Have you seen a real coral reef?", "いまも まいしゅうまつ およいでる？ ほんものの サンゴしょうは みた？", "A real coral reef! I hope the answer is yes.", "ほんものの サンゴしょう！ こたえが「うん」だと いいね。"],
      ["Are you still reading every night? What's your favorite book now?", "いまも まいばん ほんを よんでる？ いま いちばん すきな ほんは なに？", "Great questions! Your future self will smile.", "いい しつもんだね！ みらいの きみが にっこり するよ。"],
    ]),
    T("Why do you want to ask that?", "どうして それを ききたいの？", [
      ["Because I want to know if my dreams came true.", "ゆめが かなったか しりたいから。", "I'm sure your future self will tell you.", "きっと みらいの きみが おしえて くれるよ。"],
      ["Because I'm curious about my future.", "じぶんの みらいが きに なるから。", "Being curious is a great thing.", "きに なるって すてきな ことだよ。"],
    ]),
    T("Don't forget some kind advice. What will you write?", "やさしい アドバイスも わすれずにね。なんて かく？", [
      ["Remember the hard parts? You kept going, so keep going now, too!", "むずかしかった こと、おぼえてる？ あの とき がんばれたんだから、いまも がんばってね！", "That's powerful advice.", "ちからが わいて くる アドバイスだね。"],
      ["Take a deep breath, and don't be afraid of mistakes.", "しんこきゅう して、まちがいを こわがらないでね。", "Your future self will need that.", "みらいの きみに きっと ひつようだよ。"],
    ]),
    T("Now let's seal the envelope. What will you write at the end?", "じゃあ ふうとうを とじよう。さいごに なんて かく？", [
      ["See you in ten years! Love, me.", "10ねんごに あおうね！ わたしより。", "Perfect! Now it's ready for the time capsule.", "かんぺき！ これで タイムカプセルに いれられるね。"],
      ["Keep smiling! Love, me.", "えがおで いてね！ わたしより。", "What a sweet ending!", "すてきな おわりかただね！"],
    ]),
  ], ["Your letter is safe inside the star like a time capsule. It will wait for you!", "きみの てがみは タイムカプセルみたいに ほしの なかで だいじに しまって あるよ。きみを まって いるからね！"]),

  L(1190, "riko", [
    T("Let's pretend I'm a visitor at the Future Dreams Fair. Hello! What a nice booth! What's your dream?", "わたしは みらいの ゆめフェアに きた おきゃくさんって ことに しよう。こんにちは！ すてきな ブースね！ あなたの ゆめは なに？", [
      ["In the future, I'd like to study the ocean because I love sea animals.", "しょうらい、うみの いきものが だいすき だから、うみの けんきゅうを したいです。", "The ocean! That's a big, blue dream.", "うみ！ おおきくて あおい ゆめね。"],
      ["I'd like to write children's books and translate stories.", "こどもの ほんを かいたり、おはなしを ほんやく したり したいです。", "Books for children everywhere! I love it.", "せかいじゅうの こどもたちの ための ほん！ すてき。"],
      ["In the future, I'd like to be a 〇〇 because it's exciting.", "しょうらい、〇〇 に なりたいです。わくわく するから。", "What an exciting dream!", "わくわく する ゆめね！"],
    ]),
    T("What will you do first?", "さいしょに なにを するの？", [
      ["First, I'll read lots of books about it.", "まず、それに ついての ほんを たくさん よみます。", "Books are a great place to start.", "ほんから はじめるのは いいわね。"],
      ["First, I'll study hard and practice English every day.", "まず、いっしょうけんめい べんきょう して、まいにち えいごを れんしゅう します。", "Every day! That's the way.", "まいにち！ それが いちばんね。"],
    ]),
    T("But what if your dream changes?", "でも、もし ゆめが かわったら？", [
      ["That's OK! Dreams can change.", "だいじょうぶ！ ゆめは かわっても いいんだよ。", "You're right. Dreams can grow with you.", "そうね。ゆめも あなたと いっしょに そだつのね。"],
      ["Then I'll find a new dream and try my best.", "そしたら あたらしい ゆめを みつけて、がんばるよ。", "What a positive way to think!", "まえむきな かんがえかたね！"],
    ]),
    T("Now let's switch! You're the visitor, and I'm at my booth. Ask me about my dream!", "こんどは こうたい！ あなたが おきゃくさんで、わたしが ブースの ひと。わたしの ゆめの ことを きいて！", [
      ["What's your dream?", "あなたの ゆめは なに？", "I'd like to write children's books and translate stories, so children everywhere can read them.", "こどもの ほんを かいたり、おはなしを ほんやく したり したいの。せかいじゅうの こどもたちが よめる ように。"],
      ["What will you do first?", "さいしょに なにを するの？", "First, I'll read lots of picture books and practice translating every day!", "まず、えほんを たくさん よんで、まいにち ほんやくの れんしゅうを する！"],
    ]),
    T("My booth has picture books and a big world map. Ask me one more question!", "わたしの ブースには えほんと おおきな せかいちずが あるの。もう 1つ しつもん して！", [
      ["What if your dream changes?", "もし ゆめが かわったら？", "Then I'll find a new one. Dreams can grow, too!", "そしたら あたらしい ゆめを みつけるわ。ゆめも そだつのよ！"],
      ["Why do you like stories?", "どうして おはなしが すきなの？", "Because stories connect everyone!", "おはなしは みんなを つなぐから！"],
    ]),
    T("Let's switch back! I'm a visitor again. Look! The fourth point of the star is glowing pink! What's happening?", "また こうたい！ わたしは また おきゃくさん。みて！ ほしの 4つめの さきが ピンクに ひかってる！ なにが おきてるの？", [
      ["The Ray of Dreams lit up!", "ゆめの ひかりが ともったんだ！", "It's so beautiful!", "とても きれい！"],
      ["Our dreams made the star shine!", "わたしたちの ゆめが ほしを かがやかせたんだ！", "Your dreams are that bright!", "あなたたちの ゆめは そんなに あかるいのね！"],
    ]),
  ], ["Every dream at this fair is wonderful. Shine on!", "この フェアの ゆめは どれも すてき。かがやきつづけてね！"]),

  L(1191, "kiko", [
    T("Let's pretend I'm Celeste. Here's a jar for thank-you lights. Who helped you the most on your journey?", "わたしは セレストって ことに しよう。これは ありがとうの ひかりを いれる びんよ。たびで いちばん たすけて くれたのは だれ？", [
      ["Riko did. She held my hand when I was nervous.", "リコだよ。きんちょう して いた とき、てを にぎって くれたの。", "How kind! Let's put a light in the jar for her.", "やさしいわね！ リコの ために びんに ひかりを いれましょう。"],
      ["Ms. Emma did. She always cheered for me.", "エマせんせいだよ。いつも おうえん して くれたの。", "Let's put a light in the jar for her.", "エマせんせいの ために びんに ひかりを いれましょう。"],
    ]),
    T("Why do you want to thank her?", "どうして ありがとうを いいたいの？", [
      ["Because she helped me when things were hard.", "たいへんな ときに たすけて くれたから。", "People like that are treasures.", "そういう ひとは たからものね。"],
      ["Because she made every day fun.", "まいにちを たのしく して くれたから。", "Fun days make the best memories.", "たのしい ひが いちばんの おもいでに なるのね。"],
    ]),
    T("What will you say to her?", "なんて いう？", [
      ["I couldn't have done it without you.", "あなたが いなかったら できなかったよ。", "What a warm thing to say.", "なんて あたたかい ことば。"],
      ["Thank you for always being there for me.", "いつも そばに いて くれて ありがとう。", "She'll be so happy to hear that.", "きいたら すごく よろこぶわ。"],
    ]),
    T("Now let's switch! I'm your friend, and we just finished a long book together. Thank you for reading with me.", "こんどは こうたい！ わたしは あなたの ともだちで、いっしょに ながい ほんを よみおえた ところ。いっしょに よんで くれて ありがとう。", [
      ["You're welcome. It was fun!", "どういたしまして。たのしかったよ！", "Let's read another one soon!", "また すぐ べつの ほんを よもうね！"],
      ["No problem! I loved the ending.", "いいよ！ おわりかたが だいすき だった。", "Me too! It was so exciting.", "わたしも！ すごく わくわく したね。"],
    ]),
    T("Now you thank me for something!", "こんどは あなたが わたしに なにか ありがとうを いって！", [
      ["Thank you for reading with me.", "いっしょに よんで くれて ありがとう。", "You're welcome. It was fun for me, too!", "どういたしまして。わたしも たのしかった！"],
      ["Thank you for helping me with long words.", "ながい ことばを てつだって くれて ありがとう。", "You're welcome! We went through them slowly together.", "どういたしまして！ いっしょに ゆっくり よんだよね。"],
    ]),
    T("Let's switch back! I'm Celeste again. The jar is full of light now. Ask me about my journey, too!", "また こうたい！ わたしは また セレスト。びんが ひかりで いっぱいに なったわ。わたしの たびの ことも きいて！", [
      ["Who helped you the most?", "あなたを いちばん たすけて くれたのは だれ？", "The stars around me. They kept me company for a long, long time.", "まわりの ほしたち よ。ずっと ずっと そばに いて くれたの。"],
      ["Who will you thank first?", "さいしょに だれに ありがとうを いうの？", "You! You came all the way to my star.", "あなたよ！ わたしの ほしまで はるばる きて くれたから。"],
    ]),
  ], ["Let's send these thank-you lights to every world. Shine on!", "この ありがとうの ひかりを ぜんぶの ワールドに おくりましょう。かがやきつづけてね！"]),

  L(1192, "birimo", [
    T("Let's pretend I'm your classmate. Hey, listen! Let's make a surprise card for our teacher. But she's right there! Can you keep her busy?", "ぼくは きみの クラスメートって ことに しよう。ねえねえ！ せんせいに サプライズの カードを つくろう。でも せんせいが すぐ そこに いる！ せんせいの きを ひいて くれる？", [
      ["Sure! Leave it to me! I'll ask her about pancakes.", "いいよ！ まかせて！ パンケーキの ことを きいて くるね。", "Ha ha! Pancake questions can last forever!", "あはは！ パンケーキの しつもんなら いつまでも つづくね！"],
      ["OK! I'll ask her to help me find a book.", "わかった！ ほんを さがすのを てつだって もらうね。", "Smart! That will take a while.", "かしこい！ それなら じかんが かかるね。"],
    ]),
    T("Oh no, she's looking at me now! Let's swap jobs. Ask me to keep her busy!", "あっ、せんせいが ぼくを みてる！ やくめを こうかん しよう。ぼくに せんせいの きを ひいてって たのんで！", [
      ["Can you keep her busy?", "せんせいの きを ひいて くれる？", "Sure! I'll go and talk to her.", "いいよ！ はなしかけて くるね。"],
      ["Please talk to her for a few minutes!", "すこしの あいだ、せんせいと はなして いて！", "OK! I'll talk to her right now.", "わかった！ いますぐ はなしかけるよ。"],
    ]),
    T("She's busy now! I'll keep talking to her, so you start the card. Any ideas?", "せんせいは いま いそがしいよ！ ぼくが はなしつづけるから、きみが カードを かきはじめて。なにか アイデア ある？", [
      ["What should we write? How about, You are the best teacher in every world?", "なにを かこうか？「どの ワールドでも いちばんの せんせい」は どう？", "I love it! Let's write it in big letters.", "いいね！ おおきな じで かこう。"],
      ["How about, Thank you for always believing in us?", "「いつも わたしたちを しんじて くれて ありがとう」は どう？", "Perfect! She always believed in us.", "かんぺき！ せんせいは いつも しんじて くれたもんね。"],
    ]),
    T("Now let's pretend I'm your teacher. Oh! What's this?", "こんどは ぼくが せんせいって ことに しよう。あら！ これは なに？", [
      ["Surprise! It's for you. Thank you for always believing in us.", "サプライズ！ せんせいに です。いつも わたしたちを しんじて くれて ありがとう。", "Oh my, thank you! These are happy tears.", "まあ、ありがとう！ これは うれしなみだよ。"],
      ["It's a surprise card from all of us!", "わたしたち みんなからの サプライズの カード です！", "Oh my, thank you! What a lovely card.", "まあ、ありがとう！ すてきな カードね。"],
    ]),
    T("I'm so proud of all of you. What's your favorite memory with me?", "みんなの ことを ほんとうに ほこりに おもうわ。わたしとの いちばんの おもいでは なに？", [
      ["My favorite memory is the day we gave our first speech.", "いちばんの おもいでは、はじめて スピーチを した ひ です。", "I remember! Your voice was shaking, but you did it.", "おぼえてるわ！ こえが ふるえて いたけど、やりとげたわね。"],
      ["My favorite memory is singing songs together in the forest.", "いちばんの おもいでは、もりで いっしょに うたを うたった こと です。", "Those songs still make me smile.", "あの うたを おもいだすと、いまでも にっこり しちゃう。"],
    ]),
    T("Why is that your favorite?", "どうして それが いちばん なの？", [
      ["Because you smiled and said you were proud of me.", "せんせいが にっこり して、ほこりに おもうって いって くれたから です。", "And I'm still proud of you today.", "いまも ほこりに おもって いるわ。"],
      ["Because everyone was laughing and having fun.", "みんなが わらって、たのしんで いたから です。", "Laughing together is the best.", "いっしょに わらうのが いちばんね。"],
    ]),
  ], ["Thank you for this wonderful surprise. I'll keep your card forever!", "すてきな サプライズを ありがとう。この カードは ずっと だいじに するわ！"]),

  L(1193, "haru", [
    T("Let's pretend I'm your teacher. Celeste asked one of you to give the graduation speech. Who should give it?", "ぼくは きみの せんせいって ことに しよう。セレストが、だれかに そつぎょうスピーチを してほしいって。だれが いいと おもう？", [
      ["I vote for Kiko, because she speaks so clearly now.", "キコに 1ぴょう。いまは とても はっきり はなせるから。", "Good choice! She used to be so nervous.", "いい えらびかただね！ まえは とても きんちょう してたのに。"],
      ["I vote for Riko, because she writes beautiful stories.", "リコに 1ぴょう。きれいな おはなしを かくから。", "Good choice! Her words are always lovely.", "いい えらびかただね！ リコの ことばは いつも すてきだよ。"],
    ]),
    T("Now let's help write the draft. How should the speech start?", "じゃあ したがきを てつだおう。スピーチは どう はじめる？", [
      ["Six years ago, I didn't know any English.", "6ねんまえ、わたしは えいごを ぜんぜん しらなかった。", "What a strong start! Everyone will listen.", "ちからづよい はじまりだね！ みんな ききいるよ。"],
      ["Hello, everyone. Today is a very special day.", "みなさん、こんにちは。きょうは とても とくべつな ひ です。", "A warm start! Everyone will smile.", "あたたかい はじまりだね！ みんな にっこり するよ。"],
    ]),
    T("What line do you want to add?", "どんな 1ぶんを たしたい？", [
      ["Mistakes help us learn.", "まちがいから、わたしたちは まなべる。", "So true. We all made lots of them.", "ほんとうだね。みんな たくさん まちがえたもんね。"],
      ["Thank you to all our friends and teachers.", "ともだちと せんせい みんなに ありがとう。", "A thank-you line is always important.", "ありがとうの 1ぶんは いつも たいせつだね。"],
    ]),
    T("Can you give an example?", "れいを あげて くれる？", [
      ["Sure. I used to say goed, but now I say went.", "うん。まえは goed って いってたけど、いまは went って いえるよ。", "Ha ha! Everyone will laugh at that part.", "あはは！ そこで みんな わらうね。"],
      ["Sure. My friends practiced with me every day.", "うん。ともだちが まいにち いっしょに れんしゅう して くれたの。", "That will touch everyone's heart.", "それは みんなの こころに ひびくよ。"],
    ]),
    T("Now let's switch! You're the teacher, and I'm a student. Ask me about the speech!", "こんどは こうたい！ きみが せんせいで、ぼくが せいと。スピーチの ことを きいて！", [
      ["Who should give the speech?", "だれが スピーチを したら いいと おもう？", "I vote for Kiko, because she smiles when she speaks!", "キコに 1ぴょう。はなす とき にっこり するから！"],
      ["What line do you want to add?", "どんな 1ぶんを たしたい？", "Mistakes help us learn. I made so many!", "まちがいから、わたしたちは まなべる。ぼくは たくさん まちがえたよ！"],
    ]),
  ], ["Let's switch back! I'm your teacher again. With all your lines, the speech is ready!", "また こうたい！ ぼくは また せんせい。みんなの 1ぶんで、スピーチの したがきが できたね！"]),

  L(1194, "riko", [
    T("Let's pretend I'm your teacher. Welcome to the little stage of starlight! How are you feeling?", "わたしは あなたの せんせいって ことに しよう。ほしの ひかりの ちいさな ステージへ ようこそ！ いまの きもちは どう？", [
      ["I'm so nervous.", "すごく きんちょう してる。", "It's OK to be nervous. Take a deep breath.", "きんちょう しても いいのよ。しんこきゅう してね。"],
      ["I'm excited, but my hands are shaking.", "わくわく してるけど、てが ふるえてる。", "That's normal. Take a deep breath.", "それは ふつうよ。しんこきゅう してね。"],
    ]),
    T("Let's hear the first line of your speech. Go ahead!", "スピーチの さいしょの 1ぶんを きかせて。どうぞ！", [
      ["Six years ago, I didn't know any English.", "6ねんまえ、わたしは えいごを ぜんぜん しらなかった。", "Good start! Now let's make it even better.", "いい はじまり！ もっと よく して みよう。"],
      ["Hello, everyone. Today, I want to talk about our journey.", "みなさん、こんにちは。きょうは わたしたちの たびの ことを はなします。", "Good start! Now let's make it even better.", "いい はじまり！ もっと よく して みよう。"],
    ]),
    T("Here's a tip. Pause here. Smile. Look at the audience. Now try again!", "アドバイスよ。ここで ひと いき おいて。にっこり して。きいて いる ひとを みて。もう いちど やって みて！", [
      ["Six years ago, I didn't know any English. Now I love it! How was that?", "6ねんまえ、わたしは えいごを ぜんぜん しらなかった。いまは だいすき です！ いまの、どう だった？", "Much better! I heard every word.", "ずっと よく なった！ ひとことも のこさず きこえたわ。"],
      ["Hello, everyone. Today, I want to talk about our journey. How was that?", "みなさん、こんにちは。きょうは わたしたちの たびの ことを はなします。いまの、どう だった？", "Much better! Your smile was beautiful.", "ずっと よく なった！ えがおが すてき だったわ。"],
    ]),
    T("How did that feel?", "やって みて どう だった？", [
      ["It felt much better. Smiling helped me.", "ずっと よかった。にっこり したら らくに なったよ。", "A smile helps the speaker and the audience.", "えがおは はなす ひとも きく ひとも たすけて くれるのよ。"],
      ["I felt calmer when I looked at the audience.", "きいて いる ひとを みたら、おちついたよ。", "Their faces can give you courage.", "みんなの かおが ゆうきを くれるのね。"],
    ]),
    T("Now let's switch! You're the teacher, and I'm the speaker. Oh no, I'm so nervous!", "こんどは こうたい！ あなたが せんせいで、わたしが スピーチを する ひと。どうしよう、すごく きんちょう してる！", [
      ["It's OK to be nervous. Take a deep breath.", "きんちょう しても いいんだよ。しんこきゅう してね。", "OK. I feel a little better now.", "うん。すこし らくに なった。"],
      ["Don't worry! Pause here. Smile. Look at the audience.", "だいじょうぶ！ ここで ひと いき おいて。にっこり して。きいて いる ひとを みて。", "OK! I'll try that.", "わかった！ やって みる。"],
    ]),
    T("Six years ago, I didn't know any English. How was that?", "6ねんまえ、わたしは えいごを ぜんぜん しらなかった。いまの、どう だった？", [
      ["Much better! I heard every word.", "ずっと よく なった！ ひとことも のこさず きこえたよ。", "Yay! Thank you for the tip!", "やった！ アドバイス ありがとう！"],
      ["Great! You smiled, and you spoke slowly.", "すごく いい！ にっこり して、ゆっくり はなせてたよ。", "Yay! I feel ready now!", "やった！ これで じゅんび ばっちり！"],
    ]),
  ], ["Let's switch back! I'm your teacher again. You looked up and smiled. You're ready for the big day!", "また こうたい！ わたしは また せんせい。かおを あげて、にっこり できたわね。ほんばんの じゅんびは ばっちりよ！"]),

  L(1195, "kiko", [
    T("Let's pretend I'm Celeste. Long ago, a tiny spark of light left this star to watch over some children. Do you know who it was?", "わたしは セレストって ことに しよう。むかし、ちいさな ひかりの つぶが、こどもたちを みまもる ために この ほしを でて いったの。それが だれか しってる？", [
      ["Yes! Was it Birimo?", "うん！ それって ビリモ？", "Yes, it was! The spark was Birimo.", "そうよ！ その ひかりの つぶは ビリモ だったの。"],
      ["No. Who was it?", "ううん。だれ だったの？", "It was Birimo! He came from this star.", "ビリモよ！ ビリモは この ほしから きたの。"],
    ]),
    T("How do you feel about that?", "それを きいて、どんな きもち？", [
      ["I'm surprised! Birimo had been watching over us all along.", "びっくり！ ビリモは ずっと わたしたちを みまもって いて くれたんだね。", "Yes, every single day.", "そう、まいにち ずっと ね。"],
      ["I'm so happy. He was always there for us.", "すごく うれしい。いつも そばに いて くれたんだね。", "Yes, on happy days and hard days.", "そう、たのしい ひも たいへんな ひもね。"],
    ]),
    T("Think about his glowing map. Ask me a question about it!", "ビリモの ひかる ちずを おもいだして。ちずの ことを きいて みて！", [
      ["Why did his map always know the way?", "どうして ビリモの ちずは いつも みちが わかったの？", "Good question! Think about where he came from.", "いい しつもん！ ビリモが どこから きたか かんがえて みて。"],
      ["Why did his map glow?", "どうして ビリモの ちずは ひかったの？", "Good question! Think about where he came from.", "いい しつもん！ ビリモが どこから きたか かんがえて みて。"],
    ]),
    T("He came from this star. So, why did his map always know the way?", "ビリモは この ほしから きたのよ。じゃあ、どうして ちずは いつも みちが わかったの？", [
      ["Because he carried a piece of starlight in his heart.", "こころの なかに ほしの ひかりの かけらを もって いたから。", "That's right. His heart was his compass.", "そのとおり。ビリモの こころが コンパス だったのね。"],
      ["Because this star was guiding him!", "この ほしが みちびいて いたから！", "Yes! A piece of starlight was in his heart.", "そう！ こころの なかに ほしの ひかりの かけらが あったのよ。"],
    ]),
    T("Now let's switch! You're the little spark, and I'm a curious friend. Will you go home to the star?", "こんどは こうたい！ あなたが ちいさな ひかりの つぶで、わたしが しりたがりの ともだち。ほしに かえるの？", [
      ["No. My home is wherever my friends are!", "ううん。ともだちが いる ところが いえ なんだ！", "What a warm answer!", "なんて あたたかい こたえ！"],
      ["No, I want to stay with my friends!", "ううん、ともだちと いっしょに いたい！", "Your friends will be so happy!", "ともだちは きっと すごく よろこぶわ！"],
    ]),
    T("Let's switch again! I'm the little spark, and you're the curious friend. Ask me!", "もう いちど こうたい！ わたしが ちいさな ひかりの つぶで、あなたが しりたがりの ともだち。きいて みて！", [
      ["Will you go home to the star?", "ほしに かえるの？", "No. My home is wherever my friends are!", "ううん。ともだちが いる ところが わたしの いえ だよ！"],
      ["Do you want to stay with us?", "わたしたちと いっしょに いたい？", "Yes! You're my family now.", "うん！ みんなは もう わたしの かぞく だもん。"],
    ]),
  ], ["Let's switch back! I'm Celeste again. Look! The fifth ray! The Ray of Thanks lit up! Shine on!", "また こうたい！ わたしは また セレスト。みて！ 5つめの ひかりの さき！ ありがとうの ひかりが ともったわ！ かがやきつづけてね！"]),

  L(1196, "birimo", [
    T("Let's pretend I'm your teacher. It's free talk time! How do you want to start?", "ぼくは きみの せんせいって ことに しよう。フリートークの じかん だよ！ どう やって はじめる？", [
      ["Let's talk about anything you like!", "なんでも すきな ことを はなそう！", "Great idea! Let's spin the topic wheel.", "いい アイデア！ わだいの ルーレットを まわそう。"],
      ["Let's spin the topic wheel!", "わだいの ルーレットを まわそう！", "OK! Spin, spin, spin!", "よし！ くるくる くるくる！"],
    ]),
    T("The wheel says food! What's your favorite food besides pancakes?", "ルーレットは「たべもの」！ パンケーキ いがいで いちばん すきな たべものは なに？", [
      ["My favorite is strawberry soup! Have you ever tried it?", "いちばん すきなのは いちごの スープ！ たべた こと ある？", "Yes, I have! It's my favorite, too.", "あるよ！ ぼくも だいすき！"],
      ["I love curry and rice, because it's warm and spicy.", "カレーライスが だいすき。あたたかくて ピリッと するから。", "No way! Me too!", "うそ！ ぼくも！"],
      ["I like 〇〇, because it's delicious.", "〇〇 が すき。おいしいから。", "Yum! That sounds good.", "おいしそう！ いいね。"],
    ]),
    T("Now ask me a question about food!", "こんどは ぼくに たべものの しつもんを して！", [
      ["What's your favorite food besides pancakes?", "パンケーキ いがいで いちばん すきな たべものは なに？", "Strawberry soup! It's sweet and cold, like a pink smoothie.", "いちごの スープ！ あまくて つめたくて、ピンクの スムージー みたいなんだ。"],
      ["What's your favorite drink?", "いちばん すきな のみものは なに？", "Hot cocoa! It goes so well with pancakes.", "ホットココア！ パンケーキに すごく あうんだ。"],
    ]),
    T("Let's spin again. Books! I just finished a story about a girl who builds her own boat. Ask me about it!", "もう いちど まわそう。「ほん」！ じぶんで ボートを つくる おんなのこの おはなしを よみおえた ところ なんだ。きいて みて！", [
      ["What happened next?", "それから どう なったの？", "She finished it and sailed far away!", "ボートを つくりおえて、とおくへ でかけたんだ！"],
      ["No way! Did she finish the boat?", "うそ！ ボートは できたの？", "Yes! And she sailed far away.", "うん！ それで とおくへ ボートで でかけたんだ。"],
    ]),
    T("Now you're the storyteller. Guess where she went! What happened next?", "こんどは きみが かたりて。おんなのこは どこへ いったと おもう？ それから どう なったの？", [
      ["She sailed to an island full of talking birds!", "おしゃべりする とりで いっぱいの しまへ いったの！", "Talking birds! I want to visit that island.", "おしゃべりする とり！ その しまに いって みたいな。"],
      ["She sailed across the sea and found a new friend.", "うみを わたって、あたらしい ともだちを みつけたの。", "A new friend! What a happy ending.", "あたらしい ともだち！ しあわせな おわりかただね。"],
    ]),
  ], ["What a fun chat! You answered, asked questions and shared so much.", "たのしい おしゃべり だったね！ こたえて、しつもん して、たくさん はなして くれたね。"]),

  L(1197, "haru", [
    T("Let's pretend I'm Celeste. I'd love to hear your journey as a story. How does it begin?", "ぼくは セレストって ことに しよう。きみたちの たびを ものがたりと して ききたいな。どう はじまるの？", [
      ["Once upon a time, four friends found a map.", "むかし むかし、4にんの ともだちが ちずを みつけました。", "A map! What a great beginning.", "ちず！ すてきな はじまりだね。"],
      ["Long ago, some friends met in the Forest of Beginnings and found a map.", "むかし、ともだちが はじまりの もりで であって、ちずを みつけました。", "The forest and a map! What a great beginning.", "もりと ちず！ すてきな はじまりだね。"],
    ]),
    T("What happened next?", "それから どう なったの？", [
      ["They followed the map from world to world.", "みんなは ちずに したがって、ワールドから ワールドへ たびを しました。", "From world to world! What an adventure.", "ワールドから ワールドへ！ なんて ぼうけん だろう。"],
      ["They met new friends and learned new words.", "あたらしい ともだちに あって、あたらしい ことばを おぼえました。", "Friends and words. The best treasures!", "ともだちと ことば。いちばんの たからものだね！"],
    ]),
    T("Every good story has a hard part. What was the hard part in your story?", "いい ものがたりには かならず むずかしい ところが あるよね。きみたちの ものがたりでは なに だった？", [
      ["The middle was hard. They made lots of mistakes.", "まんなかが たいへん でした。たくさん まちがえました。", "Mistakes make a story more real.", "まちがいが あると ものがたりが もっと ほんものに なるね。"],
      ["Some days, they were nervous and wanted to give up.", "きんちょう して、あきらめたく なる ひも ありました。", "That's the hardest part of any journey.", "それは どんな たびでも いちばん むずかしい ところだね。"],
    ]),
    T("How did they feel after that?", "その あと、みんなは どんな きもち だった？", [
      ["They felt proud, because they helped each other.", "たすけあったから、ほこらしい きもちに なりました。", "Helping each other makes everyone stronger.", "たすけあうと、みんな つよく なれるね。"],
      ["They felt stronger and braver.", "まえより つよく、ゆうかんに なった きが しました。", "That's the magic of a hard part.", "それが むずかしい ところの まほう だね。"],
    ]),
    T("How does the story end?", "ものがたりは どう おわるの？", [
      ["It isn't finished yet!", "まだ おわって いないよ！", "Ha ha! The best kind of ending!", "あはは！ いちばん すてきな おわりかただね！"],
      ["They found a shining star, but the adventure goes on!", "かがやく ほしを みつけたけど、ぼうけんは まだ つづくよ！", "The adventure goes on! I love that.", "ぼうけんは つづく！ いいね。"],
    ]),
    T("Now let's switch! You're Celeste, and I'm the storyteller. Once upon a time, four friends found a map. Ask me about it!", "こんどは こうたい！ きみが セレストで、ぼくが かたりて。むかし むかし、4にんの ともだちが ちずを みつけました。きいて みて！", [
      ["What happened next?", "それから どう なったの？", "They followed the map from world to world!", "みんなは ちずに したがって、ワールドから ワールドへ たびを したんだ！"],
      ["How does the story end?", "ものがたりは どう おわるの？", "It isn't finished yet!", "まだ おわって いないよ！"],
    ]),
  ], ["Let's switch back! I'm Celeste again. What a story! And the best part is, there's more to come.", "また こうたい！ ぼくは また セレスト。すてきな ものがたり！ いちばん いいのは、まだ つづきが ある ことだね。"]),

  L(1198, "riko", [
    T("Let's pretend I'm your teacher. It's opinion speech time! What do you believe about learning languages?", "わたしは あなたの せんせいって ことに しよう。いけんスピーチの じかん です！ ことばを まなぶ ことに ついて、どう おもう？", [
      ["I believe that learning languages connects people.", "ことばを まなぶ ことは ひとと ひとを つなぐと おもいます。", "A strong opinion. I like it.", "はっきりした いけんね。いいわ。"],
      ["I believe that learning languages helps us understand the world.", "ことばを まなぶと せかいの ことが わかるように なると おもいます。", "A big idea. I like it.", "おおきな かんがえね。いいわ。"],
    ]),
    T("Can you give an example?", "れいを あげて くれる？", [
      ["Sure. Priya and I became friends by sharing songs in English.", "はい。プリヤと わたしは、えいごの うたを いっしょに うたって ともだちに なりました。", "What a lovely example.", "すてきな れいね。"],
      ["Sure. I finished a book from another country, and I learned a lot.", "はい。ほかの くにの ほんを よんで、たくさん まなびました。", "Books are like windows to the world.", "ほんは せかいへの まど みたいね。"],
    ]),
    T("Good! That example is your first reason. What's your second reason?", "いいわね！ その れいが 1つめの りゆうね。2つめの りゆうは？", [
      ["Second, languages help us learn about the world through books.", "2つめに、ことばが あれば ほんを とおして せかいの ことを まなべます。", "Books! They're so powerful.", "ほん！ ほんの ちからは すごいわ。"],
      ["Second, we can help people who visit our town.", "2つめに、わたしたちの まちに くる ひとを たすけられます。", "Helping visitors is so kind.", "おとずれた ひとを たすけるのは やさしいわね。"],
    ]),
    T("Some people think one language is enough. What do you think?", "ことばは 1つで じゅうぶんと おもう ひとも いるわ。あなたは どう おもう？", [
      ["I disagree, because more languages mean more friends.", "そうは おもいません。ことばが ふえると ともだちも ふえるから です。", "Good answer. More friends, more fun!", "いい こたえね。ともだちが ふえると、たのしさも ふえるわ！"],
      ["I understand, but I think more languages open more doors.", "わかるけど、ことばが ふえると もっと たくさんの とびらが ひらくと おもいます。", "Good answer. You listened to the other side.", "いい こたえね。はんたいの いけんも ちゃんと きいたわね。"],
    ]),
    T("Now let's switch! You're the teacher, and I'm the speaker. I believe that food connects people! Ask me about it!", "こんどは こうたい！ あなたが せんせいで、わたしが スピーチを する ひと。たべものは ひとと ひとを つなぐと おもいます！ きいて みて！", [
      ["Why do you think so?", "どうして そう おもうの？", "Because sharing a meal is like sharing a story.", "ごはんを わけあうのは、おはなしを わけあうのと にて いるから。"],
      ["Can you give an example?", "れいを あげて くれる？", "Sure. Every world has its own pancakes!", "はい。どの ワールドにも その ワールドの パンケーキが あるの！"],
    ]),
    T("Let's switch back! I'm your teacher again. Now you try that opinion! Why does food connect people?", "また こうたい！ わたしは また せんせい。こんどは あなたが その いけんを いって みて！ どうして たべものは ひとを つなぐの？", [
      ["Because when you share food, you share stories, too.", "たべものを わけあうと、おはなしも わけあうから。", "Exactly. Food and words both bring people together.", "そのとおり。たべものも ことばも ひとを むすびつけるのね。"],
      ["Because eating together makes people smile.", "いっしょに たべると みんな えがおに なるから。", "So true. A smile is the same in every language.", "ほんとうね。えがおは どの ことばでも おなじよ。"],
    ]),
  ], ["Your speech had an opinion, reasons and an example. Wonderful!", "あなたの スピーチには、いけんと りゆうと れいが あったわ。すばらしい！"]),

  L(1199, "kiko", [
    T("Let's pretend I'm your teacher. Look at all those stars. This is our last night before graduation. How are you feeling tonight?", "わたしは あなたの せんせいって ことに しよう。ほしが いっぱいね。そつぎょうしきの まえの さいごの よるね。こんやは どんな きもち？", [
      ["A little sad, but excited, too.", "すこし さみしいけど、わくわくも してる。", "It's OK to feel both at the same time.", "どっちも かんじて いいのよ。"],
      ["I'm happy, but I'll miss this star.", "うれしいけど、この ほしと はなれるのは さみしいな。", "This star will miss you, too.", "この ほしも あなたが いなくて さみしく なるわ。"],
    ]),
    T("Why do you feel that way?", "どうして そう かんじるの？", [
      ["Because I'll miss our adventures together.", "みんなとの ぼうけんが なつかしく なるから。", "Those adventures will always be part of you.", "あの ぼうけんは ずっと あなたの なかに あるわ。"],
      ["Because graduation is a big step.", "そつぎょうは おおきな いっぽ だから。", "A big step, and you're ready for it.", "おおきな いっぽ。でも あなたなら だいじょうぶ。"],
    ]),
    T("Do you remember when we could only say hello?", "こんにちはしか いえなかった ころの こと、おぼえてる？", [
      ["Of course! It feels like yesterday.", "もちろん！ きのうの ことみたい。", "Time flies, doesn't it?", "じかんが たつのは はやいわね。"],
      ["Yes! I was so shy back then.", "うん！ あの ころは すごく はずかしがりや だった。", "And look at you now!", "それが いまでは こんなに なって！"],
    ]),
    T("Graduation isn't goodbye to English. What are you looking forward to?", "そつぎょうは えいごとの おわかれ じゃ ないわ。なにが たのしみ？", [
      ["I'm looking forward to tomorrow. Tomorrow, a new journey begins.", "あしたが たのしみ。あした、あたらしい たびが はじまるんだ。", "Yes, it does. And I can't wait to see it.", "そうね。わたしも みるのが たのしみよ。"],
      ["I'm looking forward to reading more English books.", "えいごの ほんを もっと よむのが たのしみ。", "So many stories are waiting for you.", "たくさんの おはなしが あなたを まって いるわ。"],
    ]),
    T("Now let's switch! You're the teacher, and I'm the student. Ask me about tonight!", "こんどは こうたい！ あなたが せんせいで、わたしが せいと。こんやの ことを きいて！", [
      ["How are you feeling tonight?", "こんやは どんな きもち？", "A little sad, but excited, too!", "すこし さみしいけど、わくわくも してる！"],
      ["Do you remember when we could only say hello?", "こんにちはしか いえなかった ころの こと、おぼえてる？", "Of course! It feels like yesterday.", "もちろん！ きのうの ことみたい。"],
    ]),
    T("Let's switch back! I'm your teacher again. Look, a shooting star! Make a wish!", "また こうたい！ わたしは また せんせい。みて、ながれぼし！ ねがいごとを して！", [
      ["My wish is to keep learning English with my friends.", "ともだちと ずっと えいごを まなびつづけられますように。", "What a beautiful wish.", "すてきな ねがいごとね。"],
      ["I hope every friend's dream comes true.", "みんなの ゆめが かないますように。", "That's such a kind wish.", "なんて やさしい ねがいごと。"],
    ]),
  ], ["Goodnight, everyone. Tomorrow, a big day is waiting for us!", "おやすみなさい、みんな。あしたは たいせつな ひが まって いるわ！"]),

  L(1200, "birimo", [
    T("Let's pretend I'm Celeste. Welcome to the graduation ceremony! Ms. Emma and I have something for you. Congratulations! Here is your certificate.", "ぼくは セレストって ことに しよう。そつぎょうしきへ ようこそ！ エマせんせいと ぼくから わたす ものが あるよ。おめでとう！ これが きみの そつぎょうしょうしょ だよ。", [
      ["Thank you so much, Ms. Emma and Celeste!", "エマせんせい、セレスト、ほんとうに ありがとう！", "You earned it! And here's a tiny star pin, too.", "がんばった しるし だよ！ それと、ちいさな ほしの ピンも どうぞ。"],
      ["Wow! Thank you! I'll keep it forever.", "わあ！ ありがとう！ ずっと たいせつに するね。", "You earned it! And here's a tiny star pin, too.", "がんばった しるし だよ！ それと、ちいさな ほしの ピンも どうぞ。"],
    ]),
    T("Look, lights are coming from every world! Your old guides came to see you. What was your best memory of the whole journey? Why?", "みて、ぜんぶの ワールドから ひかりが とんで くるよ！ むかしの あんないやくが みんな きて くれたんだ。たび ぜんぶで いちばんの おもいでは なに？ どうして？", [
      ["My best memory is the Forest of Beginnings, because that's where we met.", "いちばんの おもいでは はじまりの もり。みんなと であった ばしょ だから。", "Where it all began! I remember, too.", "すべてが はじまった ところ！ ぼくも おぼえてるよ。"],
      ["My best memory is our first speech, because I was so brave.", "いちばんの おもいでは はじめての スピーチ。すごく ゆうきを だせたから。", "You were so brave! I was proud of you.", "すごく ゆうかん だったね！ ほこらしかったよ。"],
      ["My best memory is 〇〇, because it was so much fun.", "いちばんの おもいでは 〇〇。すごく たのしかったから。", "What a wonderful memory!", "すてきな おもいでだね！"],
    ]),
    T("Look! The sixth ray! All six rays are shining! And here's a new map for you, but it's completely blank. Why do you think it's blank?", "みて！ 6つめの ひかりの さき！ 6つ ぜんぶ かがやいてる！ それと、きみに あたらしい ちずを あげる。でも まっしろ なんだ。どうして まっしろだと おもう？", [
      ["Because the places will appear as we keep learning.", "まなびつづけると、ばしょが うかんで くるから。", "Yes! Every new word draws a new place.", "そう！ あたらしい ことば 1つで、あたらしい ばしょが 1つ かかれるんだ。"],
      ["Because this is not the end. It's a new beginning!", "これは おわりじゃ ない。あたらしい はじまり だから！", "That's right! This map is waiting for your next journey.", "そのとおり！ この ちずは きみの つぎの たびを まって いるよ。"],
    ]),
    T("Now let's switch! You're Celeste, and I'm a graduate. Give me my certificate, please!", "こんどは こうたい！ きみが セレストで、ぼくが そつぎょうせい。ぼくに そつぎょうしょうしょを わたして ね！", [
      ["Congratulations! Here is your certificate.", "おめでとう！ これが あなたの そつぎょうしょうしょ です。", "Thank you so much! I'll keep it forever.", "ほんとうに ありがとう！ ずっと たいせつに するよ。"],
      ["Congratulations! You worked so hard.", "おめでとう！ ほんとうに よく がんばったね。", "Thank you! I couldn't have done it without my friends.", "ありがとう！ ともだちが いなかったら できなかったよ。"],
    ]),
    T("Let's switch back! I'm Celeste again. This map is yours now. Ask your friends a question about it!", "また こうたい！ ぼくは また セレスト。この ちずは もう きみの もの。ちずの ことを ともだちに きいて みて！", [
      ["Where should we go first?", "さいしょに どこへ いこうか？", "Everyone is smiling and thinking!", "みんな にこにこ しながら かんがえてるよ！"],
      ["What will we find on this map?", "この ちずで なにが みつかるかな？", "New places, new friends and new words!", "あたらしい ばしょ、あたらしい ともだち、あたらしい ことば！"],
    ]),
    T("So, where should we go first?", "それで、さいしょに どこへ いく？", [
      ["Wherever we go, we'll go together! Let's start right here.", "どこへ いっても、みんな いっしょ だよ！ ここから はじめよう。", "Together! That's the best plan.", "いっしょに！ それが いちばんの けいかくだね。"],
      ["This is not the end. It's a new beginning! Let's go over there!", "これは おわりじゃ ない。あたらしい はじまり なんだ！ あっちへ いこう！", "Look, a new path is glowing on the map!", "みて、ちずに あたらしい みちが ひかって きたよ！"],
    ]),
  ], ["Wherever you go, keep learning and keep shining. Shine on, everyone!", "どこへ いっても、まなびつづけて、かがやきつづけてね。みんな、かがやきつづけて！"]),
];
