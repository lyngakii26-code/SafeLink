"""Temporary: summarise fixmyhood.json structure and check tooling."""
import json, shutil, importlib.util, os
from pathlib import Path

ROOT = Path(__file__).resolve().parent
D = json.loads((ROOT.parent / "website/src/content/fixmyhood.json").read_text(encoding="utf-8"))
out = []

def shape(v, depth=0):
    if isinstance(v, dict):
        return "{" + ", ".join(f"{k}: {shape(x, depth + 1)}" for k, x in v.items()) + "}" if depth < 3 else "{...}"
    if isinstance(v, list):
        return f"[{len(v)} x {shape(v[0], depth + 1) if v else ''}]"
    if isinstance(v, str):
        return f"str({len(v)})"
    return type(v).__name__

for k, v in D.items():
    out.append(f"{k}: {shape(v)}")

out.append("")
out.append("pptx installed: " + str(importlib.util.find_spec("pptx") is not None))
out.append("PIL installed: " + str(importlib.util.find_spec("PIL") is not None))
out.append("soffice on PATH: " + str(shutil.which("soffice")))
for p in [r"C:\Program Files\LibreOffice\program\soffice.exe", r"C:\Program Files\Microsoft Office\root\Office16\POWERPNT.EXE",
          r"C:\Program Files (x86)\Microsoft Office\root\Office16\POWERPNT.EXE"]:
    out.append(f"{p}: {os.path.exists(p)}")
(ROOT / "_inspect.txt").write_text("\n".join(out), encoding="utf-8")
