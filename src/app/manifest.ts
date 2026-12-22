import type { MetadataRoute } from "next";

/**
 * 改善ループ 25: ホーム画面に 追加した ときの 名まえ・絵・はじめの 画面。
 *  - まえは manifest が なく、追加した ときに ひらいて いた 画面（おうちの方の ページ・レッスンの とちゅう など）が 毎回 ひらいた → start_url は「/」（だれが あそぶ？ / マップ へ ふりわけ）
 *  - display は minimal-ui: Android は アプリの ように ひらき「もどる・読みこみなおし」が のこる（PDF からも もどれる）。
 *    iPhone の Safari が しらない 値 なので、iOS 25 までは いままでどおり Safari で ひらく 見こみ（ホーム画面の アプリでは マイクの 聞きとりが つかえない。src/lib/device/homeScreen.ts）
 * 合い言葉ゲートの 外（src/lib/siteGate.ts）。ひみつは 書かない。
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "えいごクエスト", // loop151: Android の インストールと ひらく ときの 画面（1・2年の 子も 見る）
    // loop150: ホーム画面の アイコンの 下の 名まえは かな（1・2年の 子が タップする。アプリの 中の /welcome・/who・/map も「えいごクエスト」）
    short_name: "えいごクエスト",
    description: "ハルたちと毎日30分のえいご大冒険",
    lang: "ja",
    start_url: "/",
    scope: "/",
    display: "minimal-ui",
    background_color: "#0e2020",
    theme_color: "#0e2020",
    icons: [
      { src: "/icons/app-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/app-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/app-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
