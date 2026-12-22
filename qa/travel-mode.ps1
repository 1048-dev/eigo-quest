& {
# ===== EIGO QUEST: travel mode (remote notes + pause/stop from another computer) =====
$Work = Join-Path $HOME "eigo-quest-night"
$M = Join-Path $Work "night-logs\master"
$Master = Join-Path $M "master.ps1"
$PlanFile = Join-Path $M "PLAN.md"
if (-not (Test-Path $Master)) { Write-Host "STOP: master.ps1 not found." -ForegroundColor Red; return }
$git = (Get-Command git.exe -ErrorAction SilentlyContinue).Source
if (-not $git) { Write-Host "STOP: git not found." -ForegroundColor Red; return }
Set-Location $Work
& $git fetch -q origin owner-notes 2>&1 | Out-Null
$test = & $git show origin/owner-notes:NOTES.md 2>$null
if (-not $test) { Write-Host "STOP: cannot read owner-notes from GitHub. Nothing was changed." -ForegroundColor Red; return }

$src = Get-Content $Master -Raw
Copy-Item $Master ($Master + ".bak-travel") -Force
# 1) run until Jan 31
$src = [regex]::Replace($src, 'ParseExact\("\d{4}-\d{2}-\d{2} \d{2}:\d{2}"', 'ParseExact("2027-01-31 20:00"')
# 2) before every step: read owner-notes (PAUSE / STOP from another computer)
if ($src -notmatch 'owner-notes') {
  $hook = @'
function Run-Step($name, $prompt) {
  while ($true) {
    & $git fetch -q origin owner-notes 2>&1 | Out-Null
    $notes = (& $git show origin/owner-notes:NOTES.md 2>$null) -join "`n"
    if ($notes -match "(?m)^STOP AUTOPILOT\s*$") { Log "Owner asked to STOP (owner-notes)." "Yellow"; Remove-Item $Lock -ErrorAction SilentlyContinue; exit }
    if ($notes -match "(?m)^PAUSE AUTOPILOT\s*$") { Log "Owner asked to PAUSE (owner-notes). Check again in 30 min." "Yellow"; for ($k = 0; $k -lt 30; $k++) { Start-Sleep -Seconds 60; Awake }; continue }
    break
  }
'@
  $new = [regex]::Replace($src, 'function Run-Step\(\$name, \$prompt\) \{', [System.Text.RegularExpressions.MatchEvaluator]{ param($m) $hook }, 1)
  if ($new -eq $src) { Write-Host "STOP: could not patch master.ps1. Nothing was changed." -ForegroundColor Red; return }
  $src = $new
}
Set-Content -Path $Master -Value $src -Encoding UTF8

# 3) tell the AI to read owner-notes every loop
if (-not (Select-String -Path $PlanFile -Pattern "Update Dec 22 owner-notes" -Quiet)) {
Add-Content -Path $PlanFile -Encoding UTF8 -Value @'

## Update Dec 22 owner-notes (the owner is traveling - always)
The owner now talks to Claude from another computer. New owner instructions are written to the GitHub branch owner-notes.
At the START of every improvement loop: git fetch origin owner-notes, then read `git show origin/owner-notes:NOTES.md`
and follow every item that is not done yet (treat it like a PLAN.md update; record in PROGRESS.md which items you did).
Never push to owner-notes. Keep pushing your work to night-build after every loop as before (the owner checks it from afar).
The run now continues until 2027-01-31 20:00.
'@
}

# 4) restart the runner with the new rules (work is saved often)
Get-CimInstance Win32_Process -ErrorAction SilentlyContinue | Where-Object { $_.CommandLine -like "*night-logs\master\master.ps1*" } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
Get-CimInstance Win32_Process -ErrorAction SilentlyContinue | Where-Object { ($_.Name -match "^(claude|node)") -and ($_.CommandLine -like "*eigo-quest-night*" -or $_.CommandLine -like "*night-logs/master/PLAN.md*") } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
Remove-Item (Join-Path $M "lock.txt") -ErrorAction SilentlyContinue
Enable-ScheduledTask -TaskName "EigoQuestAutopilot" -ErrorAction SilentlyContinue | Out-Null
powercfg /change standby-timeout-ac 0 2>&1 | Out-Null
powercfg /change hibernate-timeout-ac 0 2>&1 | Out-Null
$Host.UI.RawUI.BackgroundColor = "DarkBlue"; $Host.UI.RawUI.ForegroundColor = "White"; Clear-Host
$Host.UI.RawUI.WindowTitle = "EIGO QUEST - English app autopilot"
Write-Host ""
Write-Host "  ##########################################################" -ForegroundColor Yellow
Write-Host "  ##     EIGO QUEST  (English app)  -  AUTOPILOT          ##" -ForegroundColor Yellow
Write-Host "  ##     This blue window = EIGO QUEST only.              ##" -ForegroundColor Yellow
Write-Host "  ##########################################################" -ForegroundColor Yellow
Write-Host ""
Write-Host "OK. TRAVEL MODE: runs until Jan 31. Claude can send notes, pause or stop from another computer. Leave this window open." -ForegroundColor Green
powershell.exe -NoProfile -ExecutionPolicy Bypass -File $Master
}
