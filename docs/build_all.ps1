# Builds the slide deck and report, then copies them into the website's public folder.
$ErrorActionPreference = 'Continue'
$py = "C:\Users\Joy_Lyn\AppData\Local\Programs\Python\Python313\python.exe"
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$log = Join-Path $here 'build_log.txt'
Set-Location $here
"deck:" | Out-File $log
& $py build_deck.py 2>&1 | Out-File $log -Append
if (Test-Path build_report.py) { "report:" | Out-File $log -Append; & $py build_report.py 2>&1 | Out-File $log -Append }
$pub = Join-Path $here '..\website\public\docs'
New-Item -ItemType Directory -Force $pub | Out-Null
Get-ChildItem $here -Include *.pptx, *.docx -File -Recurse | Copy-Item -Destination $pub -Force
"copied:" | Out-File $log -Append
Get-ChildItem $pub | ForEach-Object { "$($_.Name) $($_.Length)" } | Out-File $log -Append
"DONE" | Out-File $log -Append
