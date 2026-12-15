/**
 * run16 B: おためしの ご家庭むけ「ご利用ガイド」（/guide）。
 *  - 合い言葉を 入れる 前に 読める よう、サイトの 合い言葉ゲートの 外に おく（src/lib/siteGate.ts の isGateExempt）。
 *    ゲートの 外では /_next の CSS・JS も 読めないので、合い言葉の 画面と おなじく 外の ファイルなしの 1 枚の HTML に する（JS なし）。
 *  - 合い言葉・URL・運営者の 名前などは 書かない（だれが 読んでも こまらない 中身だけ）。
 *  - スマホ 先に（1 列・大きな 文字・タップしやすい 目次）。ていねいな 日本語。
 *  - 個人情報: 集める ものは 最小限・音声（録音）は 保存しない ことを ここと docs/legal/privacy.md に 書く。
 */

export interface GuideSection {
  id: string;
  icon: string;
  title: string;
  /** HTML の 断片（ここで 書いた 固定の 文だけ。外からの 値は 入れない） */
  body: string;
}

/** レッスンの ながれ（src/lib/services/stepReachService.ts の STEP_KINDS の 順。レッスンに よって 一部 ちがう） */
export const GUIDE_LESSON_STEPS: { icon: string; title: string; text: string }[] = [
  { icon: "🧑‍🏫", title: "先生の授業", text: "キャラクターの先生が、きょうの英語を短く教えます。" },
  { icon: "🃏", title: "単語カード", text: "カードをタップすると、英語の音が流れて、うらに意味が出ます。" },
  { icon: "🙌", title: "体を動かす", text: "聞こえた英語に合わせて、体を動かしたり、絵をえらんだりします。" },
  { icon: "🔤", title: "フォニックス", text: "文字と音の関係を、音を聞きながら練習します。" },
  { icon: "🏫", title: "学校の表現", text: "教室でよく使う英語の言い方にふれます。" },
  { icon: "📖", title: "きいて よもう（5・6年）", text: "5年生（Lesson 801）からは、その日の場面の会話を短い文章として聞いたり読んだりして、3つの質問に答えます。" },
  { icon: "🎤", title: "発音（いってみよう）", text: "マイクに向かって英語を言います。マイクを使わないときは「いえたよ！」をおして進めます。" },
  { icon: "✅", title: "確認クイズ", text: "きょう習ったことを、クイズでたしかめます。" },
  { icon: "⚡", title: "スピードリスニング", text: "少し速い英語を聞いて、答えをえらびます。" },
  { icon: "💬", title: "会話", text: "さいごに、キャラクターと短い英語の会話をします。" },
];

const steps = GUIDE_LESSON_STEPS.map((s) => `<li><span class="ico" aria-hidden="true">${s.icon}</span><div><b>${s.title}</b><br>${s.text}</div></li>`).join("");

export const GUIDE_SECTIONS: GuideSection[] = [
  {
    id: "open",
    icon: "📱",
    title: "サイトを開く",
    body: `
<ol class="num">
<li>運営者からお送りした <b>アドレス（URL）</b> をタップします。</li>
<li>iPhone・iPad は <b>Safari</b>、Android は <b>Chrome</b> で開くことをおすすめします。</li>
<li>LINE などのアプリの中で開いた場合は、画面の右上・右下のメニューから <b>「ブラウザで開く」</b>（「Safariで開く」「デフォルトのブラウザで開く」など）をえらんでください。アプリの中の画面では、マイクや音がうまく使えないことがあります。</li>
</ol>
<p class="note">パソコン（Chrome・Edge・Safari）でもお使いいただけます。</p>`,
  },
  {
    id: "password",
    icon: "🔑",
    title: "合い言葉を入れる",
    body: `
<p>いまは、ご招待したご家庭だけにお使いいただく <b>試験公開</b> です。はじめて開くと「試験公開中です」という画面が出ます。</p>
<ol class="num">
<li>運営者からお知らせした <b>合い言葉</b> を入力します。</li>
<li>「入る」をおすと、英語クエストの画面が開きます。</li>
</ol>
<ul>
<li>一度入れると、同じ端末・同じブラウザでは入力しなくてもお使いいただけます（<b>30日以上</b> 開かなかったときは、もう一度入力します）。</li>
<li>別のブラウザ・別の端末で開いたときや、ブラウザの履歴（Cookie）を消したときは、もう一度入力してください。</li>
<li>合い言葉は、ご家庭の外の方には教えないでください。</li>
</ul>`,
  },
  {
    id: "start",
    icon: "👪",
    title: "はじめての登録",
    body: `
<ol class="num">
<li>スタート画面の <b>「おうちの方：とうろく」</b> から、保護者の方がメールアドレスとパスワードで登録します（「LINEで ログイン・とうろく」のボタンが出ているときは LINE でも登録できます）。<b>パスワードは忘れないように控えて</b> おいてください。</li>
<li>「おうちの方」のページに入るための <b>暗証番号（4けた）</b> を決めます。お子さまには教えないでください。</li>
<li>お子さまを <b>ニックネーム</b> で登録します（本名は使わないでください。6人まで登録できます）。</li>
</ol>
<p class="note">登録せずに「おためしで あそぶ」から始めることもできます。その場合、記録はその端末だけに残ります。</p>`,
  },
  {
    id: "home",
    icon: "🏠",
    title: "ホーム画面に追加する",
    body: `
<p>ホーム画面にアイコンを置くと、アプリのように1回のタップで開けます。</p>
<h3>iPhone・iPad（Safari）</h3>
<ol class="num">
<li>画面の下（iPad は上）にある <b>共有ボタン</b>（四角から矢印が出ているマーク）をタップします。見つからないときは、画面の下の <b>「…」</b> をおすと出てきます。</li>
<li>メニューを上にずらして <b>「ホーム画面に追加」</b> をタップします。</li>
<li>「追加」をおす前に、<b>「Webアプリとして開く」</b> というスイッチが出ていたら <b>オフ</b> にします（iOS 26 以降。出ていなければそのままでかまいません）。</li>
<li>右上の <b>「追加」</b> をタップします。</li>
</ol>
<p class="warn">スイッチがオンのまま追加すると、iPhone・iPad のしくみにより、発音の練習で <b>マイクが使えない</b> ことがあります。また、Safari とは別のアプリとして扱われるため、合い言葉とログインをもう一度たずねられます。そのときは、アイコンを長おしして削除し、スイッチをオフにして追加し直してください。学習の記録はアカウントに残っているので消えません（登録せずに「おためし」で使っている場合は、Safari で開くと続きができます）。</p>
<h3>Android（Chrome）</h3>
<ol class="num">
<li>右上の <b>︙（メニュー）</b> をタップします。</li>
<li><b>「ホーム画面に追加」</b>（または「アプリをインストール」）をタップします。</li>
<li><b>「追加」</b>（または「インストール」）をタップします。</li>
</ol>
<p class="note">どの画面から追加しても、アイコンをタップするとはじめの画面が開きます。ホーム画面から開いたときに合い言葉をたずねられたら、もう一度入力してください。</p>`,
  },
  {
    id: "mic",
    icon: "🎤",
    title: "マイクを許可する",
    body: `
<p>「いってみよう」では、お子さまが英語を声に出して言う練習をします。はじめてのときに <b>「マイクの使用を許可しますか？」</b> とたずねられたら <b>「許可」</b> をおしてください。</p>
<h3>まちがえて「許可しない」をおしたとき</h3>
<ul>
<li><b>iPhone・iPad（Safari）</b>: アドレスの左の <b>「ぁあ」</b>（または「大小」）→ <b>「Webサイトの設定」</b> → <b>「マイク」</b> を「許可」にします。または「設定」アプリ → 「アプリ」→「Safari」→「マイク」でも変えられます。</li>
<li><b>Android（Chrome）</b>: アドレスの左のマーク → <b>「権限」</b>（または「サイトの設定」）→ <b>「マイク」</b> を「許可」にします。</li>
</ul>
<p class="note">マイクを使わなくても学習できます。そのときは「いえたよ！」をおして進めます。<b>声（録音）は保存しません。</b>くわしくは「個人情報と音声について」をごらんください。</p>`,
  },
  {
    id: "sound",
    icon: "🔊",
    title: "消音モードをオフにする",
    body: `
<p>英語の音が聞こえないと、学習が進めにくくなります。はじめる前に、次をたしかめてください。</p>
<ul>
<li><b>iPhone</b>: 本体の左側の <b>消音スイッチ</b>（オレンジ色が見えていると消音）を戻します。スイッチのかわりに <b>アクションボタン</b> がある機種は、ボタンを長おしして消音を解除するか、コントロールセンターで消音をオフにします。</li>
<li><b>iPad・Android</b>: マナーモード・消音を解除し、音量ボタンで音を大きくします。</li>
<li>Bluetooth のイヤホン・スピーカーがつながっていると、そちらから音が出ます。</li>
<li>音が出ないときは、ページを開き直す（読みこみ直す）と直ることがあります。</li>
</ul>`,
  },
  {
    id: "lesson",
    icon: "🗺️",
    title: "レッスンの進め方",
    body: `
<ol class="num">
<li>画面の下の <b>「ぼうけん」</b> をおすと、レッスンの地図が出ます。</li>
<li>次に進むレッスンをおすと、レッスンが始まります。</li>
<li>1回のレッスンは、だいたい次の順番で進みます（レッスンによって一部ちがいます）。</li>
</ol>
<ul class="steps">${steps}</ul>
<p>さいごまで進むとレッスンクリアです。コインなどのごほうびがもらえ、次のレッスンが開きます。</p>
<p class="note">1日に進めるレッスンの数は、「おうちの方」のページで決められます。お子さまのそばで、音が聞こえるか・マイクが使えるかを、はじめに一緒にたしかめていただけると安心です。</p>`,
  },
  {
    id: "feedback",
    icon: "✉️",
    title: "ご意見の送り方",
    body: `
<p>使い心地や、お子さまのようすなど、気づいたことを気軽にお聞かせください。いただいたご意見は、改善に役立てます。</p>
<ul>
<li><b>「おうちの方」のページから</b>: 画面の上の「おうちの方」→ 暗証番号 → ページの下のほうの <b>「ご意見」</b>。</li>
<li><b>レッスンのおわりから</b>: レッスンクリアの画面のいちばん下の <b>「✉️ おうちの方へ：ご意見・ご感想をお聞かせください」</b>。</li>
</ul>
<p>文章（1,000文字まで）と、5段階の満足度（★・入れなくてもかまいません）を送れます。どの画面から送ったか・レッスンの番号・端末の種類（スマホ・タブレット・パソコン）は自動でそえられます。</p>
<p class="warn">お名前・住所・電話番号など、個人を特定できることは書かないでください。お返事はできませんので、ご了承ください。</p>`,
  },
  {
    id: "privacy",
    icon: "🛡️",
    title: "個人情報と音声について",
    body: `
<ul>
<li>集める情報は、学習に必要な <b>最小限</b> にしています。お子さまの本名・住所・電話番号・学校名はお聞きしません（ニックネームで登録します）。</li>
<li><b>声（録音）は保存しません。</b>声を運営者のサーバーに送ることもありません。発音の確認は、お使いのブラウザ・端末の音声認識の機能を使い、文字になった結果だけで判定します（判定のために、文字になった答えを学習の記録として残します）。</li>
<li>ブラウザによっては、音声認識のために、声がブラウザの提供事業者のサーバーで処理されることがあります。気になる場合はマイクを許可せず、「いえたよ！」で進めてください。</li>
<li>学習の記録（どのレッスン・どのステップまで進んだか、正解・不正解など）は、学習の様子をお伝えすることと、つまずきやすいところを直すために使います。運営者が見る集計では、お子さまはニックネームと記号だけで表示します。</li>
<li>広告や、利用者を追跡する分析ツールは使っていません。</li>
<li>退会すると、保護者とお子さまのアカウントと学習の記録はすぐに削除されます（「おうちの方」のページから行えます）。</li>
</ul>
<p class="note">くわしくは <a href="/privacy">プライバシーポリシー</a>（合い言葉を入れたあとに開けます）をごらんください。</p>`,
  },
  {
    id: "trouble",
    icon: "🆘",
    title: "こまったときは",
    body: `
<dl>
<dt>音が出ない</dt><dd>消音モード・音量・Bluetooth をたしかめて、ページを読みこみ直してください。</dd>
<dt>マイクが反応しない</dt><dd>「マイクを許可する」の手順で許可を確認してください。LINE などのアプリの中や、iPhone・iPad のホーム画面のアイコンから開いたときは使えないことがあります（<a href="#home">ホーム画面に追加する</a>）。マイクなしでも「いえたよ！」で進めます。</dd>
<dt>合い言葉の画面がまた出る</dt><dd>30日以上開かなかった・別のブラウザで開いた・ホーム画面のアイコンからはじめて開いた・履歴を消した、などのときに出ます。もう一度入力してください。</dd>
<dt>画面が止まった・おかしい</dt><dd>ページを読みこみ直すか、ブラウザを閉じて開き直してください。それでも直らないときは「ご意見」からお知らせください。</dd>
<dt>暗証番号を忘れた</dt><dd>暗証番号の画面の「暗証番号を忘れた」から、もう一度決め直せます。</dd>
</dl>`,
  },
];

const CSS = `
*{box-sizing:border-box}
body{margin:0;font-family:system-ui,-apple-system,"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans JP",sans-serif;background:#f4f7fb;color:#1f2937;font-size:17px;line-height:1.8;-webkit-text-size-adjust:100%;word-break:auto-phrase}
header{background:linear-gradient(135deg,#2563eb,#7c3aed);color:#fff;padding:28px 18px 22px}
header h1{margin:0 0 6px;font-size:1.45rem;line-height:1.4}
header p{margin:0;font-size:.95rem;opacity:.95}
main{max-width:640px;margin:0 auto;padding:16px 14px 40px}
nav.toc{background:#fff;border-radius:16px;box-shadow:0 2px 10px rgba(0,0,0,.06);padding:14px 16px;margin-bottom:16px}
nav.toc h2{font-size:1rem;margin:0 0 8px}
nav.toc ol{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:8px}
nav.toc a{display:flex;align-items:center;gap:6px;min-height:44px;padding:6px 10px;border-radius:10px;background:#eef2ff;color:#1e3a8a;text-decoration:none;font-weight:700;font-size:.92rem;line-height:1.3}
section{background:#fff;border-radius:16px;box-shadow:0 2px 10px rgba(0,0,0,.06);padding:18px 16px;margin-bottom:16px;scroll-margin-top:12px}
section h2{margin:0 0 10px;font-size:1.2rem;display:flex;align-items:center;gap:8px}
section h3{margin:14px 0 4px;font-size:1rem;color:#1e3a8a}
p{margin:8px 0}
ol,ul{margin:8px 0;padding-left:1.4em}
li{margin:6px 0}
ol.num li::marker{font-weight:800;color:#2563eb}
ul.steps{list-style:none;padding:0}
ul.steps li{display:flex;gap:10px;align-items:flex-start;padding:8px 10px;border-radius:12px;background:#f8fafc;line-height:1.6}
ul.steps .ico{font-size:1.5rem;line-height:1.2}
.note{background:#f0f9ff;border-left:4px solid #38bdf8;padding:8px 12px;border-radius:8px;font-size:.95rem}
.warn{background:#fff7ed;border-left:4px solid #fb923c;padding:8px 12px;border-radius:8px;font-size:.95rem;font-weight:600}
dt{font-weight:800;margin-top:10px}
dd{margin:2px 0 0 0}
a{color:#2563eb}
.cta{display:block;text-align:center;margin:20px 0 6px;padding:14px;border-radius:14px;background:#2563eb;color:#fff;font-weight:800;text-decoration:none;font-size:1.05rem}
.top{display:block;text-align:right;font-size:.85rem;margin-top:8px}
footer{text-align:center;font-size:.8rem;color:#64748b;padding:0 14px 28px}
@media (min-width:700px){body{font-size:16px}nav.toc ol{grid-template-columns:repeat(3,1fr)}}
`;

export function guidePageHtml(): string {
  const toc = GUIDE_SECTIONS.map((s, i) => `<li><a href="#${s.id}"><span aria-hidden="true">${s.icon}</span>${i + 1}. ${s.title}</a></li>`).join("");
  const sections = GUIDE_SECTIONS.map(
    (s, i) => `<section id="${s.id}" aria-labelledby="${s.id}-h"><h2 id="${s.id}-h"><span aria-hidden="true">${s.icon}</span>${i + 1}. ${s.title}</h2>${s.body}<a class="top" href="#toc">▲ 目次へ</a></section>`,
  ).join("\n");
  return `<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#2563eb">
<title>ご利用ガイド | 英語クエスト</title>
<style>${CSS}</style>
</head>
<body>
<header>
<h1>英語クエスト ご利用ガイド</h1>
<p>おためしにご協力いただき、ありがとうございます。はじめる前に、このページをひととおりごらんください。スマートフォンでの使い方を中心にご案内します。</p>
</header>
<main>
<nav class="toc" id="toc" aria-label="目次"><h2>目次</h2><ol>${toc}</ol></nav>
${sections}
<a class="cta" href="/">英語クエストをはじめる</a>
</main>
<footer>英語クエスト（試験公開中）</footer>
</body>
</html>`;
}

export const GUIDE_PAGE_HEADERS = {
  "content-type": "text/html; charset=utf-8",
  "cache-control": "public, max-age=300",
  "x-robots-tag": "noindex, nofollow",
  "referrer-policy": "same-origin",
  "x-content-type-options": "nosniff",
  "content-security-policy": "default-src 'none'; style-src 'unsafe-inline'; img-src 'self' data:; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
} as const;
