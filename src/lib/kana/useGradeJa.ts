"use client";
/**
 * loop147: 小3〜6 の 子に まだ ならって いない 漢字の ある ことばを よみに する 関数（画面の 文だけ）。
 *   loop146 は レッスンの データ（lessonForChild）だけ だった。クイズ・テストの 問題文・選択肢・解説・
 *   ちからだめし・としょかん など、ほかの 画面でも おなじ 表（readings.json）を つかう。
 *   かなモード（1・2年）・学年が わからない 子・表を よみこむ まで は そのまま（いままでどおり）。
 *   こたえの id・声（say・en・audioText）・おくる 値には つかわない（見せる 文字だけ）。
 */
import { useEffect, useMemo, useState } from "react";
import { useKanaModeValue } from "./KanaMode";
import { inSecondTermOrLater, maxKanjiGrade } from "./gradeKanji";
import { jaForGrade, loadReadings, readingsIfLoaded, type Readings } from "./readings";

export type GradeJaFn = (text: string) => string;
const same: GradeJaFn = (t) => t;

/** 小3〜6 の いま 読める 漢字の 学年（かなモード・学年が わからない・1・2年 → null） */
export function gradeMaxFor(kana: boolean, schoolGrade: number | null | undefined, now = new Date()): number | null {
  return !kana && typeof schoolGrade === "number" && schoolGrade >= 3 ? maxKanjiGrade(schoolGrade, now) : null;
}

/** 表を その 子に いる とき だけ よみこむ（小3〜6）。よみこむ まで null */
export function useReadingsFor(gradeMax: number | null): Readings | null {
  const [readings, setReadings] = useState<Readings | null>(() => readingsIfLoaded());
  useEffect(() => {
    if (gradeMax === null || readings) return;
    let alive = true;
    void loadReadings().then((r) => { if (alive) setReadings(r); });
    return () => { alive = false; };
  }, [gradeMax, readings]);
  return readings;
}

/** 見せる 文を その 子の 学年の 漢字に する 関数 */
export function useGradeJa(): GradeJaFn {
  const { kana, schoolGrade } = useKanaModeValue();
  const second = inSecondTermOrLater();
  const gradeMax = gradeMaxFor(kana, schoolGrade);
  const readings = useReadingsFor(gradeMax);
  return useMemo<GradeJaFn>(() => {
    if (gradeMax === null || !readings) return same;
    return (t) => (t ? jaForGrade(t, gradeMax, readings) : t);
    // second: 9月1日を またいだ ときも つくりなおす
  }, [gradeMax, readings, second]); // eslint-disable-line react-hooks/exhaustive-deps
}

/**
 * 選択肢の 文字（見せる だけ）。よみに すると おなじ 文字に なる 選択肢（橋／箸 → はし）は その 2つ だけ もとの 文字の まま
 * （くらべられなく ならない ように）
 */
export function labelsForGrade(labels: readonly string[], f: GradeJaFn): string[] {
  const out = labels.map((l) => f(l));
  const count = new Map<string, number>();
  for (const s of out) count.set(s, (count.get(s) ?? 0) + 1);
  // もとから おなじ 文字の 選択肢 どうしは そのまま（かさなりは よみの せい では ない）
  return out.map((s, i) => ((count.get(s) ?? 0) > 1 && labels.filter((x) => x === labels[i]).length === 1 ? labels[i] : s));
}
