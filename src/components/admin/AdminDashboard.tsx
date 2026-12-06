/**
 * 運営ページ /admin の 画面（run16 B）。サーバーで 描くだけ（JS なしで 読める）。
 * グラフは 1 系列ずつの かんたんな 棒（色は 1 色・数字は 表でも 見られる・棒に マウスを のせると 値）。
 */
import type { AdminStats, SpeakingStats } from "@/lib/services/adminStatsService";

const BAR = "#2f6fd6";
const TRACK = "#e8edf5";

const pct = (r: number | null) => (r == null ? "—" : `${Math.round(r * 100)}%`);
const md = (d: string) => `${Number(d.slice(5, 7))}/${Number(d.slice(8, 10))}`;
const jaDateTime = (iso: string) =>
  new Intl.DateTimeFormat("ja-JP", { timeZone: "Asia/Tokyo", month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date(iso));
const gradeJa = (g: number | null) => (g == null ? "—" : g === 0 ? "未就学" : `小${g}`);

function Section({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
  return (
    <section className="mt-4 rounded-2xl bg-white p-4 text-[#1f2937] shadow">
      <h2 className="text-lg font-black">{title}</h2>
      {note && <p className="mt-1 text-xs text-[#4b5563]">{note}</p>}
      <div className="mt-3">{children}</div>
    </section>
  );
}

function Tile({ label, value, sub }: { label: string; value: string | number; sub?: string }) {
  return (
    <div className="rounded-xl border border-[#e5e7eb] p-3">
      <p className="text-xs font-bold text-[#4b5563]">{label}</p>
      <p className="mt-1 text-2xl font-black tabular-nums">{value}</p>
      {sub && <p className="text-xs text-[#6b7280]">{sub}</p>}
    </div>
  );
}

/** 日ごとの 縦棒（1 系列） */
export function DayBars({ label, unit, data }: { label: string; unit: string; data: { date: string; value: number }[] }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  const peak = data.reduce((m, d) => (d.value > m.value ? d : m), data[0] ?? { date: "", value: 0 });
  return (
    <figure>
      <div role="img" aria-label={`${label}（直近${data.length}日）`} className="flex h-36 items-end gap-[2px] border-b border-[#d1d5db]">
        {data.map((d) => (
          <div key={d.date} className="group relative flex h-full flex-1 flex-col justify-end" title={`${md(d.date)}：${d.value}${unit}`}>
            {(d === data[data.length - 1] || (d === peak && d.value > 0)) && (
              <span className="mb-0.5 text-center text-[10px] font-bold tabular-nums text-[#374151]">{d.value}</span>
            )}
            <div style={{ height: `${(d.value / max) * 100}%`, background: d.value ? BAR : "transparent", minHeight: d.value ? 2 : 0 }} className="rounded-t-[4px]" />
          </div>
        ))}
      </div>
      <div className="mt-1 flex gap-[2px] text-[9px] text-[#6b7280]">
        {data.map((d, i) => <span key={d.date} className="flex-1 text-center">{i % 2 === data.length % 2 ? "" : md(d.date)}</span>)}
      </div>
      <details className="mt-2 text-xs">
        <summary className="cursor-pointer text-[#2f6fd6]">表で見る</summary>
        <table className="mt-1 w-full text-left tabular-nums">
          <thead><tr><th className="py-0.5">日付</th><th>{label}</th></tr></thead>
          <tbody>{data.map((d) => <tr key={d.date} className="border-t border-[#f3f4f6]"><td className="py-0.5">{d.date}</td><td>{d.value}{unit}</td></tr>)}</tbody>
        </table>
      </details>
    </figure>
  );
}

/** 横棒（ステップごとの 到達など） */
function HBars({ label, rows, total }: { label: string; rows: { key: string; labelJa: string; value: number; note?: string }[]; total: number }) {
  const max = Math.max(1, total, ...rows.map((r) => r.value));
  return (
    <div role="img" aria-label={label} className="space-y-1">
      {rows.map((r) => (
        <div key={r.key} className="grid grid-cols-[8.5rem_1fr_5.5rem] items-center gap-2 text-xs" title={`${r.labelJa}：${r.value}`}>
          <span className="font-bold">{r.labelJa}</span>
          <span className="h-3 rounded-[4px]" style={{ background: TRACK }}>
            <span className="block h-3 rounded-[4px]" style={{ width: `${(r.value / max) * 100}%`, background: BAR }} />
          </span>
          <span className="tabular-nums text-[#374151]">{r.value}{r.note ? ` ${r.note}` : ""}</span>
        </div>
      ))}
    </div>
  );
}

function speakingLine(s: SpeakingStats) {
  return `${pct(s.rate)}（${s.micSuccess}/${s.micTotal}）`;
}

export function AdminLogin({ notice }: { notice: "wrong" | "many" | null }) {
  return (
    <section className="mx-auto mt-6 max-w-sm rounded-2xl bg-white p-6 text-[#1f2937] shadow">
      <h1 className="text-xl font-black">運営ページ</h1>
      <p className="mt-2 text-sm leading-relaxed">運営者専用のページです。パスワードを入力してください。</p>
      {notice === "wrong" && <p role="alert" className="mt-3 text-sm font-bold text-[#b91c1c]">パスワードが違います。もう一度入力してください。</p>}
      {notice === "many" && <p role="alert" className="mt-3 text-sm font-bold text-[#b91c1c]">入力が多すぎます。しばらく時間をおいてからお試しください。</p>}
      <form method="post" action="/api/admin/login" className="mt-4">
        <label htmlFor="eq-admin-password" className="block text-sm font-bold">パスワード</label>
        <input id="eq-admin-password" name="password" type="password" autoComplete="current-password" required maxLength={1024}
          className="mt-1 w-full rounded-lg border border-[#cbd5e1] px-3 py-2 text-base" />
        <button type="submit" className="mt-4 w-full rounded-lg bg-[#2563eb] py-3 font-bold text-white">入る</button>
      </form>
    </section>
  );
}

export function AdminDashboard({ stats, children }: { stats: AdminStats | null; children?: React.ReactNode }) {
  if (!stats) {
    return (
      <div className="pb-6">
        <section className="mt-6 rounded-2xl bg-white p-6 text-[#1f2937] shadow">
          <h1 className="text-xl font-black">運営ページ</h1>
          <p role="alert" className="mt-3 text-sm">ただいまデータベースに接続できません。しばらくしてから、もう一度ページを開いてください。</p>
        </section>
        {children}
      </div>
    );
  }
  const t = stats.totals;
  return (
    <div className="pb-6">
      <header className="mt-2 flex items-start justify-between gap-3 rounded-2xl bg-white p-4 text-[#1f2937] shadow">
        <div>
          <h1 className="text-xl font-black">運営ページ</h1>
          <p className="mt-1 text-xs text-[#4b5563]">{stats.today} 時点の集計です（日付は日本時間）。お子さまは記号とニックネームだけで表示しています。下の「ご家庭をさがす」「無料体験をのばす」「テスト送信」以外は読むだけです。</p>
        </div>
        <form method="post" action="/api/admin/logout"><button type="submit" className="whitespace-nowrap rounded-lg border border-[#cbd5e1] px-3 py-1.5 text-xs font-bold">ログアウト</button></form>
      </header>

      {children}

      <Section title="全体">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          <Tile label="ご登録のご家庭" value={t.families} sub={`お子さまを登録済み ${t.familiesWithChildren}`} />
          <Tile label="お子さま" value={t.children} sub={`ほかに おためし ${t.trialLearners}`} />
          <Tile label="きょう学習したお子さま" value={t.activeChildrenToday} sub={`直近7日で ${t.activeChildren7d}人`} />
          <Tile label="レッスン完了（14日）" value={t.lessonsCompleted14d} sub="おためしを含む" />
          <Tile label="「いってみよう」成功率" value={pct(stats.speaking.all.rate)} sub={`1回目で言えた ${pct(stats.speaking.all.firstTryRate)}`} />
          <Tile label="ご意見" value={t.feedbackCount} sub={t.averageRating == null ? "満足度 —" : `満足度の平均 ★${t.averageRating.toFixed(1)}`} />
        </div>
      </Section>

      <Section title="毎日学習したお子さま" note="レッスンのステップ・レッスン完了・テスト・コインの獲得があった日を「学習した日」として数えています（ご登録のお子さまのみ）。">
        <DayBars label="学習したお子さま" unit="人" data={stats.daily.map((d) => ({ date: d.date, value: d.activeChildren }))} />
        <p className="mt-1 text-xs text-[#6b7280]">おためしの学習者（直近14日・延べ）: {stats.daily.reduce((n, d) => n + d.activeTrial, 0)}</p>
      </Section>

      <Section title="1日のレッスン完了数" note="はじめてクリアしたレッスンの数です（おためしを含む）。">
        <DayBars label="レッスン完了" unit="回" data={stats.daily.map((d) => ({ date: d.date, value: d.lessonsCompleted }))} />
      </Section>

      <Section title="お子さまごとの進み具合" note="「止まっているところ」は、始めたけれどまだクリアしていない、いちばん新しいレッスンと、そこで最後に開いたステップです。">
        {stats.children.length === 0 ? <p className="text-sm">まだお子さまの登録はありません。</p> : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-xs tabular-nums">
              <thead className="text-[#4b5563]">
                <tr><th className="py-1">記号</th><th>ニックネーム</th><th>ご家庭</th><th>学年</th><th>クリア</th><th>いちばん先</th><th>止まっているところ</th><th>いってみよう</th><th>最後の学習</th><th>連続</th></tr>
              </thead>
              <tbody>
                {stats.children.map((c) => (
                  <tr key={c.anonId} className="border-t border-[#f3f4f6]">
                    <td className="py-1 font-mono">{c.anonId}</td>
                    <td>{c.nickname}</td>
                    <td className="font-mono">{c.familyAnonId ?? "—"}</td>
                    <td>{gradeJa(c.schoolGrade)}</td>
                    <td>{c.completedLessons}</td>
                    <td>{c.furthestLesson ? `L${c.furthestLesson}` : "—"}</td>
                    <td>{c.stoppedAt ? `L${c.stoppedAt.lessonNo}・${c.stoppedAt.labelJa}` : "—"}</td>
                    <td>{c.speaking.micTotal ? speakingLine(c.speaking) : "—"}</td>
                    <td>{c.lastActive ?? "—"}</td>
                    <td>{c.streakDays}日</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Section>

      <Section title="どこで止まったか（ステップごと）" note={`ステップの記録がある「お子さま×レッスン」${stats.funnel.started}件のうち、クリア ${stats.funnel.completed}件。棒は各ステップまで進んだ件数、右の（ ）はそこで止まっている件数です（おためしを含む。記録は run16 から）。`}>
        {stats.funnel.started === 0 ? <p className="text-sm">まだ記録はありません。</p> : (<>
          <HBars label="ステップごとの到達数" total={stats.funnel.started}
            rows={[
              { key: "start", labelJa: "レッスン開始", value: stats.funnel.started },
              ...stats.funnel.steps.filter((s) => s.reached > 0).map((s) => ({ key: s.kind, labelJa: s.labelJa, value: s.reached, note: s.stoppedHere ? `（止まり ${s.stoppedHere}）` : "" })),
              { key: "done", labelJa: "クリア", value: stats.funnel.completed },
            ]} />
          <details className="mt-3 text-xs">
            <summary className="cursor-pointer text-[#2f6fd6]">レッスンごとに見る</summary>
            <table className="mt-1 w-full text-left tabular-nums">
              <thead className="text-[#4b5563]"><tr><th className="py-0.5">レッスン</th><th>開始</th><th>クリア</th><th>止まったステップ</th></tr></thead>
              <tbody>
                {stats.lessons.map((l) => (
                  <tr key={l.lessonNo} className="border-t border-[#f3f4f6]">
                    <td className="py-0.5">L{l.lessonNo}</td><td>{l.started}</td><td>{l.completed}</td>
                    <td>{l.stopped.length ? l.stopped.map((s) => `${s.labelJa} ${s.count}`).join("・") : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </details>
        </>)}
      </Section>

      <Section title="「いってみよう」（発音チェック）" note="マイクで言えた割合です（1語・1文ごと。3回まで挑戦できます）。マイクが使えずに「いえたよ！」を押した回数は別に数えています。音声は保存していません。">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          <Tile label="成功率（全期間）" value={pct(stats.speaking.all.rate)} sub={`${stats.speaking.all.micSuccess}/${stats.speaking.all.micTotal}回`} />
          <Tile label="1回目で言えた" value={pct(stats.speaking.all.firstTryRate)} sub={`${stats.speaking.all.micFirstTry}回`} />
          <Tile label="成功率（直近14日）" value={pct(stats.speaking.last14.rate)} sub={`${stats.speaking.last14.micSuccess}/${stats.speaking.last14.micTotal}回`} />
          <Tile label="「いえたよ！」" value={stats.speaking.all.selfReported} sub="マイクなし" />
        </div>
      </Section>

      <Section title="ご意見" note="新しい順に最大500件です。">
        {stats.feedback.length === 0 ? <p className="text-sm">まだご意見はありません。</p> : (
          <ul className="space-y-2">
            {stats.feedback.map((f) => (
              <li key={f.id} className="rounded-xl border border-[#e5e7eb] p-3 text-sm">
                <p className="text-xs text-[#4b5563]">
                  {jaDateTime(f.createdAt)}・{f.pageJa}{f.lessonNo ? `（L${f.lessonNo}）` : ""}・{f.deviceJa}
                  {f.familyAnonId ? `・ご家庭 ${f.familyAnonId}` : "・ログインなし"}{f.childAnonId ? `・${f.childAnonId}` : ""}
                </p>
                <p className="mt-1">{f.rating ? <span aria-label={`満足度 ${f.rating}`}>{"★".repeat(f.rating)}{"☆".repeat(5 - f.rating)}</span> : <span className="text-xs text-[#6b7280]">満足度なし</span>}</p>
                {f.message && <p className="mt-1 whitespace-pre-wrap break-words">{f.message}</p>}
              </li>
            ))}
          </ul>
        )}
      </Section>
    </div>
  );
}
