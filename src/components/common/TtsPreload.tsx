"use client";
/**
 * 改善ループ 15: エマ先生の 声の 目じるし（/tts/index.bin・約 174 KB。よめない ときは index.txt）を 子どもの 画面で さきに よんで おく。
 * まえは レッスンを ひらいて から よみはじめ、本番の よわい 電波では「はじめる」の あと さいしょの ことばが 機械の 声に なった。
 * 画面が でて 3秒 あと（マップの 絵・字を さきに。改善ループ 10）・おうちの方・料金・ログインなどの 大人の 画面では よまない。
 * よんだ 目じるしは ページを うつっても のこる（ttsAudio の モジュールの 中）。
 */
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { loadTtsManifest } from "@/lib/speech/ttsAudio";

const ADULT = /^\/(parent|pricing|login|register|forgot-|reset-|setup-pin|admin|terms|privacy|tokushoho|legal|d\/)/;

export function TtsPreload() {
  const path = usePathname() ?? "/";
  const adult = ADULT.test(path);
  useEffect(() => {
    if (adult) return;
    const t = setTimeout(() => { void loadTtsManifest(); }, 3000);
    return () => clearTimeout(t);
  }, [adult]);
  return null;
}
