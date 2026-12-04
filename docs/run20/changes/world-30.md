# ワールド30（L871〜900・みらいの まち）ロールプレイ台本 — 3人レビューの きろく（run20）

方法: docs/run9/BRIEF.md の 3人レビュー（A: アメリカの 小学校の 先生／B: 子どもの ESL 専門家／C: 声優・TTS）を べつべつの エージェントで おこない、
**2人 いじょうが 指摘した ところ** と **客観的な まちがい** だけを なおした（ワールド17〜22 と おなじ きじゅん）。
台本の 元: `scripts/roleplay/world-30.ts` → `npm run roleplay:merge -- 30`。
ターン数: 5ターン 23・6ターン 7（L875・L880・L885・L890・L895・L899・L900）。小5・ステージ4。
チェック: `npx tsx scripts/roleplay-sim.ts 30` → レビューの まえ 問題 0。なおしの あと 5 → 0（L886・L890・L891・L900、下の とおり）。

| L | 場所 | before → after | 指摘 | 理由 |
|---|---|---|---|---|
| 872 | turn3 相手 | "Look! What's the robot doing now?" → "Look! What does it do with the trash?"（「いま なにを してる？」→「ごみを どう するの？」） | A,B,C | 目標「It picks up trash and sorts it.」は いつもの こと。「いま している こと」の ききかたに あわない |
| 874 | turn1 相手・候補1・2 | "This is the Sun Tower. Can you read the sign for me?" → "Look at that tall, shiny tower. It's the Sun Tower! What does the guidebook say about it?"、候補の "Sure!"（「いいよ！」）を とった | A,B | かんばんに「that building」とは かかない。タワーの まえに いるのに「あの ビル」に なる |
| 874 | turn4 反応2 | "Close! It goes to the houses. …" → "Good guess! But it goes to the houses. …"（「おしい！」→「いい よそう！ でも」） | A,B | がっこうと いえは「おしい」では ない |
| 874・894 | turn2 相手 日本語・turn3 候補2 日本語 | 「かざぐるま」→「ふうしゃ」 | B(客観) | windmill は おもちゃの かざぐるま では ない |
| 875 | turn5 相手・候補2 | "Now let's switch! I'm the guide." → "… I'm the guide, and I know all about solar trees."、"Yes! Why are the trees so shiny?" → "Yes! How many solar trees are there?"（反応 "Twenty! And they all make electricity."） | A,C | 子どもは ガイドの とき「きが ソーラーパネルで できて いる」と せつめい した ばかり。目標「What do the solar trees do?」は のこす |
| 878 | turn3 候補1 | "I keep trying. I made many mistakes, …" → "I keep trying. When I learned to swim, I made many mistakes, …"（「およぎを ならった とき、」） | A,B,C | 過去形の 文に なんの ときか が ない（目標「I made many mistakes, but I didn't give up.」は のこす） |
| 881 | turn4 候補1 日本語 | 「ぼくの おばあちゃん」→「うちの おばあちゃん」 | A,B,C | 子どもの 性別を きめて しまう |
| 881・884 | おわり 日本語・turn5 相手 日本語 | 「ぼくの けんきゅうしつ」→「わたしの …」、「ぼくの ロボットいぬの テストも … したんだ！」→「わたしの … したの！」 | A,B(客観) | テス（おんなのこ）の セリフ。L896・L898 の テスは「わたし」 |
| 886 | turn3 相手・候補2 | "Are there any problems with robots?" → "Robots have problems, too. What's one good point and one problem?"、"One problem is that robots can't hug you like a friend." → "One good point is that robots are strong. One problem is that they can't hug you like a friend." | A,C | 「しんぱいな ところは？」に 目標は いい ところから こたえる。"Can you tell me …?" は シミュレーションに かかった（はい・いいえの しつもん） ので What's に した |
| 887 | turn4 反応1 | "Every twenty minutes, look far away." → "Not too much! And every twenty minutes, look far away."（「みすぎは だめ！ それから」） | A,B | 「どれくらい？」に こたえて いない |
| 888 | turn4 候補1 日本語 | 「しらない ひとが みられる から。」→「しらない ひとも みる ことが できる から。」 | A,B,C | 「しらない ひとが みられる」と よめる |
| 891 | turn3 候補2 | "Because people will eat healthier food." → "Because robots will get smarter and kinder."（反応 "That's a nice idea! Beep!"） | A,B,C | turn2 で「ロボットの ともだち」を えらぶと あう りゆうが ない。候補を ふやすと 4こに なり シミュレーションに かかったので いれかえた |
| 892 | turn4 相手 | "How about that?" → "What do you think?" | A(客観) | How about that? は「すごいでしょ」の いみで、かんがえを きく ことば では ない |
| 892 | turn4 反応2 | "Ha ha! But no sleeping in class!" → "Ha ha! But you might miss your friends!" | A,C | この えらびかた だと ともだちの はなしが でないまま「どうして ともだちが たいせつ？」 |
| 893 | turn1 候補2 日本語 | 「しんしつから すべりだいが あるよ！」→「わたしの へやから すべりおりる すべりだいが あるよ！」 | A,B,C | 日本語が くずれて いて、「しんしつ」は むずかしい |
| 899 | turn1 相手・反応1 | "Look at that little green robot in the park! What is it?" → "Look at this little green robot …"（「あの」→「この」、「あれは」→「これは」）、"just a little water" → "just the right amount of water" | A,B,C／A,B(客観) | 目標は「This is a robot that …」。英語と 日本語（ちょうど いい りょう）が あって いなかった |
| 900 | turn3 相手・候補・反応 | "Look over there! That robot teacher is getting a prize. She taught 900 lessons at City School!" → "Guess what? Today is our nine hundredth lesson together!"、反応1 "Thank you! Congratulations to you, too! Beep!"、候補2 "That's amazing! Let's clap for everyone!"（反応 "Clap, clap! Everyone is smiling!"） | A,B | ロボットの せんせいの しょうは とつぜんで、900かいは 子どもたちの きねん。レッスンの セリフ（きょうは 900かいめ）に あわせた。目標「Congratulations on 900 lessons!」は のこす |
| 900 | turn5 候補2 | "Because everyone has different ideas." → "Because our first test went wrong, but the second one worked."（反応 "That's right! You didn't give up!"） | A,B,C | turn4 で「しっぱいが ものを よく する」を えらぶと あう りゆうが ない。候補を ふやすと 4こに なるので いれかえた |

なおさなかった もの: L890 turn1 候補1「What do you think about technology, Haru and Kiko?」（A,B,C が 目標と ちがうと 指摘。目標どおり「…, Haru?」に すると シミュレーションの child-addresses-other-character（あいては リコ）に かかるので もとに もどした。アプリの 目標チェックは この 文でも 目標を つかった ことに なる）、
L872 turn1 の that/this（B だけ）、L876 turn3 日本語・L885 turn2 日本語・L886 turn5 日本語・L895 turn5 日本語（B だけ）、L891 turn2「ひとは … ともだちが いる」（日本語として ただしい）、
L893 turn4 反応2 の 時制（しつもんが いまの 形 なので まちがい では ない）、L871 の Why?・L873・L874 turn3・L875 turn6・L877・L879 の 題名・L882・L883・L884・L885 turn5・L889・L890 turn2・6・L893・L895・L896・L897 の ながれと くりかえし・「Hmm」（C だけ）、
L879 の ヒント・L881 turn1・L894 turn5 の too・L899 turn2 の I see your point（A だけ）。
