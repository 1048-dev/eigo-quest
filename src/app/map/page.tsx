"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { WorldMap } from "@/components/map/WorldMap";
import { StatusBoard } from "@/components/game/StatusBoard";
import { TreasureAlertModal } from "@/components/common/TreasureAlertModal";
import { OfflineNote } from "@/components/common/OfflineNote";
import { AnnouncementsPanel } from "@/components/common/AnnouncementsPanel";
import { HeroScene } from "@/components/scene/HeroScene";
import { PeekCharacter } from "@/components/scene/Peek";
import { Portrait } from "@/components/characters/CharacterArt";
import { MonsterFigure } from "@/components/characters/MonsterArt";
import { apiDelete, apiGet, isUnreachable } from "@/lib/api/client";
import { hasAccountMark } from "@/lib/auth/accountMark";
import { AwayCard } from "@/components/common/AwayCard";
import { readLocalProgress } from "@/lib/offline/localProgress";
import { DEFAULT_USER, MapResponseSchema, TreasureAlertResponseSchema, type MapResponse, type TreasureAlertResponse } from "@/lib/api/contracts";
import { companionLine, OFFLINE_LINE } from "@/lib/game/companion";
import { COIN_RULES } from "@/lib/domain/config";
import { useK, useKanaMode, type KFn } from "@/lib/kana/KanaMode";
import { lastLearner, rememberLearner } from "@/lib/offline/lastLearner";
import { useOnReturn } from "@/components/common/useOnReturn";
import { FirstTimeGuide } from "@/components/common/FirstTimeGuide";

type NodeType = MapResponse["nodes"][number]["type"];

const QUEST: Record<NodeType, { text: (n: number, k: KFn) => string; icon: React.ReactNode }> = {
  LESSON: { text: (n, k) => k(`Lesson ${n} を探検する`, `Lesson ${n} を たんけん する`), icon: <Portrait id="haru" size={48} /> },
  CHECK: { text: (n, k) => k(`Lesson ${n} の復習クエスト`, `Lesson ${n} の ふくしゅうクエスト`), icon: <Portrait id="riko" size={48} ring="#ff8a3d" /> },
  MINI: { text: (_n, k) => k("宝箱のまとめテスト", "たからばこの まとめテスト"), icon: <Portrait id="kiko" size={48} ring="#9b6bff" /> },
  BOSS: { text: (_n, k) => k("遺跡のボスにいどむ！", "いせきの ボスに いどむ！"), icon: <MonsterFigure id="mon-006" size={52} /> },
};

/** 内蔵の マップを つくる 関数を よみこむ（電波が わるい ときは 2回まで やりなおす。だめなら null） */
async function loadOfflineMap(): Promise<typeof import("@/lib/offline").offlineMap | null> {
  for (let i = 0; i < 3; i++) {
    try { return (await import("@/lib/offline")).offlineMap; }
    catch { await new Promise((ok) => setTimeout(ok, 800 * (i + 1))); }
  }
  return null;
}

export default function MapPage() {
  const [data, setData] = useState<MapResponse | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  /** 改善ループ 26: ログインした 子の マップが とどかなかった（まえは Lesson 1 からの マップが 出て、きろくが きえた ように 見えた） */
  const [away, setAway] = useState<MapResponse | null>(null);
  const [offline, setOffline] = useState(false);
  const [alert, setAlert] = useState<TreasureAlertResponse | null>(null);
  const k = useK();
  const kana = useKanaMode();
  const [visit, setVisit] = useState(0);
  useOnReturn(() => setVisit((v) => v + 1));

  useEffect(() => {
    let alive = true;
    // FINAL 10: 内蔵の マップ（カリキュラム・図鑑）は さいしょの JS に 入れず、API と 同時に よみはじめる
    const offlineMod = loadOfflineMap();
    apiGet("/api/map", MapResponseSchema).then(async (r) => {
      if (!alive) return;
      // loop138: プランが おわって だれも えらべない（ステージ なしの planLocked）→ そのまま 出す
      // （まえは ステージが 0 で「とどかない」と みなされ、でんぱの カードや 内蔵の L1 マップに なった）
      if (r.ok && r.data.planLocked && !r.data.user && !r.data.offline) {
        setData(r.data);
        setOffline(false);
        return;
      }
      // サーバーに届かない・中身が空 → 内蔵データ（Lesson 1 から遊べるマップ）に切り替える
      const usable = r.ok && (r.data.nodes ?? []).length > 0;
      // もどって きた ときの 読みなおしが とどかない → いまの マップの まま
      if (visit > 0 && (!usable || r.data.offline)) return;
      // サーバーが「おためしモード」の マップを返したときも、この ブラウザで クリアした分を のせて 作りなおす
      const needLocal = !(usable && !r.data.offline) && (usable || isUnreachable(r) || (r.data.nodes ?? []).length === 0);
      let d: MapResponse = r.data;
      if (needLocal) {
        const offlineMap = await offlineMod;
        if (!alive) return;
        if (offlineMap) d = offlineMap(new Date(), readLocalProgress());
        else if (!usable) { setLoadFailed(true); return; }
        if (hasAccountMark()) { setAway(d); return; }
      }
      // かわって いなければ そのまま（場所が うごかない ように）
      // 改善ループ 51: コインや 名前だけ かわった ときも、ステージは おなじ ものを つかう（まえは もどった ときに 画面が マップまで うごいた）
      setData((prev) => {
        if (visit === 0 || !prev || JSON.stringify(prev.nodes) !== JSON.stringify(d.nodes)) return d;
        return JSON.stringify(prev) === JSON.stringify(d) ? prev : { ...d, nodes: prev.nodes };
      });
      setOffline(!!d.offline);
      // loop137: プランが おわった ときは しるしが ない（この 端末の「さいごの 子」を けさない）
      if (!d.offline && d.learnerRef) rememberLearner(d.learnerRef);
    });
    // ログイン（マップ表示）時にお宝復習アラートを判定
    apiGet("/api/treasure-alert", TreasureAlertResponseSchema).then((r) => {
      // 改善ループ 50: 出した まま 日が かわった おしらせは けす（まえは のこって、おすと「もう きえちゃった」だった）。とどかない ときは そのまま
      if (alive && r.ok && !r.data.offline) setAlert(r.data.show && r.data.alert ? r.data : null);
    });
    return () => { alive = false; };
  }, [visit]);

  if (!data && away) {
    return <AwayCard testId="map-away" note="いままでの きろくは ちゃんと のこって いるよ。" practice={{ label: "れんしゅうで あそぶ（Lesson 1 から・きろくは のこらない ことが あるよ）", onClick: () => { setData(away); setOffline(true); } }} />;
  }
  if (!data && loadFailed) {
    return (
      <div className="p-8 text-center" role="alert">
        <p className="rpg-title text-xl">{k("電波が とどかないみたい", "でんぱが とどかないみたい")}</p>
        <button className="btn btn-primary mt-4" onClick={() => window.location.reload()}>{k("もういちど 読みこむ", "もういちど よみこむ")}</button>
      </div>
    );
  }
  if (!data) return <p className="rpg-title p-8 text-center text-xl">ぼうけんの じゅんびちゅう…</p>;

  const nodes = data.nodes ?? [];
  const user = data.user ?? DEFAULT_USER;
  const cur = data.current ?? null;
  const lessonsCleared = nodes.filter((n) => n.type === "LESSON" && n.status === "CLEARED").length;
  const totalLessons = nodes.filter((n) => n.type === "LESSON").length;
  // さいごの ボスまで ぜんぶ おえた（のこるのは ふくしゅうクエストだけ）
  const allClear = nodes.length > 0 && nodes.every((n) => n.type === "CHECK" || n.status === "CLEARED");
  // いちばん新しく クリアした レッスン（きょうのまとめ用）
  const latestCleared = nodes.reduce((m, n) => (n.type === "LESSON" && n.status === "CLEARED" ? Math.max(m, n.lessonNo) : m), 0);
  const line = offline ? OFFLINE_LINE : companionLine({
    playerName: user.nickname,
    streakDays: user.streakDays,
    coins: user.coins,
    lessonsCleared,
    current: cur,
    hasTreasureAlert: !!alert?.alert,
    dayDone: data.dayDone,
    questTried: data.questTried,
    hour: new Date().getHours(),
    kana,
    pick: k,
  });

  return (
    <div className="space-y-5">
      <HeroScene title={k("英語クエスト", "えいごクエスト")} subtitle={k("ハルたちと えいごの遺跡を探検しよう！", "ハルたちと えいごの いせきを たんけん しよう！")} variant="map" />

      <OfflineNote show={offline} note="きろくは つながったら また つけられるよ" />

      {/* loop137: プランが おわって だれも えらべない ときは 0 コイン・0 日の ボードを 出さない */}
      {!(data.planLocked && !data.user) && (
        <StatusBoard playerName={user.nickname} avatar={user.avatar} coins={user.coins} streakDays={user.streakDays}
          lessonsCleared={lessonsCleared} totalLessons={totalLessons} line={line} />
      )}

      {/* FINAL 5: はじめての 子に エマせんせいの つかいかた（ふさがない カード） */}
      {!(data.planLocked && !data.user) && <FirstTimeGuide lessonsCleared={lessonsCleared} learnerRef={data.learnerRef ?? (offline ? lastLearner() : undefined)} />}

      {/* FINAL 8: おためしが おわって 申し込みが ない（課金が 有効な ときだけ）。きろくは のこる */}
      {data.planLocked && (
        <div className="card rpg-rivets flex items-center gap-3 p-4" role="status">
          <Portrait id="birimo" mood="worried" size={52} />
          <div>
            <p className="text-base font-black leading-snug">むりょうの きかんが おわったよ</p>
            <p className="mt-1 text-sm text-[var(--ink-2)]">いままでの きろくは ちゃんと のこって いるよ。おうちの ひとに 「おうちの かたの ページ」を みてもらってね。</p>
          </div>
        </div>
      )}

      {/* 改善ループ 5: ぜんぶ おえた 子。まえは「きょうの クエスト」が きえるだけで、つぎに なにを するか わからなかった */}
      {allClear && !data.planLocked && (
        <section className="card rpg-rivets p-4 text-center" data-testid="all-clear">
          <p className="font-title text-2xl text-[var(--coin)]">🎉 ぜんぶ クリア！ 🎉</p>
          <p className="mt-1 font-bold">{totalLessons}この レッスンと さいごの ボスまで やりとげたよ。ほんとうに すごい！</p>
          <p className="mt-1 text-sm text-[var(--ink-2)]">これからは アリーナと としょかんで、えいごを わすれない ように しよう。</p>
          <div className="lt-col mt-3 flex gap-3">
            <Link prefetch={false} href="/arena" className="btn btn-coin flex-1 px-2">⚔️ アリーナ</Link>
            <Link prefetch={false} href="/library" className="btn btn-primary flex-1 px-2">📚 としょかん</Link>
          </div>
        </section>
      )}

      {cur && !data.planLocked && (
        <div className="lt-stack card rpg-rivets relative mt-10 flex items-center justify-between gap-3 p-4">
          <PeekCharacter id="riko" pose="point" place="top-right" />
          <div className="lt-grow flex items-center gap-3">
            <span className="shrink-0">{QUEST[cur.type].icon}</span>
            <div>
              <p className="font-title text-xs text-[var(--gold-dark)]">きょうの クエスト</p>
              <p className="text-base font-black leading-snug">{QUEST[cur.type].text(cur.lessonNo, k)}</p>
            </div>
          </div>
          {/* 改善ループ 52: 1日の 回数を つかいきった 子。まえは「しゅっぱつ！」を おすと「きょうは ここまで」の 画面だった */}
          {cur.status === "WAIT_TOMORROW" || (cur.type === "LESSON" && data.dayDone) ? (
            <span className="text-sm font-bold text-[var(--ink-2)]">あしたまで<br />まってね 🌙</span>
          ) : (
            <Link className={`btn shrink-0 whitespace-nowrap px-4 ${cur.type === "BOSS" ? "btn-berry" : "btn-primary"}`}
              href={cur.type === "LESSON" ? `/lesson/${cur.lessonNo}` : `/test/${cur.assessmentId ?? ""}`}>しゅっぱつ！</Link>
          )}
        </div>
      )}

      {latestCleared > 0 && (
        <Link prefetch={false} href={`/recap/${latestCleared}`} className="lt-stack card rpg-rivets flex items-center justify-between gap-3 p-3">
          <span className="lt-grow flex items-center gap-3">
            <Portrait id="birimo" size={44} />
            <span>
              <span className="block text-base font-black">🎬 {k("きょうのまとめを見る", "きょうの まとめを みる")}</span>
              <span className="block text-xs text-[var(--ink-2)]">Lesson {latestCleared} を 2ふんで おさらい（{k("1日1かい", "1にち 1かい")} 🪙+5）</span>
            </span>
          </span>
          <span className="btn btn-primary shrink-0 px-3 py-2 text-sm">▶</span>
        </Link>
      )}

      <Link prefetch={false} href="/library" className="lt-stack card rpg-rivets flex items-center justify-between gap-3 p-3">
        <span className="lt-grow flex items-center gap-3">
          <Portrait id="kiko" size={44} />
          <span>
            <span className="block text-base font-black">📚 えいごの としょかん</span>
            <span className="block text-xs text-[var(--ink-2)]">おはなし・うた・フリートーク（{k("1日1かい", "1にち 1かい")} 🪙+{COIN_RULES.libraryDaily}）</span>
          </span>
        </span>
        <span className="btn btn-primary shrink-0 px-3 py-2 text-sm">▶</span>
      </Link>

      <Link prefetch={false} href="/stickers" className="lt-stack card rpg-rivets flex items-center justify-between gap-3 p-3" data-testid="stickers-link">
        <span className="lt-grow flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center text-3xl" aria-hidden>📒</span>
          <span>
            <span className="block text-base font-black">シールちょう</span>
            <span className="block text-xs text-[var(--ink-2)]">レッスンで もらった シールを みよう</span>
          </span>
        </span>
        <span className="btn btn-primary shrink-0 px-3 py-2 text-sm">▶</span>
      </Link>

      <Link prefetch={false} href="/yearly" className="lt-stack card flex items-center justify-between gap-3 p-3">
        <span className="lt-grow flex items-center gap-3">
          <span className="text-3xl" aria-hidden>🏆</span>
          <span>
            <span className="block text-base font-black">{k("年に1回の 力だめし", "1ねんに 1かいの ちからだめし")}</span>
            <span className="block text-xs text-[var(--ink-2)]">{k("聞く・読む・話す・書く で 1年の のびを たしかめよう", "きく・よむ・はなす・かく で 1ねんの のびを たしかめよう")}</span>
          </span>
        </span>
        <span className="btn btn-ghost shrink-0 px-3 py-2 text-sm">▶</span>
      </Link>

      <div className="overflow-hidden rounded-[24px] border-4 border-[var(--gold)] shadow-[0_6px_0_var(--gold-deep),0_14px_28px_rgba(0,0,0,.45)]">
        {/* 改善ループ 2: はじめての 子は 上から 見せる（まえは マップの 1ばんまで 自動で 下がり、エマせんせいの「はじめての きみへ」が 見えなかった） */}
        <WorldMap nodes={nodes} autoScroll={lessonsCleared > 0} dayDone={data.dayDone} />
      </div>

      <AnnouncementsPanel />

      {alert?.alert && (
        <TreasureAlertModal alert={alert.alert} message={alert.messageJa} onClose={() => {
          void apiDelete(`/api/treasure-alert?id=${encodeURIComponent(alert.alert!.id)}`, TreasureAlertResponseSchema);
          setAlert(null);
        }} />
      )}
    </div>
  );
}

