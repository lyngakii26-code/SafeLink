"""Builds FixMyHood_Presentation.pptx from website/src/content/fixmyhood.json."""
import json
from pathlib import Path
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN

ROOT = Path(__file__).resolve().parent
D = json.loads((ROOT.parent / "website/src/content/fixmyhood.json").read_text(encoding="utf-8"))
NAVY, BLUE, MIST = RGBColor(0x0B, 0x1D, 0x36), RGBColor(0x2F, 0x6B, 0xFF), RGBColor(0xF5, 0xF7, 0xFB)
WHITE, GREY, LIGHT = RGBColor(255, 255, 255), RGBColor(0x47, 0x55, 0x69), RGBColor(0xB9, 0xCF, 0xFF)

prs = Presentation()
prs.slide_width, prs.slide_height = Inches(13.333), Inches(7.5)
BLANK = prs.slide_layouts[6]


def rect(s, x, y, w, h, fill, shape=MSO_SHAPE.RECTANGLE):
    r = s.shapes.add_shape(shape, Inches(x), Inches(y), Inches(w), Inches(h))
    r.fill.solid(); r.fill.fore_color.rgb = fill; r.line.fill.background(); r.shadow.inherit = False
    return r


def text(s, x, y, w, h, content, size=16, color=GREY, bold=False, align=PP_ALIGN.LEFT, font="Calibri"):
    tb = s.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    tf = tb.text_frame; tf.word_wrap = True
    lines = content if isinstance(content, list) else [content]
    for i, line in enumerate(lines):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.alignment = align
        r = p.add_run(); r.text = line
        r.font.size, r.font.color.rgb, r.font.bold, r.font.name = Pt(size), color, bold, font
        p.space_after = Pt(6)
    return tb


def bullets(s, x, y, w, h, items, size=15, color=GREY):
    return text(s, x, y, w, h, [f"•  {i}" for i in items], size, color)


def slide(title, kicker=""):
    s = prs.slides.add_slide(BLANK)
    rect(s, 0, 0, 13.333, 1.25, NAVY)
    rect(s, 0, 1.25, 13.333, 0.06, BLUE)
    if kicker:
        text(s, 0.6, 0.15, 10, 0.4, kicker.upper(), 11, LIGHT, True)
    text(s, 0.6, 0.45, 12, 0.7, title, 28, WHITE, True, font="Calibri Light")
    text(s, 0.6, 7.0, 6, 0.3, "SafeLink Technologies  |  FixMyHood", 10, GREY)
    text(s, 12.2, 7.0, 0.8, 0.3, str(len(prs.slides)), 10, GREY, align=PP_ALIGN.RIGHT)
    return s


def card(s, x, y, w, h, title, body, fill=MIST, tsize=15, bsize=12):
    rect(s, x, y, w, h, fill, MSO_SHAPE.ROUNDED_RECTANGLE).adjustments[0] = 0.08
    dark = fill == NAVY
    text(s, x + 0.2, y + 0.12, w - 0.4, 0.5, title, tsize, WHITE if dark else NAVY, True)
    body_lines = body if isinstance(body, list) else [body]
    text(s, x + 0.2, y + 0.6, w - 0.4, h - 0.7, body_lines, bsize, LIGHT if dark else GREY)


def table(s, x, y, w, rows, widths, size=11, header_fill=NAVY):
    t = s.shapes.add_table(len(rows), len(rows[0]), Inches(x), Inches(y), Inches(w), Inches(0.35 * len(rows))).table
    for ci, cw in enumerate(widths):
        t.columns[ci].width = Inches(cw)
    for ri, row in enumerate(rows):
        for ci, val in enumerate(row):
            c = t.cell(ri, ci); c.text = str(val)
            c.fill.solid(); c.fill.fore_color.rgb = header_fill if ri == 0 else (WHITE if ri % 2 else MIST)
            for p in c.text_frame.paragraphs:
                for r in p.runs:
                    r.font.size = Pt(size); r.font.bold = ri == 0
                    r.font.color.rgb = WHITE if ri == 0 else NAVY
    return t


# 1 Title
s = prs.slides.add_slide(BLANK)
rect(s, 0, 0, 13.333, 7.5, NAVY)
rect(s, 9.2, -1.5, 6, 6, RGBColor(0x1B, 0x3A, 0x66), MSO_SHAPE.OVAL)
text(s, 0.9, 1.6, 9, 0.5, "SAFELINK TECHNOLOGIES  ·  CASE STUDY", 14, LIGHT, True)
text(s, 0.9, 2.2, 10, 1.4, "FixMyHood", 66, WHITE, True, font="Calibri Light")
text(s, 0.9, 3.6, 9.5, 1, D["tagline"], 22, LIGHT)
text(s, 0.9, 5.6, 10, 0.5, "Designing Practical Digital Solutions for Everyday Problems", 14, WHITE)

# 2 About
s = slide("About SafeLink Technologies", "Who we are")
text(s, 0.6, 1.6, 7.2, 2.5, ["SafeLink Technologies is a Nairobi-based product design company focused on solving real challenges in education, communities and local services across Kenya.",
     "Mission: to make essential services simple, trustworthy and accessible to every Kenyan, whatever phone they carry and whatever language they speak."], 17)
for i, (t_, b) in enumerate([("User-centred", "Research before screens"), ("Mobile-first", "Entry-level Android first"),
                             ("Inclusive", "Two languages, readable, labelled"), ("Local context", "Weak signal and informal addresses are inputs")]):
    card(s, 8.2 + (i % 2) * 2.45, 1.7 + (i // 2) * 2.3, 2.3, 2.1, t_, b)
for i, p in enumerate(["FixMyHood (featured)", "CampusPay", "MediBook", "ShopSoko"]):
    card(s, 0.6 + i * 1.8, 4.9, 1.7, 1.1, p, "", NAVY if i == 0 else MIST, 13)

# 3 Problem statement
s = slide("The problem: Juja and JKUAT Main Campus", "Discover and define")
rect(s, 0.6, 1.6, 12.1, 2.1, MIST, MSO_SHAPE.ROUNDED_RECTANGLE)
text(s, 0.9, 1.75, 11.5, 1.9, D["problemStatement"], 17, NAVY)
text(s, 0.6, 3.95, 12, 3, D["problemNarrative"][1:], 14)

# 4 Context of use
s = slide("Context of use", "Discover and define")
for i, c in enumerate(D["contextOfUse"]):
    card(s, 0.6 + (i % 3) * 4.1, 1.6 + (i // 3) * 2.65, 3.9, 2.45, c["title"], c["text"], bsize=13)

# 5 Users
s = slide("Primary and secondary users", "Users")
text(s, 0.6, 1.5, 6, 0.4, "Primary users", 18, NAVY, True)
for i, u in enumerate(D["primaryUsers"]):
    card(s, 0.6, 2.0 + i * 1.5, 5.9, 1.35, u["title"], u["text"], bsize=12)
text(s, 6.9, 1.5, 6, 0.4, "Secondary users", 18, NAVY, True)
for i, u in enumerate(D["secondaryUsers"]):
    card(s, 6.9, 2.0 + i * 0.95, 5.8, 0.85, u["title"], u["text"], tsize=12, bsize=10)

# 6 Personas
s = slide("Personas", "Users")
for i, p in enumerate(D["personas"]):
    x = 0.6 + i * 3.05
    rect(s, x, 1.6, 2.9, 5.2, MIST, MSO_SHAPE.ROUNDED_RECTANGLE).adjustments[0] = 0.05
    text(s, x + 0.2, 1.75, 2.6, 0.5, p["name"], 15, NAVY, True)
    text(s, x + 0.2, 2.2, 2.6, 0.6, p["role"], 11, BLUE, True)
    text(s, x + 0.2, 2.85, 2.6, 1.3, '"' + p["quote"] + '"', 11, NAVY)
    text(s, x + 0.2, 4.2, 2.6, 0.3, "Goals", 11, NAVY, True)
    bullets(s, x + 0.2, 4.5, 2.6, 1.2, p["goals"], 10)
    text(s, x + 0.2, 5.75, 2.6, 0.9, "Tech: " + p["tech"], 10)

# 7 Problems & opportunities
s = slide("Key problems and opportunities", "Discover and define")
text(s, 0.6, 1.45, 6, 0.4, "Problems and barriers", 17, NAVY, True)
for i, p in enumerate(D["problems"]):
    text(s, 0.6, 1.9 + i * 0.62, 6, 0.6, [f"P{i+1}  {p['title']}"], 13, NAVY, True)
text(s, 6.9, 1.45, 6, 0.4, "Opportunities", 17, NAVY, True)
for i, p in enumerate(D["opportunities"]):
    card(s, 6.9, 1.9 + i * 0.82, 5.8, 0.75, f"O{i+1}  {p['title']}", "", tsize=13)

# 8-9 Requirements
reqs = D["requirements"]
for part, chunk in enumerate([reqs[:13], reqs[13:]]):
    s = slide(f"Requirements ({part + 1} of 2)", "Establish requirements")
    rows = [["ID", "Requirement", "Type", "Priority"]] + [[r["id"], r["text"], r["type"], r["priority"]] for r in chunk]
    table(s, 0.6, 1.5, 12.1, rows, [0.6, 8.9, 1.5, 1.1], 10)

# 10 Domain + tech
s = slide("Domain analysis and technology review", "Establish requirements")
rows = [["Category", "Juja town and hostels", "Target"]] + [[r["category"], r["town"], r["target"]] for r in D["domainRouting"]]
table(s, 0.6, 1.5, 6.6, rows, [2.2, 3.3, 1.1], 10)
for i, t_ in enumerate(D["techReview"][:6]):
    card(s, 7.5 + (i % 2) * 2.7, 1.5 + (i // 2) * 1.8, 2.6, 1.65, t_["option"], t_["verdict"], tsize=11, bsize=11)

# 11 Existing systems
s = slide("How residents report today", "Existing systems")
for i, e in enumerate(D["existingSystems"]):
    card(s, 0.6 + (i % 3) * 4.1, 1.55 + (i // 3) * 2.5, 3.9, 2.35, e["name"],
         ["+ " + e["pros"][0], "- " + e["cons"][0], "- " + e["cons"][1]], tsize=13, bsize=11)
text(s, 0.6, 6.55, 12, 0.5, "Gap: " + D["gap"], 11, NAVY, True)

# 12 Alternatives
s = slide("Three design alternatives", "Design alternatives")
for i, a in enumerate(D["alternatives"]):
    x = 0.6 + i * 4.1
    fill = NAVY if a["key"] == "guided" else MIST
    dark = fill == NAVY
    rect(s, x, 1.55, 3.9, 5.25, fill, MSO_SHAPE.ROUNDED_RECTANGLE).adjustments[0] = 0.05
    text(s, x + 0.2, 1.65, 3.5, 0.4, a["label"] + (" · SELECTED" if dark else ""), 10, LIGHT if dark else BLUE, True)
    text(s, x + 0.2, 1.95, 3.5, 0.5, a["name"], 17, WHITE if dark else NAVY, True)
    text(s, x + 0.2, 2.5, 3.5, 1.2, a["summary"], 11, LIGHT if dark else GREY)
    bullets(s, x + 0.2, 3.75, 3.5, 1.4, a["strengths"][:2], 10, WHITE if dark else NAVY)
    bullets(s, x + 0.2, 4.9, 3.5, 1.0, a["weaknesses"][:2], 10, LIGHT if dark else GREY)
    text(s, x + 0.2, 5.9, 3.5, 0.9, "Accessibility: " + a["accessibility"].split(".")[0] + ".", 10, LIGHT if dark else GREY)

# 13 Guiding questions
s = slide("Evaluating the alternatives against the guiding questions", "Design alternatives")
lab = {1: "Weak", 2: "Partial", 3: "Strong"}
rows = [["Guiding question", "Feed-First", "Map-First", "Guided"]]
rows += [[q["question"], lab[q["scores"]["feed"]], lab[q["scores"]["map"]], lab[q["scores"]["guided"]]] for q in D["guidingQuestions"]]
rows.append(["Total (out of 24)"] + [str(sum(q["scores"][k] for q in D["guidingQuestions"])) for k in ("feed", "map", "guided")])
table(s, 0.6, 1.5, 12.1, rows, [6.4, 1.9, 1.9, 1.9], 12)
text(s, 0.6, 6.4, 12, 0.5, D["scoreKey"], 11)

# 14 Selected design
s = slide("Selected design: Guided Step-by-Step", "Selection")
bullets(s, 0.6, 1.55, 6.6, 5, D["selectedRationale"], 13, NAVY)
rect(s, 7.5, 1.55, 5.2, 5.25, NAVY, MSO_SHAPE.ROUNDED_RECTANGLE).adjustments[0] = 0.05
text(s, 7.7, 1.65, 4.8, 0.4, "Design principles applied", 15, WHITE, True)
text(s, 7.7, 2.15, 4.8, 4.6, [p["name"] for p in D["principles"]], 13, LIGHT)

# 15 Prototype
s = slide("Prototype: six-screen resident flow + responder console", "Prototype")
for i, sc in enumerate(D["screens"]):
    x = 0.6 + i * 2.05
    rect(s, x, 1.55, 1.9, 3.1, NAVY, MSO_SHAPE.ROUNDED_RECTANGLE).adjustments[0] = 0.12
    rect(s, x + 0.12, 1.75, 1.66, 2.7, WHITE, MSO_SHAPE.ROUNDED_RECTANGLE).adjustments[0] = 0.08
    text(s, x + 0.15, 1.85, 1.6, 0.4, str(sc["number"]), 22, BLUE, True, PP_ALIGN.CENTER)
    text(s, x + 0.15, 2.45, 1.6, 0.8, sc["title"], 13, NAVY, True, PP_ALIGN.CENTER)
    text(s, x + 0.15, 3.4, 1.6, 0.8, sc["purpose"], 10, GREY, align=PP_ALIGN.CENTER)
text(s, 0.6, 4.85, 12.1, 0.7, D["responderScreen"], 12, NAVY)
bullets(s, 0.6, 5.6, 12.1, 1.3, D["accessibilityFeatures"][:3], 11)

# 16 Paths
s = slide("Success path and error/recovery path", "Prototype")
card(s, 0.6, 1.6, 5.95, 4.0, "Main success path", D["successPath"], RGBColor(0xEC, 0xFD, 0xF5), 17, 14)
card(s, 6.75, 1.6, 5.95, 4.0, "Error and recovery path", D["errorPath"], RGBColor(0xFF, 0xFB, 0xEB), 17, 14)
text(s, 0.6, 5.85, 12, 1, "Feedback: " + "; ".join(D["feedbackMechanisms"][:3]) + ".", 12, NAVY)

# 17 Evaluation plan
ev = D["evaluation"]
s = slide("Evaluation plan", "Evaluation")
text(s, 0.6, 1.45, 6, 0.4, "Methods", 16, NAVY, True)
for i, m in enumerate(ev["methods"]):
    card(s, 0.6, 1.9 + i * 1.2, 6, 1.1, m["name"], m["why"], tsize=12, bsize=10)
text(s, 6.9, 1.45, 6, 0.4, "Participants", 16, NAVY, True)
bullets(s, 6.9, 1.9, 5.8, 1.8, ev["participants"], 11)
text(s, 6.9, 3.85, 6, 0.4, "Tasks", 16, NAVY, True)
text(s, 6.9, 4.3, 5.8, 2.6, [f"{t_['id']}  {t_['text']}" for t_ in ev["tasks"]], 11)

# 18 Success criteria
s = slide("Success criteria", "Evaluation")
table(s, 0.6, 1.55, 12.1, [["Measure", "Target"]] + [[c["metric"], c["target"]] for c in ev["criteria"]], [8.6, 3.5], 13)
text(s, 0.6, 4.9, 12, 1.8, "How findings improve the design: " + ev["improvement"], 12, NAVY)

# 19 Insights
s = slide("Key insights", "Outcome")
for i, ins in enumerate(D["insights"]):
    card(s, 0.6 + (i % 3) * 4.1, 1.6 + (i // 3) * 2.65, 3.9, 2.45, ins["title"], ins["text"], bsize=12)

# 20 Conclusion
s = slide("Conclusion and next steps", "Conclusion")
text(s, 0.6, 1.55, 6.8, 5, D["conclusion"], 14, NAVY)
rect(s, 7.7, 1.55, 5.0, 5.25, MIST, MSO_SHAPE.ROUNDED_RECTANGLE).adjustments[0] = 0.05
text(s, 7.9, 1.7, 4.6, 0.4, "Next steps", 16, NAVY, True)
text(s, 7.9, 2.2, 4.6, 4.5, [f"{i+1}. {x}" for i, x in enumerate(D["nextSteps"])], 13)

# 21 Thank you
s = prs.slides.add_slide(BLANK)
rect(s, 0, 0, 13.333, 7.5, NAVY)
text(s, 0.9, 2.5, 11, 1.2, "Thank you", 60, WHITE, True, font="Calibri Light")
text(s, 0.9, 3.8, 11, 0.6, "SafeLink Technologies  ·  Nairobi, Kenya  ·  hello@safelinktech.co.ke", 16, LIGHT)
text(s, 0.9, 4.4, 11, 0.6, "Try the prototype: /work/fixmyhood/prototype", 14, WHITE)

out = ROOT / "FixMyHood_Presentation.pptx"
prs.save(out)
print("saved", out, len(prs.slides), "slides")
