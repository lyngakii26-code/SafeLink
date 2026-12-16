@echo off
set LOG=c:\Users\Joy_Lyn\SafeLink\docs\_publish_log.txt
echo start %date% %time% > %LOG%
"C:\Users\Joy_Lyn\AppData\Local\Programs\Python\Python313\python.exe" c:\Users\Joy_Lyn\SafeLink\docs\build_deck.py >> %LOG% 2>&1 || (echo DECK_FAILED >> %LOG% & exit /b 1)
cscript //nologo c:\Users\Joy_Lyn\SafeLink\docs\export_slides.vbs
type c:\Users\Joy_Lyn\SafeLink\docs\_export_log.txt >> %LOG%
copy /y c:\Users\Joy_Lyn\SafeLink\docs\FixMyHood_Presentation.pptx c:\Users\Joy_Lyn\SafeLink\website\public\docs\FixMyHood_Presentation.pptx >> %LOG%
del /q c:\Users\Joy_Lyn\SafeLink\website\public\slides\*.jpg
copy /y c:\Users\Joy_Lyn\SafeLink\docs\assets\preview\*.jpg c:\Users\Joy_Lyn\SafeLink\website\public\slides\ >> %LOG%
cd /d c:\Users\Joy_Lyn\SafeLink\website
call npm run build >> %LOG% 2>&1 || (echo BUILD_FAILED >> %LOG% & exit /b 1)
call npx vercel deploy --prod --yes >> %LOG% 2>&1 || (echo DEPLOY_FAILED >> %LOG% & exit /b 1)
echo ALL_DONE >> %LOG%
