# Screenshots each FixMyHood prototype screen from the temporary capture page (Vite dev server on port 5199).
$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$out = Join-Path $PSScriptRoot 'assets\screens'
New-Item -ItemType Directory -Force $out | Out-Null
$log = Join-Path $PSScriptRoot '_capture_log.txt'
"start $(Get-Date)" | Out-File $log
$profile = Join-Path $env:TEMP 'fmh-chrome-capture'

$shots = @(
  @{ s = 'home'; w = 360; h = 744 }, @{ s = 'discover'; w = 360; h = 744 }, @{ s = 'details'; w = 360; h = 744 },
  @{ s = 'where'; w = 360; h = 744 }, @{ s = 'review'; w = 360; h = 744 }, @{ s = 'confirm'; w = 360; h = 744 },
  @{ s = 'detail'; w = 360; h = 744 }, @{ s = 'offline'; w = 360; h = 744 }, @{ s = 'emergency'; w = 360; h = 744 },
  @{ s = 'moderator'; w = 1040; h = 820 }
)
foreach ($x in $shots) {
  $file = Join-Path $out "$($x.s).png"
  $args = @('--headless=new', '--disable-gpu', '--hide-scrollbars', "--user-data-dir=$profile",
    '--force-device-scale-factor=2', '--default-background-color=00000000', '--virtual-time-budget=6000',
    "--window-size=$($x.w),$($x.h)", "--screenshot=$file", "http://localhost:5199/capture.html?s=$($x.s)")
  $p = Start-Process -FilePath $chrome -ArgumentList $args -Wait -PassThru -WindowStyle Hidden
  "$($x.s) exit=$($p.ExitCode) exists=$(Test-Path $file) size=$(if (Test-Path $file) { (Get-Item $file).Length })" | Out-File $log -Append
}
"done $(Get-Date)" | Out-File $log -Append
