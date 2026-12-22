/**
 * フロント用の安全な fetch。
 *  - 通信失敗・HTTPエラー・空のボディ・JSONでない応答（HTMLのエラーページ等）でも例外を投げない
 *  - 受け取ったデータは契約（contracts.ts）の zod スキーマで検証し、欠けた項目はデフォルト値で埋める
 * → 戻り値の `data` はいつでも「契約どおりの形」。画面側はそのまま使える。
 */
import type { z } from "zod";
import { ErrorBodySchema } from "./contracts";
import { isParentPath } from "@/lib/kana/parentPaths";

export interface ApiResult<T> {
  /** 契約どおりの形（失敗時はデフォルト値で埋めたもの） */
  data: T;
  /** HTTP 2xx かつ JSON として読めたとき true */
  ok: boolean;
  status: number;
  /** 子ども向けに表示できるエラーメッセージ */
  error: string | null;
}

const NETWORK_ERROR_KID = "つうしんが うまく いかなかったよ。すこし まって もう いっかい ためしてね。";
const SERVER_ERROR_KID = "サーバーで もんだいが おきたよ。じかんを おいて ためしてね。";
/** loop138: 子どもの 画面の 401・403（BAD_ORIGIN） */
export const LOGIN_GONE_KID = "ログインが きれたみたい。おうちの ひとに みてもらってね。";
export const PAGE_OLD_KID = "がめんが ふるく なったみたい。もういちど ひらいてね。";
/** loop150: 合い言葉の きげんが きれた（401 SITE_LOCKED）。まえは ガチャ などで「試験公開中です。合い言葉を入力してください。」が 1年の 子に */
export const SITE_LOCKED_KID = "あいことばが ひつようだよ。おうちの ひとに みてもらってね。";
/** 改善ループ 91: 保護者の 画面（おうちの方・ログイン・登録 など）では おとなの 文で（まえは おうちの方の ページにも 子どもむけの「〜よ。」が 出た） */
export const NETWORK_ERROR_ADULT = "通信がうまくいきませんでした。電波のよい場所で、少し待ってからもう一度お試しください。";
export const SERVER_ERROR_ADULT = "サーバーで問題が起きました。時間をおいてもう一度お試しください。";
const onParentPage = () => typeof window !== "undefined" && !!window.location && isParentPath(window.location.pathname);
const networkError = () => (onParentPage() ? NETWORK_ERROR_ADULT : NETWORK_ERROR_KID);
const serverError = () => (onParentPage() ? SERVER_ERROR_ADULT : SERVER_ERROR_KID);

/** レスポンス本文を安全にJSONとして読む（空・壊れたJSONは undefined） */
export function parseJsonSafely(text: string): unknown {
  if (!text || !text.trim()) return undefined;
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}

/** 任意の値を契約スキーマにかける。どんな入力でも例外にならない */
export function coerce<S extends z.ZodTypeAny>(schema: S, raw: unknown): z.output<S> {
  const input = raw && typeof raw === "object" ? raw : {};
  const r = schema.safeParse(input);
  if (r.success) return r.data;
  // スキーマが必須項目を持つ場合の最後の砦: 空オブジェクトで再挑戦
  const empty = schema.safeParse({});
  if (empty.success) return empty.data;
  throw new Error("contract schema must accept an empty object");
}

/** 中身を よむ。とどいた かたまり ごとに onChunk（ストリームが よめない ときは text()） */
async function readBody(res: Response, onChunk: () => void): Promise<string> {
  const reader = res.body && typeof res.body.getReader === "function" && typeof TextDecoder !== "undefined" ? res.body.getReader() : null;
  if (!reader) return res.text();
  const dec = new TextDecoder();
  let out = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    onChunk();
    out += dec.decode(value, { stream: true });
  }
  return out + dec.decode();
}

/** 1回分のリクエスト（タイムアウト付き）。例外は投げない */
async function requestOnce<S extends z.ZodTypeAny>(url: string, schema: S, init: RequestInit | undefined, timeoutMs: number): Promise<ApiResult<z.output<S>>> {
  const ctrl = typeof AbortController !== "undefined" ? new AbortController() : undefined;
  let timer = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs) : undefined;
  /** 改善ループ 85: 中身が とどきつづけて いる あいだは 時間ぎれに しない（とまってから timeoutMs で あきらめる） */
  const keepAlive = () => {
    if (!ctrl || timer === undefined) return;
    clearTimeout(timer);
    timer = setTimeout(() => ctrl.abort(), timeoutMs);
  };
  let res: Response;
  try {
    res = await fetch(url, {
      ...init,
      signal: ctrl?.signal,
      headers: { "content-type": "application/json", ...(init?.headers ?? {}) },
    });
  } catch {
    if (timer) clearTimeout(timer);
    return { data: coerce(schema, undefined), ok: false, status: 0, error: networkError() };
  }

  // 改善ループ 41: 時間ぎれは 中身を 読みおわるまで。まえは はじめの 返事（ヘッダー）が 来た ところで タイマーを とめて いたので、
  // 中身の とちゅうで 電波が とまると ずっと まちつづけ、「きろくを おくっているよ…」「かんがえちゅう…」の まま うごかなかった
  // 改善ループ 85: ただし 中身が すこしずつ とどいて いる あいだは まつ。まえは 中身ぜんぶを 8秒で よめないと あきらめたので、
  // よわい 電波（Slow 3G）では /api/map（約 260 KB）が 2回とも とちゅうで きれて、マップが ひらかなかった
  let text = "";
  try {
    text = await readBody(res, keepAlive);
  } catch {
    text = "";
  } finally {
    if (timer) clearTimeout(timer);
  }
  const raw = parseJsonSafely(text);
  const data = coerce(schema, raw);

  if (!res.ok) {
    const body = ErrorBodySchema.safeParse(raw ?? {});
    // loop134: 子どもの 画面（/who・アバター など）では サーバーの おとなの ことば（「ただいまアカウント機能を利用できません…」「エラーが発生しました…」）を
    // 出さない。5xx で 漢字の ある ことばは 子ども むけの ことばに かえる（暗証番号・回数の ことばは おとな むけの まま: 4xx）
    const told = body.success ? body.data.error : undefined;
    const code = raw && typeof raw === "object" && typeof (raw as { code?: unknown }).code === "string" ? (raw as { code: string }).code : "";
    // loop138: ログインが きれた（401 NOT_LOGGED_IN「ログインしてください。」）・ページが ふるい（403 BAD_ORIGIN）も 子どもの 画面では かなで
    // （まえは マップで キャラを えらぶ・/who の「はい、ひきつぐ」で 1年の 子に 漢字の 赤い 文）
    if (!onParentPage() && (code === "NOT_LOGGED_IN" || code === "BAD_ORIGIN" || code === "SITE_LOCKED")) {
      return { data, ok: false, status: res.status, error: code === "NOT_LOGGED_IN" ? LOGIN_GONE_KID : code === "SITE_LOCKED" ? SITE_LOCKED_KID : PAGE_OLD_KID };
    }
    const msg = (told && !(res.status >= 500 && !onParentPage() && /[\u4e00-\u9fff]/.test(told)) ? told : "") || (res.status >= 500 ? serverError() : networkError());
    return { data, ok: false, status: res.status, error: msg };
  }
  if (raw === undefined) {
    return { data, ok: false, status: res.status, error: serverError() };
  }
  return { data, ok: true, status: res.status, error: null };
}

/** 通信失敗（status 0）・5xx・JSONでない応答 = 「サーバーに届かなかった」扱い。画面は内蔵データに切り替える */
export function isUnreachable(r: { ok: boolean; status: number }): boolean {
  return !r.ok && (r.status === 0 || r.status >= 500 || r.status === 200);
}

/** 改善ループ 46: きろくを おくった ときに「とどかなかった」と おなじく もういちど おくれる もの（こみあって いる・時間ぎれ も） */
export const canResend = (r: { ok: boolean; status: number }): boolean => isUnreachable(r) || r.status === 408 || r.status === 429;

export interface RequestOptions { timeoutMs?: number; retries?: number }

export async function apiRequest<S extends z.ZodTypeAny>(url: string, schema: S, init?: RequestInit, opts: RequestOptions = {}): Promise<ApiResult<z.output<S>>> {
  const timeoutMs = opts.timeoutMs ?? 8000;
  // GET はつながらなければ少し待って自動でもう一回（POSTは二重送信を避けるためリトライしない）
  const retries = opts.retries ?? ((init?.method ?? "GET") === "GET" ? 1 : 0);
  let r = await requestOnce(url, schema, init, timeoutMs);
  for (let i = 0; i < retries && isUnreachable(r); i++) {
    await new Promise((ok) => setTimeout(ok, 700 * (i + 1)));
    r = await requestOnce(url, schema, init, timeoutMs);
  }
  return r;
}

export const apiGet = <S extends z.ZodTypeAny>(url: string, schema: S) => apiRequest(url, schema);

export const apiPost = <S extends z.ZodTypeAny>(url: string, schema: S, body?: unknown, opts?: RequestOptions) =>
  apiRequest(url, schema, { method: "POST", body: JSON.stringify(body ?? {}) }, opts);

/** きろくを のこす POST（レッスン完了など）: サーバーが 重くても まつ（8 秒で あきらめると 画面は クリアでも きろくが のこらない） */
export const SAVE_TIMEOUT_MS = 20_000;

export const apiDelete = <S extends z.ZodTypeAny>(url: string, schema: S) => apiRequest(url, schema, { method: "DELETE" });
