$here = 'C:\Users\Joy_Lyn\SafeLink\website'
Set-Location $here
$log = Join-Path $here 'scripts\build.log'
"start" | Out-File $log
npm.cmd run build *>> $log
"EXIT:$LASTEXITCODE" | Out-File $log -Append
npm.cmd run check:flows *>> $log
"FLOWS_EXIT:$LASTEXITCODE" | Out-File $log -Append
"DONE" | Out-File $log -Append
