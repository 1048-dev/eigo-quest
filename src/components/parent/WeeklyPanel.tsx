/**
 * FINAL 7: 「おうちの方」ページ — お子さまの「この1週間」と 学習レポート（PDF）・1か月ワークブック。
 *  - 7日の しるし（レッスンを した 日）・先週との くらべ・合格した テスト
 *  - この1週間に ならった こと（学校の 単元・英語の 形・テストで 見られる点・ことば・表現・フォニックス）
 *  - これから 進む 学校の 単元
 *  - 学習レポート（今月・先月）と いまの 1か月ワークブックの リンク
 */
import type { ChildOverview, WeeklyDigestView } from "@/lib/api/contracts";

/** 改善ループ 122: ならった ことは さいきんの 3つ だけ 見せて、のこりは たたむ（子ども 3人で ページが 8,000px を こえて いた） */
const LEARNED_SHOWN = 3;
/** わかちがきの 見出し: スペースで だけ 改行（.ja-prose の 中では「じ／ゅんばん」と 切れた） */
const topicClass = "[word-break:keep-all] [overflow-wrap:anywhere]";

function LearnedItem({ l }: { l: WeeklyDigestView["learned"][number] }) {
  return (
      <li>
        <details className="rounded-lg bg-black/20 px-2 py-1.5">
          <summary className="cursor-pointer text-sm">
            <span className="mr-1 text-xs text-[var(--ink-2)]">L{l.lessonNo}</span>
            <span className={`font-bold ${topicClass}`}>{l.topicJa || l.titleJa}</span>
          </summary>
          <dl className="mt-1.5 space-y-1 text-xs">
            {l.grammar && <div><dt className="inline font-bold">英語の形：</dt><dd className="inline" lang="en">{l.grammar}</dd></div>}
            {l.testPoints.length > 0 && (
              <div>
                <dt className="font-bold">学校のテストで見られる点</dt>
                <dd><ul className="list-disc pl-4">{l.testPoints.map((t) => <li key={t}>{t}</li>)}</ul></dd>
              </div>
            )}
            {l.expressions.length > 0 && (
              <div>
                <dt className="font-bold">ならった表現（おうちで声をかけてみましょう）</dt>
                <dd><ul className="pl-1">{l.expressions.map((e) => <li key={e.en}><span lang="en" className="font-bold">{e.en}</span> <span className="text-[var(--ink-2)]">{e.ja}</span></li>)}</ul></dd>
              </div>
            )}
            {l.words.length > 0 && (
              <div><dt className="inline font-bold">ことば：</dt><dd className="inline">{l.words.map((w, i) => <span key={w.en}>{i > 0 && " ／ "}<span lang="en">{w.en}</span> = {w.ja}</span>)}</dd></div>
            )}
            {l.phonics.length > 0 && <div><dt className="inline font-bold">フォニックス：</dt><dd className="inline" lang="en">{l.phonics.join(" / ")}</dd></div>}
          </dl>
        </details>
      </li>
  );
}

const linkClass = "font-bold text-[var(--sky)] underline underline-offset-4";

/** loop141: へった 週は「先週より -3回」と 出さない（旅行・かぜの 週の あと 保護者が がっかり する。先週の 回数だけ 小さく） */
export function trendJa(thisWeek: number, lastWeek: number): string {
  if (thisWeek === lastWeek) return "先週と同じ";
  const d = thisWeek - lastWeek;
  return d > 0 ? `先週より +${d}回` : `先週は ${lastWeek}回`;
}

export function WeekStrip({ week }: { week: WeeklyDigestView }) {
  return (
    <ol className="grid grid-cols-7 gap-1" aria-label="この7日間の学習">
      {week.days.map((d, i) => {
        const did = d.lessons > 0 || d.tests > 0 || d.review;
        // loop151: ● は「学習した日」と おなじ（てきとうな アリーナ だけの 日は ● に しない。テストの 回数は 出す）。古い 返事は まえの きまり
        const studied = d.studied ?? did;
        const isToday = i === week.days.length - 1;
        const label = `${Number(d.date.slice(5, 7))}月${Number(d.date.slice(8, 10))}日（${d.weekdayJa}）${did ? [d.lessons > 0 && `レッスン${d.lessons}回`, d.review && "レッスンの復習", d.tests > 0 && `テスト${d.tests}回`].filter(Boolean).join("・") : "学習なし"}`;
        return (
          <li key={d.date} aria-label={label} title={label}
            className={`flex flex-col items-center rounded-lg border py-1 text-xs font-bold ${isToday ? "border-[var(--volt)]" : "border-[var(--gold)]/30"} ${studied ? "bg-[var(--ok)]/20" : "bg-black/20"}`}>
            <span className="text-[var(--on-dark-2)]">{isToday ? "今日" : d.weekdayJa}</span>
            <span aria-hidden="true" className="text-base leading-tight">{studied ? "●" : "・"}</span>
            {/* 改善ループ 56: 復習クエストや テストだけの 日は「●」と「—」で、した のか して いない のか わからなかった */}
            <span className="whitespace-nowrap tabular-nums text-[var(--ink-2)]">{d.lessons > 0 ? `${d.lessons}回` : d.tests > 0 ? <span className="text-[10px]">テスト</span> : d.review ? <span className="text-[10px]">復習</span> : "—"}</span>
          </li>
        );
      })}
    </ol>
  );
}

export function WeeklyPanel({ week, newWords }: { week: WeeklyDigestView; newWords: number }) {
  return (
    <section className="mt-3 rounded-xl border border-[var(--gold)]/50 bg-black/25 p-3" aria-label="この1週間">
      <h4 className="text-sm font-black">この1週間</h4>
      <div className="mt-2"><WeekStrip week={week} /></div>
      {/* 改善ループ 123: 「・」が 行の はじめに きて いた → すきまで わける */}
      <p className="mt-2 flex flex-wrap items-baseline gap-x-3 text-sm">
        <span className="whitespace-nowrap font-black">レッスン {week.lessonsThisWeek}回</span>
        {/* 改善ループ 58: 登録した ばかりの お子さまに「0回（先週と同じ）」と 出て いた */}
        {/* 改善ループ 129: 先週が 0回（登録した ばかり など）は くらべない。まえは 3日まえに 登録した 子に「先週より +3回」（のびた ように 見えた）。
            weeklyDigest の ほめる 文と おなじ きまり */}
        {week.lessonsLastWeek > 0 && <span className="whitespace-nowrap -ml-3 text-xs text-[var(--ink-2)]">（{trendJa(week.lessonsThisWeek, week.lessonsLastWeek)}）</span>}
        <span className="whitespace-nowrap">学習した日 <span className="font-black">{week.studyDaysThisWeek}日</span></span>
        {week.testsPassedThisWeek > 0 && <span className="whitespace-nowrap">合格したテスト <span className="font-black">{week.testsPassedThisWeek}</span></span>}
      </p>
      {newWords > 0 && <p className="mt-1 text-sm">おぼえた たんご <span className="font-black text-[var(--ok)] tabular-nums">+{newWords}こ</span></p>}
      {week.commentJa && <p className="mt-1 text-xs text-[var(--ink-2)]">{week.commentJa}</p>}

      {week.stuck && (
        <p className="mt-2 rounded-lg border border-[var(--volt)]/60 bg-[var(--volt)]/10 p-2 text-sm" data-testid="stuck-test">
          <span className="font-black">{week.stuck.kind === "BOSS" ? "ボステスト" : "まとめテスト"}（Lesson {week.stuck.start}〜{week.stuck.end}）に挑戦中です。</span>
          <span className="mt-0.5 block text-xs">この2週間で{week.stuck.fails}回受けて、まだ合格していません。テストの結果の画面にある「まちがえた ○もんを れんしゅう」を、いっしょにやってみてください。</span>
        </p>
      )}

      {week.learned.length > 0 && (
        <div className="mt-3">
          <h5 className="text-xs font-black text-[var(--on-dark-2)]">ならったこと（学校の単元）</h5>
          <ul className="mt-1 space-y-1.5">
            {week.learned.slice(0, LEARNED_SHOWN).map((l) => <LearnedItem key={l.lessonNo} l={l} />)}
          </ul>
          {week.learned.length > LEARNED_SHOWN && (
            <details className="mt-1.5" data-testid="learned-more">
              <summary className="min-h-10 cursor-pointer py-2 text-sm font-bold text-[var(--sky)]">この1週間のほかの{week.learned.length - LEARNED_SHOWN}回も見る</summary>
              <ul className="space-y-1.5">
                {week.learned.slice(LEARNED_SHOWN).map((l) => <LearnedItem key={l.lessonNo} l={l} />)}
              </ul>
              {week.learnedMore > 0 && <p className="mt-1 text-xs text-[var(--ink-2)]">ほか {week.learnedMore}回のレッスン</p>}
            </details>
          )}
        </div>
      )}

      {week.upcoming.length > 0 && (
        <div className="mt-3">
          <h5 className="text-xs font-black text-[var(--on-dark-2)]">これから学ぶ単元</h5>
          <ul className="mt-1 list-disc pl-5 text-xs">
            {week.upcoming.map((u) => <li key={u.lessonNo}><span className="text-[var(--ink-2)]">L{u.lessonNo}〜</span> <span className={topicClass}>{u.topicJa}</span></li>)}
          </ul>
        </div>
      )}
    </section>
  );
}

/** lineAvailable: LINE と 連携できる（改善ループ 56: まえは LINE が まだ 設定されて いない ときも「LINE と連携すると…自動で届きます」と 出て いた） */
export function ReportLinks({ childId, reports, lineAvailable = false }: { childId: string; reports: NonNullable<ChildOverview["reports"]>; lineAvailable?: boolean }) {
  if (reports.months.length === 0 && !reports.workbook) return null;
  return (
    <section className="mt-3 rounded-xl border border-[var(--gold)]/30 bg-black/20 p-3 text-sm" aria-label="学習レポートとワークブック">
      <h4 className="text-sm font-black">📄 学習レポート・ワークブック（PDF）</h4>
      <ul className="mt-1.5 space-y-1">
        {reports.months.map((m) => (
          <li key={m.month}>
            <a className={linkClass} href={`/api/parent/report?child=${encodeURIComponent(childId)}&month=${m.month}`} target="_blank" rel="noopener">
              {m.labelJa}の学習レポート
            </a>
          </li>
        ))}
        {reports.workbook && (
          <li>
            <a className={linkClass} href={reports.workbook.url} target="_blank" rel="noopener">
              1か月ワークブック No.{reports.workbook.pack}<span className="whitespace-nowrap">（Lesson {reports.workbook.start}〜{reports.workbook.end}）</span>
            </a>
          </li>
        )}
        {reports.prevWorkbook && (
          <li>
            <a className={linkClass} href={reports.prevWorkbook.url} target="_blank" rel="noopener">
              1か月ワークブック No.{reports.prevWorkbook.pack}<span className="whitespace-nowrap">（Lesson {reports.prevWorkbook.start}〜{reports.prevWorkbook.end}・復習用）</span>
            </a>
          </li>
        )}
      </ul>
      {(reports.olderWorkbooks ?? []).length > 0 && (
        // loop139: まえは 2つ だけ（1日 3レッスンの 子は 3週間で No.1・No.2 が ひらけなく なった）
        <details className="mt-1">
          <summary className="cursor-pointer text-xs font-bold text-[var(--ink-2)]">それより前のワークブック（{reports.olderWorkbooks!.length}冊）</summary>
          <ul className="mt-1 space-y-1">
            {reports.olderWorkbooks!.map((w) => (
              <li key={w.pack}>
                <a className={linkClass} href={w.url} target="_blank" rel="noopener">
                  1か月ワークブック No.{w.pack}<span className="whitespace-nowrap">（Lesson {w.start}〜{w.end}）</span>
                </a>
              </li>
            ))}
          </ul>
        </details>
      )}
      <p className="mt-1.5 text-xs text-[var(--ink-2)]">印刷してお使いいただけます。{lineAvailable && "LINE と連携すると、毎月はじめに自動で届きます。"}</p>
    </section>
  );
}
