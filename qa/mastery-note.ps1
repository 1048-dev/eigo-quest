& {
$M = Join-Path (Join-Path $HOME "eigo-quest-night") "night-logs\master"
$PlanFile = Join-Path $M "PLAN.md"
if (-not (Test-Path $PlanFile)) { Write-Host "STOP: PLAN.md not found." -ForegroundColor Red; return }
if (-not (Select-String -Path $PlanFile -Pattern "Update Dec 16 mastery" -Quiet)) {
Add-Content -Path $PlanFile -Encoding UTF8 -Value @'

## Update Dec 16 mastery (owner's decision - do it in the next loop)
The owner chose the recommendation about "総合習得率" (it goes down over time, 66% -> 37% in 35 days, and parents may be disappointed):
- On the parent page, the weekly view and the monthly PDF/LINE report, the BIG main number becomes a number that only grows:
  "おぼえた たんご ○○こ" (words the child has learned / can recall well; it must never go down because new words were added).
  Also show this week's increase, e.g. "+12 こ（今週）".
- Show the recall rate only small, as a note, with a friendly short Japanese explanation, e.g. "いま 思い出せる 割合 37%（あたらしい
  ことばが ふえると 一時的に 下がります）". Do not show it as a big score or in red.
- Keep the child screens unchanged. Keep every check passing, run check:all, deploy, and report in MORNING.md (Japanese, short) with a screenshot.
'@
}
Write-Host "OK. The mastery note was added. EIGO QUEST does it in the next round. Close THIS window only (not the blue one)." -ForegroundColor Green
}
