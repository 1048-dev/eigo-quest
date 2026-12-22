"use client";
/**
 * run20 D: 「かなモード」の きりかえ（React の context）。
 *   いま あそんでいる 子どもが 小1・小2 なら、子どもの 画面の 文を ひらがな・カタカナに する。
 *   改善ループ 126: 子どもの 学年で きめる（オーナー 12/22）。学年が わからない（おためし）ときだけ レッスン（L400 まで）。
 *   画面は `const k = useK(); k("漢字の 文", "かなの ぶん")` か `<K kanji="…" kana="…" />` で 文を えらぶ（DOM は さわらない）。
 *
 * きめかた: /api/kana-mode（えらんだ 子ども・おためし学習者の クリアした レッスン）。つながらない ときは
 *   この ブラウザの おためしの きろく（localStorage）。わからない あいだは さいごに わかった 値、それも なければ かな（L1）。
 *   ページを うつる・あそぶ 子が かわる（ACCOUNT_EVENT）たびに きめなおす。
 */
import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { apiGet, isUnreachable } from "@/lib/api/client";
import { KanaModeResponseSchema } from "@/lib/api/contracts";
import { hasAccountMark } from "@/lib/auth/accountMark";
import { ACCOUNT_EVENT } from "@/lib/auth/client";
import { readLocalProgress } from "@/lib/offline/localProgress";
import { currentLessonFrom, isKanaFor } from "./index";
import { isParentPath } from "./parentPaths";
import { inSecondTermOrLater, kanjiAllLearned, maxKanjiGrade, pickForGrade } from "./gradeKanji";
import { loadReadings } from "./readings";

export interface KanaModeValue {
  /** true = ひらがな・カタカナ だけ（小1・小2） */
  kana: boolean;
  /** いまの レッスン（わからない ときは 1） */
  currentLesson: number;
  /** 改善ループ 126: いまの 学年（0〜6）。わからない ときは null か なし */
  schoolGrade?: number | null;
}

const DEFAULT: KanaModeValue = { kana: true, currentLesson: 1 };
/** provider の そと（単体テストの 描画など）は いままでの 文（漢字あり） */
const OUTSIDE: KanaModeValue = { kana: false, currentLesson: 0 };
const KanaModeContext = createContext<KanaModeValue>(OUTSIDE);
const STORE_KEY = "eigo-quest:kana-mode:v1";
/** 改善ループ 129: 子どもを えらぶ 画面（家族 ぜんたいの 値を つかう） */
export const WHO_PATH = "/who";
const PARENT_VALUE: KanaModeValue = { kana: false, currentLesson: 0 };

/** 保護者が つかう 画面（かなモードに しない）。改善ループ 91: parentPaths.ts へ（api/client.ts からも つかう） */
export { PARENT_PATHS, isParentPath } from "./parentPaths";

// サーバーでの 描画では useLayoutEffect が 警告を 出すので useEffect に する
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

function readStored(): KanaModeValue | null {
  try {
    const v = JSON.parse(window.localStorage.getItem(STORE_KEY) ?? "null") as { currentLesson?: unknown; schoolGrade?: unknown; kana?: unknown } | null;
    const n = Number(v?.currentLesson);
    const g = typeof v?.schoolGrade === "number" && Number.isInteger(v.schoolGrade) ? v.schoolGrade : null;
    // 改善ループ 126: かなか どうかも おぼえる（まえの 形 = レッスンだけ の ときは レッスンで きめる）
    const kana = typeof v?.kana === "boolean" ? v.kana : isKanaFor(g, n);
    return Number.isInteger(n) && n >= 1 ? { currentLesson: n, schoolGrade: g, kana } : null;
  } catch {
    return null;
  }
}

function store(v: KanaModeValue) {
  try { window.localStorage.setItem(STORE_KEY, JSON.stringify({ currentLesson: v.currentLesson, schoolGrade: v.schoolGrade ?? null, kana: v.kana })); } catch { /* つかえない ときは むし */ }
}

const sameValue = (a: KanaModeValue, b: KanaModeValue) => a.currentLesson === b.currentLesson && a.kana === b.kana && (a.schoolGrade ?? null) === (b.schoolGrade ?? null);

/** テスト・ストーリー用: 値を きめうちで わたす（fixed）。ふつうは なにも わたさない */
export function KanaModeProvider({ children, fixed }: { children: ReactNode; fixed?: KanaModeValue }) {
  const path = usePathname() ?? "";
  const [value, setValue] = useState<KanaModeValue>(fixed ?? DEFAULT);

  // さいごに わかった 値を すぐ つかう（よみこみ中に 漢字 ⇄ かな が ちらつかない ように）
  useIsoLayoutEffect(() => {
    if (fixed) return;
    // 改善ループ 129: 「だれが あそぶ？」では まえの 子の 値（5年の 漢字）を つかわない → こたえが くるまで かな
    //（マップなど から「かわる」で きた ときも。画面の 部品は のこる ので 値を もどす）
    // loop148: のこした 値も けす（えらぶ おくりが サーバーには とどき、返事だけ 時間切れ → notifyAccountChanged が よばれず、
    // 1年の 子の マップで まえの 5年の 子の 値（漢字）を よみ、電波が わるいと そのまま のこって いた）
    if (path === WHO_PATH) {
      try { window.localStorage.removeItem(STORE_KEY); } catch { /* つかえない */ }
      setValue((prev) => (sameValue(prev, DEFAULT) ? prev : DEFAULT));
      return;
    }
    const s = readStored();
    if (s) setValue((prev) => (sameValue(prev, s) ? prev : s));
  }, [fixed, path]);

  // 改善ループ 129: 「だれが あそぶ？」は 家族 ぜんたいの 値（いちばん 下の 子の 学年）。えらばれて いた 子の 値で 上書き しない ように のこさない
  const pathRef = useRef(path);
  pathRef.current = path;
  // loop131: あとから だした 問い合わせの こたえだけ つかう（/who で 子を えらぶと 家族の 問い合わせ と /map の 問い合わせが ならび、
  // おそく ついた 家族の こたえ（1年の きょうだいの かな）が 5年の 子の 画面に のこって いた）
  const seqRef = useRef(0);
  const load = useCallback(async () => {
    if (fixed) return;
    const family = pathRef.current === WHO_PATH;
    const seq = ++seqRef.current;
    const r = await apiGet(family ? "/api/kana-mode?scope=family" : "/api/kana-mode", KanaModeResponseSchema);
    if (seq !== seqRef.current || (family && pathRef.current !== WHO_PATH)) return;
    // 改善ループ 43: ログインした 子は さいごに わかった 値の まま（まえは 電波が とぎれると Lesson 1 と おぼえなおし、5・6年の 画面が ぜんぶ かなに なった）
    if (hasAccountMark() && (r.ok ? r.data.offline : isUnreachable(r))) return;
    let next: KanaModeValue;
    // 改善ループ 126: かなか どうかは サーバーが 学年で きめた 値（学年が ない ときは レッスンで きめて ある）
    if (r.ok && !r.data.offline) next = { currentLesson: r.data.currentLesson, schoolGrade: r.data.schoolGrade ?? null, kana: r.data.kana };
    else if (r.ok || isUnreachable(r)) {
      const n = currentLessonFrom(Object.keys(readLocalProgress().lessons).map(Number));
      next = { currentLesson: n, schoolGrade: null, kana: isKanaFor(null, n) };
    } else return;
    if (!family) store(next);
    setValue((prev) => (sameValue(prev, next) ? prev : next));
  }, [fixed]);

  useEffect(() => {
    void load();
  }, [load, path]);

  // loop145: ひらいた ままの 画面（ホーム画面の アプリ・タブ）で 4月1日を またぐと 学年が かわらなかった → もどって きたら よみなおす
  useEffect(() => {
    if (fixed) return;
    const on = () => { if (document.visibilityState === "visible") void load(); };
    document.addEventListener("visibilitychange", on);
    return () => document.removeEventListener("visibilitychange", on);
  }, [fixed, load]);

  useEffect(() => {
    // 改善ループ 128: 子どもが かわった（きょうだいを えらびなおした・ログアウト）→ まえの 子の 値（5年の 漢字）を つかわない。
    // こたえが くるまで かな（1・2年の きまりを やぶらない がわ）。まえは 1年の 子に まえの 子の 漢字の 画面が 出て いた
    const on = () => {
      try { window.localStorage.removeItem(STORE_KEY); } catch { /* つかえない */ }
      setValue((prev) => (sameValue(prev, DEFAULT) ? prev : DEFAULT));
      void load();
    };
    window.addEventListener(ACCOUNT_EVENT, on);
    return () => window.removeEventListener(ACCOUNT_EVENT, on);
  }, [load]);

  // 保護者の 画面（おうちの方・ログイン・とうろく・規約 など）は いつも いままでの 文
  const v = fixed ?? (isParentPath(path) ? PARENT_VALUE : value);

  // loop147: 小3〜6 と わかったら ことば → よみ の 表を さきに よみこむ（まえは クイズの 1問めで 漢字 → かなに かわって いた）
  const needReadings = !v.kana && typeof v.schoolGrade === "number" && v.schoolGrade >= 3;
  useEffect(() => { if (needReadings) void loadReadings(); }, [needReadings]);
  return <KanaModeContext.Provider value={v}>{children}</KanaModeContext.Provider>;
}

/** かなモードか（小1・小2） */
export function useKanaMode(): boolean {
  return useContext(KanaModeContext).kana;
}

export function useKanaModeValue(): KanaModeValue {
  return useContext(KanaModeContext);
}

export type KFn = (kanji: string, kana: string) => string;

/** 文を えらぶ 関数: k("漢字の 文", "かなの ぶん") */
export function useK(): KFn {
  const { kana, schoolGrade } = useContext(KanaModeContext);
  // loop145: 2学期（9月1日）を またいだ ときも つくりなおす（まえは はじめに つくった ときの 学期の まま）
  const second = inSecondTermOrLater();
  return useMemo<KFn>(() => {
    if (kana) return (_kanji, kanaText) => kanaText;
    // 改善ループ 126: 小3〜6 は 学校で ならった 漢字だけ（まだの 漢字が ある 文は かなの 文）
    if (typeof schoolGrade !== "number") return (kanji) => kanji;
    const max = maxKanjiGrade(schoolGrade); // second が かわると つくりなおす
    return (kanji, kanaText) => (kanjiAllLearned(kanji, max) ? kanji : kanaText);
  }, [kana, schoolGrade, second]);
}

/** サーバーコンポーネントからも つかえる 文の えらびかた */
export function K({ kanji, kana }: { kanji: string; kana: string }) {
  const v = useContext(KanaModeContext);
  return <>{pickForGrade(v.kana, v.schoolGrade, kanji, kana)}</>;
}
