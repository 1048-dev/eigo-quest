import type { Metadata, Viewport } from "next";
import { M_PLUS_Rounded_1c } from "next/font/google";
import "./globals.css";
import { BottomNav } from "@/components/game/BottomNav";
import { FieldBackdrop } from "@/components/scene/FieldBackdrop";
import { CharacterParade } from "@/components/scene/CharacterParade";
import { ArtDefs } from "@/components/art/ArtDefs";
import { AccountBar } from "@/components/account/AccountBar";
import { LegalFooter } from "@/components/legal/LegalLinks";
import { KanaModeProvider } from "@/lib/kana/KanaMode";
import { PageBody } from "@/components/layout/PageBody";
import { ErrorReporter } from "@/components/common/ErrorReporter";
import { TtsPreload } from "@/components/common/TtsPreload";
import { InAppBrowserNote } from "@/components/common/InAppBrowserNote";
import { OfflineHome } from "@/components/common/OfflineHome";
import { HomeScreenMicNote } from "@/components/common/HomeScreenMicNote";

/**
 * FINAL 10: 丸ゴシックは 自分の サイトから くばる（next/font が ビルドの ときに 取りこむ）。
 * 前は Google Fonts の CSS を <head> で よんで いた → 別の サーバーへの 接続 ＋ 表示を とめる CSS で、よわい 電波の スマホで 1秒 ちかく おそかった。
 * こどもの ブラウザから Google へ 通信しない（外部送信が へる）。日本語の 字は unicode-range で 分かれた ファイルを 必要な ぶんだけ よむ。
 * preload は しない（latin だけ 先に よんでも 日本語の 画面では 役に たたず、よわい 電波で ほかの 読みこみの じゃまに なる）。
 */
const rounded = M_PLUS_Rounded_1c({ weight: ["500", "800", "900"], subsets: ["latin"], display: "swap", preload: false, variable: "--font-rounded" });

export const metadata: Metadata = {
  title: "英語クエスト",
  description: "ハルたちと毎日30分のえいご大冒険",
  // 改善ループ 25: ホーム画面の アイコンの 名まえ。capable は つけない（iPhone の ホーム画面の アプリでは マイクの 聞きとりが つかえない → Safari で ひらく ほうが よい）
  appleWebApp: { capable: false, title: "えいごクエスト" }, // loop150: アイコンの 名まえは かな
};
/** 上の バーの 色（Android の Chrome・ホーム画面の アプリ） */
export const viewport: Viewport = { themeColor: "#0e2020" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      {/* run19 P8: 下の メニュー（約 80px ＋ iPhone の ホームバー）に いちばん 下の ボタンが かくれない ように */}
      <body className={`${rounded.variable} nav-pad min-h-dvh`}>
        {/* run20 D: 小1・小2（L400 まで）の 子どもには 漢字の ない 文を 出す */}
        <KanaModeProvider>
          <ErrorReporter />
          <TtsPreload />
          <OfflineHome />
          <ArtDefs />
          <FieldBackdrop />
          <main className="mx-auto max-w-3xl px-4 pt-4">
            <AccountBar />
            {/* 改善ループ 23: LINE の 中で ひらいた とき */}
            <InAppBrowserNote />
            {/* 改善ループ 25: iPhone の ホーム画面の アプリで、マイクの 聞きとりが つかえなかった とき */}
            <HomeScreenMicNote />
            {/* FINAL 10: ページの 中身は よみこみ中も 画面の 高さぶん 場所を とる → 下の 行進（かざり）が はじめ 画面の 外に いて、
                中身が 出た ときに 下へ おされても 画面が ずれない（CLS 0.27 → 0） */}
            <PageBody>{children}</PageBody>
            <CharacterParade />
            <LegalFooter />
          </main>
          <BottomNav />
        </KanaModeProvider>
      </body>
    </html>
  );
}
