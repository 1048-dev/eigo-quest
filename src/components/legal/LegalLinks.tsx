"use client";
import Link from "next/link";
import { useK } from "@/lib/kana/KanaMode";
import { LEGAL_DOCS, LEGAL_SLUGS } from "@/lib/legal/links";

/** 登録画面の 同意の ことわり（メールでの 登録・LINE での 登録の 両方に 出す） */
export function LegalConsentNote({ action }: { action: string }) {
  const link = "font-black text-[var(--volt)] underline underline-offset-4";
  // loop134: /welcome（子どもの 画面・かなモード）にも 出る → LegalFooter と おなじく かなで（おとなの 画面では いままでどおり）
  const k = useK();
  return (
    <p className="text-center text-xs text-[var(--ink-2)]">
      「{action}」を おすと、
      <Link href={LEGAL_DOCS.terms.href} target="_blank" className={link}>{k(LEGAL_DOCS.terms.labelJa, LEGAL_DOCS.terms.labelKana)}</Link>
      と
      <Link href={LEGAL_DOCS.privacy.href} target="_blank" className={link}>{k(LEGAL_DOCS.privacy.labelJa, LEGAL_DOCS.privacy.labelKana)}</Link>
      {k("に同意したことになります。", "に どういした ことに なります。")}
    </p>
  );
}

/** すべての 画面の いちばん下の 小さな リンク（利用規約・プライバシーポリシー・特定商取引法に基づく表記） */
export function LegalFooter() {
  // run20 D: 子どもの 画面の いちばん下にも 出るので、小1・小2 には かなで
  const k = useK();
  return (
    <footer className="mt-8 pb-2 text-center text-[11px] text-[var(--on-dark-2)]" aria-label={k("規約とポリシー", "きやくと ポリシー")}>
      <nav className="flex flex-wrap justify-center gap-x-4">
        {LEGAL_SLUGS.map((s) => (
          // 改善ループ 10: どの 画面でも 3つの 規約を さきに よんで いた（スマホで 1回 約 245 KB）→ おした ときだけ
          <Link key={s} href={LEGAL_DOCS[s].href} prefetch={false} className="inline-block py-2 underline underline-offset-4 hover:text-[var(--volt)]">{k(LEGAL_DOCS[s].labelJa, LEGAL_DOCS[s].labelKana)}</Link>
        ))}
      </nav>
    </footer>
  );
}
