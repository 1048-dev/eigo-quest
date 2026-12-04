# ワールド33（L961〜990・ほのおの かざんとう）ロールプレイ台本 — 3人レビューの きろく（run20）

方法: docs/run9/BRIEF.md の 3人レビュー（A: アメリカの 小学校の 先生／B: 子どもの ESL 専門家／C: 声優・TTS）を べつべつの エージェントで おこない、
**2人 いじょうが 指摘した ところ** と **客観的な まちがい** だけを なおした（ワールド17〜22・29〜31 と おなじ きじゅん）。
台本の 元: `scripts/roleplay/world-33.ts` → `npm run roleplay:merge -- 33`。
ターン数: 5ターン 23・6ターン 7（L965・L970・L975・L980・L985・L989・L990）。小5・ステージ4。
チェック: `npx tsx scripts/roleplay-sim.ts 33` → なおしの あと 問題 0（`world-33: 30 レッスン・問題 0・ターン数 5:23 6:7`）。とちゅうで L962 の 候補1 が 候補2 と にすぎて（answer-mismatch）、L965 の 反応1 が つぎの 候補と おなじ 文に なった（suggestion-is-partner-line）ので、いいかたを かえた。

| L | 場所 | before → after | 指摘 | 理由 |
|---|---|---|---|---|
| 961 | turn1 相手 日本語 | 「なにか しってる？」→「なんの やまか しってる？」 | A,B | 「なにか しってる？」は「なにか しってる ことは ある？」の いみ。英語は "Do you know what it is?" |
| 962 | turn4 候補1 | "In the center! The inner core is …" → "It's the inner core! It's about as hot as the surface of the sun."（日本語「ないかく です！ たいようの ひょうめんと …」） | A,B,C | 「まんなかには なにが ある？」に「まんなかに！」と しつもんを くりかえす だけで こたえて いない（目標「The inner core is about as hot …」は 候補2 に のこる） |
| 965 | turn3 反応1 | "Very slowly! Just like your fingernails." → "Very slowly! As slowly as your fingernails grow."（「ちょうど きみの つめ みたいに」→「つめが のびるのと おなじ くらい」） | A,B,C | つめが うごく ように きこえる。のびる はやさの はなし |
| 969 | turn3 反応1・2 | "Close the windows. Got it!" → "… Got it! Was there more?"（「ほかにも あった？」を たした）、"Not near rivers or the sea. I'll remember!" → "Not near rivers or the sea… Wait, what was the first part?"（「かわや うみに ちかづかない… あれ、さいしょは なんだっけ？」） | B,C(客観) | 「おぼえて おくね！」「わかった！」の すぐ あとに「まだ ぜんぶ ききとれなかった」と いう。どちらの 候補でも つぎの セリフと あう ように した |
| 970 | turn6 相手 | "Listen! Something is shining." → "Oh! Something is shining."（「きいて！」→「あっ！」） | A,B,C | ひかって いる ものは「きく」 ものでは ない |
| 971 | turn5 候補2 | "Let's put in copies of our papers in a waterproof bag." → "Let's put copies of our papers in a waterproof bag."（日本語「… ふくろに いれて いれよう」→「… ふくろに いれよう」） | A,B,C（英語は B(客観)） | 日本語は「いれて いれよう」と いれるが 2かい。英語も in が 2かいで ふしぜん。レッスンの 文（Ms. Emma）と おなじ かたちに した |
| 972 | turn5 候補2 日本語 | 「でんちも ちゃんと つくよ！」→「でんちも ちゃんと つかえるよ！」 | A,B,C | 「つく」のは でんき。でんちは「つく」とは いわない |
| 976 | turn1 反応1・2 | "OK! I'm under the desk!" → "OK! Let me find a desk!"（「つくえを さがすね！」）、"Got it! I'm holding the desk legs." → "Got it! Where's a desk?"（「つくえは どこ？」） | A,B,C(客観) | もう つくえの したに いるのに、つぎで「つくえが ぜんぶ ふさがってる！」と いう |
| 978 | turn3 候補1 | "No. As soon as the shaking stops, …" → "Yes! As soon as the shaking stops, …"（「ううん。」→「うん！」） | A,B(客観) | 「すぐに でて いい？」に「ううん」と こたえて「おさまったら すぐに でよう」と いうのは むじゅん（目標は のこす） |
| 981 | turn1 候補1・2 日本語 | 「どう やって てつだえる？」→「なにを てつだえば いい？」 | A,B | "How can we help?" の ちょくやくで「どんな ほうほうで」の いみに なり ふしぜん |
| 984 | turn1 相手 日本語 | 「しまの つくった おはなしを するわね。」→「しまの つくりばなしを するわね。」 | A,C | 「しまが つくった おはなし」と よめて、こえに だすと いいにくい |
| 985 | turn4 候補1・2・turn5 相手 日本語 | 「どう やって てつだえますか？」→「なにを てつだえば いいですか？」 | A,B | L981 と おなじ |
| 988 | turn3 候補1・2 日本語 | 「あなたの ぼうさいの やくそくは なあに？」→「おばあちゃんの ぼうさいの やくそくは なに？」、「トモおばあちゃん、あなたの …なあに？」→「トモおばあちゃん、ぼうさいの やくそくは なに？」 | A,B | 子どもが おばあちゃんに「あなたの」「なあに」は かたくて、おとなが 子どもに いう いいかた |
| 989 | turn5 反応2 日本語 | 「かばんに つけてね。」→「かばんに いれて おいてね。」 | A,B,C(客観) | 英語は "Keep it in your bag."。「つけて」は「かばんに ぶらさげて」の いみ |

なおさなかった もの（1人 だけ・好みの ちがい）: L961 turn3 の「Now I feel safe.」の あとの「Is this volcano dangerous?」、L962 の「そう！ そうは 4つ」・おわりの「びっくりで いっぱい ね」、L963 turn1 候補1 の あとの「melted rock」、
L964 の「Thank you, volcano!」の くりかえし、L965 turn2 の「I can't feel it at all!」と turn3 の「Can we feel it?」、L967 の「Not cold water!」、L969 turn4 候補2 の アナウンスの なかみ、
L973 の「I'm a family member」、L975 の「119」の よみかた（反応で「One, one, nine!」と いって いる。「ひゃくじゅうきゅうばん」は ふつうの よみかた）・turn3 の「What else」、
L976 turn3 の クイズの いち と turn4 候補1 の「desk legs」（子どもは つくえの したに いる）、L977 の「せんせいが どう するか」、L985 turn3 の「I'll take you there.」、L987 の「Please check it!」、L990 の「Safety first, fun always!」。
