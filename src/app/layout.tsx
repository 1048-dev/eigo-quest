import type { Metadata } from "next";
import "./globals.css";
import { BottomNav } from "@/components/game/BottomNav";
import { FieldBackdrop } from "@/components/scene/FieldBackdrop";
import { CharacterParade } from "@/components/scene/CharacterParade";
import { ArtDefs } from "@/components/art/ArtDefs";
import { AccountBar } from "@/components/account/AccountBar";
import { LegalFooter } from "@/components/legal/LegalLinks";
import { KanaModeProvider } from "@/lib/kana/KanaMode";
import { ErrorReporter } from "@/components/common/ErrorReporter";

export const metadata: Metadata = { title: "英語クエスト", description: "ハルたちと毎日30分のえいご大冒険" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@500;800;900&display=swap" rel="stylesheet" />
      </head>
      {/* run19 P8: 下の メニュー（約 80px ＋ iPhone の ホームバー）に いちばん 下の ボタンが かくれない ように */}
      <body className="min-h-dvh pb-[calc(7rem+env(safe-area-inset-bottom))]">
        {/* run20 D: 小1・小2（L400 まで）の 子どもには 漢字の ない 文を 出す */}
        <KanaModeProvider>
          <ErrorReporter />
          <ArtDefs />
          <FieldBackdrop />
          <main className="mx-auto max-w-3xl px-4 pt-4">
            <AccountBar />
            {children}
            <CharacterParade />
            <LegalFooter />
          </main>
          <BottomNav />
        </KanaModeProvider>
      </body>
    </html>
  );
}
