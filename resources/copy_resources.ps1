# Copies FixMyHood project resources from ShambaHub and Downloads into SafeLink\resources (originals are left in place).
$ErrorActionPreference = 'Continue'
$res = 'C:\Users\Joy_Lyn\SafeLink\resources'
$sh  = 'C:\Users\Joy_Lyn\ShambaHub'
$dl  = 'C:\Users\Joy_Lyn\Downloads'
$log = Join-Path $res 'copy_log.txt'

foreach ($d in 'team','brief','proposals','presentation') { New-Item -ItemType Directory -Force (Join-Path $res $d) | Out-Null }

$jobs = @(
  @{ src = Join-Path $sh 'Team Roles\*.jpeg'; dst = 'team' },
  @{ src = Join-Path $sh 'HCI - Group Project -2026.pdf'; dst = 'brief' },
  @{ src = Join-Path $sh 'FixMyHood_Comprehensive_HCI_Project_Analysis.docx'; dst = 'proposals' },
  @{ src = Join-Path $sh 'FixMyHood*Hazard*.pdf'; dst = 'proposals' },
  @{ src = Join-Path $dl 'fixmyhood-hci-project-presentation.pdf'; dst = 'presentation' }
)

"Copy started $(Get-Date)" | Out-File $log
foreach ($j in $jobs) {
  $items = Get-ChildItem -Path $j.src -File -ErrorAction SilentlyContinue
  if (-not $items) { "MISSING  $($j.src)" | Out-File $log -Append; continue }
  foreach ($f in $items) {
    $target = Join-Path (Join-Path $res $j.dst) $f.Name
    Copy-Item -LiteralPath $f.FullName -Destination $target -Force
    $ok = (Test-Path -LiteralPath $target) -and ((Get-Item -LiteralPath $target).Length -eq $f.Length)
    "{0}  {1,9}  {2}\{3}" -f ($(if ($ok) {'OK     '} else {'FAILED '})), $f.Length, $j.dst, $f.Name | Out-File $log -Append
  }
}
"DONE" | Out-File $log -Append
