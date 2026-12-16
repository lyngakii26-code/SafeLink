' Exports every slide of FixMyHood_Presentation.pptx to docs\assets\preview\slide-NN.jpg at 1920x1080.
' Usage: cscript //nologo docs\export_slides.vbs
Option Explicit
Dim fso, here, deck, outDir, logFile, app, pres, i, n, name
Set fso = CreateObject("Scripting.FileSystemObject")
here = fso.GetParentFolderName(WScript.ScriptFullName)
deck = here & "\FixMyHood_Presentation.pptx"
outDir = here & "\assets\preview"
Set logFile = fso.CreateTextFile(here & "\_export_log.txt", True)

If fso.FolderExists(outDir) Then fso.DeleteFolder outDir, True
fso.CreateFolder outDir

On Error Resume Next
Set app = CreateObject("PowerPoint.Application")
If Err.Number <> 0 Then logFile.WriteLine "ERROR starting PowerPoint: " & Err.Description : WScript.Quit 1
' Open(FileName, ReadOnly, Untitled, WithWindow)
Set pres = app.Presentations.Open(deck, True, False, False)
If Err.Number <> 0 Then logFile.WriteLine "ERROR opening deck: " & Err.Description : app.Quit : WScript.Quit 1
n = pres.Slides.Count
For i = 1 To n
  name = outDir & "\slide-" & Right("0" & i, 2) & ".jpg"
  pres.Slides(i).Export name, "JPG", 1920, 1080
  If Err.Number <> 0 Then logFile.WriteLine "ERROR slide " & i & ": " & Err.Description : Err.Clear
Next
pres.Close
app.Quit
logFile.WriteLine "exported " & n & " slides"
logFile.WriteLine "OK"
logFile.Close
