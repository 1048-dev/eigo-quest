"use client";
import { useEffect, useState } from "react";
import { MasteryRadar, TrendLine } from "@/components/dashboard/MasteryRadar";
import { StatusBoard } from "@/components/game/StatusBoard";
import { OfflineNote } from "@/components/common/OfflineNote";
import { HeroScene } from "@/components/scene/HeroScene";
import { PeekCharacter, PeekMonster } from "@/components/scene/Peek";
import { MonsterFigure } from "@/components/characters/MonsterArt";
import { Portrait } from "@/components/characters/CharacterArt";
import { apiGet } from "@/lib/api/client";
import { offlineDashboard } from "@/lib/offline";
import { AwayCard } from "@/components/common/AwayCard";
import { OtherChildCard } from "@/components/common/OtherChildCard";
import { hasAccountMark } from "@/lib/auth/accountMark";
import { DashboardResponseSchema, DEFAULT_USER, type DashboardResponse } from "@/lib/api/contracts";
import { coveragePercent, SKILL_LABELS_JA, SKILL_LABELS_KANA } from "@/lib/domain/mastery";
import { useK, useKanaMode } from "@/lib/kana/KanaMode";
import { SKILLS, type Skill } from "@/lib/domain/types";
import { arenaSurelyOpen, companionLine, OFFLINE_LINE } from "@/lib/game/companion";
import type { CharacterId } from "@/lib/game/characters";

const SHORT: Record<Skill, string> = { SCHOOL_TEST: "学校テスト", PHONICS: "フォニックス", LISTENING: "リスニング", SPEAKING: "発音", VOCABULARY: "たんご", WRITING: "書く力" };
/** run20 D: 小1・小2 */
const SHORT_KANA: Record<Skill, string> = { SCHOOL_TEST: "がっこう", PHONICS: "フォニックス", LISTENING: "リスニング", SPEAKING: "はつおん", VOCABULARY: "たんご", WRITING: "もじ" };
/** 6つの力それぞれの「担当キャラ」 */
const SKILL_BUDDY: Record<Skill, CharacterId> = { SCHOOL_TEST: "haru", PHONICS: "riko", LISTENING: "birimo", SPEAKING: "haru", VOCABULARY: "kiko", WRITING: "kiko" };
const WEAK_MONSTERS = ["mon-019", "mon-080", "mon-089", "mon-070", "mon-014"];

export default function DashboardPage() {
  const [d, setD] = useState<DashboardResponse | null>(null);
  const [offline, setOffline] = useState(false);
  /** loop138: 無料体験が おわった（402 PLAN_REQUIRED）。まえは「でんぱが とどかない」カード・まえの 数に オフラインの しるし */
  const [planEnded, setPlanEnded] = useState(false);
  const k = useK();
  const kana = useKanaMode();

  useEffect(() => {
    let alive = true;
    // loop135: はじめに 見せた 子の しるし。よみなおしで ちがう 子（べつの タブで きょうだいを えらんだ・ログインが きれた）に なったら
    // 画面は まえの 子の まま（まえは 30秒で だまって きょうだいの 名前・コインに かわった）
    let shownRef: string | undefined;
    const load = () => apiGet("/api/dashboard", DashboardResponseSchema).then((r) => {
      if (!alive) return;
      if (r.status === 402) { setPlanEnded(true); return; }
      if (r.ok && r.data.learnerRef) {
        if (shownRef?.startsWith("c") && r.data.learnerRef !== shownRef) return;
        shownRef = r.data.learnerRef; // おためしで ひらいて あとから ログインした ときは あたらしい 子に かわって よい
      }
      // 再読み込みに失敗しても、前回の正しいデータは消さない
      // DB が いっしゅん とまった ときの からっぽの データで、ログインした 子の 数を 上書きしない
      if (r.ok && !(r.data.offline && hasAccountMark())) { setD(r.data); setOffline(!!r.data.offline); return; }
      // 届かないときは内蔵データで表示（前回の正しいデータがあればそれを残す）
      setD((prev) => prev ?? offlineDashboard());
      setOffline(true);
    });
    void load();
    // 学習中もリアルタイムに更新（忘却で少しずつ下がるのも見える）
    // 改善ループ 49: 見て いない あいだは 読みに いかない（うしろの タブが 一晩 DB を よびつづけて いた）。もどったら すぐ 読む
    const id = setInterval(() => { if (!document.hidden) void load(); }, 30_000);
    const onVisible = () => { if (!document.hidden) void load(); };
    document.addEventListener("visibilitychange", onVisible);
    return () => { alive = false; clearInterval(id); document.removeEventListener("visibilitychange", onVisible); };
  }, []);

  if (planEnded) return <OtherChildCard plan />;
  if (!d) return <p className="rpg-title p-8 text-center text-xl">ステータスを よみこみちゅう…</p>;

  // 改善ループ 26: ログインした 子に「0こ・🔒」の 画面を 見せない（きろくが きえた ように 見えた）
  if (offline && d.lessonsCompleted === 0 && hasAccountMark()) return <AwayCard testId="page-away" note="いままでの きろくは ちゃんと のこって いるよ。" back={{ href: "/map", label: "マップへ" }} />;

  const user = d.user ?? DEFAULT_USER;
  const scores = d.scores;
  const weakest = d.weakest ?? [];
  const history = d.history ?? [];
  const untried = new Set(d.untried ?? []);
  const weakestSkill = d.lessonsCompleted > 0 ? d.weakSkill : null;
  const line = offline ? OFFLINE_LINE : companionLine({ playerName: user.nickname, streakDays: user.streakDays, coins: user.coins, lessonsCleared: d.lessonsCompleted, weakestSkill, status: true, kana, pick: k });

  return (
    <div className="space-y-5">
      <HeroScene title="ぼうけんの ステータス" subtitle={k("パーティの成長をチェック！", "パーティの せいちょうを チェック！")} variant="dashboard" />

      <OfflineNote show={offline} />

      <StatusBoard playerName={user.nickname} avatar={user.avatar} coins={user.coins} streakDays={user.streakDays}
        lessonsCleared={d.lessonsCompleted} totalLessons={d.totalLessons} line={line}
        extra={[
          // 改善ループ 86: 「67.2 %」が 320px で「%」だけ 2行めに → 整数で
          { label: k("ぜんぶの 力", "ぜんぶの ちから"), value: `${Math.round(d.overall)}%` },
          { label: k("学校の テスト", "がっこうの テスト"), value: untried.has("SCHOOL_TEST") ? "まだ" : `${Math.round(scores.SCHOOL_TEST ?? 0)}%` }, // loop131: 下の 表と おなじ「まだ」
          { label: k("すすんだ ところ", "すすんだ ところ"), value: coveragePercent(d.coverage) },
        ]} />

      <section className="card rpg-rivets relative mt-12 p-4">
        <PeekCharacter id="kiko" pose="wave" place="top-left" />
        <PeekMonster id="mon-055" place="top-right" />
        <h2 className="font-title text-center text-lg text-[var(--gold-dark)]">6つのちから</h2>
        <p className="text-center text-xs text-[var(--ink-2)]">{k("いま思い出せる度合い（わすれると少しずつ下がるよ）", "いま おもいだせる ぐあい（わすれると すこしずつ さがるよ）")}</p>
        <MasteryRadar axes={SKILLS.map((s) => ({ key: s, label: k(SHORT[s], SHORT_KANA[s]), value: scores[s] ?? 0 }))} />
        {/* 表ビュー（色に頼らず数値で読める） */}
        <table className="mt-2 w-full text-sm">
          <tbody>
            {SKILLS.map((s) => (
              <tr key={s} className="border-t-2 border-dashed border-[var(--parchment-edge)]">
                {/* 改善ループ 125: 「がっこうの／テスト」と 2 行に なって その 行だけ 高かった → ことばは 1 行・ゲージを みじかく */}
                <th className="whitespace-nowrap py-2 pr-2 text-left font-black">
                  <span className="mr-1 inline-block align-middle" aria-hidden><Portrait id={SKILL_BUDDY[s]} size={24} /></span>
                  {k(SHORT[s], SKILL_LABELS_KANA[s])}
                </th>
                <td className="w-1/3 py-2">
                  <div className="rpg-gauge"><span style={{ width: `${scores[s] ?? 0}%`, ["--gauge" as string]: s === weakestSkill ? "var(--berry)" : "var(--accent)" }} /></div>
                </td>
                {/* 改善ループ 127: まだ 1回も きかれて いない 力は「0%」で なく「まだ」（できない ように 見えた） */}
                <td className="w-14 py-2 text-right font-black tabular-nums" data-testid={`skill-value-${s}`}>
                  {untried.has(s) ? <span className="text-xs text-[var(--ink-2)]">まだ</span> : `${scores[s] ?? 0}%`}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {untried.size > 0 && <p className="mt-1 text-right text-xs text-[var(--ink-2)]" data-testid="skill-untried-note">{k("「まだ」は、まだ その 力の もんだいが 出て いない ところだよ", "「まだ」は、まだ その ちからの もんだいが でて いない ところだよ")}</p>}
      </section>

      <section className="card rpg-rivets relative mt-12 p-4">
        <PeekMonster id="mon-037" place="top-right" />
        <h2 className="font-title text-lg text-[var(--gold-dark)]">{k("ぜんぶの力の きろく", "ぜんぶの ちからの きろく")}</h2>
        <TrendLine points={history.map((h) => ({ date: h.date, value: h.overall }))} />
      </section>

      {weakest.length > 0 && (
        <section className="card rpg-rivets relative mt-12 p-4">
          <PeekCharacter id="haru" pose="point" place="top-right" />
          <h2 className="font-title text-lg text-[var(--gold-dark)]">わすれかけモンスター</h2>
          <ul className="lt-col-grid mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {weakest.map((w, i) => (
              <li key={w.id} className="flex items-center gap-2 rounded-xl border-2 border-[var(--gold-dark)] bg-[var(--bg)] px-2 py-1">
                <MonsterFigure id={WEAK_MONSTERS[i % WEAK_MONSTERS.length]} size={36} letter={(w.text ?? "?").slice(0, 1).toUpperCase()} />
                <span className="text-sm font-black">{w.text || "？？？"}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-[var(--ink-2)]">{arenaSurelyOpen(d.lessonsCompleted)
            ? k("復習アリーナでは、これらが 先に 出てくるよ。たおしてコインをゲット！", "ふくしゅうアリーナでは、これらが さきに でてくるよ。たおして コインを ゲット！")
            : k("まえのレッスンをもういちどやると、思い出せるよ。", "まえの レッスンを もういちど やると、おもいだせるよ。")}</p>
        </section>
      )}
    </div>
  );
}
