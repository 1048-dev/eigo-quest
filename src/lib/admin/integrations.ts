/**
 * FINAL 8: 外の サービスとの つながりの 状態（運営の /admin と `npm run launch:check`）。
 * 環境変数を 見るだけ（よびださない）。秘密の 値は 返さない（あるか ないか・形が あって いるか だけ）。
 * 独自ドメインに うつした ときに よく ある まちがい（APP_BASE_URL と LINE の コールバック・差出人の ドメインが ちがう）も 見る。
 */
import { billingConfig } from "@/lib/billing/config";
import { lineLoginConfig } from "@/lib/auth/line";
import { lineMessagingConfig, canPush } from "@/lib/line/messaging";
import { mailConfig } from "@/lib/mail";

type Env = Record<string, string | undefined>;

export type IntegrationLevel = "ok" | "off" | "warn";

export interface IntegrationRow {
  key: string;
  labelJa: string;
  level: IntegrationLevel;
  detailJa: string;
  /** OWNER-TODO.md の 手順の 見出し（オーナーが すること） */
  todo?: string;
}

function hostOf(url: string | undefined | null): string | null {
  if (!url?.trim()) return null;
  try {
    return new URL(url.trim()).host.toLowerCase();
  } catch {
    return null;
  }
}

/** "英語クエスト <no-reply@example.com>" → example.com */
export function mailFromDomain(from: string | undefined | null): string | null {
  const m = /@([A-Za-z0-9.-]+)>?\s*$/.exec(from?.trim() ?? "");
  return m ? m[1]!.toLowerCase() : null;
}

/** example.com と eigo.example.com は おなじ 登録ドメイン あつかい（かんたんな 比較: うしろの 2つ） */
function sameSite(a: string, b: string): boolean {
  const tail = (h: string) => h.replace(/:\d+$/, "").split(".").slice(-2).join(".");
  return tail(a) === tail(b);
}

export function integrationStatus(env: Env = process.env): IntegrationRow[] {
  const rows: IntegrationRow[] = [];
  const isProd = env.NODE_ENV === "production" || !!env.VERCEL_ENV;
  const base = hostOf(env.APP_BASE_URL);

  // 公開 URL
  rows.push(
    !base
      ? { key: "base-url", labelJa: "公開 URL（APP_BASE_URL）", level: isProd ? "warn" : "off", detailJa: "未設定。メールの リンク・LINE の リンク・決済の 戻り先に 使います。", todo: "独自ドメイン" }
      : base.endsWith(".vercel.app")
        ? { key: "base-url", labelJa: "公開 URL（APP_BASE_URL）", level: "ok", detailJa: `${base}（Vercel の 仮の ドメイン。独自ドメインに すると 信頼されやすい）`, todo: "独自ドメイン" }
        : { key: "base-url", labelJa: "公開 URL（APP_BASE_URL）", level: "ok", detailJa: base },
  );

  // メール
  const mail = mailConfig(env);
  if (mail.provider === "outbox") {
    rows.push({ key: "mail", labelJa: "メール（パスワード再設定・確認）", level: isProd ? "warn" : "off", detailJa: `送っていません（${mail.fallbackReason ?? "送り方が 未設定"}）。本番では 再設定メールが 届きません。`, todo: "メール（Resend）" });
  } else {
    const fromDomain = mailFromDomain(mail.from);
    const mismatch = fromDomain && base && !base.endsWith(".vercel.app") && !sameSite(fromDomain, base);
    rows.push({
      key: "mail",
      labelJa: "メール（パスワード再設定・確認）",
      level: mismatch ? "warn" : "ok",
      detailJa: `${mail.provider === "resend" ? "Resend" : "SMTP"} で 送ります（差出人の ドメイン: ${fromDomain ?? "不明"}）${mismatch ? "。公開 URL と ドメインが ちがいます" : ""}`,
      todo: "メール（Resend）",
    });
  }

  // LINE ログイン
  const login = lineLoginConfig(env);
  if (!login) rows.push({ key: "line-login", labelJa: "LINE ログイン", level: "off", detailJa: "未設定（「LINEでログイン」ボタンは 出ません）。", todo: "LINE" });
  else {
    const cb = hostOf(login.callbackUrl);
    const mismatch = !!base && !!cb && cb !== base;
    rows.push({ key: "line-login", labelJa: "LINE ログイン", level: mismatch ? "warn" : "ok", detailJa: mismatch ? `コールバック（${cb}）と 公開 URL（${base}）が ちがいます。LINE Developers と LINE_LOGIN_CALLBACK_URL を そろえてください。` : `有効（コールバック: ${cb}）`, todo: "LINE" });
  }

  // LINE 公式アカウント（毎月の レポート）
  const msg = lineMessagingConfig(env);
  rows.push(
    canPush(msg)
      ? { key: "line-messaging", labelJa: "LINE 公式アカウント（毎月の レポート）", level: msg.channelSecret ? "ok" : "warn", detailJa: msg.channelSecret ? "送れます（webhook の 署名も 確認できます）" : "送れますが チャネルシークレットが ないため webhook（友だち追加の 記録）を 受けられません。", todo: "LINE" }
      : { key: "line-messaging", labelJa: "LINE 公式アカウント（毎月の レポート）", level: "off", detailJa: "送っていません（dry-run）。アクセストークン と APP_BASE_URL が 必要です。", todo: "LINE" },
  );
  if (msg.accessToken && !login) rows.push({ key: "line-pair", labelJa: "LINE の 組みあわせ", level: "warn", detailJa: "公式アカウントは ありますが LINE ログインが ありません。保護者の LINE の ID が わからないため 届きません。", todo: "LINE" });

  // 課金
  const b = billingConfig(env);
  rows.push(
    b.enabled
      ? { key: "billing", labelJa: "月額課金", level: b.keyMode === "live" ? "ok" : "warn", detailJa: b.keyMode === "live" ? "本番の キーで 有効" : "テストモードで 有効（本物の 請求は されません）", todo: "課金（Stripe）" }
      : { key: "billing", labelJa: "月額課金", level: "off", detailJa: `無効（${b.disabledReason ?? "BILLING_ENABLED が 空"}）。いまは 料金なし・制限なし。`, todo: "課金（Stripe）" },
  );

  // 定期実行
  const cron = (env.CRON_SECRET?.trim().length ?? 0) >= 16;
  rows.push({ key: "cron", labelJa: "定期実行（毎月の LINE・毎日の そうじ）", level: cron ? "ok" : isProd ? "warn" : "off", detailJa: cron ? "CRON_SECRET あり" : "CRON_SECRET が ない か 短い（16文字 以上）。定期実行は 何も しません。" });

  // AI
  rows.push(env.ANTHROPIC_API_KEY?.trim()
    ? { key: "ai", labelJa: "AI の かいわ・採点", level: "ok", detailJa: `有効（1日 ${Math.max(1, Number(env.AI_DAILY_LIMIT) || 3000)} 回まで・こえたら 台本の 返事）` }
    : { key: "ai", labelJa: "AI の かいわ・採点", level: "off", detailJa: "キーなし（台本の 返事・ルールの 採点で うごきます。問題なし）" });

  // エラーの 知らせ
  rows.push(env.ERROR_WEBHOOK_URL?.trim()
    ? { key: "error-webhook", labelJa: "エラーの 知らせ（Slack／Discord）", level: env.ERROR_WEBHOOK_URL.trim().startsWith("https://") ? "ok" : "warn", detailJa: env.ERROR_WEBHOOK_URL.trim().startsWith("https://") ? "有効（同じ エラーは 1時間に 1回）" : "https:// で はじまって いません" }
    : { key: "error-webhook", labelJa: "エラーの 知らせ（Slack／Discord）", level: "off", detailJa: "未設定（エラーは この ページの 一覧と Vercel の ログで 見られます）", todo: "エラーの 知らせ" });

  // 試験公開の 合い言葉
  rows.push(env.SITE_ACCESS_PASSWORD?.trim()
    ? { key: "gate", labelJa: "試験公開の 合い言葉", level: "ok", detailJa: "あり（合い言葉を 知っている 人だけ 入れます）。一般公開の ときに 外します。", todo: "一般公開" }
    : { key: "gate", labelJa: "試験公開の 合い言葉", level: "off", detailJa: "なし（だれでも 入れます）" });

  return rows;
}

export function integrationSummary(rows: IntegrationRow[]): { ok: number; off: number; warn: number } {
  return { ok: rows.filter((r) => r.level === "ok").length, off: rows.filter((r) => r.level === "off").length, warn: rows.filter((r) => r.level === "warn").length };
}
