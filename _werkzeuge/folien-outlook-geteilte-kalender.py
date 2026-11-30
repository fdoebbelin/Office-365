# Folien Themenmodul Outlook „Geteilte Kalender anlegen und nutzen“ als SVG erzeugen.
# Aufruf: python3 _werkzeuge/folien-outlook-geteilte-kalender.py assets/folien/outlook-geteilte-kalender
# Vorschau: magick -density 72 assets/folien/outlook-geteilte-kalender/01-teamkalender.svg vorschau.png
import sys, html
OUT = sys.argv[1]
W, H = 1280, 720
Y0, Y1 = 90, 670  # sichtbarer Ausschnitt: ohne Kopfleiste und Fußzeile (Titel steht als Überschrift auf der Seite)
FONT = "Segoe UI, Aptos, Arial, Helvetica, sans-serif"
NAVY = "#1F3A5F"; INK = "#1E2430"; MUTED = "#5B6472"; LINE = "#D5DAE1"
OUTLOOK = "#0F6CBD"; EXCEL = "#107C41"; ACCENT = "#E8A33D"
SOFTBLUE = "#E6F0FA"; SOFTGREEN = "#E7F4EC"; SOFTYELLOW = "#FFF4D6"; GREY = "#F3F5F8"

def esc(s): return html.escape(s, quote=True)
def text(x, y, s, size=28, weight="normal", fill=INK, anchor="start", italic=False):
    st = ' font-style="italic"' if italic else ''
    return f'<text x="{x}" y="{y}" font-family="{FONT}" font-size="{size}" font-weight="{weight}" fill="{fill}" text-anchor="{anchor}"{st}>{esc(s)}</text>'
def rect(x, y, w, h, fill="#fff", stroke="none", rx=12, sw=2):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>'
def arrow(x1, y1, x2, y2, col=ACCENT, sw=5):
    return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{col}" stroke-width="{sw}" marker-end="url(#pf)"/>'
def person(cx, cy, col, r=22):
    # einfaches Personensymbol: Kopf und Schultern
    return (f'<circle cx="{cx}" cy="{cy-10}" r="{r*0.55}" fill="{col}"/>'
            f'<path d="M{cx-r} {cy+r} a{r} {r*0.9} 0 0 1 {2*r} 0 z" fill="{col}"/>')
def minical(x, y, w, h, col, title, marks=()):
    # kleines Kalenderblatt mit Kopf und 5 x 3 Feldern; marks = Liste (Spalte, Zeile)
    s = rect(x, y, w, h, "#FFFFFF", col, 10, 3)
    s += f'<path d="M{x} {y+10} a10 10 0 0 1 10 -10 h{w-20} a10 10 0 0 1 10 10 v26 h-{w} z" fill="{col}"/>'
    s += text(x + w / 2, y + 26, title, 18, "bold", "#FFFFFF", "middle")
    cw, ch = (w - 20) / 5, (h - 56) / 3
    for r in range(3):
        for c in range(5):
            fill = SOFTYELLOW if (c, r) in marks else GREY
            stroke = ACCENT if (c, r) in marks else "none"
            s += rect(x + 10 + c * cw + 2, y + 46 + r * ch + 2, cw - 4, ch - 4, fill, stroke, 4, 2)
    return s
def frame(nr, title, body, desc):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 {Y0} {W} {Y1-Y0}" width="{W}" height="{Y1-Y0}" role="img" aria-labelledby="t d">
<title id="t">{esc(title)}</title><desc id="d">{esc(desc)}</desc>
<defs><marker id="pf" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="{ACCENT}"/></marker></defs>
{rect(0,0,W,H,"#FFFFFF",rx=0)}
{body}
</svg>
'''

slides = []

# 1 Ein Teamkalender statt vieler Einzelkalender
team = [("Sie", NAVY), ("Thomas Weber", OUTLOOK), ("Maria Schmidt", EXCEL), ("Jan Müller", "#8A5A00")]
b = text(310, 150, "Vorher: jeder für sich", 26, "bold", MUTED, "middle")
for i, (name, col) in enumerate(team):
    x = 70 + (i % 2) * 250; y = 180 + (i // 2) * 220
    b += minical(x, y, 220, 170, col, name, marks=[((i * 2) % 5, i % 3)])
b += text(310, 630, "Jeder sieht nur seine eigenen Termine.", 22, fill=MUTED, anchor="middle", italic=True)
b += arrow(590, 390, 680, 390, sw=6)
b += text(985, 150, "Nachher: ein Teamkalender", 26, "bold", NAVY, "middle")
b += minical(800, 180, 370, 290, NAVY, "Wartung Haus Lichtblick", marks=[(0, 0), (2, 0), (1, 1), (4, 1), (3, 2)])
for i, (name, col) in enumerate(team):
    cx = 830 + i * 105
    b += person(cx + 20, 530, col)
    b += text(cx + 20, 592, name.split()[0], 18, fill=INK, anchor="middle")
b += text(985, 630, "Alle sehen dieselben Termine.", 22, fill=MUTED, anchor="middle", italic=True)
slides.append(("01-teamkalender", "Ein Kalender für das ganze Team", b,
    "Links vier einzelne Kalender von Ihnen, Thomas Weber, Maria Schmidt und Jan Müller, jeder sieht nur seine Termine. "
    "Rechts ein gemeinsamer Kalender „Wartung Haus Lichtblick“, den alle vier sehen."))

# 2 Einladen oder freigeben
b = ""
cards = [("Einladen", OUTLOOK, SOFTBLUE,
          ["ein einzelner Termin", "die Person sagt zu oder ab", "der Termin landet in", "ihrem eigenen Kalender"],
          "Sicherheitsbegehung mit Thomas Weber", "Grundkurs Block 03"),
         ("Freigeben", NAVY, GREY,
          ["ein ganzer Kalender", "dauerhaft, mit allen Terminen", "Sie bestimmen, was die", "Person sehen oder ändern darf"],
          "Teamkalender „Wartung Haus Lichtblick“", "dieses Modul")]
for i, (head, col, soft, lines, ex, ref) in enumerate(cards):
    x = 80 + i * 580; w = 540
    b += rect(x, 130, w, 500, "#FFFFFF", LINE, 14, 2)
    b += f'<path d="M{x} 144 a14 14 0 0 1 14 -14 h{w-28} a14 14 0 0 1 14 14 v62 h-{w} z" fill="{col}"/>'
    b += text(x + w / 2, 182, head, 34, "bold", "#FFFFFF", "middle")
    yy = 260
    for k, l in enumerate(lines):
        b += text(x + w / 2, yy, l, 28 if k % 2 == 0 else 24, "bold" if k % 2 == 0 else "normal", INK if k % 2 == 0 else MUTED, "middle")
        yy += 40 if k % 2 == 0 else 60
    b += f'<line x1="{x+40}" y1="470" x2="{x+w-40}" y2="470" stroke="{LINE}" stroke-width="2"/>'
    b += text(x + w / 2, 510, "Im Haus Lichtblick", 18, "bold", MUTED, "middle")
    b += text(x + w / 2, 548, ex, 22, fill=col, anchor="middle")
    b += rect(x + w / 2 - 120, 575, 240, 38, soft, col, 8, 2) + text(x + w / 2, 601, ref, 18, "bold", INK, "middle")
slides.append(("02-einladen-oder-freigeben", "Einladen oder freigeben?", b,
    "Zwei Karten. Einladen: ein einzelner Termin, die Person sagt zu oder ab, Beispiel Sicherheitsbegehung, siehe Grundkurs Block 03. "
    "Freigeben: ein ganzer Kalender dauerhaft, Sie bestimmen, was die Person sehen oder ändern darf, Beispiel Teamkalender Wartung Haus Lichtblick."))

# 4 Berechtigungen als Stufen
levels = [("Kann anzeigen, wenn ich beschäftigt bin", "nur „gebucht“ – keine Titel", GREY),
          ("Kann Titel und Speicherorte anzeigen", "Titel und Ort der Termine", SOFTBLUE),
          ("Kann alle Details anzeigen", "alles lesen, nichts ändern", "#D3E4F7"),
          ("Kann bearbeiten", "Termine eintragen, ändern, löschen", "#BFD7F2")]
b = text(60, 150, "Wer darf wie viel? Je höher die Stufe, desto mehr.", 26, "bold", INK)
for i, (name, what, fill) in enumerate(levels):
    x = 70 + i * 130; y = 470 - i * 90
    b += rect(x, y, 860 - x, 76, fill, OUTLOOK if i == 3 else LINE, 10, 2)
    b += text(x + 24, y + 33, name, 22, "bold", INK)
    b += text(x + 24, y + 61, what, 19, fill=MUTED)
b += arrow(40, 560, 40, 200, col=OUTLOOK, sw=4)
# Haus Lichtblick
px = 900
b += rect(px, 200, 320, 360, SOFTYELLOW, ACCENT, 14, 2)
b += text(px + 160, 238, "Im Haus Lichtblick", 20, "bold", "#9A6412", "middle")
yy = 290
for n, p in [("Thomas Weber", "Kann bearbeiten"), ("Jan Müller", "Kann bearbeiten"), ("Maria Schmidt", "Kann alle Details anzeigen")]:
    b += text(px + 24, yy, n, 21, "bold", INK) + text(px + 24, yy + 30, p, 20, fill=MUTED)
    yy += 78
b += text(px + 160, 535, "Das Team pflegt, die Reinigung liest mit.", 16, fill=MUTED, anchor="middle", italic=True)
slides.append(("04-berechtigungen", "Berechtigungen", b,
    "Vier Stufen als Treppe: Kann anzeigen, wenn ich beschäftigt bin; Kann Titel und Speicherorte anzeigen; Kann alle Details anzeigen; Kann bearbeiten. "
    "Im Haus Lichtblick dürfen Thomas Weber und Jan Müller bearbeiten, Maria Schmidt sieht alle Details."))

# 3 Ablauf in vier Schritten
steps = [("1", "Anlegen", ["„Kalender hinzufügen“", "→ „Leeren Kalender", "erstellen“"]),
         ("2", "Freigeben", ["Person eintragen,", "Berechtigung wählen"]),
         ("3", "Annehmen", ["Das Team bekommt", "eine E-Mail und", "nimmt die Freigabe an"]),
         ("4", "Gemeinsam nutzen", ["Termine im Team-", "kalender eintragen –", "alle sehen sie"])]
b = ""
for i, (n, head, lines) in enumerate(steps):
    x = 60 + i * 300; w = 260
    b += rect(x, 170, w, 330, "#FFFFFF", LINE, 14, 2)
    b += f'<circle cx="{x + w/2}" cy="235" r="38" fill="{NAVY}"/>' + text(x + w / 2, 248, n, 34, "bold", "#FFFFFF", "middle")
    b += text(x + w / 2, 330, head, 25, "bold", NAVY, "middle")
    yy = 390
    for l in lines:
        b += text(x + w / 2, yy, l, 21, fill=INK, anchor="middle"); yy += 34
    if i < 3:
        b += arrow(x + w + 4, 335, x + w + 36, 335)
b += text(640, 570, "Schritt 1 und 2 machen Sie, Schritt 3 das Team, Schritt 4 alle gemeinsam.", 22, fill=MUTED, anchor="middle", italic=True)
slides.append(("03-ablauf", "Der Weg zum Teamkalender", b,
    "Vier Schritte: 1 Anlegen über Kalender hinzufügen, Leeren Kalender erstellen. 2 Freigeben: Person eintragen, Berechtigung wählen. "
    "3 Annehmen: Das Team bekommt eine E-Mail und nimmt die Freigabe an. 4 Gemeinsam nutzen: Termine im Teamkalender eintragen, alle sehen sie."))

for i, (name, title, body, desc) in enumerate(slides, 1):
    open(f"{OUT}/{name}.svg", "w", encoding="utf-8").write(frame(i, title, body, desc))
print(len(slides), "Folien")
