import type { NextConfig } from "next";

/** 学習レポートの PDF に埋め込む日本語フォント（src/lib/report/pdf.ts が実行時に読む）。サーバーレスの関数に同梱する */
const REPORT_FONT_FILES = ["./assets/fonts/**/*"];

/**
 * run10 Phase 4: クリックの ロボット（npm run check:e2e）用の ビルド。E2E=1 の ときだけ
 *  - テストの しかけ（正解を data-e2e-* に 出す。src/lib/e2e.ts）を 入れる。process.env.E2E は ビルドの ときに "1" / "0" に 置きかわる
 *  - 出力は .next-e2e（本番用の .next とは べつ。まちがえて 本番に 出さない）
 * 本番（Vercel）で E2E=1 なら ビルドを とめる。
 */
const E2E_BUILD = process.env.E2E === "1";
if (E2E_BUILD && (process.env.VERCEL || process.env.VERCEL_ENV)) throw new Error("E2E=1 は テスト用の ビルドです（本番では つかえません）");

const nextConfig: NextConfig = {
  distDir: E2E_BUILD ? ".next-e2e" : ".next",
  env: { E2E: E2E_BUILD ? "1" : "0" },
  // run19: E2E の ビルドは テスト用の DB（コンテナ）が うごいて いる なかで はしる。ページを つくる ワーカーが CPU の 数だけ
  // 立ちあがると Windows の メモリ（コミット）が たりなく なり、ワーカーが おちた（Zone Allocation failed・0xC0000409）→ 2 つに しぼる
  // 改善ループ 31: ふつうの ビルドも 手元（メモリ 8 GB の PC）では おなじ ように 2回 おちた → 手元は いつも 2 つ（Vercel は 既定の まま。できる ものは おなじ）
  // 改善ループ 32: コンパイル（サーバー・ブラウザ）が 1つの プロセスで 2 GB（Node の 既定の 上限）に とどいて おちた → 手元は コンパイルごとに
  // べつの プロセス（webpackBuildWorker）・上限は scripts/lib/buildCmd.ts で 4 GB
  ...(E2E_BUILD || !process.env.VERCEL ? { experimental: { cpus: 2, webpackMemoryOptimizations: true, webpackBuildWorker: true } } : {}),
  // マイク（発音判定）を使うため、Permissions-Policy で microphone を自ドメインに許可
  // run5 Phase 4（セキュリティの見直し）: ほかのサイトの枠（iframe）に入れさせない・ファイルの種類を ブラウザに推測させない・
  // 外のサイトへ URL の パスを送らない。メールのリンク（?token=）で開く画面は Referer を まったく送らない
  // （画面の HTML には トークンが入らないので Cache-Control は Next.js の既定のまま。トークンは画面がすぐ URL から消す）
  async headers() {
    const tokenPage = [
      { key: "Referrer-Policy", value: "no-referrer" },
      { key: "X-Robots-Tag", value: "noindex, nofollow" },
    ];
    return [
      {
        source: "/(.*)",
        headers: [
          // FINAL 8 セキュリティ: つかわない 機能（カメラ・位置・支払いの API）は ことわる。HTTPS を 2年 おぼえさせる（独自ドメインでも）。
          // ほかの タブ（window.opener）から さわらせない（決済・LINE は ページごと うつる ので 影響なし）
          { key: "Permissions-Policy", value: "microphone=(self), camera=(), geolocation=(), payment=()" },
          // includeSubDomains は つけない（独自ドメインの ほかの サブドメインに 影響させない）
          { key: "Strict-Transport-Security", value: "max-age=63072000" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      // run15 E: エマ先生の 声（public/tts。合い言葉の cookie で まもられる ので private）。音声は 中身が かわらない（ハッシュ名）
      { source: "/tts/audio/:file*", headers: [{ key: "Cache-Control", value: "private, max-age=31536000, immutable" }] },
      // FINAL 10: 一覧（約 60 KB）は レッスンの たびに 読む → 1日は 手もとの ものを すぐ つかい、うらで あたらしく する（よわい 電波で またない）
      { source: "/tts/manifest.json", headers: [{ key: "Cache-Control", value: "private, max-age=300, stale-while-revalidate=86400" }] },
      { source: "/tts/index.bin", headers: [{ key: "Cache-Control", value: "private, max-age=300, stale-while-revalidate=86400" }] },
      { source: "/tts/index.txt", headers: [{ key: "Cache-Control", value: "private, max-age=300, stale-while-revalidate=86400" }] },
      // run16 A: 1か月ワークブック（public/workbooks。合い言葉の cookie で まもられる ので private）。作りなおすと 中身が かわる ので 1日
      {
        source: "/workbooks/:file*",
        headers: [
          { key: "Cache-Control", value: "private, max-age=86400" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
      { source: "/reset-password", headers: tokenPage },
      { source: "/verify-email", headers: tokenPage },
    ];
  },
  // run16 A: 学習レポートは ダウンロードの リンクを ひらいた ときに 作る（/d/<token>/report）。
  // line-monthly の 2 つは dry-run の outbox（手元）で 作る ことが ある ので のこす
  // run19 デプロイ: public/ の 音声・絵は しずかな ファイルとして くばる ので サーバーレスの 関数には 入れない。
  // 入れて いた とき 関数 1 つが 178 MB（tts 72 MB）に なり、Vercel が 関数を 細かく わけて Hobby の 上限（12）を こえた。
  // ワールドの JSON は webpack の チャンクに 入って いる（サーバーは ファイルを 読まない）。
  // ワークブック（public/workbooks）は 毎月の LINE（monthlyDeliveryService）が 読む ので のこす
  outputFileTracingExcludes: {
    // キーは ルートの パスの glob（"*" は「/」を こえない ので "/**"）
    "/**": ["public/tts/**", "tts-packs/**", "public/art/**", "content/curriculum/worlds/**"],
  },
  outputFileTracingIncludes: {
    "/d/[token]/[file]": REPORT_FONT_FILES,
    "/api/parent/line-monthly": REPORT_FONT_FILES,
    "/api/cron/line-monthly": REPORT_FONT_FILES,
  },
  // run7 Phase 2: カリキュラム全体（全ワールドの JSON）を ブラウザに 送らない。
  // ブラウザの ビルドでだけ src/lib/curriculum/bundledWorlds.ts を 空の bundledWorlds.browser.ts に 差しかえる
  // （ブラウザは ensureLessonsLoaded で 必要な ワールドだけ あとから 読む）。サーバーは そのまま 全部 読む。
  // run8: ワールド13〜40 の フォニックス問題（bundledPhonics.ts）も おなじように 空の bundledPhonics.browser.ts に 差しかえる
  // （ブラウザは ensurePhonicsLoaded で その回の ワールドまで あとから 読む）
  webpack(config, { dev, isServer, webpack }) {
    // 改善ループ 32: 手元の ビルドは webpack の キャッシュ（メモリに ぜんぶ のこす・ディスク 1.3 GB）を つかわず、いちどに よむ ファイルも へらす。
    // メモリ 8 GB の PC で コンパイルが 0xC0000409 で おちて いた（キャッシュが あっても 5分 かかり、はやく ならない）。できる ものは おなじ・Vercel は そのまま
    if (!dev && !process.env.VERCEL) {
      config.cache = false;
      config.parallelism = 16;
    }
    if (!isServer) {
      config.plugins.push(new webpack.NormalModuleReplacementPlugin(/[\\/](bundledWorlds|bundledPhonics)$/, (resource: { request: string }) => {
        resource.request = resource.request.replace(/(bundledWorlds|bundledPhonics)$/, "$1.browser");
      }));
    }
    return config;
  },
};

export default nextConfig;
