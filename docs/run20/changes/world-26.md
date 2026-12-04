# ワールド26（L751〜780・ひびきの げきじょう）ロールプレイ台本 — 3人レビューの きろく（run20）

方法: docs/run9/BRIEF.md の 3人レビュー（A: アメリカの 小学校の 先生／B: 子どもの ESL 専門家／C: 声優・TTS）を べつべつの エージェントで おこない、
**2人 いじょうが 指摘した ところ** と **客観的な まちがい** だけを なおした（ワールド17〜22・29〜40 と おなじ きじゅん）。
台本の 元: `scripts/roleplay/world-26.ts` → `npm run roleplay:merge -- 26`。
ターン数: 5ターン 22・6ターン 8（L755・L760・L764・L765・L770・L775・L779・L780）。小4・ステージ4。
チェック: `npx tsx scripts/roleplay-sim.ts 26` → レビューの まえ 問題 0。なおしの あと 2 → 0（L753、下の とおり）。

| L | 場所 | before → after | 指摘 | 理由 |
|---|---|---|---|---|
| 753 | turn4 相手 | "Oh no! Three kids want to be the dragon!" → "Oh no! Lots of kids want to be the dragon! I want to choose fairly. What do you think?"（「3にんも」→「たくさん」、「こうへいに えらびたいな。どう おもう？」を たした） | A,B(客観) | 「3にん」は どこからも でて こない。おひめさま・〇〇 を えらんだ 子どもの 目標「Me too!」が「ドラゴンを やりたい」に なって しまう → 「こうへいに えらびたい」への「Me too!」に した（"I want a fair way to choose." だけ では「しつもんでも よびかけでも ない」と シミュレーションに かかった） |
| 754 | turn3 相手 | "Next, please! Come up on the stage." → "Show me! Come up on the stage."（「みせて！」） | A(客観) | オーディション ちゅうの 子ども ほんにんに「つぎの かた」と いって いて、つぎに でて くるのも おなじ 子ども |
| 757 | turn2 候補2 | "My heart is jumping!" → "My heart is beating fast!"（日本語は そのまま） | A,B | 英語として しぜんで ない |
| 757 | turn3 反応1 日本語 | 「うん！ ほんとに してる！」→「うん！ すごく わくわく してる！」 | A(客観) | 「わくわく」が ぬけて 日本語の 文に なって いない |
| 758 | 反応 ぜんぶ・turn4 相手 日本語 | 「そうね。ながすぎるわ。」「ながいわね」「うたえるわね」「おどれるわね」「やれば いいわ」「はいったわ」「よろこぶわ」「にっこり するわ」「おもうわ」「よかったわ」→ わ・わね を とった（「そうだね。ながすぎるね。」「うん、ほんとに ながいね。」…「よかった！」） | A,B | 「Mr.」の フートさんが おんなことばで、L751・L753・L761 の フートさんとも ちがう |
| 758 | turn4 相手 | "has music and magic" → "has fun ideas and magic"（「おんがくと てじな」→「たのしい アイデアと てじな」） | A,B(客観) | turn2 候補2（ダンス）では おんがくを いれて いない |
| 759 | turn4 相手 | "Listen! Did you hear that? The echo roared back a little!" → "Listen! Birimo just roared, and the echo roared back a little! Did you hear that?"（「いま ビリモが ほえたら、…きこえた？」） | A,B(客観) | だれも ほえて いない のに「ほえかえした」 |
| 764 | turn2 相手 | "Did you try to open the door?" → "Princess, did you try to open the door?"（「おひめさま、ドアを あけようと した？」） | A,B | 子どもが だれの やく なのか わからない |
| 766 | turn1 反応1 日本語 | 「そうね。なにかが たりないわ。」→「そうだね。なにかが たりないね。」 | A,B | L758 と おなじ（フートさんの おんなことば） |
| 768 | turn2 相手 | "Can you tell the strong word?" → "Which word is strong? Can you tell?"（「どの ことばが つよい？ わかる？」） | A(客観) | 「tell + 名詞」で「みわける」の いみには ならない（英語の まちがい） |
| 768 | turn2 候補1・反応2 日本語 | 「YOUR が だいじ」「つよい ことばは YOUR だよ」→「ユア が だいじ」「つよい ことばは ユア だよ」 | C(客観) | 日本語の なかに ローマ字（ひらがな・カタカナ だけの きまり）。日本語 TTS が「ワイ・オー・ユー・アール」と よむ |
| 768 | turn4 候補2 | "No! I didn't eat it!" → "No! Not YOUR cake!"（「ううん！ あなたの ケーキじゃ ないよ！」） | A(客観) | たべた こと じたいを うちけして いて、反応「Then whose cake did you eat?」に つながらない |
| 770 | turn1 候補1 の 反応 | "Oh. Thank you." → "Oh. Hello."（「あ。こんにちは。」） | A,B(客観) | この みちでは オルゴールの はなしが でて いない ので「ありがとう」の わけが ない |
| 777 | turn3 候補3 | "A fox and a little bird." → "A fox, a rabbit, and a little bird."（「キツネと ウサギと ことり。」）、反応 "A bird, too! Fun!"（「ことりも！ たのしい！」） | A,B(客観) | turn5 は どの 候補も ウサギの セリフ なのに、この みちには ウサギが いない |
| 778 | turn2 候補2 | "One day, a girl." → "A long time ago."（「ずっと むかし。」） | A,B(客観) | つぎの "There was a…" と つなぐと "One day, a girl there was a dragon" に なり 英語が こわれる |
| 778 | turn3 相手・反応1〜3・turn4 反応1 | "I'll add three words. There was a." → "I'll add some words. There was a little what?"、"Then the dragon ate a." → "A little dragon! Then the dragon ate a huge what?"（おひめさま・〇〇 も おなじ）、"A banana?" → "A huge banana?"（日本語「ある ところに いたのは、ちいさな なに？」「…たべたのは、とても おおきな なに？」） | C(客観) | 「ate a.」で 文が おわると TTS が "a" を /eɪ/ と つよく よみ（"eight A" に きこえる）、おわった 文に きこえる。プロジェクトは「…」を つかわない ので、"a little what?" の ききかえしの かたちに して こえが あがる ように した |
| 780 | turn1 相手・turn5 反応2・turn6 反応1・2・おわり | "I watched your whole play…" の まえに "Let's pretend I'm a visitor." を たした、"We helped them!" → "You helped them!"、"Let's bow together!" → "Now take a bow!"、おわりに "Let's switch back! I'm Birimo again." を たした（日本語も おなじ） | A,B(客観)／B,C | ビリモは ずっと ドラゴンの やく だった のに「うしろの せきから みた」「おおきな げきじょうは はじめて」と いって いる。おきゃくさんの やく なので「いっしょに おじぎ」「ぼくたちが たすけた」は あわない（"bow" は C が よみの まちがいも 指摘） |

なおさなかった もの（1人 だけ・好みの ちがい）: L757 turn1 候補1 日本語の「だれが わくわく？」（B）・turn2 相手「Are you excited?」の くりかえし（C）、
L759 turn2 候補1 日本語「おぼえて いたよ」（B・いみは つうじる）、L760 turn3・turn4 の「close」の よみ（C）・turn4「Let me guess again.」（A・「もう 1もん」として つうじる）・turn6 候補1「Confused」（B）、
L763 turn1 の 時制（A）、L766 turn2 の「〜ものね」、L768 の つよく いう ところの「…」（C・プロジェクトは「…」を つかわない）、L769 turn2「You read」の よみ（C）、
L770 日本語「わたしだよ、ともだちの！」の ごじゅん（A）、L771 turn4 の キコが ことわる ながれ（A）・「かんむり／おうかん」（B）、L777 turn2 反応2（C）、L780 turn5 相手「saying it, too」（C）。
