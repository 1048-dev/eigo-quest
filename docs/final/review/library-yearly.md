# FINAL 4 内容レビュー: としょかん（おはなし 100・チャンツ 28・おはなしテーマ 11）と 力だめし（ステージ1〜5）

- 日付: 2026-12-06
- やりかた: ワールドの レビューと おなじ 3人 方式（`docs/final/review/BRIEF-4.md`）。7 つの かたまり（おはなし ステージ1〜5・チャンツ＋テーマ・力だめし）× A 先生／B ESL 専門家／C 声優 ＝ 21人（ぜんぶ フォアグラウンド）。
  学年は「いちばん 小さい よみて」（unlockLesson、力だめしは そのステージを うけはじめる レッスン）で きめた。
- 指摘 173（欄 131）→ なおし **69 欄**（2人 いじょう か 客観、と リードの はんだんで 子どもの あんぜん 1つ）。指摘の ぜんぶは `findings-library-yearly.md`。
- 道具: `scripts/content-json-apply.ts`（JSON の 欄を before → after。手で ととのえた ファイルの 形を くずさない）。

## おもな なおし
- **ことばの なまえ**: みじかい ぼいんの ラップ → みじかい おとの ラップ、マジック e の「ぼいんが」→「まえの もじが」、かこけい → むかしの かたち（チャンツ・テーマ・おはなしの ことば）、うけみ → 「〜された」の いいかた（focus に ない was invented も なおした）。
- **漢字**: こだま劇場 → こだま げきじょう（4年生から よむ。3 欄）、力だめし ステージ3 の「英語で」→ えいごで。
- **アメリカ英語**: shop → store（おはなし 3・力だめし 6）、tram → streetcar、school trip → field trip、match → game、sea → ocean／beach、wild flowers → wildflowers、cookie corner → cookie booth、school guard → custodian（ようむいんさん）。
- **いみ**: いしの きつねは おてら → じんじゃ、「10この ことば」→ 10か国の ことば、「しずかだから ねこ」（わたしが しずか に よめる）、「」の あとに 動詞が ない 文、どこか → どこで かえるか、いきを のむ（いっしゅん）→ いきを ころす、that night → back then、〜ほど、まちの ちょう → しちょうさん、Who is it? → What is it?（こたえは どうぶつ）。
- **子どもの あんぜん**（A・リードの はんだん）: s1-17 で キコが しらない おとなを おいかけて えきまで いっしょに あるく → こえを かけて おしえる だけに（クイズの こたえの 文も）。
- **力だめし**: ステージ1 の「Write the word.」→ Choose the word.（えらぶ かだい）、ステージ1 の promptJa 2つを 1年生に わかる ことばに、ステージ3 の メールの「ともだちの エマ」→ キコ（エマは 先生）、こいぬは doctor → vet。

## なおさなかった おもな もの（BACKLOG）
- 声（C だけ）: チャンツの「Short a」の 1もじ、Zzz… ・Riiing・…ing、はなす 人の ない 2人の セリフ、Room 204・nine a.m. → 声を つくる まえに まとめて（ワールドの BACKLOG と おなじ）。
- 1人だけの 好み: よむ コーナー → どくしょ コーナー、だいすきな キコより、I have bought（現在完了が テーマの はがき）、town culture festival、Your R is backwards（r の 大文字・小文字 → まちがいでは ない）、recycle の キーワード（採点は recycling も みとめる → まちがいでは ない）。

## なおした 欄
| ファイル | 欄 | before | after | 理由 |
|---|---|---|---|---|
| chants.json | `chants[4].titleJa` | みじかい ぼいんの ラップ | みじかい おとの ラップ | A+B+C: ぼいん（母音）は 1年生には ことばの なまえ → おと |
| chants.json | `chants[8].lines[4].ja` | マジック e、しずかな e、ぼいんが なまえで よまれるよ！ | マジック e、しずかな e、まえの もじが なまえで よまれるよ！ | A+B+C: ぼいん → まえの もじ |
| chants.json | `chants[10].focusJa` | かこけい | むかしの かたち | A+B+C: かこけい → むかしの かたち（2年生） |
| chants.json | `chants[19].lines[0].ja` | ショーが わくわく させるから、ぼくは わくわく！ | わくわくする ショーだから、ぼくは わくわく！ | A+B: 「ショーが わくわく させる」は ほんやくちょう（3ぎょうめと おなじ かたちに） |
| chants.json | `chants[21].focusJa` | うけみ（was invented / was made by 〜） | 「〜された」の いいかた（was built by / was written） | objective(A): チャンツに was invented / was made by は ない。うけみ（ことばの なまえ）→ こどもの ことば |
| talk.json | `themes[7].goalJa` | せんしゅうまつに した ことを かこけいで いって、ついかの しつもんも しよう | せんしゅうまつに した ことを むかしの かたちで いって、ついかの しつもんも しよう | A+B+C: かこけい → むかしの かたち |
| talk.json | `themes[9].lines[4].ja` | いい りゆう！ わたしは しずかだから ねこの ほうが すき。なつと ふゆ、どっちが たのしい？ | いい りゆう！ わたしは ねこの ほうが すき。ねこの ほうが しずかだから。なつと ふゆ、どっちが たのしい？ | objective(B): 「わたしは しずかだから」は「わたしが しずか」に よめる（英語は ねこが しずか） |
| stories-1.json | `stories[11].questions[2].q` | Who is it? | What is it? | A+C: こたえは どうぶつ（qJa も なに）→ What is it? |
| stories-1.json | `stories[17].words[0].ja` | いった（go の かこ） | いった（go の むかしの かたち） | A+B: かこ（ことばの なまえ）→ むかしの かたち |
| stories-1.json | `stories[16].lines[6].en` | "Wait! Left, not right!" Kiko runs after him. | "Wait! Left, not right!" Kiko calls out. | kid(A)・リード: しらない おとなに ついて いかない（おいかけて えきまで いっしょに → こえを かける） |
| stories-1.json | `stories[16].lines[6].ja` | 「まって！ みぎじゃなくて ひだり！」 キコが おいかけます。 | 「まって！ みぎじゃなくて ひだり！」 キコが こえを かけます。 | おなじ |
| stories-1.json | `stories[16].lines[7].en` | They walk to the station together. "You're very kind." | The traveler turns left and waves. "You're very kind." | おなじ |
| stories-1.json | `stories[16].lines[7].ja` | ふたりは いっしょに えきまで あるきます。「きみは とても やさしいね。」 | りょこうしゃは ひだりに まがって てを ふります。「きみは とても やさしいね。」 | おなじ |
| stories-1.json | `stories[16].questions[2].choices[1]` | She walks with him. | She calls out to him. | おなじ（こたえの ばんごうは そのまま） |
| stories-2.json | `stories[5].lines[0].ja` | そうげんは かぜの つよい ひ です。 | きょうの そうげんは かぜが つよいです。 | A+B: 「そうげんは かぜの つよい ひ」は ふしぜん |
| stories-2.json | `stories[6].lines[8].ja` | でも ハルは どこ？ みんなで さがして さがします。 | でも ハルは どこ？ みんなで あちこち さがします。 | A+B: さがして さがします → あちこち さがします |
| stories-2.json | `stories[12].lines[8].en` | From, Kiko of today | From Kiko of today | B+C: From の あとに コンマは つけない |
| stories-2.json | `stories[14].lines[5].ja` | 「それは いい ポイントだね」と ハル。 | 「なるほど、それは いい いけんだね」と ハル。 | A+B: いい ポイント は ほんやくちょう |
| stories-2.json | `stories[8].lines[0].en` | Once upon a time, a stone fox sat by an old temple. | Once upon a time, a stone fox sat by an old shrine. | objective(B): いしの きつね（おいなりさん）は じんじゃに いる |
| stories-2.json | `stories[8].lines[0].ja` | むかしむかし、ふるい おてらの そばに いしの きつねが いました。 | むかしむかし、ふるい じんじゃの そばに いしの きつねが いました。 | おなじ |
| stories-2.json | `stories[14].lines[0].en` | The class is choosing a place for the school trip. | The class is choosing a place for the field trip. | objective(A): アメリカでは field trip |
| stories-3.json | `stories[11].lines[9].ja` | 「あるく（ステップを とる）と、うしろに あしあとが のこる。こたえは「あしあと」に ちがいない！」 | 「あるく（ステップを とる）と、うしろに あしあとが のこる。こたえは『あしあと』に ちがいない！」 | A+B+C: かぎかっこの なかの かぎかっこは 『』 |
| stories-3.json | `stories[13].lines[0].ja` | ともだちは こだま劇場で げきの リハーサルを しています。 | ともだちは こだま げきじょうで げきの リハーサルを しています。 | A+B+C・objective: 劇 は 6年の 漢字（4年生から よむ） |
| stories-3.json | `stories[14].lines[0].ja` | こだま劇場の おおきな ショーの よる。せきは ぜんぶ うまっています。 | こだま げきじょうの おおきな ショーの よる。せきは ぜんぶ うまっています。 | おなじ |
| stories-3.json | `stories[15].lines[0].ja` | ショーの あと、ビリモは ぶたいを そうじ するため ひとりで こだま劇場に のこりました。 | ショーの あと、ビリモは ぶたいを そうじ するため ひとりで こだま げきじょうに のこりました。 | おなじ |
| stories-3.json | `stories[15].lines[9].ja` | リコは びっくりして きゃくほんを おとしました。「じんせいで いちばん びっくりする ひだわ！」 | リコは びっくりして きゃくほんを おとしました。「こんなに びっくりした ひは はじめて！」 | A+B: 「〜ひだわ」は リコの こえと ちがう |
| stories-3.json | `stories[16].lines[5].en` | Her aunt puts down her cup. "When I'm worried, I do three things. Do you want to try them?" | Her aunt puts down her cup. "When I'm worried, I do three things to calm down. Do you want to try them?" | A+B: words の calm down が 本文に ない |
| stories-3.json | `stories[16].lines[5].ja` | おばさんは カップを おきます。「わたしは しんぱいな とき、3つの ことを するの。やってみる？」 | おばさんは カップを おきます。「わたしは しんぱいな とき、おちつく ために 3つの ことを するの。やってみる？」 | おなじ |
| stories-3.json | `stories[7].questions[2].choices[2]` | a shop | a store | objective(A): アメリカ英語は store |
| stories-3.json | `stories[18].lines[5].en` | Riko wanted to buy shiny gold paper at the shop. "I disagree," said Haru. "It's expensive, and people will just throw it away." | Riko wanted to buy shiny gold paper at the store. "I disagree," said Haru. "It's expensive, and people will just throw it away." | objective(A): アメリカ英語は store |
| stories-3.json | `stories[18].questions[0].choices[2]` | the shop owner | the store owner | objective(A): おなじ |
| stories-4.json | `stories[0].lines[8].en` | In the end, they choose fish, because the school guard can feed them during vacations. | In the end, they choose fish, because the school custodian can feed them during vacations. | A+C: アメリカの 学校で 魚の せわを するのは custodian |
| stories-4.json | `stories[0].lines[8].ja` | けっきょく さかなに きめました。やすみの あいだは けいびいんさんが えさを あげて くれるからです。 | けっきょく さかなに きめました。やすみの あいだは ようむいんさんが えさを あげて くれるからです。 | おなじ（ようむいんさん） |
| stories-4.json | `stories[4].lines[1].ja` | ピップは ほんを さがしたり、しつもんに こたえたり、10この ことばを はなしたり できます。 | ピップは ほんを さがしたり、しつもんに こたえたり、10か国の ことばを はなしたり できます。 | objective(B)+C: 10この ことば は「10の 単語」に よめる |
| stories-4.json | `stories[4].questions[1].choices[0]` | It isn't sure. | Pip isn't sure. | B: It が 木か ピップか わからない |
| stories-4.json | `stories[6].lines[3].ja` | ハルは ふるい でんきゅうを みつけます。かんばんには「でんきゅうは たくさんの はつめいかが すこしずつ よく して いきました」。 | ハルは ふるい でんきゅうを みつけます。かんばんには「でんきゅうは たくさんの はつめいかが すこしずつ よく して いきました」と かいて あります。 | objective(B)+C: 「」の あとに 動詞が ない |
| stories-4.json | `stories[16].lines[8].ja` | リコは きづきます。ハルも キコも「どこ？」とは いわずに「どこに あるか しって いますか？」「どこか おしえて いただけますか？」と きいたのです。 | リコは きづきます。ハルも キコも「どこ？」とは いわずに「どこに あるか しって いますか？」「どこで かえるか おしえて いただけますか？」と きいたのです。 | objective(B): どこか は「どこかへ」に よめる（キコは どこで かえるか きいた） |
| stories-5.json | `stories[4].lines[9].ja` | それから まちの ちょうが、なにが あったかを ひろばの みんなに せつめい してほしいと たのみました。 | それから しちょうさんが、なにが あったかを ひろばの みんなに せつめい してほしいと たのみました。 | A+B: まちの ちょう は ふしぜん → しちょうさん |
| stories-5.json | `stories[8].lines[4].ja` | リコは、じょうずな はなしてほど わくわくする ところの まえで ひと いき おき、かなしい ところでは しずかに はなすことに きが つきました。 | リコは、じょうずな はなしては わくわくする ところの まえで ひと いき おき、かなしい ところでは しずかに はなすことに きが つきました。 | A+B+C: 〜ほど は 英語に ない いみ |
| stories-5.json | `stories[8].lines[12].en` | "I was a lantern that night too," she said, "and my students gave me their light." | "I was a lantern back then too," she said, "and my students gave me their light." | A+B: はじめて 先生に なった 日の 話（that night では ない） |
| stories-5.json | `stories[8].lines[12].ja` | 「あの よる、わたしも ランタン だったの。せいとたちが ひかりを くれたのよ」と おばあさんは いいました。 | 「あの ころ、わたしも ランタン だったの。せいとたちが ひかりを くれたのよ」と おばあさんは いいました。 | おなじ |
| stories-5.json | `stories[15].lines[13].ja` | しんさいんが バケツを のせると、チーム みんなが ながい 60びょうかん いきを のみました。 | しんさいんが バケツを のせると、チーム みんなが ながい 60びょうかん、いきを ころして みまもりました。 | objective(B): いきを のむ は いっしゅん（60びょう ずっと は いきを ころす） |
| stories-5.json | `stories[15].words[4].ja` | いきを のむ | いきを とめる・いきを ころす | おなじ |
| stage-1.json | `writing.promptEn` | Look at the picture. Write the word. | Look at the picture. Choose the word. | objective(A)+B: ステージ1 は えらぶ（Write → Choose） |
| stage-1.json | `reading[1].promptJa` | どうぶつを えらぼう | どの どうぶつの こと かな？ | B: えらぶ ものが みんな どうぶつ |
| stage-1.json | `reading[2].promptJa` | なのか で ひとつ | 7にちで ひとつに なる もの | B: 「なのか で ひとつ」は 1年生に わかりにくい |
| stage-2.json | `listening[9].choices[3]` | Buy cookies at a shop. | Buy cookies at a store. | A+B: アメリカ英語は store |
| stage-2.json | `passages[0].lines[6]` | At the cookie corner, you can make your own cookies. Please bring a bag to take them home. | At the cookie booth, you can make your own cookies. Please bring a bag to take them home. | objective(A): おまつりの コーナー は 和製英語 → booth |
| stage-2.json | `reading[11].prompt` | What should people bring to the cookie corner? | What should people bring to the cookie booth? | おなじ |
| stage-2.json | `reading[1].prompt` | It's very hot today. Let's go to the ( ) and swim in the sea. | It's very hot today. Let's go to the ( ) and swim in the ocean. | objective(A): swim in the ocean |
| stage-3.json | `speaking.introJa` | こんにちは！ ハルだよ。英語で お話ししよう。あわてなくて いいから、文で こたえてみてね。 | こんにちは！ ハルだよ。えいごで お話ししよう。あわてなくて いいから、文で こたえてみてね。 | A+B+C・objective: 英 は 4年の 漢字（4年生から） |
| stage-3.json | `listening[15].choices[1]` | She took him to a doctor. | She took him to the vet. | A: こいぬは vet |
| stage-3.json | `speaking.prompts[2].askEn` | Have you ever been to the sea or a river? Tell me about it. | Have you ever been to the ocean or a river? Tell me about it. | objective(A): been to the ocean |
| stage-3.json | `speaking.prompts[2].sample` | Yes, I have. I went to the sea with my family last summer. We swam and built a big sandcastle. | Yes, I have. I went to the beach with my family last summer. We swam and built a big sandcastle. | おなじ（went to the beach） |
| stage-3.json | `writing.promptEn` | Read the email from your friend Emma. Write a reply with about five sentences. Answer her two questions. | Read the email from your friend Kiko. Write a reply with about five sentences. Answer her two questions. | B・リード: エマは 先生。ともだちは キコ |
| stage-3.json | `writing.promptJa` | ともだちの エマから メールが きたよ。5 文ぐらいで 返事を 書こう。エマの 2 つの しつもんに こたえてね。 | ともだちの キコから メールが きたよ。5 文ぐらいで 返事を 書こう。キコの 2 つの しつもんに こたえてね。 | おなじ |
| stage-3.json | `writing.email[6]` | Your friend, Emma | Your friend, Kiko | おなじ |
| stage-3.json | `writing.sample` | Hi Emma, Thanks for your email. I like curry and rice, and I sometimes cook it with my dad. This year, I want to try the science club because I love experiments. Cooking food from different countries sounds fun. Please tell me about it next time! | Hi Kiko, Thanks for your email. I like curry and rice, and I sometimes cook it with my dad. This year, I want to try the science club because I love experiments. Cooking food from different countries sounds fun. Please tell me about it next time! | おなじ |
| stage-4.json | `listening[1].choices[1]` | I bought it at a shop near the station. | I bought it at a store near the station. | A+B: store |
| stage-4.json | `listening[3].audio[0].en` | Our team lost the final match by just one point. | Our team lost the final game by just one point. | objective(A): アメリカでは game |
| stage-4.json | `listening[3].choices[2]` | No, the match starts at three. | No, the game starts at three. | おなじ |
| stage-4.json | `passages[0].lines[9]` | One reason is that there are fewer wild flowers in cities and on farms. | One reason is that there are fewer wildflowers in cities and on farms. | objective(A): wildflowers は 1語 |
| stage-4.json | `reading[10].choices[0]` | There are fewer wild flowers. | There are fewer wildflowers. | おなじ |
| stage-5.json | `listening[11].choices[1]` | Buying a stronger feeder from a shop. | Buying a stronger feeder from a store. | A+B: store |
| stage-5.json | `speaking.prompts[2].askEn` | Some people say students should spend one day a month learning outside the classroom, for example at farms, museums, or local shops. Do you agree? Why or why not? | Some people say students should spend one day a month learning outside the classroom, for example at farms, museums, or local stores. Do you agree? Why or why not? | objective(A): local stores |
| stage-5.json | `speaking.prompts[4].sample` | People who disagree might say that one day a month takes too much time away from important subjects like math. However, I think students can practice those subjects outside too. For example, at a shop, we can use math to count money, so it is still useful learning. | People who disagree might say that one day a month takes too much time away from important subjects like math. However, I think students can practice those subjects outside too. For example, at a store, we can use math to count money, so it is still useful learning. | objective(A): at a store |
| stories-4.json | `stories[3].lines[1].en` | A quiet tram is gliding along the street. It has no driver. | A quiet streetcar is gliding along the street. It has no driver. | objective(C): tram は イギリス英語 → streetcar |
| stories-4.json | `stories[3].lines[5].en` | "Cameras and sensors watch the road, so the tram stops when someone crosses." | "Cameras and sensors watch the road, so the streetcar stops when someone crosses." | objective(C): tram は イギリス英語 → streetcar |
| stories-4.json | `stories[3].questions[1].q` | Why does the tram stop when someone crosses? | Why does the streetcar stop when someone crosses? | objective(C): tram は イギリス英語 → streetcar |
