"""Builds FixMyHood_Presentation.pptx from the website case study.

Content comes from website/src/content/fixmyhood.json (the same file the case study page renders),
team details mirror website/src/data/team.ts, and prototype screenshots come from docs/assets/screens
(captured from the live prototype components). Slides follow the case study's 11 sections in order.
"""
import json
from pathlib import Path

from PIL import Image, ImageOps
from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import MSO_ANCHOR, MSO_AUTO_SIZE, PP_ALIGN
from pptx.util import Inches, Pt

ROOT = Path(__file__).resolve().parent
SITE = ROOT.parent / "website"
D = json.loads((SITE / "src/content/fixmyhood.json").read_text(encoding="utf-8"))
EV = D["evaluation"]
SCREENS = ROOT / "assets" / "screens"
BUILD = ROOT / "assets" / "build"
BUILD.mkdir(parents=True, exist_ok=True)

# Website palette (website/src/index.css)
NAVY, NAVY8, NAVY7 = RGBColor(0x0B, 0x1D, 0x36), RGBColor(0x12, 0x2A, 0x4C), RGBColor(0x1B, 0x3A, 0x66)
ACC, ACC7, ACC1, ACC50, ACC2 = (RGBColor(0x2F, 0x6B, 0xFF), RGBColor(0x18, 0x43, 0xB8), RGBColor(0xDC, 0xE7, 0xFF),
                               RGBColor(0xEE, 0xF4, 0xFF), RGBColor(0xB9, 0xCF, 0xFF))
MIST, WHITE, BORDER = RGBColor(0xF5, 0xF7, 0xFB), RGBColor(0xFF, 0xFF, 0xFF), RGBColor(0xE2, 0xE8, 0xF0)
SL3, SL4, SL5, SL6, SL7, SL8 = (RGBColor(0xCB, 0xD5, 0xE1), RGBColor(0x94, 0xA3, 0xB8), RGBColor(0x64, 0x74, 0x8B),
                                RGBColor(0x47, 0x55, 0x69), RGBColor(0x33, 0x41, 0x55), RGBColor(0x1E, 0x29, 0x3B))
GREEN, GREEN_BG = RGBColor(0x04, 0x78, 0x57), RGBColor(0xEC, 0xFD, 0xF5)
AMBER, AMBER_BG = RGBColor(0x92, 0x40, 0x0E), RGBColor(0xFF, 0xFB, 0xEB)
RED, RED_BG = RGBColor(0xB9, 0x1C, 0x1C), RGBColor(0xFE, 0xF2, 0xF2)
HEAD, BODY = "Segoe UI Semibold", "Segoe UI"

prs = Presentation()
prs.slide_width, prs.slide_height = Inches(13.333), Inches(7.5)
BLANK = prs.slide_layouts[6]


# ---------- drawing helpers ----------
def rect(s, x, y, w, h, fill, radius=0.0, line=None):
    shape = MSO_SHAPE.ROUNDED_RECTANGLE if radius else MSO_SHAPE.RECTANGLE
    r = s.shapes.add_shape(shape, Inches(x), Inches(y), Inches(w), Inches(h))
    if radius:
        r.adjustments[0] = min(0.5, radius / min(w, h))
    if fill is None:
        r.fill.background()
    else:
        r.fill.solid()
        r.fill.fore_color.rgb = fill
    if line is None:
        r.line.fill.background()
    else:
        r.line.color.rgb = line
        r.line.width = Pt(0.75)
    r.shadow.inherit = False
    return r


def oval(s, x, y, d, fill):
    o = s.shapes.add_shape(MSO_SHAPE.OVAL, Inches(x), Inches(y), Inches(d), Inches(d))
    o.fill.solid()
    o.fill.fore_color.rgb = fill
    o.line.fill.background()
    o.shadow.inherit = False
    return o


def tb(s, x, y, w, h, paras, size=12, color=SL7, font=BODY, bold=False, italic=False, align=PP_ALIGN.LEFT,
       anchor=MSO_ANCHOR.TOP, after=4, spacing=1.08):
    """Text box. `paras` is a string or a list of paragraphs; a paragraph is a string or a list of
    (text, style) runs where style may set bold, italic, color, size and font."""
    box = s.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    tf = box.text_frame
    tf.word_wrap = True
    tf.auto_size = MSO_AUTO_SIZE.NONE
    tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = Inches(0)
    tf.vertical_anchor = anchor
    for i, para in enumerate(paras if isinstance(paras, list) else [paras]):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.alignment = align
        p.space_after = Pt(after)
        p.line_spacing = spacing
        for text, st in ([(para, {})] if isinstance(para, str) else para):
            r = p.add_run()
            r.text = text
            f = r.font
            f.name = st.get("font", font)
            f.size = Pt(st.get("size", size))
            f.bold = st.get("bold", bold)
            f.italic = st.get("italic", italic)
            f.color.rgb = st.get("color", color)
    return box


def pill(s, x, y, text, fill, color, size=9, w=None, h=0.28):
    w = w or (0.16 + len(text) * size * 0.0078)
    rect(s, x, y, w, h, fill, radius=h / 2)
    tb(s, x, y, w, h, text, size, color, BODY, True, align=PP_ALIGN.CENTER, anchor=MSO_ANCHOR.MIDDLE, after=0)
    return w


def picture(s, path, x, y, w=None, h=None, line=None):
    kw = {}
    if w is not None:
        kw["width"] = Inches(w)
    if h is not None:
        kw["height"] = Inches(h)
    pic = s.shapes.add_picture(str(path), Inches(x), Inches(y), **kw)
    if line is not None:
        pic.line.color.rgb = line
        pic.line.width = Pt(0.75)
    return pic


PHONE_RATIO = 720 / 1488


def phone(s, name, cx, y, h):
    """Place a prototype screenshot centred on cx."""
    w = h * PHONE_RATIO
    return picture(s, SCREENS / f"{name}.png", cx - w / 2, y, h=h)


def notes(s, text):
    s.notes_slide.notes_text_frame.text = text


def bullets(items, sym="•"):
    return [[(f"{sym}  ", {"color": ACC, "bold": True}), (i, {})] for i in items]


def content_slide(no, section, title):
    s = prs.slides.add_slide(BLANK)
    rect(s, 0.6, 0.42, 0.45, 0.06, ACC)
    tb(s, 0.6, 0.56, 9, 0.3, f"{no}   {section.upper()}" if no else section.upper(), 11, ACC7, BODY, True, after=0)
    tb(s, 0.6, 0.84, 12.1, 0.6, title, 26, NAVY, HEAD, after=0)
    rect(s, 0.6, 7.0, 12.13, 0.012, BORDER)
    tb(s, 0.6, 7.08, 8, 0.25, "FixMyHood case study  ·  SafeLink Technologies", 9, SL5, after=0)
    tb(s, 11.73, 7.08, 1.0, 0.25, str(len(prs.slides)), 9, SL5, align=PP_ALIGN.RIGHT, after=0)
    return s


def card(s, x, y, w, h, fill=MIST, line=None, radius=0.14):
    return rect(s, x, y, w, h, fill, radius=radius, line=line)


def table(s, x, y, widths, rows, size=10, header_fill=NAVY, header_color=WHITE, row_h=0.36, styles=None):
    """rows[0] is the header. styles(ri, ci, value) -> dict of run overrides."""
    shape = s.shapes.add_table(len(rows), len(widths), Inches(x), Inches(y), Inches(sum(widths)), Inches(row_h * len(rows)))
    t = shape.table
    for ci, cw in enumerate(widths):
        t.columns[ci].width = Inches(cw)
    for ri, row in enumerate(rows):
        t.rows[ri].height = Inches(row_h)
        for ci, val in enumerate(row):
            c = t.cell(ri, ci)
            c.fill.solid()
            c.fill.fore_color.rgb = header_fill if ri == 0 else (WHITE if ri % 2 else MIST)
            c.margin_left = c.margin_right = Inches(0.08)
            c.margin_top = c.margin_bottom = Inches(0.04)
            c.vertical_anchor = MSO_ANCHOR.MIDDLE
            p = c.text_frame.paragraphs[0]
            r = p.add_run()
            r.text = str(val)
            st = (styles(ri, ci, val) if styles and ri else {}) or {}
            r.font.name = st.get("font", BODY)
            r.font.size = Pt(st.get("size", size - 1 if ri == 0 else size))
            r.font.bold = st.get("bold", ri == 0)
            r.font.color.rgb = st.get("color", header_color if ri == 0 else SL8)
            if "align" in st:
                p.alignment = st["align"]
    return t


# ---------- image preparation ----------
def prep_images():
    hero = ImageOps.fit(Image.open(SITE / "public/projects/fixmyhood.jpg").convert("RGB"), (797, 1067), centering=(0.5, 0.5))
    hero.save(BUILD / "hero.jpg", quality=90)
    for slug in ("serena-chepchirchir", "danson-ngenya", "lyn-munene", "nicholus-mugo"):
        img = ImageOps.fit(Image.open(SITE / f"public/team/{slug}.jpg").convert("RGB"), (600, 600), centering=(0.5, 0.3))
        img.save(BUILD / f"{slug}.jpg", quality=90)
    mod = Image.open(SCREENS / "moderator.png").convert("RGBA")
    bg = Image.new("RGBA", mod.size, (245, 247, 251, 255))
    bg.alpha_composite(mod)
    bg.crop((42, 42, 1958, 1150)).convert("RGB").save(BUILD / "moderator.jpg", quality=92)


prep_images()

# Mirrors website/src/data/team.ts
TEAM = [
    ("serena-chepchirchir", "Serena Chepchirchir", "Project Manager",
     "Planned the FixMyHood milestones, coordinated the deliverables and presentations, and kept requirements, designs and the prototype consistent."),
    ("danson-ngenya", "Danson Ngenya", "Design Lead",
     "Led the comparison of the Map-First, Feed-First and Hybrid alternatives and the guiding-question evaluation that selected the hybrid dashboard."),
    ("lyn-munene", "Lyn Munene", "UI/UX Designer",
     "Designed the report flow, the privacy preview, the status labels and the interactive prototype, including the moderator console."),
    ("nicholus-mugo", "Nicholus Mugo", "Financial Analyst",
     "Reviewed the cost and sustainability of the selected stack, including hosting, map tiles and why in-app notifications come before SMS."),
]
SITE_URL = "safelink-technologies.vercel.app"

# ===================== 1. Title =====================
s = prs.slides.add_slide(BLANK)
rect(s, 0, 0, 13.333, 7.5, NAVY)
picture(s, BUILD / "hero.jpg", 7.733, 0, w=5.6, h=7.5)
rect(s, 7.733, 0, 0.08, 7.5, ACC)
tb(s, 0.8, 1.55, 6.6, 0.3, "SAFELINK TECHNOLOGIES  ·  CASE STUDY", 12, ACC2, BODY, True, after=0)
tb(s, 0.8, 1.95, 6.8, 1.2, D["name"], 66, WHITE, HEAD, after=0)
tb(s, 0.8, 3.25, 6.6, 1.0, D["tagline"], 22, ACC2, HEAD, after=0)
tb(s, 0.8, 4.35, 6.4, 0.9, D["subtitle"], 15, SL3, after=0)
rect(s, 0.8, 5.4, 0.9, 0.06, ACC)
tb(s, 0.8, 5.6, 6.6, 0.3, "Community safety and local services  ·  HCI group project 2026", 12, WHITE, after=0)
tb(s, 0.8, 5.95, 6.6, 0.6, "  ·  ".join(t[1] for t in TEAM), 11, SL4, after=0)
tb(s, 7.95, 7.12, 5.2, 0.25, "Photo: Nicholas Gray / Unsplash", 8, WHITE, after=0)
notes(s, D["summary"])

# ===================== 2. Team =====================
s = content_slide("", "SafeLink Technologies", "The team behind FixMyHood")
tb(s, 0.6, 1.55, 12.1, 0.5, "SafeLink Technologies is a Nairobi product design studio focused on real challenges in education, "
   "communities and local services. Four of us ran the FixMyHood engagement from research to evaluation.", 13, SL6, after=0)
for i, (slug, name, role, contrib) in enumerate(TEAM):
    x = 0.6 + i * 3.08
    card(s, x, 2.35, 2.9, 4.45, MIST)
    pic = picture(s, BUILD / f"{slug}.jpg", x + 0.6, 2.6, w=1.7, h=1.7)
    try:
        pic.auto_shape_type = MSO_SHAPE.OVAL
    except Exception:
        pass
    tb(s, x + 0.2, 4.45, 2.5, 0.35, name, 15, NAVY, HEAD, align=PP_ALIGN.CENTER, after=0)
    tb(s, x + 0.2, 4.82, 2.5, 0.3, role.upper(), 10, ACC7, BODY, True, align=PP_ALIGN.CENTER, after=0)
    tb(s, x + 0.25, 5.25, 2.4, 1.5, contrib, 10.5, SL7, align=PP_ALIGN.CENTER, after=0)
notes(s, "Introduce the team and each person's role on FixMyHood. Full profiles are on the website's Team page.")

# ===================== 3. Overview =====================
s = content_slide("01", "Project overview", "A neighbourhood awareness and reporting platform for Juja")
tb(s, 0.6, 1.6, 6.5, 2.3, D["summary"], 13, SL7, spacing=1.12, after=0)
for i, f in enumerate(D["facts"]):
    x, y = 0.6 + (i % 2) * 3.3, 4.15 + (i // 2) * 1.35
    card(s, x, y, 3.15, 1.2, MIST)
    tb(s, x + 0.2, y + 0.14, 2.8, 0.25, f["label"].upper(), 9, ACC7, BODY, True, after=0)
    tb(s, x + 0.2, y + 0.42, 2.8, 0.75, f["value"], 10.5, NAVY, after=0)
card(s, 7.45, 1.6, 5.28, 5.25, WHITE, line=BORDER)
tb(s, 7.7, 1.75, 2.4, 0.3, [[("✓  ", {"color": GREEN}), ("FixMyHood is", {})]], 12, NAVY, HEAD, after=0)
tb(s, 10.25, 1.75, 2.4, 0.3, [[("✕  ", {"color": RED}), ("FixMyHood is not", {})]], 12, NAVY, HEAD, after=0)
for i, (yes, no) in enumerate(D["isNot"]):
    y = 2.2 + i * 0.92
    rect(s, 7.7, y - 0.08, 4.8, 0.012, BORDER)
    tb(s, 7.7, y, 2.35, 0.85, yes, 10, SL8, after=0)
    tb(s, 10.25, y, 2.35, 0.85, no, 10, SL6, after=0)
notes(s, "Research question: " + D["researchQuestion"])

# ===================== 4. Problem =====================
s = content_slide("02", "The problem", "Neighbourhood information is scattered, undated and unsafe to share")
card(s, 0.6, 1.6, 12.13, 1.75, ACC50)
rect(s, 0.6, 1.6, 0.08, 1.75, ACC)
tb(s, 0.95, 1.75, 11.6, 0.25, "PROBLEM STATEMENT", 9, ACC7, BODY, True, after=0)
tb(s, 0.95, 2.02, 11.6, 1.3, D["problemStatement"], 12.5, NAVY, spacing=1.1, after=0)
tb(s, 0.6, 3.6, 6, 0.3, "Why it matters", 14, NAVY, HEAD, after=0)
for i, w_ in enumerate(D["whyItMatters"]):
    x, y = 0.6 + (i % 3) * 4.08, 4.0 + (i // 3) * 1.0
    card(s, x, y, 3.95, 0.88, MIST)
    tb(s, x + 0.18, y + 0.12, 3.6, 0.7, w_, 10.5, SL8, after=0)
rect(s, 0.6, 6.15, 12.13, 0.7, NAVY, radius=0.12)
tb(s, 0.85, 6.15, 11.7, 0.7, [[("Research question  ", {"bold": True, "color": ACC2}), (D["researchQuestion"], {})]],
   10.5, WHITE, anchor=MSO_ANCHOR.MIDDLE, after=0)
notes(s, "\n\n".join(D["problemNarrative"]))

# ===================== 5. Context of use =====================
s = content_slide("02", "The problem", "Context of use: how and where residents use FixMyHood")
for i, c in enumerate(D["contextOfUse"]):
    x, y = 0.6 + (i % 3) * 4.08, 1.65 + (i // 3) * 2.62
    card(s, x, y, 3.95, 2.45, MIST)
    tb(s, x + 0.25, y + 0.22, 0.6, 0.4, f"0{i + 1}", 18, ACC, HEAD, after=0)
    tb(s, x + 0.25, y + 0.7, 3.45, 0.35, c["title"], 14, NAVY, HEAD, after=0)
    tb(s, x + 0.25, y + 1.1, 3.45, 1.3, c["text"], 11, SL7, after=0)
notes(s, "Every design decision responds to these conditions: night-time use on the move, budget Android phones, patchy data and GPS, landmark addresses, two languages and the social risk of reporting.")

# ===================== 6. Users =====================
s = content_slide("03", "Users and tasks", "Who FixMyHood is for")
tb(s, 0.6, 1.6, 5.8, 0.3, "Primary users", 14, NAVY, HEAD, after=0)
for i, u in enumerate(D["primaryUsers"]):
    y = 2.0 + i * 2.45
    card(s, 0.6, y, 5.9, 2.3, NAVY)
    tb(s, 0.85, y + 0.25, 5.4, 0.35, u["title"], 16, WHITE, HEAD, after=0)
    tb(s, 0.85, y + 0.72, 5.4, 1.5, u["text"], 12, SL3, spacing=1.12, after=0)
tb(s, 6.85, 1.6, 5.8, 0.3, "Secondary users", 14, NAVY, HEAD, after=0)
for i, u in enumerate(D["secondaryUsers"]):
    y = 2.0 + i * 1.63
    card(s, 6.85, y, 5.88, 1.5, MIST)
    tb(s, 7.1, y + 0.17, 5.4, 0.3, u["title"], 13, NAVY, HEAD, after=0)
    tb(s, 7.1, y + 0.52, 5.4, 0.95, u["text"], 10.5, SL7, after=0)
notes(s, "Stakeholders: " + "; ".join(f"{x['name']} ({x['interest'].lower()})" for x in D["stakeholders"]) + ".")

# ===================== 7. Personas =====================
s = content_slide("03", "Users and tasks", "Personas")
for i, p in enumerate(D["personas"]):
    x = 0.6 + i * 4.08
    card(s, x, 1.6, 3.95, 5.25, MIST)
    oval(s, x + 0.25, 1.8, 0.62, NAVY)
    tb(s, x + 0.25, 1.8, 0.62, 0.62, p["initials"], 13, WHITE, HEAD, align=PP_ALIGN.CENTER, anchor=MSO_ANCHOR.MIDDLE, after=0)
    tb(s, x + 1.0, 1.8, 2.8, 0.3, p["name"], 14, NAVY, HEAD, after=0)
    tb(s, x + 1.0, 2.12, 2.8, 0.45, p["role"], 9, ACC7, BODY, True, after=0)
    tb(s, x + 0.25, 2.7, 3.45, 0.8, f"“{p['quote']}”", 10.5, NAVY, italic=True, after=0)
    tb(s, x + 0.25, 3.6, 3.45, 0.25, "GOALS", 9, SL5, BODY, True, after=0)
    tb(s, x + 0.25, 3.85, 3.45, 1.05, bullets(p["goals"]), 10, SL8, after=2)
    tb(s, x + 0.25, 4.95, 3.45, 0.25, "FRUSTRATIONS", 9, SL5, BODY, True, after=0)
    tb(s, x + 0.25, 5.2, 3.45, 0.75, bullets(p["frustrations"]), 10, SL8, after=2)
    rect(s, x + 0.25, 6.02, 3.45, 0.68, WHITE, radius=0.1)
    tb(s, x + 0.4, 6.02, 3.2, 0.68, [[("Design response: ", {"bold": True, "color": ACC7}), (p["design"], {})]], 9.5, NAVY,
       anchor=MSO_ANCHOR.MIDDLE, after=0)
notes(s, "\n".join(f"{p['name']}: {p['background']}" for p in D["personas"]))

# ===================== 8. Existing systems =====================
s = content_slide("04", "Problems and opportunities", "How residents share neighbourhood information today")
for i, e in enumerate(D["existingSystems"]):
    x = 0.6 + i * 2.45
    card(s, x, 1.6, 2.33, 3.95, MIST)
    tb(s, x + 0.18, 1.78, 2.0, 0.6, e["name"], 12.5, NAVY, HEAD, after=0)
    tb(s, x + 0.18, 2.4, 2.0, 0.25, e["type"].upper(), 8.5, ACC7, BODY, True, after=0)
    tb(s, x + 0.18, 2.75, 2.0, 2.75,
       [[("+  ", {"color": GREEN, "bold": True}), (p_, {})] for p_ in e["pros"]] +
       [[("–  ", {"color": RED, "bold": True}), (c_, {})] for c_ in e["cons"]], 10, SL8, after=5)
rect(s, 0.6, 5.8, 12.13, 1.05, NAVY, radius=0.12)
tb(s, 0.9, 5.8, 11.6, 1.05, [[("The gap  ", {"bold": True, "color": ACC2}), (D["gap"], {})]], 12, WHITE,
   anchor=MSO_ANCHOR.MIDDLE, after=0)
notes(s, "Current task: " + " ".join(f"{i + 1}. {t}" for i, t in enumerate(D["currentTask"])))

# ===================== 9. Problems and opportunities =====================
s = content_slide("04", "Problems and opportunities", "Six barriers, six design opportunities")
for col, (label, items, fill, fg, tag) in enumerate([("Problems and barriers", D["problems"], RED_BG, RED, "P"),
                                                     ("Opportunities", D["opportunities"], ACC50, ACC7, "O")]):
    x = 0.6 + col * 6.17
    tb(s, x, 1.58, 5.9, 0.3, label, 14, NAVY, HEAD, after=0)
    for i, it in enumerate(items):
        y = 1.98 + i * 0.8
        rect(s, x, y + 0.04, 0.5, 0.36, fill, radius=0.08)
        tb(s, x, y + 0.04, 0.5, 0.36, f"{tag}{i + 1}", 10, fg, BODY, True, align=PP_ALIGN.CENTER, anchor=MSO_ANCHOR.MIDDLE, after=0)
        tb(s, x + 0.68, y, 5.2, 0.75, [[(it["title"], {"bold": True, "color": NAVY})], [(it["text"], {})]], 10.5, SL7, after=1)
notes(s, "Each opportunity answers one or more of the barriers. Together they define what FixMyHood must do differently from group chats.")

# ===================== 10. Requirements =====================
reqs = D["requirements"]
types = ["Functional", "Usability", "Accessibility", "Data", "Ethical", "Contextual"]
prio = {k: sum(r["priority"] == k for r in reqs) for k in ("Must", "Should", "Could")}
s = content_slide("05", "Requirements", f"{len(reqs)} prioritised requirements")
tb(s, 0.6, 1.58, 12.1, 0.35, f"{prio['Must']} Must  ·  {prio['Should']} Should  ·  {prio['Could']} Could, grouped into six types. "
   "The full list is in the case study and the project report.", 12.5, SL6, after=0)
for i, t_ in enumerate(types):
    x = 0.6 + i * 2.045
    n = sum(r["type"] == t_ for r in reqs)
    card(s, x, 2.1, 1.93, 1.3, NAVY if i == 0 else MIST)
    tb(s, x + 0.2, 2.18, 1.6, 0.6, str(n), 28, WHITE if i == 0 else NAVY, HEAD, after=0)
    tb(s, x + 0.2, 2.9, 1.6, 0.3, t_, 11, SL3 if i == 0 else SL6, BODY, True, after=0)
tb(s, 0.6, 3.7, 12, 0.3, "Requirements that shaped the design most", 14, NAVY, HEAD, after=0)
key = {r["id"]: r for r in reqs}
for i, rid in enumerate(["FR04", "FR08", "ER01", "ER04", "AR06", "CR04"]):
    r = key[rid]
    x, y = 0.6 + (i % 3) * 4.08, 4.12 + (i // 3) * 1.38
    card(s, x, y, 3.95, 1.25, WHITE, line=BORDER)
    pill(s, x + 0.2, y + 0.18, rid, ACC1, ACC7, 9, w=0.62)
    tb(s, x + 0.95, y + 0.2, 2.8, 0.25, f"{r['type']}  ·  {r['priority']}", 9, SL5, after=0)
    tb(s, x + 0.2, y + 0.55, 3.55, 0.65, r["text"], 11, NAVY, after=0)
notes(s, "Requirement IDs: FR functional, UR usability, AR accessibility, DR data, ER ethical and privacy, CR contextual.")

# ===================== 11. Alternatives =====================
order = [a for k in ("map", "feed", "hybrid") for a in D["alternatives"] if a["key"] == k]
s = content_slide("06", "Design alternatives", "Three genuinely different alternatives")
for i, a in enumerate(order):
    x = 0.6 + i * 4.08
    sel = a["key"] == "hybrid"
    fg, sub, body = (WHITE, ACC2, SL3) if sel else (NAVY, ACC7, SL7)
    card(s, x, 1.6, 3.95, 5.25, NAVY if sel else MIST)
    tb(s, x + 0.25, 1.78, 2.0, 0.25, a["label"].upper(), 9, sub, BODY, True, after=0)
    if sel:
        pill(s, x + 2.65, 1.74, "SELECTED", ACC, WHITE, 8.5, w=1.05, h=0.27)
    tb(s, x + 0.25, 2.06, 3.5, 0.4, a["name"], 15, fg, HEAD, after=0)
    tb(s, x + 0.25, 2.5, 3.5, 1.5, a["summary"], 10, body, after=0)
    tb(s, x + 0.25, 4.05, 3.5, 0.25, "STRENGTHS", 8.5, GREEN if not sel else RGBColor(0x6E, 0xE7, 0xB7), BODY, True, after=0)
    tb(s, x + 0.25, 4.3, 3.5, 0.9, [[("+  ", {"bold": True}), (t_, {})] for t_ in a["strengths"]], 9.5, fg, after=2)
    tb(s, x + 0.25, 5.22, 3.5, 0.25, "WEAKNESSES", 8.5, RED if not sel else RGBColor(0xFC, 0xA5, 0xA5), BODY, True, after=0)
    tb(s, x + 0.25, 5.47, 3.5, 0.85, [[("–  ", {"bold": True}), (t_, {})] for t_ in a["weaknesses"]], 9.5, fg, after=2)
    rating = a["accessibility"].split(".")[0]
    tb(s, x + 0.25, 6.42, 3.5, 0.3, [[("Accessibility potential: ", {}), (rating, {"bold": True})]], 10, sub, after=0)
notes(s, "\n".join(f"{a['name']} flow: " + " → ".join(a["flow"]) + ". Accessibility: " + a["accessibility"] for a in order))

# ===================== 12. Guiding questions =====================
qs = D["guidingQuestions"]
tot = {k: sum(q["scores"][k] for q in qs) for k in ("map", "feed", "hybrid")}
dots = {3: "●●●  Strong", 2: "●●○  Partial", 1: "●○○  Weak"}
s = content_slide("06", "Design alternatives", "Scoring the alternatives against the eight guiding questions")
rows = [["Guiding question", "Map-First", "Feed-First", "Hybrid"]]
rows += [[q["question"], dots[q["scores"]["map"]], dots[q["scores"]["feed"]], dots[q["scores"]["hybrid"]]] for q in qs]
rows.append(["Total (out of 24)", str(tot["map"]), str(tot["feed"]), str(tot["hybrid"])])


def gq_style(ri, ci, v):
    last = ri == len(rows) - 1
    st = {"bold": last or ci == 3, "size": 11 if last else 10}
    if ci:
        st["align"] = PP_ALIGN.CENTER
        st["color"] = ACC7 if ci == 3 else SL8
    return st


table(s, 0.6, 1.62, [4.15, 1.2, 1.2, 1.2], rows, 10, row_h=0.43, styles=gq_style)
tb(s, 0.6, 6.15, 7.75, 0.75, D["scoreKey"], 9.5, SL6, after=0)
card(s, 8.75, 1.62, 3.98, 5.23, MIST)
tb(s, 9.0, 1.8, 3.5, 0.3, "Total score", 14, NAVY, HEAD, after=0)
for i, (k, name) in enumerate([("map", "Map-First"), ("feed", "Feed-First"), ("hybrid", "Hybrid Map + Feed")]):
    y = 2.35 + i * 1.45
    sel = k == "hybrid"
    tb(s, 9.0, y, 2.4, 0.3, name, 12, NAVY, HEAD if sel else BODY, after=0)
    tb(s, 11.1, y - 0.12, 1.4, 0.5, f"{tot[k]}/24", 22, ACC7 if sel else SL6, HEAD, align=PP_ALIGN.RIGHT, after=0)
    rect(s, 9.0, y + 0.5, 3.5, 0.2, WHITE, radius=0.1)
    rect(s, 9.0, y + 0.5, 3.5 * tot[k] / 24, 0.2, ACC if sel else SL4, radius=0.1)
tb(s, 9.0, 6.25, 3.5, 0.5, "Hybrid scores Strong on 7 of 8 questions.", 10.5, NAVY, BODY, True, after=0)
notes(s, "Criteria comparison (Map / Feed / Hybrid): " + "; ".join(f"{r[0]}: {r[1]} / {r[2]} / {r[3]}" for r in D["criteriaMatrix"]) + ".")

# ===================== 13. Selected design =====================
s = content_slide("07", "Selected design", "Selected: the Hybrid Map + Feed Dashboard")
tb(s, 0.6, 1.58, 8.6, 0.3, "Why we chose it", 14, NAVY, HEAD, after=0)
for i, r in enumerate(D["selectedRationale"]):
    y = 2.0 + i * 0.78
    oval(s, 0.6, y, 0.4, ACC1)
    tb(s, 0.6, y, 0.4, 0.4, str(i + 1), 11, ACC7, BODY, True, align=PP_ALIGN.CENTER, anchor=MSO_ANCHOR.MIDDLE, after=0)
    tb(s, 1.15, y - 0.02, 8.0, 0.72, r, 11.5, SL8, after=0)
tb(s, 0.6, 5.2, 8.6, 0.3, "Design principles applied", 14, NAVY, HEAD, after=0)
for i, p in enumerate(D["principles"]):
    x, y = 0.6 + (i % 4) * 2.18, 5.6 + (i // 4) * 0.62
    rect(s, x, y, 2.08, 0.52, MIST, radius=0.1)
    tb(s, x + 0.12, y, 1.9, 0.52, p["name"], 9.5, NAVY, BODY, True, anchor=MSO_ANCHOR.MIDDLE, after=0)
phone(s, "home", 11.3, 1.5, 5.35)
notes(s, "\n".join(f"{p['name']}: {p['text']}" for p in D["principles"]))

# ===================== 14. Status and privacy model =====================
s = content_slide("07", "Selected design", "Honest status labels and privacy by default")
tb(s, 0.6, 1.58, 12, 0.3, "Report lifecycle", 14, NAVY, HEAD, after=0)
tones = [(MIST, SL6), (ACC50, ACC7), (ACC50, ACC7), (GREEN_BG, GREEN), (GREEN_BG, GREEN), (RED_BG, RED)]
for i, st in enumerate(D["lifecycle"]):
    x = 0.6 + i * 2.045
    bg, fg = tones[i]
    card(s, x, 1.98, 1.93, 2.05, bg)
    tb(s, x + 0.17, 2.1, 1.6, 0.3, st["state"], 13, fg, HEAD, after=0)
    tb(s, x + 0.17, 2.45, 1.6, 0.5, f"“{st['wording']}”", 9.5, NAVY, BODY, True, after=0)
    tb(s, x + 0.17, 2.98, 1.6, 1.0, st["meaning"], 9.5, SL7, after=0)
rect(s, 0.6, 4.18, 12.13, 0.62, AMBER_BG, radius=0.1)
tb(s, 0.85, 4.18, 11.7, 0.62, D["lifecycleNote"], 10.5, AMBER, anchor=MSO_ANCHOR.MIDDLE, after=0)
tb(s, 0.6, 5.0, 12, 0.3, "Privacy tiers", 14, NAVY, HEAD, after=0)
for i, t_ in enumerate(D["privacyTiers"]):
    x = 0.6 + i * 4.08
    card(s, x, 5.38, 3.95, 1.47, WHITE, line=BORDER)
    tb(s, x + 0.2, 5.48, 3.6, 0.3, t_["tier"], 12.5, NAVY, HEAD, after=0)
    tb(s, x + 0.2, 5.78, 3.6, 0.65, t_["data"], 9.5, SL7, after=0)
    tb(s, x + 0.2, 6.38, 3.6, 0.4, t_["rule"], 9.5, ACC7, BODY, True, after=0)
notes(s, "Data model: " + "; ".join(f"{a}: {b}" for a, b in D["entities"]) + ".")

# ===================== 15. Iterations =====================
s = content_slide("07", "Selected design", "How design reviews changed the design")
tb(s, 0.6, 1.6, 2.3, 0.3, "REVIEW", 9, SL5, BODY, True, after=0)
tb(s, 3.1, 1.6, 4.6, 0.3, "WHAT WE FOUND", 9, SL5, BODY, True, after=0)
tb(s, 8.1, 1.6, 4.6, 0.3, "WHAT WE CHANGED", 9, SL5, BODY, True, after=0)
for i, it in enumerate(D["iterations"]):
    y = 1.95 + i * 0.98
    rect(s, 0.6, y, 12.13, 0.86, MIST if i % 2 == 0 else WHITE, radius=0.1)
    tb(s, 0.8, y, 2.2, 0.86, it["round"], 11, NAVY, BODY, True, anchor=MSO_ANCHOR.MIDDLE, after=0)
    tb(s, 3.1, y, 4.6, 0.86, it["finding"], 10.5, SL7, anchor=MSO_ANCHOR.MIDDLE, after=0)
    tb(s, 7.72, y, 0.3, 0.86, "→", 14, ACC, BODY, True, anchor=MSO_ANCHOR.MIDDLE, after=0)
    tb(s, 8.1, y, 4.5, 0.86, it["change"], 10.5, NAVY, anchor=MSO_ANCHOR.MIDDLE, after=0)
notes(s, "Each review round found a concrete problem and produced a concrete change that is visible in the prototype.")


# ===================== 16-18. Prototype =====================
def screen_column(s, sc, cx, y_phone, h_phone, col_w):
    phone(s, sc["id"], cx, y_phone, h_phone)
    y = y_phone + h_phone + 0.1
    x = cx - col_w / 2
    oval(s, x, y + 0.02, 0.3, NAVY)
    tb(s, x, y + 0.02, 0.3, 0.3, str(sc["number"]), 9.5, WHITE, BODY, True, align=PP_ALIGN.CENTER, anchor=MSO_ANCHOR.MIDDLE, after=0)
    tb(s, x + 0.4, y, col_w - 0.4, 0.3, sc["title"], 11, NAVY, HEAD, after=0)
    tb(s, x + 0.4, y + 0.28, col_w - 0.4, 0.22, sc["purpose"].upper(), 8, ACC7, BODY, True, after=0)
    tb(s, x, y + 0.55, col_w, 1.0, sc["text"], 8.5, SL7, after=0)


scr = {x["id"]: x for x in D["screens"]}
s = content_slide("08", "Prototype", "Prototype: reporting a concern in four steps")
for i, sid in enumerate(["details", "where", "review", "confirm"]):
    screen_column(s, scr[sid], 0.6 + 1.5 + i * 3.04, 1.55, 3.55, 2.85)
notes(s, "Main success path: " + D["successPath"])

s = content_slide("08", "Prototype", "Prototype: finding, reading and following reports")
for i, sid in enumerate(["home", "discover", "detail"]):
    screen_column(s, scr[sid], 0.6 + 1.45 + i * 3.0, 1.55, 3.55, 2.8)
card(s, 9.75, 1.6, 2.98, 5.25, MIST)
tb(s, 9.95, 1.75, 2.6, 0.3, "Feedback", 13, NAVY, HEAD, after=0)
tb(s, 9.95, 2.1, 2.6, 2.3, bullets(D["feedbackMechanisms"]), 9, SL8, after=3)
tb(s, 9.95, 4.4, 2.6, 0.3, "Accessibility", 13, NAVY, HEAD, after=0)
tb(s, 9.95, 4.75, 2.6, 2.05, bullets(D["accessibilityFeatures"]), 9, SL8, after=3)
notes(s, "Try it live: https://" + SITE_URL + "/work/fixmyhood/prototype")

s = content_slide("08", "Prototype", "Prototype: errors, recovery and emergencies")
for i, sid in enumerate(["offline", "emergency"]):
    screen_column(s, scr[sid], 0.6 + 1.45 + i * 3.0, 1.55, 3.55, 2.8)
for i, (label, text_, bg, fg) in enumerate([("MAIN SUCCESS PATH", D["successPath"], GREEN_BG, GREEN),
                                            ("ERROR AND RECOVERY PATH", D["errorPath"], AMBER_BG, AMBER)]):
    y = 1.6 + i * 2.67
    card(s, 6.85, y, 5.88, 2.52, bg)
    tb(s, 7.1, y + 0.2, 5.4, 0.3, label, 10, fg, BODY, True, after=0)
    tb(s, 7.1, y + 0.55, 5.4, 1.9, text_, 11, SL8, spacing=1.12, after=0)
notes(s, "Error scenarios handled: " + " ".join(f"{e['title']}: {e['text']}" for e in D["errorScenarios"]))

# ===================== 19. Moderator console =====================
s = content_slide("08", "Prototype", "The secondary user's view: moderator console and rules")
picture(s, BUILD / "moderator.jpg", 0.6, 1.6, w=7.0, line=BORDER)
tb(s, 0.6, 5.75, 7.0, 1.15, D["moderatorScreen"], 10, SL7, after=0)
tb(s, 7.95, 1.58, 4.8, 0.3, f"{len(D['moderationRules'])} moderation rules, including", 13, NAVY, HEAD, after=0)
rules = {r["title"]: r for r in D["moderationRules"]}
for i, t_ in enumerate(["Emergencies first", "General locations only", "Official confirmation",
                        "Approval is not verification", "Flags", "Appeals"]):
    y = 1.98 + i * 0.82
    rect(s, 7.95, y + 0.05, 0.06, 0.62, ACC)
    tb(s, 8.15, y, 4.58, 0.8, [[(rules[t_]["title"], {"bold": True, "color": NAVY})], [(rules[t_]["text"], {})]], 9, SL7, after=1)
notes(s, "All twelve rules: " + " ".join(f"{r['title']}: {r['text']}" for r in D["moderationRules"]))

# ===================== 20. Evaluation methods =====================
fixed = sum(h["status"] == "Fixed" for h in EV["heuristicFindings"])
a11y_ok = sum(a["status"] != "Fail" for a in EV["accessibilityResults"])
s = content_slide("09", "Evaluation", "Four evaluation methods")
for i, m in enumerate(EV["methods"]):
    x, y = 0.6 + (i % 2) * 4.05, 1.6 + (i // 2) * 2.65
    card(s, x, y, 3.92, 2.5, MIST)
    tb(s, x + 0.25, y + 0.2, 1, 0.45, f"0{i + 1}", 20, ACC7, HEAD, after=0)
    tb(s, x + 0.25, y + 0.72, 3.4, 0.3, m["name"], 14, NAVY, HEAD, after=0)
    tb(s, x + 0.25, y + 1.05, 3.4, 0.3, m["who"], 9.5, SL5, BODY, True, after=0)
    tb(s, x + 0.25, y + 1.38, 3.45, 1.1, m["why"], 10.5, SL7, after=0)
for i, (v, l) in enumerate([(str(len(EV["heuristicFindings"])), "Heuristic issues found"),
                            (str(fixed), "Issues fixed in the prototype"),
                            (f"{a11y_ok}/{len(EV['accessibilityResults'])}", "Accessibility checks passing")]):
    y = 1.6 + i * 1.78
    card(s, 8.95, y, 3.78, 1.62, NAVY)
    tb(s, 9.2, y + 0.15, 3.3, 0.8, v, 36, WHITE, HEAD, after=0)
    tb(s, 9.2, y + 1.0, 3.3, 0.4, l, 11, SL3, after=0)
notes(s, "Evaluation goals: " + " ".join(EV["goals"]))

# ===================== 21. Heuristic findings =====================
sev = ["0 · None", "1 · Cosmetic", "2 · Minor", "3 · Major", "4 · Critical"]
s = content_slide("09", "Evaluation", "Heuristic evaluation results")
rows = [["ID", "Heuristic", "Issue found", "Severity", "Action", "Status"]]
rows += [[h["id"], h["heuristic"], h["issue"], sev[h["severity"]], h["fix"], h["status"]] for h in EV["heuristicFindings"]]


def hs(ri, ci, v):
    if ci == 0:
        return {"bold": True, "color": NAVY}
    if ci == 1:
        return {"bold": True, "color": NAVY, "size": 9}
    if ci == 3:
        return {"bold": v.startswith("3"), "color": RED if v.startswith("3") else SL7, "size": 9}
    if ci == 5:
        return {"bold": True, "color": ACC7 if v == "Fixed" else SL6, "size": 9}
    return {"size": 9, "color": SL8}


table(s, 0.6, 1.6, [0.45, 1.85, 4.3, 1.05, 3.35, 1.13], rows, 9, row_h=0.56, styles=hs)
notes(s, EV["improvement"])

# ===================== 22. Accessibility + walkthrough =====================
s = content_slide("09", "Evaluation", "Accessibility audit (WCAG 2.1 AA) and cognitive walkthrough")
rows = [["Check", "Result", "Status"]] + [[a["check"], a["result"], a["status"]] for a in EV["accessibilityResults"]]


def a_style(ri, ci, v):
    if ci == 0:
        return {"bold": True, "color": NAVY, "size": 8.5}
    if ci == 2:
        return {"bold": True, "color": GREEN if v == "Pass" else ACC7, "size": 8.5}
    return {"size": 8.5}


table(s, 0.6, 1.6, [2.55, 4.0, 0.75], rows, 8.5, row_h=0.4, styles=a_style)
wt = EV["walkthrough"]
card(s, 8.15, 1.6, 4.58, 5.25, MIST)
tb(s, 8.4, 1.75, 4.1, 0.3, "Cognitive walkthrough", 13, NAVY, HEAD, after=0)
tb(s, 8.4, 2.08, 4.1, 0.45, wt["task"], 10, ACC7, BODY, True, after=0)
tb(s, 8.4, 2.5, 4.1, 0.45, "Each step checked: " + ", ".join(q.rstrip("?").lower() for q in wt["questions"]) + "?", 9, SL6, after=0)
for i, st in enumerate(wt["steps"]):
    y = 3.05 + i * 0.41
    is_fixed = "Fixed" in st["answers"]
    tb(s, 8.4, y, 0.3, 0.35, "✓" if not is_fixed else "⚒", 11, GREEN if not is_fixed else ACC7, BODY, True, after=0)
    tb(s, 8.7, y + 0.02, 2.9, 0.35, f"{i + 1}. {st['step']}", 9.5, NAVY, after=0)
    tb(s, 11.6, y + 0.02, 0.95, 0.35, "Fixed (H2)" if is_fixed else "4 of 4 yes", 8.5, ACC7 if is_fixed else SL5, BODY, True,
       align=PP_ALIGN.RIGHT, after=0)
notes(s, "WCAG 2.1 AA requires a contrast ratio of at least 4.5:1 for normal text. Walkthrough notes: " +
      " ".join(f"{i + 1}. {st['note']}" for i, st in enumerate(wt["steps"])))

# ===================== 23. Usability testing =====================
s = content_slide("09", "Evaluation", "Usability testing with Juja residents")
tb(s, 0.6, 1.58, 5.9, 0.3, "Participants", 13, NAVY, HEAD, after=0)
tb(s, 0.6, 1.95, 5.9, 1.3, bullets(EV["participants"]), 10.5, SL8, after=4)
tb(s, 0.6, 3.35, 5.9, 0.3, "Tasks", 13, NAVY, HEAD, after=0)
for i, t_ in enumerate(EV["tasks"]):
    y = 3.72 + i * 0.39
    tb(s, 0.6, y, 0.45, 0.35, t_["id"], 10, ACC7, BODY, True, after=0)
    tb(s, 1.05, y, 5.45, 0.35, t_["text"], 10, SL8, after=0)
tb(s, 6.85, 1.58, 5.9, 0.3, "Acceptance criteria", 13, NAVY, HEAD, after=0)
rows = [["Measure", "Target"]] + [[c["metric"], c["target"]] for c in EV["criteria"]]
table(s, 6.85, 1.98, [4.35, 1.53], rows, 10, row_h=0.47,
      styles=lambda ri, ci, v: {"bold": True, "color": NAVY} if ci == 1 else {})
notes(s, "Measures: completion, time on task, errors, help needed and misread labels. " + EV["improvement"])

# ===================== 24. Insights =====================
s = content_slide("10", "Outcome and insights", "Key insights")
for i, ins in enumerate(D["insights"]):
    x, y = 0.6 + (i % 3) * 4.08, 1.65 + (i // 3) * 2.62
    card(s, x, y, 3.95, 2.45, NAVY if i == 0 else MIST)
    dark = i == 0
    tb(s, x + 0.25, y + 0.25, 3.4, 0.25, f"INSIGHT {i + 1}", 9, ACC2 if dark else ACC7, BODY, True, after=0)
    tb(s, x + 0.25, y + 0.55, 3.45, 0.7, ins["title"], 15, WHITE if dark else NAVY, HEAD, after=0)
    tb(s, x + 0.25, y + 1.3, 3.45, 1.1, ins["text"], 11, SL3 if dark else SL7, after=0)
notes(s, "Outcomes: " + " ".join(f"{o}." for o in D["outcomes"]))

# ===================== 25. Conclusion =====================
s = content_slide("11", "Conclusion", "Conclusion")
tb(s, 0.6, 1.6, 6.4, 3.3, D["conclusion"], 12.5, SL8, spacing=1.12, after=10)
card(s, 7.35, 1.6, 5.38, 3.3, MIST)
tb(s, 7.6, 1.75, 4.9, 0.3, "What we delivered", 13, NAVY, HEAD, after=0)
tb(s, 7.6, 2.12, 4.95, 2.75, bullets(D["outcomes"], "✓"), 10, SL8, after=4)
tb(s, 0.6, 5.12, 12, 0.3, "Pilot targets", 13, NAVY, HEAD, after=0)
for i, t_ in enumerate(D["pilotTargets"]):
    x = 0.6 + i * 3.06
    card(s, x, 5.5, 2.95, 1.35, NAVY)
    tb(s, x + 0.25, 5.58, 2.5, 0.6, t_["value"], 26, WHITE, HEAD, after=0)
    tb(s, x + 0.25, 6.22, 2.55, 0.55, t_["label"], 10, SL3, after=0)
notes(s, "Next: run the usability test with 5–8 residents against these targets, then pilot in Gate B, Gachororo and Highpoint.")

# ===================== 26. Thank you =====================
s = prs.slides.add_slide(BLANK)
rect(s, 0, 0, 13.333, 7.5, NAVY)
rect(s, 0.8, 1.7, 0.9, 0.06, ACC)
tb(s, 0.8, 1.95, 11, 1.2, "Thank you", 60, WHITE, HEAD, after=0)
tb(s, 0.8, 3.15, 11, 0.5, "Questions and feedback are welcome.", 20, ACC2, after=0)
for i, (label, value) in enumerate([("Case study", f"{SITE_URL}/work/fixmyhood"),
                                    ("Interactive prototype", f"{SITE_URL}/work/fixmyhood/prototype"),
                                    ("Contact", "hello@safelinktech.co.ke  ·  Nairobi, Kenya")]):
    y = 4.15 + i * 0.55
    tb(s, 0.8, y, 2.6, 0.4, label.upper(), 10, SL4, BODY, True, after=0)
    tb(s, 3.3, y - 0.03, 9, 0.4, value, 14, WHITE, after=0)
tb(s, 0.8, 6.35, 11.5, 0.4, "SafeLink Technologies  ·  " + "  ·  ".join(t[1] for t in TEAM), 11, SL4, after=0)

out = ROOT / "FixMyHood_Presentation.pptx"
prs.save(out)
print("saved", out, len(prs.slides), "slides")
