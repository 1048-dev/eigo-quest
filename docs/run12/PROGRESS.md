# Run 12 progress

## 決定 1・3: アメリカ英語だけに する（L1011〜1018 を 書きなおし）

### きめた こと
- **イギリスと アメリカの くらべっこ を ぜんぶ けした。** L1011〜1014 の フォニックス「uk-us」（underground・queue・bill・biscuit・lift・holiday・colour・centre・theatre・favourite など）と、L1015〜1020 の ふりかえりに 入って いた イギリスの ことば・つづりを とりのぞいた。
- **かわりの テーマは「アメリカ英語の やわらかい t」（rule: `flap-t`）。** 母音に はさまれた t が すばやい d の ような 音に なる（water → ワーダー、city → シディ）。
  - さいしょは「よまない 文字」に しようと したが、W14（L401〜）・W19（L551〜）・W27（L786〜）で もう 3回 ならって いて、ことばも かぶる（hour・half・climb・salmon）ので やめた。
  - やわらかい t は これまで どの ワールドでも ならって いない。アメリカ英語らしさが いちばん はっきり でる 音なので えらんだ（くらべずに アメリカの 音だけを おしえる）。
- **レッスン番号・ステージ（4）・レベル（B1）・ワールドの おはなし（ブライトウォーターの まち）・会話・まとめ・先生の 台本（21 または 20 セグメント）・ふりかえりの 形は そのまま。**

### かえた レッスン
| レッスン | タイトル | かえた ところ | フォニックスの ことば |
|---|---|---|---|
| L1011 | Exploring the City | フォニックス・台本の フォニックス部分・クイズ・まとめ | city・water・photo・beautiful |
| L1012 | At the Restaurant | 同上（クイズの こたえの「イギリスでは bill」も けした）・「つぎは イギリスと アメリカの 旅行者」→「つぎは ホテルの エレベーター」 | butter・tomato・potato・bottle |
| L1013 | **Lift or Elevator? → Which Floor?（なんがい ですか？）** | **ぜんぶ あたらしく**：ホテルの エレベーターで ブラウンさん・グリーンさんと いっしょに なる。core「Which floor are you going to?」、「The fifth floor, please. ― Sure. I'll press it for you.」「Could you hold the door, please? ― Of course. After you.」。会話 7行・AI タスク・台本（ホテルの 案内板を よむ）・単語（traveler・lobby・stairs・teapot）・先生の 授業 21 セグメントを 書いた。TPR（ボタン・あくしゅ・てを ふる・うえを ゆびさす）は あうので そのまま | elevator・waiting・getting・better |
| L1014 | Museum Tickets | 「まえの かいは In the UK, people say lift.」→「Which floor are you going to?」・フォニックス・クイズ（thirty と thirteen） | theater・thirty・little・pretty |
| L1015〜1020 | ふりかえり | 5つめの きまりの ことばを いれかえ（tipJa・testPoints・台本・先生の フォニックス 2 セグメント・まとめ） | lift・colour → water・little／holiday → computer／theatre → theater／favourite → beautiful／elevator（「イギリスは lift」を けして やわらかい t で ふりかえり）／vacation → city |

- フォニックスの 問題（`src/lib/curriculum/w34Phonics.ts`・`phonicsQ/w34.ts`）: イギリス・アメリカの 表（UKUS）を けして、やわらかい t の 表（FLAP_T・17語）を 追加。問いは「アメリカ英語の やわらかい t。きこえる 音に ちかいのは どれ？」（water（みず）→ ワーダー / ウォーター / ワッター）、音は その ことば（Water.）。-ize の せつめいに あった「イギリスでは apologise」も けした。
- 英語チェックの「その ユニットだけ ゆるす」リスト（`scripts/english-words.txt` の L1014〜1018 colour・centre・theatre・favourite）を けした。これで もし もどっても lint が error に する。
- `content/curriculum/titles.json` を `npm run curriculum:index` で 作りなおし。`docs/curriculum-6year.md`（B5 と L1013 の 行）・`docs/english-style-guide.md`（UK と US の くらべっこ レッスンは 作らない、を 追加）・`docs/phrasebook.md`（`npm run phrasebook:doc`、つかった 回数だけ かわった）を 更新。
- 学習項目 ID が かわった もの: **26 けして 26 追加**（L1011〜1014 の フォニックス 16・L1013 の 表現 3 と 単語 2・L1015〜1020 の ふりかえり 6 ＝ L1015 は 2）。L1013-P-elevator・L1019-P-elevator は そのまま。かわった 項目だけ こどもの 記録が あたらしく なります。

### テスト
- **けした**: `tests/spelling-unify.test.ts` の「run11 決定 4: L1011〜1018 の UK と US の くらべっこ は そのまま」。
- **追加**: `tests/american-only.test.ts`（5 テスト）。content/ の JSON の 文字列 ぜんぶと src/lib/curriculum の 表を しらべ、
  - イギリスの つづり（英語チェックの UK_SPELLINGS ＋ colour・favourite などの -our）
  - イギリスの ことば（英語チェックの UK_WORDS の warn。queue・rubbish・biscuit・pavement・on holiday・timetable …）
  - くらべっこ（In the UK・British・UK and US・イギリス英語・イギリスでは …）
  が 1つでも あれば 失敗する。ルールの リスト そのもの（scripts/）は しらべない。犬の なまえ **Biscuit**（W35・W38）は なまえ なので ゆるす。src の 表では football（アメリカでも つかう）の ような ことばえらびは しらべず、つづりと くらべっこ だけ。
- 書きかえ: `tests/curriculum.test.ts`（W34 の タイトル・rule `flap-t`・計画の ことば・L1013 の core）、`tests/phonics-w34.test.ts`（やわらかい t の 表と 問題）。

### 確認（さいご）
| 確認 | けっか |
|---|---|
| tsc | error 0 |
| vitest | **2,749 / 2,749 passed**（91 ファイル。2,745 → 2,749） |
| next build | OK |
| check:data | レッスン 1,200・問題 455,781・**問題の ある データ 0** |
| english:lint | **error 0**（warn 462 → 424。uk-word の warn が へった） |

### 決定 3（ほかは かえない）
- 決定 2（W25 L22 の 絵文字）は 今回の 指示に ふくまれて いないので **さわって いない**。
- W24 L713「Underground Station」（Take the underground line …「ちかてつ」の 説明。Some people call it the subway.）・W05 の「イギリスの トースト」「London」（国・まちの なまえ）は イギリス英語を おしえて いないので そのまま。
- `exports/teacher/summary.csv` は もともと 古く（run9〜11 の 変更も 入って いない）、作りなおすと 関係ない 800 行が かわるので そのまま（L1013 の 行は まだ「Lift or Elevator?」）。業者に わたす まえに `npm run teacher:export -- --summary-only` で 作りなおして ください。
- 教材が かわったので **ワークブック PDF の 作りなおしが 必要**: `npm run worksheets` → `npm run worksheets:upload`。

## 決定 2: W25 L22（L743「It Can't Be Haru」）の 絵文字

- W25 の 22 ばんめ（0 から かぞえた ばんごう。1 から かぞえると 23 ばんめ）は L743「It Can't Be Haru」。単語「can't be」と TPR「Shake your head. No, no, no!」が どちらも 🙅 だった。
- 「Shake your head」は 教材 ぜんたいで 23 か所 🙅 に そろって いるので **TPR は 🙅 の まま**。単語「can't be」（〜の はずが ない）を **🚫**（ありえない・ぜったい ちがう）に かえた。
- おなじ レッスンの Words スライド（can't be）と Welcome スライド（タイトル「It Can't Be Haru」）も 🙅 → 🚫 に して、can't be の 絵を そろえた。TPR スライド（Let's move!）は 🙅 の まま。
- 🚫 は バツ印の きまり（run11 決定 2: ❌ などは アプリの「まちがい」表示 専用）の リストに 入って いない ことを 確認。world-25 の なかで ほかに 🚫 は つかって いない。
- 単語と TPR が おなじ 絵の レッスンは ほかにも たくさん ある（pencil と「Pick up the pencil」など、わざと そろえた もの）ので、ぜんたいの きまりには せず、`tests/emoji-marks.test.ts` に L743 だけを まもる テストを 1 つ 追加した（can't be は 🚫・Shake your head は 🙅・単語の 絵に 🙅 が ない）。
- 学習項目 ID は かわらない（絵文字だけの 変更）。`docs/run10/report/data.md` は check:data で 作りなおされた もの。

### 確認
| 確認 | けっか |
|---|---|
| tsc | error 0 |
| vitest | **2,750 / 2,750 passed**（91 ファイル。2,749 → 2,750） |
| next build | OK |
| check:data | レッスン 1,200・問題 455,781・**問題の ある データ 0** |

- 教材の 絵が かわったので、ワークブック PDF を つくりなおす ときは `npm run worksheets` → `npm run worksheets:upload`。

## さいごの 確認: npm run check:all（ぜんぶ・E2E こみ）（2026-11-29）

- コミット 53f04ca（決定 1〜2 の あと）で `npm run check:all` を 1 回 通した。けっか: **11 PASS / 0 FAIL / 0 SKIP**・ぜんぶで **46 分 11 秒**・終了コード 0。
- 失敗が なかったので **コードの 変更は なし**（回帰テストの 追加も なし）。かわったのは check:all が 上書きする `docs/run10/report/` の レポートだけ。

| # | 確認 | けっか |
|---|---|---|
| 1 | english:lint（ぜんぶ） | 161,857 文字列 / 1,635 単位・error 0・warn 424・info 270 |
| 2 | tsc | error 0 |
| 3 | vitest | 2,750 / 2,750 passed（91 ファイル） |
| 4 | next build | 81 ルート |
| 5 | データの 確認（Phase 2） | レッスン 1,200・テスト 2,719・問題 455,781・おはなし 100・力だめし 5・問題の ある データ 0 |
| 6 | 画面の 描画（Phase 3） | 描画 333,550・問題 0 |
| 7 | DB 停止の スモーク | 125 OK / 0 NG |
| 8 | E2E（本物の DB・ポート 5544） | worlds 40/40・checks 341 OK / 0 NG |
| 9 | アクセシビリティ（axe） | 26 ページ・critical/serious 0・moderate/minor 0 |
| 10 | 内部リンク | 4,125 URL（画面 27）・リンク切れ 0・crawl error 0 |
| 11 | JS の 大きさ | /map 195 kB・/lesson 200 kB（予算 230 kB） |

- check:all の なかで tsc・vitest・next build も 通って いる（コードは 53f04ca から かわって いない）。レポートは `docs/run10/report/latest.md`。

## 朝の まとめ（2026-11-29）

- `docs/run12/MORNING.md` を 追加した（オーナー向け・みじかく）。中身: かわった こと（L1011〜1018 の 8 レッスンの タイトルと かえた ところ・タイトルが かわったのは L1013「Which Floor?」だけ・W25 L22 の 🚫）、さいごの check:all の 表（11 PASS / 0 FAIL / 0 SKIP・46 分 11 秒）、のこって いる こと（ワークブック PDF・teacher summary.csv の 作りなおし など）。
- コードの 変更は なし。

| 確認 | けっか |
|---|---|
| tsc | error 0 |
| vitest | 2,750 / 2,750 passed（91 ファイル） |
| next build | OK |
