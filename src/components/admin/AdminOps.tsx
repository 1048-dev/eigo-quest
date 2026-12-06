/**
 * FINAL 8: 運営ページの 道具（サーバーで 描くだけ・JS なし）。
 *  つながりの 状態・エラーの 一覧・ご家庭を さがす・無料体験を のばす・テストメール
 */
import type { IntegrationRow } from "@/lib/admin/integrations";
import type { FamilyView } from "@/lib/admin/tools";
import type { ErrorSummaryRow } from "@/lib/ops/errorLog";

const jaDateTime = (iso: string) =>
  new Intl.DateTimeFormat("ja-JP", { timeZone: "Asia/Tokyo", month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date(iso));
const jaDate = (iso: string) => new Intl.DateTimeFormat("ja-JP", { timeZone: "Asia/Tokyo", year: "numeric", month: "numeric", day: "numeric" }).format(new Date(iso));
const gradeJa = (g: number | null) => (g == null ? "—" : g === 0 ? "未就学" : `小${g}`);

const LEVEL: Record<IntegrationRow["level"], { label: string; color: string }> = {
  ok: { label: "OK", color: "#15803d" },
  warn: { label: "要確認", color: "#b45309" },
  off: { label: "未設定", color: "#6b7280" },
};

export const NOTICE_JA: Record<string, string> = {
  extended: "無料体験をのばしました。",
  subscribed: "お申し込みずみのご家庭です。期間の変更は決済代行のダッシュボードで行ってください。",
  bad_days: "日数は 1〜60 で入力してください。",
  not_found: "ご家庭が見つかりませんでした。",
  notfound: "ご家庭が見つかりませんでした（メールアドレスは登録したときのもの、または F-xxxxxx の記号で）。",
  "mail-ok": "テストメールを送りました。届いたか受信箱（迷惑メールも）を確認してください。",
  "mail-ng": "テストメールを送れませんでした。下の「つながりの状態」のメールの行と、エラーの一覧を確認してください。",
  many: "操作が多すぎます。しばらくしてからお試しください。",
  bad: "入力を読み取れませんでした。",
  error: "エラーが起きました。エラーの一覧を確認してください。",
};

function Box({ id, title, note, children }: { id?: string; title: string; note?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mt-4 rounded-2xl bg-white p-4 text-[#1f2937] shadow">
      <h2 className="text-lg font-black">{title}</h2>
      {note && <p className="mt-1 text-xs text-[#4b5563]">{note}</p>}
      <div className="mt-3">{children}</div>
    </section>
  );
}

export function AdminOps({ integrations, errors, family, notice }: { integrations: IntegrationRow[]; errors: ErrorSummaryRow[] | null; family: FamilyView | null; notice: string | null }) {
  const input = "rounded-lg border border-[#cbd5e1] px-3 py-2 text-base";
  const button = "rounded-lg bg-[#2563eb] px-4 py-2 text-sm font-bold text-white";
  return (
    <>
      {notice && NOTICE_JA[notice] && <p role="status" className="mt-4 rounded-xl bg-[#eff6ff] p-3 text-sm font-bold text-[#1e3a8a]">{NOTICE_JA[notice]}</p>}

      <Box title="つながりの状態" note="環境変数を見ているだけです（キーの値は表示しません）。「要確認」「未設定」の手順は docs/final/OWNER-TODO.md にあります。">
        <ul className="divide-y divide-[#f3f4f6] text-sm">
          {integrations.map((r) => (
            <li key={r.key} className="flex flex-wrap items-baseline gap-x-3 gap-y-1 py-1.5">
              <span className="w-16 shrink-0 text-xs font-black" style={{ color: LEVEL[r.level].color }}>{LEVEL[r.level].label}</span>
              <span className="font-bold">{r.labelJa}</span>
              <span className="text-xs text-[#4b5563]">{r.detailJa}{r.todo && r.level !== "ok" ? `（OWNER-TODO「${r.todo}」）` : ""}</span>
            </li>
          ))}
        </ul>
      </Box>

      <Box title="エラー（直近7日）" note="同じエラーをまとめて、回数の多い順に表示します。個人情報（メール・名前・こどもの答え）は記録していません。30日で消えます。詳しい時刻は Vercel の Runtime Logs で見られます。">
        {errors == null ? <p className="text-sm">データベースに接続できないため表示できません。</p> : errors.length === 0 ? <p className="text-sm">エラーはありません。</p> : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-xs tabular-nums">
              <thead className="text-[#4b5563]"><tr><th className="py-1">回数</th><th>日数</th><th>最後</th><th>場所</th><th>種類</th><th>内容</th></tr></thead>
              <tbody>
                {errors.map((e, i) => (
                  <tr key={i} className="border-t border-[#f3f4f6] align-top">
                    <td className="py-1 font-bold">{e.count}</td>
                    <td>{e.days}</td>
                    <td>{jaDateTime(e.lastAt)}</td>
                    <td className="font-mono">{e.source === "client" ? "ブラウザ" : "サーバー"} {e.scope}</td>
                    <td className="font-mono">{e.name}{e.code ? ` (${e.code})` : ""}</td>
                    <td className="break-words">{e.message ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Box>

      <Box id="family" title="ご家庭をさがす" note="お問い合わせへの対応用です。登録したメールアドレス、または上の表の記号（F-xxxxxx）で探します。退会・返金はここではできません（退会はご本人が保護者ページで、返金・解約は決済代行のダッシュボードで）。">
        <form method="post" action="/api/admin/tools" className="flex flex-wrap items-end gap-2">
          <input type="hidden" name="action" value="lookup" />
          <label className="text-sm font-bold">メールアドレス または 記号
            <input name="q" required maxLength={254} autoComplete="off" className={`${input} mt-1 block w-72`} />
          </label>
          <button type="submit" className={button}>さがす</button>
        </form>
        {family && (
          <div className="mt-4 rounded-xl border border-[#e5e7eb] p-3 text-sm">
            <p className="font-black">ご家庭 {family.familyAnonId}<span className="ml-2 text-xs font-normal text-[#4b5563]">{family.maskedEmail ?? "メールなし（LINE で登録）"}・登録 {jaDate(family.createdAt)}</span></p>
            <p className="mt-1 text-xs text-[#4b5563]">
              パスワード {family.hasPassword ? "あり" : "なし"}・暗証番号 {family.hasPin ? "あり" : "未設定"}・LINE {family.lineLinked ? "連携ずみ" : "なし"}
              {family.lineLinked ? `（公式アカウント ${family.lineFriend == null ? "不明" : family.lineFriend ? "友だち" : "友だちではない"}・毎月のレポート ${family.lineMonthlyEnabled ? "受け取る" : "止めている"}）` : ""}
            </p>
            <p className="mt-2">{family.planLabelJa}</p>
            {family.canExtendTrial && (
              <form method="post" action="/api/admin/tools" className="mt-2 flex flex-wrap items-end gap-2">
                <input type="hidden" name="action" value="extend" />
                <input type="hidden" name="family" value={family.parentId} />
                <label className="text-xs font-bold">無料体験をのばす（日）
                  <input name="days" type="number" min={1} max={60} defaultValue={7} required className={`${input} mt-1 block w-24`} />
                </label>
                <button type="submit" className={button}>のばす</button>
                <span className="text-xs text-[#4b5563]">いまの終わり: {family.trialEndsAt ? jaDate(family.trialEndsAt) : "—"}（課金が無効のあいだは制限はかかりません）</span>
              </form>
            )}
            <table className="mt-3 w-full text-left text-xs tabular-nums">
              <thead className="text-[#4b5563]"><tr><th className="py-0.5">記号</th><th>ニックネーム</th><th>学年</th><th>クリア</th><th>いちばん先</th><th>最後の学習</th><th>連続</th></tr></thead>
              <tbody>
                {family.children.length === 0 ? <tr><td colSpan={7} className="py-1">お子さまの登録はありません。</td></tr> : family.children.map((c) => (
                  <tr key={c.anonId} className="border-t border-[#f3f4f6]">
                    <td className="py-0.5 font-mono">{c.anonId}</td><td>{c.nickname}</td><td>{gradeJa(c.schoolGrade)}</td><td>{c.completedLessons}</td>
                    <td>{c.furthestLesson ? `L${c.furthestLesson}` : "—"}</td><td>{c.lastActive ?? "—"}</td><td>{c.streakDays}日</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Box>

      <Box id="tools" title="メールのテスト送信" note="メールの設定（Resend など）を入れたあとに、自分のアドレスに送って届くか確かめます。">
        <form method="post" action="/api/admin/tools" className="flex flex-wrap items-end gap-2">
          <input type="hidden" name="action" value="testmail" />
          <label className="text-sm font-bold">送り先
            <input name="to" type="email" required maxLength={254} autoComplete="email" className={`${input} mt-1 block w-72`} />
          </label>
          <button type="submit" className={button}>送る</button>
        </form>
      </Box>
    </>
  );
}
