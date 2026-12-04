# ワールド22（L631〜660）ロールプレイ台本 — 3人レビューの きろく（run20）

方法: docs/run9/BRIEF.md の 3人レビュー（A: アメリカの 小学校の 先生／B: 子どもの ESL 専門家／C: 声優・TTS）を べつべつの エージェントで おこない、
**2人 いじょうが 指摘した ところ** と **客観的な まちがい** だけを なおした（ワールド17〜21 と おなじ きじゅん）。
台本の 元: `scripts/roleplay/world-22.ts` → `npm run roleplay:merge -- 22`。
ターン数: 5ターン 23・6ターン 7（L635・L640・L645・L650・L655・L659・L660）。小4・ステージ3。
チェック: `npx tsx scripts/roleplay-sim.ts 22` → レビューの まえ 問題 0（書いた エージェントは コマンドが うごかせず、メインで うごかした）。なおしの あと 3 → 0（L639・L657、下の とおり）。

| L | 場所 | before → after | 指摘 | 理由 |
|---|---|---|---|---|
| 631 | turn4 反応3 | "Let me check the map... Over there!" → "Let me check the map. It's over there!" | C(TTS) | "..." は TTS が よみにくい |
| 632 | turn2 反応2 | "A little! There's a big storm in it!" → "A little! It's an adventure story with a big storm!" | A,C | この えらびかた だと ぼうけんの はなしと わからないまま「ぼうけんの おはなし すき？」と きく |
| 633 | turn4 候補1・反応1、turn5 反応1 | "Yes! The writer did, too!" → "Yes! An artist did. The name is on the cover!"（反応 "Cool! Artists are amazing!"）、"Great! She can sign it!" → "Great! Let's show it to Nora Bell!" | A,B,C／A(客観) | turn2 で えは ノラ・ベルの おにいさんが かいた。トム・グリーンの ほんを えらぶと ノラ・ベルは サイン できない |
| 635 | turn6 反応1・2 | "Listen! Everyone is clapping!" → "Wow! …"、"Me! I want to borrow your book!" → "Me! Can I borrow your book?" | C／B,C | 「きいて くれて ありがとう」の すぐ あとの Listen。「しつもんは？」への 反応が しつもんに なって いない |
| 637 | turn3 日本語 | 「ぜったいに わけて くれないの。」→「だれにも なにも わけないんだ。」 | B,C | 「くれない」で「ぼくに」の いみに なる。ハルの ことばづかいに あわない |
| 639 | turn2 反応1・2、turn3 候補1 | "I like Kai the best! …" / "Kai! She's so brave!" → "I like the old man the best! He's so funny!" / "The old man! He makes me laugh!"、"Me too! Really, he's so cool!" → "Me too! Really! He's so cool!" | A,B(,C)／A,B,C | turn1 で キコは おじいさんが すきと いった（カリキュラムも おなじ）。「Really,」は ふしぜん（目標「Me too! / Really?」の じゅんばんが いるので "Really!" に した。"Me too! He's so cool!" では シミュレーションに かかった） |
| 641・642 | turn1 相手 | "What happens at the beginning / in the middle?" → "What happened …?"（日本語「おこったの？」） | C(客観) | こたえは ぜんぶ 過去形 |
| 642 | turn4 候補1 | "from behind the rock" → "from behind a big rock" | C(客観) | いわは まだ でて いない |
| 647 | turn1 反応2・turn3 候補1 日本語・turn3 反応2 | "Right. Hunters are scary!" → "Right. So he ran away!"、「ルルが さむかったから、」→「ルルが さむかった。だから、」、"He was brave for her!" → "He was so kind to her!" | A(客観)／A,B／B,C | この えらびかた だと にげた ことが でないまま「どこへ いった？」。so と because の 日本語が おなじに なって いた。ひを おこすのは ゆうき では ない |
| 648 | turn1 反応1 | "Wow! It's just like the book!" → "Wow! A secret door!" | B,C | 「the book」が どの ほんか わからない |
| 651 | turn3 反応1 | "Perfect! Whispered is quiet!" → "Perfect! Whispering is very quiet!"（「ささやくは」→「ささやくって、… ことだね」） | A,B,C | 英語も 日本語も 文法が くずれて いる |
| 653 | turn2 候補1 日本語 | 「かなしそうに さけんだ」→「かなしそうに いった」 | B(客観) | cried sadly は「さけぶ」では ない（L651 で shouted＝さけんだ と ならう） |
| 655 | turn3 相手・turn5 相手 | "What did Ember say?" → "What does Ember say?"、"You flew to the village." → "Ember and Lulu flew to the village." | A,B／A(客観) | げきの なかで 時制が ゆれる。ナレーターは 3人称で かたる（候補の「"Who are you?" asked the dragon.」は 目標 なので のこす） |
| 656 | turn1 相手・turn2 反応2 | "another lock with three boxes"（「はこが 3つ ある じょう」）→ "another lock. Look, three empty spaces!"、"Sure! It starts with F! It's friendship!" → "Sure! Ember and Lulu are best friends! So, it's friendship!" | A,B／A,B,C | じょう は むずかしく、boxes は ほんとうの はこに きこえる。ヒントと こたえを いっしょに いう・かなの 日本語に F |
| 657 | turn5 候補2 | "I like your ending, too!" → "I like Haru's ending the best!" | A,B,C | 「どれが いちばん？」に too では こたえて いない（"I like your ending the best!" は 候補1 と my/your しか ちがわず シミュレーションに かかった） |
| 659 | turn6 反応2 | "Yes! We'll come back soon!" → "Look! He's nodding and smiling!" | A,B | 子どもの「また くるね」を そのまま くりかえす |
| 660 | turn6 相手・候補 日本語 | "finish your talk with one big sentence!" → "… with a great last line!"、「だいすきでした！」→「だいすきです！」 | A,B,C／B | こたえは 2つの 文。「でした」だと もう すきでは ない ように きこえる |
| 638〜660 | 日本語 | 「ロード・グリム」→「グリムきょう」（ぜんぶ） | A(客観) | world-22.json の レッスンでは ずっと グリムきょう |

なおさなかった もの（1人 だけ・好みの ちがい）: L656 の ミラ（レッスン本文の セリフに でて くる）、L646 の 時制・もりの せつめい、L647 turn4・5 の ききかた、L648 の "the door"・クイルはかせ、L650「proud」、
L653 turn4 の「Same words, but so different!」、L658 の しゅじんこうの ターン、L632 の「funny／おもしろい」、日本語の「かれ」、L635 turn6 の じゅんばん、L645 の 30びょうの ながれ。
