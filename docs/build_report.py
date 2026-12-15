"""Builds FixMyHood_Case_Study_Report.docx from website/src/content/fixmyhood.json."""
import json
from pathlib import Path
from docx import Document
from docx.shared import Pt, RGBColor
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

ROOT = Path(__file__).resolve().parent
D = json.loads((ROOT.parent / "website/src/content/fixmyhood.json").read_text(encoding="utf-8"))
NAVY = RGBColor(0x0B, 0x1D, 0x36)
doc = Document()
st = doc.styles["Normal"]; st.font.name = "Calibri"; st.font.size = Pt(11)
for lvl, size in ((1, 18), (2, 14), (3, 12)):
    h = doc.styles[f"Heading {lvl}"]; h.font.color.rgb = NAVY; h.font.size = Pt(size); h.font.name = "Calibri"


def para(t, bold=False, italic=False):
    p = doc.add_paragraph(); r = p.add_run(t); r.bold = bold; r.italic = italic
    return p


def bl(items, style="List Bullet"):
    for i in items:
        doc.add_paragraph(i, style=style)


def shade(cell, hex_):
    tcPr = cell._tc.get_or_add_tcPr(); s = OxmlElement("w:shd")
    s.set(qn("w:val"), "clear"); s.set(qn("w:color"), "auto"); s.set(qn("w:fill"), hex_); tcPr.append(s)


def table(rows):
    t = doc.add_table(rows=len(rows), cols=len(rows[0])); t.style = "Table Grid"
    for ri, row in enumerate(rows):
        for ci, v in enumerate(row):
            c = t.cell(ri, ci); c.text = str(v)
            for p in c.paragraphs:
                for r in p.runs:
                    r.font.size = Pt(9.5); r.bold = ri == 0
                    if ri == 0: r.font.color.rgb = RGBColor(255, 255, 255)
            if ri == 0: shade(c, "0B1D36")
    doc.add_paragraph()


# Cover
doc.add_paragraph().add_run("SAFELINK TECHNOLOGIES").bold = True
doc.add_heading("FixMyHood: Case Study Report", 0)
para(D["tagline"], italic=True)
table([["Item", "Detail"]] + [[f["label"], f["value"]] for f in D["facts"]])
para("Contents", bold=True)
bl(["1. Project overview", "2. Problem space and user research", "3. Requirements (user, task, domain analysis and technology review)",
    "4. Design alternatives and evaluation", "5. Selected design", "6. Prototype", "7. Evaluation plan",
    "8. Outcome and insights", "9. Conclusion and next steps"], "List Paragraph")
doc.add_page_break()

doc.add_heading("1. Project overview", 1); para(D["summary"])
doc.add_heading("Deliverables", 2); bl(D["outcomes"])

doc.add_heading("2. Problem space and user research", 1)
doc.add_heading("2.1 Problem statement", 2); para(D["problemStatement"], bold=True)
doc.add_heading("2.2 Background", 2)
for p in D["problemNarrative"]: para(p)
doc.add_heading("2.3 Context of use", 2)
for c in D["contextOfUse"]: bl([f"{c['title']}: {c['text']}"])
doc.add_heading("2.4 Primary users", 2)
for u in D["primaryUsers"]: bl([f"{u['title']}: {u['text']}"])
doc.add_heading("2.5 Secondary users and stakeholders", 2)
for u in D["secondaryUsers"]: bl([f"{u['title']}: {u['text']}"])
para("Other stakeholders:", bold=True); bl(D["stakeholders"])
doc.add_heading("2.6 Personas", 2)
for p in D["personas"]:
    doc.add_heading(f"{p['name']}: {p['role']}", 3)
    para(f"\u201c{p['quote']}\u201d", italic=True); para(p["background"])
    para("Goals: " + "; ".join(p["goals"])); para("Frustrations: " + "; ".join(p["frustrations"]))
    para("Tech comfort: " + p["tech"])
doc.add_heading("2.7 Existing systems", 2)
table([["System", "Type", "Advantages", "Deficiencies"]] +
      [[e["name"], e["type"], "; ".join(e["pros"]), "; ".join(e["cons"])] for e in D["existingSystems"]])
para("Gap: " + D["gap"], bold=True)
doc.add_heading("2.8 Problems and barriers", 2)
for i, p in enumerate(D["problems"], 1): bl([f"P{i}. {p['title']}: {p['text']}"])
doc.add_heading("2.9 Opportunities for improvement", 2)
for i, p in enumerate(D["opportunities"], 1): bl([f"O{i}. {p['title']}: {p['text']}"])

doc.add_heading("3. Requirements", 1)
doc.add_heading("3.1 Task analysis (hierarchical)", 2)
para(D["tasks"]["goal"], bold=True)
for s in D["tasks"]["steps"]:
    bl([f"{s['id']}. {s['text']}"])
    for x in s.get("sub", []): doc.add_paragraph(x, style="List Bullet 2")
para("Plan: " + D["tasks"]["plan"]); para("Other tasks:", bold=True); bl(D["tasks"]["otherTasks"])
doc.add_heading("3.2 Domain analysis: routing responsibilities", 2)
table([["Category", "On campus", "Juja town and hostels", "Target"]] +
      [[r["category"], r["campus"], r["town"], r["target"]] for r in D["domainRouting"]])
doc.add_heading("3.3 Technology review", 2)
table([["Option", "Decision", "Advantages", "Limitations"]] +
      [[t["option"], t["verdict"], "; ".join(t["pros"]), "; ".join(t["cons"])] for t in D["techReview"]])
doc.add_heading("3.4 Requirements list", 2)
counts = {k: sum(1 for r in D["requirements"] if r["type"] == k) for k in ["Functional", "Usability", "Accessibility", "Data", "Ethical", "Contextual"]}
para(f"{len(D['requirements'])} requirements: " + ", ".join(f"{v} {k.lower()}" for k, v in counts.items()) + ". Priorities use MoSCoW (Must, Should, Could).")
table([["ID", "Requirement", "Type", "Priority"]] + [[r["id"], r["text"], r["type"], r["priority"]] for r in D["requirements"]])

doc.add_heading("4. Design alternatives and evaluation", 1)
for a in D["alternatives"]:
    doc.add_heading(f"{a['label']}: {a['name']}", 2); para(a["summary"])
    para("Main interaction flow:", bold=True); bl(a["flow"], "List Number")
    para("Strengths:", bold=True); bl(a["strengths"])
    para("Weaknesses:", bold=True); bl(a["weaknesses"])
    para("Accessibility and inclusion: " + a["accessibility"])
doc.add_heading("4.1 Evaluation against the guiding questions", 2)
lab = {1: "Weak", 2: "Partial", 3: "Strong"}
rows = [["Guiding question", "Feed-First", "Map-First", "Guided"]]
rows += [[q["question"]] + [lab[q["scores"][k]] for k in ("feed", "map", "guided")] for q in D["guidingQuestions"]]
rows.append(["Total (out of 24)"] + [str(sum(q["scores"][k] for q in D["guidingQuestions"])) for k in ("feed", "map", "guided")])
table(rows); para(D["scoreKey"], italic=True)

doc.add_heading("5. Selected design: Guided Step-by-Step", 1)
bl(D["selectedRationale"])
doc.add_heading("5.1 Design principles applied", 2)
for p in D["principles"]: bl([f"{p['name']}: {p['text']}"])
doc.add_heading("5.2 Evaluating throughout: design review iterations", 2)
table([["Round", "Finding", "Change"]] + [[i["round"], i["finding"], i["change"]] for i in D["iterations"]])

doc.add_heading("6. Prototype", 1)
para("The prototype is an interactive React web app with six resident screens and a responder console (website route /work/fixmyhood/prototype).")
table([["#", "Screen", "Purpose", "Description"]] + [[s["number"], s["title"], s["purpose"], s["text"]] for s in D["screens"]])
para(D["responderScreen"])
doc.add_heading("6.1 Main success path", 2); para(D["successPath"])
doc.add_heading("6.2 Error and recovery path", 2); para(D["errorPath"])
doc.add_heading("6.3 Feedback", 2); bl(D["feedbackMechanisms"])
doc.add_heading("6.4 Accessibility features", 2); bl(D["accessibilityFeatures"])
doc.add_heading("6.5 Prototype checklist", 2)
table([["Checklist item", "Where it appears"],
       ["Entry point", "Screen 1, Home"], ["Main task flow", "Screen 2, Guided reporter"],
       ["Key controls", "Category, location, evidence and send buttons"], ["Navigation", "Back on every step, Home, My reports"],
       ["Feedback", "Chat bubbles, progress bar, toasts, SMS notice"], ["Error message", "Screen 5 offline message; location-denied message in Screen 2"],
       ["Recovery option", "Outbox auto-retry and Try again; landmark picker"], ["Confirmation", "Screen 4, reference number and office"],
       ["Accessibility feature", "EN/SW toggle, text size, voice notes, labels"], ["Human support or escalation", "Talk to a person; Escalate in Screen 6"]])

ev = D["evaluation"]
doc.add_heading("7. Evaluation plan", 1)
doc.add_heading("7.1 What we want to learn", 2); bl(ev["goals"])
doc.add_heading("7.2 Methods", 2)
for m in ev["methods"]: bl([f"{m['name']}: {m['why']}"])
doc.add_heading("7.3 Participants", 2); bl(ev["participants"])
doc.add_heading("7.4 Tasks", 2)
for t in ev["tasks"]: bl([f"{t['id']}: {t['text']}"])
doc.add_heading("7.5 Success criteria", 2)
table([["Measure", "Target"]] + [[c["metric"], c["target"]] for c in ev["criteria"]])
doc.add_heading("7.6 How findings will improve the design", 2); para(ev["improvement"])
doc.add_heading("7.7 Results log (to be completed during testing)", 2)
table([["Task", "Participant", "Completed unaided?", "Time (s)", "Errors", "Notes"]] + [[t["id"], "", "", "", "", ""] for t in ev["tasks"]])

doc.add_heading("8. Outcome and insights", 1)
for i in D["insights"]: bl([f"{i['title']}: {i['text']}"])
doc.add_heading("9. Conclusion and next steps", 1)
for p in D["conclusion"]: para(p)
bl(D["nextSteps"], "List Number")

out = ROOT / "FixMyHood_Case_Study_Report.docx"
doc.save(out)
print("saved", out)
