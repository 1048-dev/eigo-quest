"use client";
/**
 * FINAL 2: ページの JS が うごく まえ（スマホが おそい・パスワードの 自動入力）に 入った 文字を すてない。
 * React の 入力欄は state（はじめ ""）で きまるので、つぎの 再描画で DOM の 文字が "" に もどされて いた
 * （WebKit で メールアドレスを 入れた あと パスワードを 入れると メールが きえ「形式を確認してください」）。
 * はじめて 描画した あとに、フォームの 入力欄（じゅんばん どおり）に もう 文字が あれば state に とりこむ。
 */
import { useEffect, type RefObject } from "react";

const FIELDS = 'input:not([type="hidden"]):not([type="checkbox"]):not([type="radio"])';

/** フォームの 入力欄の いまの 文字（じゅんばん どおり。テスト用に わけた） */
export function typedValues(form: ParentNode | null): string[] {
  if (!form) return [];
  return Array.from(form.querySelectorAll<HTMLInputElement>(FIELDS)).map((el) => el.value);
}

export function useAdoptTyped(formRef: RefObject<HTMLFormElement | null>, setters: ((v: string) => void)[]) {
  useEffect(() => {
    typedValues(formRef.current).forEach((v, i) => { if (v && setters[i]) setters[i](v); });
    // はじめの 1 回だけ
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
