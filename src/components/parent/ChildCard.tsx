"use client";
/** 「おうちの方」ページ: お子さま1人分のようすカード（キャラクター・進みぐあい・おぼえた たんご・連続日数・最終学習日・回数制限・編集・削除） */
import { useEffect, useRef, useState, type FormEvent } from "react";
import { AvatarPicker } from "@/components/account/AvatarPicker";
import { ChildAvatar } from "@/components/account/ChildAvatar";
import { FormMessage, inputClass, TextField } from "@/components/account/Form";
import { Gauge } from "@/components/game/StatusBoard";
import { YearlyResultCard } from "@/components/yearly/YearlyResultCard";
import { SkillsPanel } from "@/components/parent/SkillsPanel";
import { ReportLinks, WeeklyPanel } from "@/components/parent/WeeklyPanel";
import { AUTH_LIMITS, NICKNAME_INPUT_MAX, nicknameLength, cleanNickname, ChildResponseSchema, ParentSettingsResponseSchema, AuthResultResponseSchema, type ChildOverview } from "@/lib/api/contracts";
import { avatarFor, sendJson } from "@/lib/auth/client";
import { recallNoteJa } from "@/lib/report/recallNote";
import { localDate } from "@/lib/domain/dates";
import type { AvatarCharacter } from "@/lib/domain/avatars";
import type { ApiResult } from "@/lib/api/client";

export type Guard = <T>(r: ApiResult<T>) => boolean;

const GRADES = [1, 2, 3, 4, 5, 6];

/** "2026-11-25" → 「11月25日（今日）」 */
export function formatStudyDate(d: string | null, today = new Date()): string {
  if (!d) return "まだ学習していません";
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(d);
  if (!m) return d;
  // loop138: 「今日」は 日本時間で（サーバーの 最終学習日は 日本時間。まえは 端末の 時間帯で、海外から 見ると ずれた）
  const t = /^(\d{4})-(\d{2})-(\d{2})/.exec(localDate(today));
  const date = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  const base = t ? Date.UTC(Number(t[1]), Number(t[2]) - 1, Number(t[3])) : date;
  const diff = Math.round((base - date) / 86_400_000);
  const rel = diff === 0 ? "今日" : diff === 1 ? "昨日" : diff > 1 ? `${diff}日前` : "";
  return `${Number(m[2])}月${Number(m[3])}日${rel ? `（${rel}）` : ""}`;
}

export function ChildCard({ child, index, birthYear: initialBirthYear, guard, onChanged, lineAvailable = false }: {
  child: ChildOverview;
  index: number;
  birthYear: number | null;
  guard: Guard;
  /** childId: 読みなおした あとに 見せる お子さま */
  onChanged: (msg?: string, childId?: string) => void;
  /** LINE と 連携できる（サーバーに 設定が ある） */
  lineAvailable?: boolean;
}) {
  const [mode, setMode] = useState<"view" | "edit" | "remove">("view");
  const [nickname, setNickname] = useState(child.nickname);
  const [grade, setGrade] = useState<number>(child.schoolGrade ?? 1);
  /** loop136: 学年が まだ ない 子は、えらびなおした ときだけ 学年を おくる（まえは 名前を なおすだけで 1年に なり、L600 でも かなだけ・タイピング なしに） */
  const [gradeTouched, setGradeTouched] = useState(false);
  const initialAvatar = avatarFor(child.id, index, child.avatarCharacter).id as AvatarCharacter;
  const [avatar, setAvatar] = useState<AvatarCharacter>(initialAvatar);
  const [birthYear, setBirthYear] = useState<string>(initialBirthYear ? String(initialBirthYear) : "");
  const [limit, setLimit] = useState<string>(child.dailyLessonLimit ? String(child.dailyLessonLimit) : "");
  /** サーバーに 入って いる 回数（えらんだ だけの 値では ない） */
  const [savedLimit, setSavedLimit] = useState<number | null>(child.dailyLessonLimit);
  // 改善ループ 49: ページが しずかに 読みなおされて、べつの 端末で かえた 回数が とどいたら あわせる
  const [seenLimit, setSeenLimit] = useState<number | null>(child.dailyLessonLimit);
  if (seenLimit !== child.dailyLessonLimit) {
    setSeenLimit(child.dailyLessonLimit);
    setSavedLimit(child.dailyLessonLimit);
    setLimit(child.dailyLessonLimit ? String(child.dailyLessonLimit) : "");
  }
  const [showSkills, setShowSkills] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ok, setOk] = useState<string | null>(null);
  const [removeStep, setRemoveStep] = useState<1 | 2>(1);

  const pct = child.totalLessons > 0 ? Math.round((child.lessonsDone / child.totalLessons) * 100) : 0;

  // loop133: メニューを すばやく かえると PATCH が いくつも とび、あとから ついた 古い ほうが のこって 画面と ずれた →
  // 1つずつ おくる（おくって いる あいだに かえた 値は、おわってから いちばん あたらしい ものだけ おくる）
  const wantLimit = useRef<string | null>(null);
  const limitSending = useRef(false);
  const savedLimitRef = useRef(savedLimit);
  useEffect(() => { savedLimitRef.current = savedLimit; }, [savedLimit]);
  const saveLimit = async (value: string) => {
    setLimit(value);
    setError(null); setOk(null);
    wantLimit.current = value;
    if (limitSending.current) return;
    limitSending.current = true;
    try {
      while (wantLimit.current !== null) {
        const v = wantLimit.current;
        wantLimit.current = null;
        const r = await sendJson("PATCH", "/api/parent/settings", ParentSettingsResponseSchema, { dailyLessonLimit: { childId: child.id, limit: v ? Number(v) : null } });
        if (!guard(r)) { wantLimit.current = null; return; }
        const newer = wantLimit.current !== null;
        if (r.ok && r.data.ok) {
          savedLimitRef.current = v ? Number(v) : null;
          setSavedLimit(savedLimitRef.current);
          if (!newer) setOk(v ? `1日 ${v}回までにしました。` : "回数の制限をなくしました。");
        } else if (!newer) { setError(r.error ?? "保存できませんでした。"); setLimit(savedLimitRef.current ? String(savedLimitRef.current) : ""); }
      }
    } finally { limitSending.current = false; }
  };

  /** 改善ループ 49: ひらく たびに いまの 登録に そろえる（まえは ページを ひらいた ときの まま で、子どもが じぶんで かえた キャラクターが、名前を なおしただけで もとに もどった） */
  const resetForm = () => {
    setNickname(child.nickname);
    setGrade(child.schoolGrade ?? 1);
    setGradeTouched(false);
    setAvatar(initialAvatar);
    setBirthYear(initialBirthYear ? String(initialBirthYear) : "");
  };

  const saveEdit = async (ev: FormEvent) => {
    ev.preventDefault();
    setError(null);
    const name = cleanNickname(nickname);
    if (!name || nicknameLength(name) > AUTH_LIMITS.nicknameMax) { setError(`ニックネームは1〜${AUTH_LIMITS.nicknameMax}文字で入力してください。`); return; }
    // loop134: 追加の フォームと おなじ（まえは サーバーの「ニックネーム（12文字まで）と学年…を確認してください」だけで わけが わからなかった）
    if (/[<>]/.test(name)) { setError("ニックネームに < > は使えません。"); return; }
    const by = birthYear.trim();
    if (by && !/^(20\d{2})$/.test(by)) { setError("生まれ年は西暦4けたで入力してください（空欄でもかまいません）。"); return; }
    setBusy(true);
    // かえた ときだけ 送る（この ページを ひらいて いる あいだに、子どもが じぶんの 端末で かえた キャラクターを もどさない）
    const body = { nickname: name, ...(gradeChangeToSend(child.schoolGrade, grade, gradeTouched) !== undefined ? { schoolGrade: grade } : {}), birthYear: by ? Number(by) : null, ...(avatar !== initialAvatar ? { avatarCharacter: avatar } : {}) };
    const r = await sendJson("PATCH", `/api/children/${encodeURIComponent(child.id)}`, ChildResponseSchema, body);
    setBusy(false);
    if (!guard(r)) return;
    if (r.ok && r.data.ok) { setMode("view"); onChanged(r.data.messageJa || "変更を保存しました。", child.id); }
    else setError(r.error ?? "保存できませんでした。");
  };

  const remove = async () => {
    setBusy(true);
    setError(null);
    const r = await sendJson("DELETE", `/api/children/${encodeURIComponent(child.id)}`, AuthResultResponseSchema);
    setBusy(false);
    if (!guard(r)) return;
    if (r.ok && r.data.ok) onChanged(r.data.messageJa || "削除しました。");
    else setError(r.error ?? "削除できませんでした。");
  };

  return (
    <article id={`card-${child.id}`} className="card scroll-mt-32 p-4" aria-labelledby={`child-${child.id}`}>
      <div className="flex items-center gap-3">
        <ChildAvatar childId={child.id} index={index} avatar={child.avatarCharacter} size={52} />
        <div className="min-w-0 flex-1">
          <h3 id={`child-${child.id}`} className="truncate text-lg font-black">{child.nickname} さん</h3>
          <p className="text-xs text-[var(--ink-2)]">{child.schoolGrade ? `小学${child.schoolGrade}年生` : "学年未設定"}・最終学習 {formatStudyDate(child.lastStudyDate)}</p>
        </div>
      </div>

      {/* 改善ループ 31（オーナーの きめごと）: いちばん 大きい 数は へらない「おぼえた たんご」。思い出せる 割合は 小さい ことわりだけ */}
      <div className="mt-3 rounded-xl border-2 border-[var(--gold)] bg-black/30 p-3 text-center" data-testid="words-learned">
        <p className="text-sm font-black">おぼえた たんご</p>
        <p className="font-title leading-tight text-[var(--volt)] tabular-nums"><span className="text-5xl">{child.wordsLearned}</span><span className="ml-1 text-xl">こ</span></p>
        {child.wordsThisWeek > 0 && <p className="text-base font-black text-[var(--ok)] tabular-nums">+{child.wordsThisWeek} こ（この1週間）</p>}{/* loop135: かずは きょうまでの 7日（月曜の あさに 先週の ぶんを「今週」と 出して いた）。下の 週の パネルと おなじ ことば */}
        <p className="mt-1 text-xs text-[var(--ink-2)]">
          {child.wordsLearned > 0 ? "クイズやテストで、1回は正解できた単語の数です。" : "レッスンのクイズで正解した単語が、ここに増えていきます。"}
          {child.wordsLearned > 0 && <span className="mt-0.5 block">{recallNoteJa(child.masteryOverall)}</span>}
        </p>
      </div>

      {/* run7: いまの ステージ・レベル と 学校の英語（保護者向けの めやす） */}
      <div className="mt-3 rounded-xl border border-[var(--gold)]/50 bg-black/25 p-2 text-sm">
        <p className="font-black">
          ステージ{child.stage}{child.stageNameJa ? `「${child.stageNameJa}」` : ""}
          {child.level && <span className="ml-1 rounded bg-[var(--sky)]/20 px-1.5 py-0.5 text-xs text-[var(--sky)]">{child.level}</span>}
        </p>
        <p className="mt-0.5 text-xs text-[var(--ink-2)]">{child.schoolLineJa}</p>
      </div>

      {/* FINAL 7: この1週間（7日の しるし・ならった こと・学校の 単元） */}
      {child.week && <WeeklyPanel week={child.week} newWords={child.wordsThisWeek} />}

      <div className="mt-3">
        <Gauge label="レッスンの進みぐあい" value={child.lessonsDone} max={child.totalLessons} color="linear-gradient(90deg,#5fe39a,#e8b63a)" right={`${child.lessonsDone} / ${child.totalLessons}（${pct}%）`} />
      </div>

      <dl className="mt-3 grid grid-cols-2 gap-2 text-center">
        {[
          { k: "連続学習", v: `${child.streakDays}日`, s: `最長 ${child.longestStreak}日` },
          { k: "今日のレッスン", v: `${child.lessonsToday}回`, s: savedLimit ? `上限 ${savedLimit}回` : "上限なし" },
        ].map((x) => (
          <div key={x.k} className="rounded-xl border border-[var(--gold)]/50 bg-black/25 px-1 py-1.5">
            <dt className="text-xs font-bold text-[var(--on-dark-2)]">{x.k}</dt>
            <dd className="font-title text-lg leading-tight text-[var(--volt)] tabular-nums">{x.v}</dd>
            <dd className="text-xs text-[var(--ink-2)]">{x.s}</dd>
          </div>
        ))}
      </dl>

      {child.weakestSkills.length > 0 && (
        <p className="mt-3 text-xs text-[var(--ink-2)]">
          <span className="font-black text-[var(--on-dark)]">伸ばしたい力：</span>
          {child.weakestSkills.map((w) => w.labelJa).join("、")}
        </p>
      )}

      {/* run7 P-yearly: 年に1回の 力だめし */}
      <div className="mt-3">
        {child.yearly ? (
          <details>
            <summary className="cursor-pointer rounded-xl border border-[var(--gold)]/50 bg-black/25 p-2 text-sm font-black">
              🏆 力だめし：{child.yearly.latest.band}（{child.yearly.latest.total}点）
              {child.yearly.growth && child.yearly.growth.delta.total !== 0 && (
                <span className={`ml-1 text-xs ${child.yearly.growth.delta.total > 0 ? "text-[var(--ok)]" : "text-[var(--ink-2)]"}`}>
                  前回から {child.yearly.growth.delta.total > 0 ? "+" : ""}{child.yearly.growth.delta.total}
                </span>
              )}
              <span className="ml-1 text-xs font-bold text-[var(--sky)]">くわしく見る</span>
            </summary>
            <div className="mt-2"><YearlyResultCard result={child.yearly.latest} growth={child.yearly.growth} nextOn={child.yearly.nextOn} previousExists={child.yearly.count > 1} /></div>
          </details>
        ) : (
          <p className="rounded-xl border border-[var(--gold)]/30 bg-black/20 p-2 text-xs text-[var(--ink-2)]">
            🏆 年に1回の力だめし（聞く・読む・話す・書く）は、まだ受けていません。お子さまのマップの「年に1回の 力だめし」（1・2年生の画面では「ちからだめし」）から受けられます（年度末がおすすめです）。
          </p>
        )}
      </div>

      {child.reports && <ReportLinks childId={child.id} reports={child.reports} lineAvailable={lineAvailable} />}

      <button type="button" onClick={() => setShowSkills((v) => !v)} aria-expanded={showSkills} className="mt-3 w-full rounded-xl border border-[var(--sky)]/60 bg-[var(--sky)]/10 py-2 text-sm font-black text-[var(--sky)] hover:bg-[var(--sky)]/20">
        6つの力のレーダーを{showSkills ? "閉じる ▲" : "見る ▼"}
      </button>
      {showSkills && <SkillsPanel childId={child.id} guard={guard} />}

      <div className="mt-3 flex items-center gap-2 rounded-xl bg-black/25 p-2">
        <label htmlFor={`limit-${child.id}`} className="flex-1 text-sm font-bold">1日のレッスン回数</label>
        <select id={`limit-${child.id}`} value={limit} onChange={(e) => void saveLimit(e.target.value)} className={`${inputClass} !w-32 !py-1.5 text-base`}>
          <option value="">制限なし</option>
          {Array.from({ length: AUTH_LIMITS.dailyLessonLimitMax }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{n}回まで</option>)}
        </select>
      </div>

      <div className="mt-2"><FormMessage error={mode === "view" ? error : null} ok={mode === "view" ? ok : null} /></div>

      {mode === "view" && (
        <div className="mt-2 flex gap-2">
          <button type="button" className="btn btn-ghost flex-1 !px-2 !py-2 text-sm" onClick={() => { resetForm(); setMode("edit"); setError(null); setOk(null); }}>編集</button>
          <button type="button" className="btn btn-ghost flex-1 !px-2 !py-2 text-sm btn-danger-text" onClick={() => { setMode("remove"); setRemoveStep(1); setError(null); setOk(null); }}>削除</button>
        </div>
      )}

      {mode === "edit" && (
        <form onSubmit={saveEdit} className="mt-3 space-y-3 rounded-xl border border-[var(--gold)]/40 bg-black/25 p-3" aria-label={`${child.nickname}さんの情報を編集`}>
          <FormMessage error={error} />
          <TextField label="ニックネーム" value={nickname} maxLength={NICKNAME_INPUT_MAX} onChange={(e) => setNickname(e.target.value)} hint={`${AUTH_LIMITS.nicknameMax}文字まで。本名でなくてかまいません。`} />
          {/* loop137: 学年が まだ ない 子は どれも えらんで いない ように 見せる（まえは 1年が えらばれて 見え、1年を おしても なにも おくらなかった） */}
          <GradeSelect value={child.schoolGrade == null && !gradeTouched ? null : grade} onChange={(g) => { setGrade(g); setGradeTouched(true); }} id={`grade-${child.id}`} />
          <p className="-mt-2 text-xs text-[var(--ink-2)]">学年を変えても、レッスンの記録や進みぐあいは変わりません（レッスンはどの学年でも Lesson 1 から順に進みます）。</p>
          <AvatarPicker name={`avatar-${child.id}`} legend="キャラクター（お子さまの画面でも変えられます）" value={avatar} onChange={setAvatar} size={40} />
          <TextField label="生まれ年（西暦・任意）" inputMode="numeric" placeholder="例：2018" maxLength={4} value={birthYear} onChange={(e) => setBirthYear(e.target.value.normalize("NFKC").replace(/\D/g, ""))} />
          <div className="flex gap-2">
            <button type="submit" className="btn btn-coin flex-1 !py-2" disabled={busy}>保存</button>
            <button type="button" className="btn btn-ghost flex-1 !py-2" onClick={() => { setMode("view"); resetForm(); setError(null); }}>やめる</button>
          </div>
        </form>
      )}

      {mode === "remove" && (
        <div className="mt-3 space-y-3 rounded-xl border-2 border-[var(--ng)]/70 bg-[var(--ng)]/10 p-3" role="group" aria-label={`${child.nickname}さんを削除`}>
          <FormMessage error={error} />
          {removeStep === 1 ? (
            <>
              <p className="text-sm font-bold">{child.nickname}さんの情報と、これまでの学習記録（レッスン・コイン・モンスターなど）をすべて削除します。元に戻すことはできません。</p>
              <div className="flex gap-2">
                <button type="button" className="btn btn-berry flex-1 !py-2 text-sm" onClick={() => setRemoveStep(2)}>削除にすすむ</button>
                <button type="button" className="btn btn-ghost flex-1 !py-2 text-sm" onClick={() => setMode("view")}>やめる</button>
              </div>
            </>
          ) : (
            <>
              <p className="text-sm font-black">本当に {child.nickname}さんを削除しますか？</p>
              <div className="flex gap-2">
                <button type="button" className="btn btn-berry flex-1 !py-2 text-sm" disabled={busy} onClick={() => void remove()}>{busy ? "削除しています…" : "削除する"}</button>
                <button type="button" className="btn btn-ghost flex-1 !py-2 text-sm" onClick={() => setMode("view")}>やめる</button>
              </div>
            </>
          )}
        </div>
      )}
    </article>
  );
}

/** loop136: 学年を おくるか（いまの 学年 null は えらびなおした ときだけ）。おくらない ときは undefined */
export function gradeChangeToSend(current: number | null | undefined, picked: number, touched: boolean): number | undefined {
  if (current == null) return touched ? picked : undefined;
  // loop152: 名前を なおす だけなら おくらない（中学生に なった 6年の 子は 6 と 見えて いて、おくると 1年 さげて しまい 6年の 漢字が かなに もどった）
  return touched || picked !== current ? picked : undefined;
}

export function GradeSelect({ value, onChange, id }: { value: number | null; onChange: (g: number) => void; id: string }) {
  return (
    <fieldset>
      <legend className="mb-1 text-sm font-black">学年</legend>
      <div className="grid grid-cols-6 gap-1.5" role="radiogroup">
        {GRADES.map((g) => (
          <label key={g} className={`cursor-pointer rounded-lg border-2 py-1.5 text-center text-sm font-black transition ${value === g ? "border-[var(--volt)] bg-[var(--volt)]/20 text-[var(--volt)]" : "border-[var(--gold)]/40 bg-black/30"}`}>
            <input type="radio" name={id} value={g} checked={value === g} onChange={() => onChange(g)} onClick={() => onChange(g)} className="sr-only" />
            {g}<span className="text-xs">年</span>
          </label>
        ))}
      </div>
      {/* loop152: 春休みに「新4年生」の 4 を えらぶと 4月に 5年に なり、まだ ならって いない 漢字が 出た（4月に 自動で 上がる ことを どこにも 書いて いなかった） */}
      <p className="mt-1 text-xs text-[var(--ink-2)]">{gradeHintJa()}</p>
    </fieldset>
  );
}

/** loop152: 学年の えらびかたの 1行（3月は「4月からの 学年」を えらばない ように） */
export function gradeHintJa(now = new Date()): string {
  const base = "いまの学年を選んでください（毎年4月に自動で1つ上がります）。";
  return localDate(now).slice(5, 7) === "03" ? `${base}3月中は、4月からの新しい学年ではなく、いまの学年を選んでください。` : base;
}
