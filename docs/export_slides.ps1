# Builds the deck from the case study content, then exports each slide to a 1920x1080 JPG for review.
# Usage: powershell -NoProfile -ExecutionPolicy Bypass -File docs\export_slides.ps1
# PowerPoint is driven from VBScript because PowerShell cannot load this machine's Office interop.
$here = $PSScriptRoot
$py = "C:\Users\Joy_Lyn\AppData\Local\Programs\Python\Python313\python.exe"
& $py (Join-Path $here 'build_deck.py') *> (Join-Path $here '_build_log.txt')
if ($LASTEXITCODE -ne 0) { "ERROR: build_deck.py failed, see _build_log.txt" | Out-File (Join-Path $here '_export_log.txt'); exit 1 }
cscript //nologo (Join-Path $here 'export_slides.vbs')
