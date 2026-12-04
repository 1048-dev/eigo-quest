# ワールド7（L181〜210）ロールプレイ台本 — 3人レビューの きろく（run20）

方法: docs/run9/BRIEF.md の 3人レビュー（A: アメリカの 小学校の 先生／B: 子どもの ESL 専門家／C: 声優）を それぞれ べつに おこない、
**2人 いじょうが 指摘した ところ** と **客観的な まちがい（なりたたない やりとり・訳の ずれ・TTS が へんに よむ・lint の error）** だけを なおした。
台本の 元: `scripts/roleplay/world-07.ts` → `npm run roleplay:merge -- 7` で world-07.json に 入れる。
ターン数: L181〜200（小1）は ぜんぶ 4ターン（20 レッスン）、L201〜210（小2）は ぜんぶ 5ターン（10 レッスン）。
チェック: `npx tsx scripts/roleplay-check.ts 7` → 問題 0（レビューの まえも あとも）。

| L | 場所 | before → after | 指摘 | 理由 |
|---|---|---|---|---|
| 189 | turn3 相手 | "What cake do you want?" → "What kind of cake do you want?" | A,B | What cake は ふしぜん |
| 192 | turn3 相手 | "I have P.E. on Tuesday. Do you have P.E. on Tuesday?" → "I have P.E. on Tuesday. Do you?" | A,B | おなじ ことばの くりかえしで ながい |
| 196 | turn3 反応1 訳 | でも うけるよ！ → でも ぷかぷか うかぶ ことは できるよ！ | B(訳・客観) | 「うける」は「おもしろい」と まちがえる |
| 198 | turn4 相手 | "Can she sing, too?" → "Back to your photo! Can she sing?" | A,C | まえの ターンの キコの ことか、子どもの しゃしんの 人か わからない |
| 199 | turn2 反応2 | "I think so, too!" → "Yes! So pretty!" | 客観(lint) | フレーズブック: I think so, too は ステージ2 から |
| 201 | turn1 相手 | "Look at that man. He has a big red truck." → "Look at that man with the red truck." | B,C | 4文で ながい |
| 202 | turn5 候補1 訳 | うたが じょうずに うたえるよ → じょうずに うたえるよ | B,C | 日本語の かさなり |
| 208 | turn1 相手 | "Quiz time! Ask me first!" → "Quiz time! Look at my picture. Ask me!" | A,B | なにを みて「Who is this?」と きくのか わからない |
| 182・185 | 反応（つづり） | "R, I, K, O!" → "R-I-K-O!" | 客観(lint) | 書きかたの ゆれ warn。元の データ（H-A-R-U）に そろえた |
| 197・198・200 | 〇〇 への 反応 | "Wow, cool!" → "Wow! Cool!" | 客観(lint) | 書きかたの ゆれ warn（L27・L143 の Wow. Cool に そろえる） |
| 189・190・203・205・209 | 相手の 反応・おわり | Let's ～ を へらした（例: "Let's put a star on it!" → "I'll put a star on it!"、"Let's draw it!" → "Draw it here!"） | 客観(lint info) | 1レッスンの Let's が 5〜7 こ |

## チェックに あわせた 書きかた（きめた こと）
- L193 の 目標「Yes, I do. / No, I don't.」は チェックでは ひとつづきの 文と して しらべられる ので、
  しつもんを 2つ つづけて（"Do you have math on Monday? Do you have art on Monday?"）、こたえ "Yes, I do. No, I don't." に した。
- 「Who is he?」の あとは チェックが He's/She's/This is の こたえ しか みとめない ので、目標の "He is a ～." を いわせる ところは
  相手の しつもんを "What's his job?" / "What's her job?" に した（"Who is he?" は 子どもが きく ターンで つかう）。
- 相手は じぶんの なまえを "My name is Haru." と いわない（3人称の チェック）。L209 の 反応は "I'm Haru!"、つづりは "R-I-K-O!" だけ。
- 〇〇 が 2つ ある ターン（"Hello! My name is 〇〇." / "My name is 〇〇."）は、〇〇 の まえが ながい ほうを さきに おいた。
- L200（200 レッスン め）・L210（ワールドの おわり）は「Congratulations」「Let's go to World 8!」を 入れず、その 場の かいわ だけに した。

## なおさなかった もの（1人 だけの 指摘・スタイル）
- L207「Math! You're smart!」（A: のうりょくより どりょくを ほめたい）、L204「His car goes woo, woo!」（C: よみかたが すこし へん）、
  L208 turn4 の どうぶつに「Who is this?」（A: What is it? の ほうが ふつう。でも クイズの ことばと して のこした）、
  L205 turn5 の 反応「Me too! Ha ha!」（B: じゅういの やくの ハルが「Me too」）は 1人 だけの 指摘なので そのまま。
- lint の のこり（world-07 の 新しい セリフ）: 書きかたの ゆれ warn 2つ（"Riko" と "R-I-K-O"、L186 の 月の うたと チャンツの 「,」）は
  つづりを いう こと・べつの ばしょの チャンツが 相手なので のこした。Let's の info（4〜5こ）は 先生の セリフも ふくむ ので のこした。
