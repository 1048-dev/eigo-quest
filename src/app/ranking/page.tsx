"use client";
import { useEffect, useState } from "react";
import { HeroScene } from "@/components/scene/HeroScene";
import { OfflineNote } from "@/components/common/OfflineNote";
import { Portrait } from "@/components/characters/CharacterArt";
import { apiGet } from "@/lib/api/client";
import { RankingResponseSchema, type RankingResponse } from "@/lib/api/contracts";
import type { CharacterId } from "@/lib/game/characters";
import { useK } from "@/lib/kana/KanaMode";

/** loop132: ランキングに のせる 人数（progressService の getRanking と おなじ） */
const RANKING_SHOWN = 50;

const AVATARS: CharacterId[] = ["haru", "riko", "kiko", "birimo"];

export default function RankingPage() {
  const [scope, setScope] = useState<"national" | "friends">("national");
  const [metric, setMetric] = useState<"coins" | "streak">("coins");
  /** null = よみこみちゅう */
  const [rows, setRows] = useState<RankingResponse["rows"] | null>(null);
  const [offline, setOffline] = useState(false);
  const k = useK();

  useEffect(() => {
    let alive = true;
    // 改善ループ 42: かえた すぐは からに する（まえは コインの 数が「🔥 350にち」と 出た・はじめは「まだ データが ないよ」と 出た）
    setRows(null);
    apiGet(`/api/ranking?scope=${scope}&metric=${metric}`, RankingResponseSchema).then((r) => {
      if (!alive) return;
      setRows(r.data.rows ?? []);
      setOffline(!r.ok || !!r.data.offline);
    });
    return () => { alive = false; };
  }, [scope, metric]);

  const Tab = ({ on, children, onClick }: { on: boolean; children: React.ReactNode; onClick: () => void }) => (
    <button onClick={onClick} aria-pressed={on} className={`btn flex-1 px-2 py-2 text-sm ${on ? "btn-coin" : "btn-ghost"}`}>{children}</button>
  );
  return (
    <div className="space-y-4">
      <HeroScene title="ランキング" subtitle={k("ぜんこくの冒険者と きそおう！", "ぜんこくの ぼうけんしゃと きそおう！")} variant="ranking" />
      <OfflineNote show={offline} note={k("ランキングは つながると見られるよ", "ランキングは つながると みられるよ")} />
      <div className="flex gap-2"><Tab on={scope === "national"} onClick={() => setScope("national")}>ぜんこく</Tab><Tab on={scope === "friends"} onClick={() => setScope("friends")}>かぞく</Tab></div>
      {/* loop154: コインは「いまから 7日」（月曜で きれない）→「こんしゅう」では なく「さいきん 7にち」 */}
      <div className="flex gap-2"><Tab on={metric === "coins"} onClick={() => setMetric("coins")}>{k("さいきん 7日間の コイン", "さいきん なのかかんの コイン")}</Tab><Tab on={metric === "streak"} onClick={() => setMetric("streak")}>{k("れんぞく日数", "れんぞく にっすう")}</Tab></div>
      <ol className="card rpg-rivets divide-y-2 divide-dashed divide-[var(--parchment-edge)]">
        {(rows ?? []).map((r, i) => (
          <li key={r.userId} className={`flex items-center gap-3 p-3 ${r.isMe ? "bg-[var(--surface)]" : ""}`}>
            <span className="w-8 text-center text-xl font-black">{r.rank <= 3 ? ["🥇", "🥈", "🥉"][r.rank - 1] : r.rank}</span>
            <Portrait id={r.avatar ?? AVATARS[i % AVATARS.length]} size={36} />
            <span className="flex-1 font-bold">{r.nickname}{r.isMe && <span className="ml-1 text-sm text-[var(--ink-2)]">（{k("自分", "じぶん")}）</span>}</span>
            <span className="font-black tabular-nums">{metric === "coins" ? `🪙 ${r.value}` : `🔥 ${r.value}${k("日", "にち")}`}</span>
          </li>
        ))}
        {rows === null && <li className="p-6 text-center text-[var(--ink-2)]" role="status">よみこみちゅう…</li>}
        {/* 改善ループ 125: ほかの 子だけ のって いて、じぶんの 行が ない とき（こんしゅう まだ 0 コイン など）に なにも いわなかった */}
        {!!rows?.length && !offline && !rows.some((r) => r.isMe) && <li className="p-4 text-center text-sm font-bold text-[var(--ink-2)]" data-testid="ranking-not-me">{rows.length >= RANKING_SHOWN ? k("ここには 上から 50人の 子が のって いるよ。きみも この ちょうしで がんばろう！", "ここには うえから 50にんの こが のって いるよ。きみも この ちょうしで がんばろう！") : metric === "coins" ? k("この 1週間で レッスンを クリアして コインを あつめると、きみの 名前も のるよ！", "この 1しゅうかんで レッスンを クリアして コインを あつめると、きみの なまえも のるよ！") : k("毎日 つづけると、きみの 名前も のるよ！", "まいにち つづけると、きみの なまえも のるよ！")}</li>}
        {rows?.length === 0 && <li className="p-6 text-center text-[var(--ink-2)]">{offline ? "いまは みられないよ" : metric === "coins" ? k("この 1週間で レッスンを クリアすると、ここに 名前が のるよ！", "この 1しゅうかんで レッスンを クリアすると、ここに なまえが のるよ！") : k("毎日 つづけると、ここに 名前が のるよ！", "まいにち つづけると、ここに なまえが のるよ！")}</li>}
      </ol>
    </div>
  );
}
