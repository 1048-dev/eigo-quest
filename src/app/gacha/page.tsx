"use client";
/**
 * 召喚（ガチャ）と英語モンスター図鑑（100体）。
 * - 召喚: 魔法陣の祭壇でコインまたはレアガチャ券を使い、光とともにカードが現れる
 * - 図鑑: 100体をレア度の額縁つきで並べ、まだ出会っていないモンスターはシルエットで見せる
 * データはすべて契約（lib/api/contracts.ts）どおりに受け取り、欠けていてもデフォルト値で表示する。
 */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { HeroScene } from "@/components/scene/HeroScene";
import { ErrorBanner } from "@/components/common/ErrorBanner";
import { OfflineNote } from "@/components/common/OfflineNote";
import { CoinBadge } from "@/components/common/CoinBadge";
import { MonsterCard } from "@/components/monsters/MonsterCard";
import { CompanionBubble } from "@/components/game/CompanionBubble";
import { propArt } from "@/lib/art/renderedArt";
import { apiGet, apiPost, isUnreachable } from "@/lib/api/client";
import { offlineGacha } from "@/lib/offline";
import { AwayCard } from "@/components/common/AwayCard";
import { hasAccountMark } from "@/lib/auth/accountMark";
import { CollectionResponseSchema, GachaResponseSchema, type CollectionResponse, type GachaResponse } from "@/lib/api/contracts";
import { GACHA_RULES } from "@/lib/domain/config";
import { MONSTERS, MONSTER_COUNT, RARITIES, RARITY_STYLE, resolveMonster, type Rarity } from "@/lib/game/monsters";
import { useK, useKanaMode } from "@/lib/kana/KanaMode";
import { summonedLine } from "@/lib/game/companion";

type Filter = "ALL" | Rarity;

/** 改善ループ 125: はじめに 見せる「まだ であって いない」カードの 数（3 れつ × 3） */
const UNKNOWN_PREVIEW = 9;
const RATE_ROWS: Rarity[] = ["LEGENDARY", "EPIC", "RARE", "COMMON"];
const pct = (n: number) => `${Math.round(n * 1000) / 10}%`;

/** loop140: しょうかんの 返事も たしかめも とどかなかった とき（コインを つかったかも しれない） */
const LOST_REPLY_JA = "でんぱが とどかなかったよ。しょうかん できて いるかも しれないから、つながったら ずかんと コインを たしかめてね。";

export default function GachaPage() {
  const [col, setCol] = useState<CollectionResponse>({ owned: [], coins: 0, rareTickets: 0 });
  const [result, setResult] = useState<GachaResponse | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [offline, setOffline] = useState(false);
  const [busy, setBusy] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [filter, setFilter] = useState<Filter>("ALL");
  const [selected, setSelected] = useState<string | null>(null);
  /** 改善ループ 125: はじめの 子は 100 まい ぜんぶ「？？？」で 11,000px → まだの モンスターは さいしょの 9 ひき だけ（おすと ぜんぶ） */
  const [allUnknown, setAllUnknown] = useState(false);
  const k = useK();
  const kana = useKanaMode();

  const load = useCallback(async () => {
    const r = await apiGet("/api/monsters", CollectionResponseSchema);
    setCol(r.data); // 届かなくても空の図鑑として表示できる
    setOffline(!r.ok || !!r.data.offline);
    setLoaded(true);
  }, []);

  useEffect(() => { void load(); }, [load]);

  // loop140: しょうかんの 返事が とどかず、たしかめも できなかった（コインを つかったか わからない）→ つぎに まわす まえ・
  // 電波が もどった とき・アプリに もどった ときに ずかんと コインを 読みなおす（まえは ふるい コインの まま「もういちど おしてね」）
  const stale = useRef(false);
  const refresh = useCallback(async (): Promise<CollectionResponse | null> => {
    const now = await apiGet("/api/monsters", CollectionResponseSchema);
    if (!now.ok || now.data.offline) return null;
    stale.current = false;
    setCol(now.data);
    return now.data;
  }, []);
  useEffect(() => {
    const h = () => { if (stale.current && document.visibilityState !== "hidden") void refresh(); };
    window.addEventListener("online", h);
    document.addEventListener("visibilitychange", h);
    return () => { window.removeEventListener("online", h); document.removeEventListener("visibilitychange", h); };
  }, [refresh]);

  const ownedMap = useMemo(() => new Map((col.owned ?? []).map((o) => [o.id, o.count])), [col.owned]);
  const ownedCount = ownedMap.size;
  const list = useMemo(() => MONSTERS.filter((m) => filter === "ALL" || m.rarity === filter), [filter]);
  const unknownTotal = list.filter((m) => !ownedMap.has(m.id)).length;
  const shownList = useMemo(() => {
    if (allUnknown) return list;
    let unknown = 0;
    return list.filter((m) => ownedMap.has(m.id) || unknown++ < UNKNOWN_PREVIEW);
  }, [list, ownedMap, allUnknown]);

  const roll = async (useRareTicket: boolean) => {
    setMsg(null);
    setBusy(true);
    setResult(null);
    let base = ownedMap;
    if (stale.current) {
      const fresh = await refresh();
      if (!fresh) { setBusy(false); setMsg(LOST_REPLY_JA); return; }
      base = new Map(fresh.owned.map((o) => [o.id, o.count]));
    }
    const res = await apiPost("/api/gacha", GachaResponseSchema, { useRareTicket, learnerRef: col.learnerRef });
    // 改善ループ 4: つながって いた 子に 返事が とどかなかった → にせものの モンスターを 見せない（まえは「でた！」の あとで ずかんから きえた）。
    // サーバーには とどいて いた かも しれない ので 図鑑を 読みなおし、ふえて いれば それが 出た モンスター
    if (!offline && (isUnreachable(res) || res.data.offline)) {
      const now = await apiGet("/api/monsters", CollectionResponseSchema);
      setBusy(false);
      if (now.ok && !now.data.offline) {
        const got = now.data.owned.find((o) => o.count > (base.get(o.id) ?? 0));
        stale.current = false;
        setCol(now.data);
        if (got) { setResult({ success: true, ok: true, monster: resolveMonster(got.id), isNew: !base.has(got.id), coins: now.data.coins, rareTickets: now.data.rareTickets, reasonJa: "" } as GachaResponse); return; }
      }
      // きろくに とどいて いたか わからない（たしかめも とどかない）→ つぎは 読みなおしてから
      if (!(now.ok && !now.data.offline)) { stale.current = true; setMsg(LOST_REPLY_JA); return; }
      setMsg("でんぱが とどかなかったよ。つながったら もういちど おしてね。");
      return;
    }
    // はじめから サーバーに届かないときは「おためし召喚」（記録はされない）
    const r = isUnreachable(res) ? { ...res, ok: true, data: offlineGacha(useRareTicket) } : res;
    setBusy(false);
    // loop131: きろくされた しょうかんの あとは「おためし（きろくされない）」を けす（まえは true に するだけ）
    setOffline(!!r.data.offline);
    if (r.data.ok && r.data.monster) {
      setResult(r.data);
      // loop133: ...c で learnerRef を のこす（まえは 1かい まわすと きえて、2かいめから きょうだいの コインを つかえた）
      setCol((c) => ({
        ...c,
        coins: r.data.coins,
        rareTickets: r.data.rareTickets,
        owned: (c.owned ?? []).some((o) => o.id === r.data.monster!.id)
          ? (c.owned ?? []).map((o) => (o.id === r.data.monster!.id ? { ...o, count: o.count + 1 } : o))
          : [...(c.owned ?? []), { id: r.data.monster!.id, count: 1 }],
      }));
    } else if (r.status === 409) {
      // loop132: べつの タブで きょうだいが えらばれた（その 子の コインは つかって いない）
      // loop134: ログインが きれた ときは「べつの こ」と いわない（きょうだいが いない 家でも そう いって いた）
      setMsg(r.data.code === "LOGIN_GONE"
        ? k("ログインが 切れたみたい。おうちの 人に ログインして もらってね。コインは つかって いないよ。", "ログインが きれたみたい。おうちの ひとに ログインして もらってね。コインは つかって いないよ。")
        : k("いまは べつの こが 選ばれているよ。「だれが あそぶ？」で じぶんを 選んでね。", "いまは べつの こが えらばれているよ。「だれが あそぶ？」で じぶんを えらんでね。"));
    } else {
      setMsg(r.data.reasonJa || r.error || k("召喚できなかったよ。", "しょうかん できなかったよ。"));
    }
  };

  const got = result?.monster ? resolveMonster(result.monster.id) : null;
  const summonCircle = propArt("summon-circle");
  const sel = selected ? resolveMonster(selected) : null;

  // 改善ループ 26: ログインした 子に「ずかん 0・コイン 0」を 見せない（きろくが きえた ように 見えた）
  if (offline && loaded && ownedCount === 0 && !result && hasAccountMark()) return <AwayCard testId="page-away" note="いままでの きろくは ちゃんと のこって いるよ。" back={{ href: "/map", label: "マップへ" }} />;

  return (
    <div className="space-y-5">
      <HeroScene title="しょうかんの しんでん" subtitle={`${k("英語モンスターずかん", "えいご モンスターずかん")} ${ownedCount} / ${MONSTER_COUNT}`} variant="gacha" />
      <OfflineNote show={offline} note={"おためし しょうかんは きろくされないよ"} />

      <div className="flex items-center justify-between gap-2">
        <CompanionBubble className="flex-1" size={56} line={{ mood: "excited", text: got ? summonedLine({ stars: RARITY_STYLE[got.rarity].stars, isNew: !!result?.isNew, kana, pick: k }) : "まほうじんに コインを ささげると、モンスターが しょうかん されるビリ！" }} />
      </div>
      <div className="flex justify-end"><CoinBadge coins={col.coins} /><span className="ml-2 rounded-full border-2 border-[#3a2270] bg-[radial-gradient(120%_90%_at_50%_0%,#e9d6ff,#8a55e8_45%,#2c0f66)] px-3 py-1 text-sm font-black text-white shadow-[0_0_14px_rgba(138,85,232,.6)]">🎟️ ×{col.rareTickets}</span></div>

      {/* 召喚の祭壇 */}
      <section className="rpg-wood relative overflow-hidden p-5">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_60%,rgba(242,193,78,.25),transparent_70%)]" />
        <div className="relative grid min-h-[300px] place-items-center">
          {got ? (
            // 改善ループ 42: key に 時刻を 入れない（図鑑の しぼりこみを おすたびに 出た カードが もういちど とび出した。つぎの 召喚の まえに いちど きえるので key は いらない）
            <div className="relative">
              <div className="summon-burst pointer-events-none absolute inset-0 m-auto h-40 w-40 rounded-full bg-[radial-gradient(circle,#fff8d0,rgba(242,193,78,.6)_40%,transparent_70%)]" />
              <div className="summon-in w-[240px]"><MonsterCard id={got.id} size="lg" isNew={!!result?.isNew} /></div>
            </div>
          ) : summonCircle ? (
            // run18: 3DCG 風の 石の 魔法陣の 絵（ルーンの 文字は なし）。光は CSS で 重ねる
            <div className="relative w-[300px] max-w-full" role="img" aria-label={k("召喚の魔法陣", "しょうかんの まほうじん")}>
              <img src={summonCircle.src} alt="" width={summonCircle.w} height={summonCircle.h} decoding="async" className="relative block h-auto w-full drop-shadow-[0_14px_16px_rgba(0,0,0,.6)]" />
              <div className={`pointer-events-none absolute inset-x-[14%] top-[10%] bottom-[24%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(255,226,140,.6),rgba(255,200,90,.18)_60%,transparent)] mix-blend-screen ${busy ? "summon-charge" : "pulse-glow"}`} />
            </div>
          ) : (
            <svg viewBox="0 0 200 200" className="h-64 w-64" aria-label={k("召喚の魔法陣", "しょうかんの まほうじん")}>
              <g className={busy ? "spin-slow" : ""} style={{ transformOrigin: "100px 100px" }} filter="url(#f-bloom-gold)">
                <circle cx={100} cy={100} r={86} fill="none" stroke="#ffd96a" strokeWidth={2} />
                <circle cx={100} cy={100} r={70} fill="none" stroke="#ffd96a" strokeWidth={1} strokeDasharray="6 5" />
                <path d="M100 18 L171 141 L29 141 Z M100 182 L29 59 L171 59 Z" fill="none" stroke="#ffd96a" strokeWidth={1.4} />
                {"ABCDEFGHIJKL".split("").map((c, i) => {
                  const a = (i / 12) * Math.PI * 2;
                  return <text key={c} x={100 + Math.cos(a) * 78} y={104 + Math.sin(a) * 78} fontSize={10} textAnchor="middle" fill="#ffe7a0" fontFamily="Georgia, serif">{c}</text>;
                })}
              </g>
              <circle cx={100} cy={100} r={30} fill="url(#g-magic)" className="pulse-glow" />
            </svg>
          )}
        </div>
        {/* 改善ループ 4: おした ボタンの すぐ 上に（まえは ページの いちばん 上で、おした 子には 見えなかった） */}
        <div className="relative mt-3" data-testid="gacha-message"><ErrorBanner message={msg} /></div>
        <div className="lt-col relative mt-4 flex gap-3">
          {/* run20: かなの 文は ながいので、ことばの きれめで 2行に できる（スマホで きれない） */}
          <button className="btn btn-coin flex-1 px-2 leading-tight" disabled={busy || !loaded} onClick={() => roll(false)}><span className="whitespace-nowrap">🪙{GACHA_RULES.normalCost} で</span> <span className="whitespace-nowrap">しょうかん</span></button>
          <button className="btn btn-berry flex-1 px-2 leading-tight" disabled={busy || col.rareTickets <= 0} onClick={() => roll(true)}><span className="whitespace-nowrap">🎟️ レア</span> <span className="whitespace-nowrap">しょうかん</span></button>
        </div>
        <details className="relative mt-3 text-xs text-[var(--on-dark-2)]">
          <summary className="cursor-pointer font-bold">{k("出現率（おうちの方へ）", "でる わりあい（おうちの かたへ）")}</summary>
          <table className="mt-2 w-full">
            <thead><tr className="text-left"><th>ランク</th><th>{k("コイン召喚", "コインしょうかん")}</th><th>{k("レア召喚", "レアしょうかん")}</th></tr></thead>
            <tbody>
              {RATE_ROWS.map((r) => (
                <tr key={r}><td>{RARITY_STYLE[r].frameJa}・{k(RARITY_STYLE[r].gradeJa, RARITY_STYLE[r].gradeKana)}</td><td>{pct(GACHA_RULES.normalRates[r] ?? 0)}</td><td>{pct(GACHA_RULES.rareTicketRates[r] ?? 0)}</td></tr>
              ))}
            </tbody>
          </table>
          <p className="mt-1">{k("コインは学習でのみ手に入り、お金で買うことはできません。", "コインは べんきょう だけで もらえるよ。おかねで かう ことは できないよ。")}</p>
        </details>
      </section>

      {/* 図鑑 */}
      <section className="card rpg-rivets p-4">
        <div className="flex items-end justify-between">
          <h2 className="title-metal text-xl">{k("英語モンスターずかん", "えいご モンスターずかん")}</h2>
          <span className="font-title text-sm text-[var(--gold-dark)]">{ownedCount} / {MONSTER_COUNT}</span>
        </div>
        <div className="mt-2 rpg-gauge"><span style={{ width: `${(ownedCount / MONSTER_COUNT) * 100}%`, ["--gauge" as string]: "linear-gradient(90deg,#ffd96a,#ff9cf0,#9cf0ff)" }} /></div>
        <div className="mt-3 flex flex-wrap gap-1.5" role="tablist" aria-label={k("ランクでしぼりこむ", "ランクで しぼりこむ")}>
          {(["ALL", ...RARITIES] as Filter[]).map((f) => (
            <button key={f} role="tab" aria-selected={filter === f} onClick={() => setFilter(f)}
              className={`min-h-9 rounded-full border px-3 py-1 text-xs font-black ${filter === f ? "border-[#ffd96a] bg-[#ffd96a] text-[#2a1a03]" : "border-[#ffd96a]/40 text-[var(--ink-2)]"}`}>
              {f === "ALL" ? "すべて" : RARITY_STYLE[f].frameJa}
            </button>
          ))}
        </div>
        <ul className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
          {shownList.map((m) => {
            const count = ownedMap.get(m.id) ?? 0;
            return (
              <li key={m.id}>
                <button className="block w-full text-left" onClick={() => setSelected(count > 0 ? m.id : null)}>
                  {/* run10: 名前は カードの 文字から（No.・星・名前。まだの ときは「まだ出会っていない」）。aria-label は 見えている 文字と ずれるので つけない */}
                  <MonsterCard id={m.id} owned={count > 0} count={count} size="sm" />
                </button>
              </li>
            );
          })}
        </ul>
        {!allUnknown && unknownTotal > UNKNOWN_PREVIEW && (
          <button type="button" className="btn btn-ghost mt-3 w-full py-3 text-sm" data-testid="dex-more" onClick={() => setAllUnknown(true)}>
            ▼ まだ であって いない モンスターも みる（あと {unknownTotal - UNKNOWN_PREVIEW}ひき）
          </button>
        )}
      </section>

      {sel && (
        <div role="dialog" aria-modal className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4 backdrop-blur-sm" onClick={() => setSelected(null)}>
          <div className="w-full max-w-[280px]" onClick={(e) => e.stopPropagation()}>
            <MonsterCard id={sel.id} size="lg" count={ownedMap.get(sel.id) ?? 0} />
            <button className="btn mt-3 w-full" onClick={() => setSelected(null)}>とじる</button>
          </div>
        </div>
      )}
    </div>
  );
}
