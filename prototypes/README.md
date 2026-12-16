# FixMyHood prototypes 1, 2 and 3

Three interactive prototypes that show the design journey from the first design to the final one.

| Folder | Prototype | What it shows |
|---|---|---|
| `prototype-1/` | Map-First | The first design, with 8 issues outlined on the phone |
| `prototype-2/` | Feed-First | The second design: what it fixed from Prototype 1, and its 10 remaining issues |
| `prototype-3/` | Hybrid (final) | The final design. It is the same prototype as the website, imported from `../website/src/prototype` without changes, plus a table showing where each earlier issue is fixed |

## Run

```powershell
cd C:\Users\Joy_Lyn\SafeLink\prototypes
npm.cmd install      # first time only
npm.cmd run dev      # opens http://localhost:5180
```

Pages:

- Design journey: http://localhost:5180/
- Prototype 1: http://localhost:5180/prototype-1/
- Prototype 2: http://localhost:5180/prototype-2/
- Prototype 3: http://localhost:5180/prototype-3/

## Using them in a presentation

1. Open Prototype 1 and use the phone as a resident would.
2. Select an issue in the panel on the right. The phone jumps to that screen and the problem is outlined in red. "Highlight all issues" outlines every issue on the current screen.
3. Move to Prototype 2 to show what improved, then its own issues.
4. Finish on Prototype 3 and use the table under the phone to show where each issue was fixed.
