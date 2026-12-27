# Office-365 – Regeln für KI-Agenten

Dieses Repository enthält den Kurs **„Microsoft 365 – Outlook, Word und Excel im Facility Management“**: einen Grundkurs mit zwölf Blöcken und **Themenmodule** zu Outlook, Word und Excel für Einsteigerinnen und Einsteiger. Die Unterlagen sind für das **Selbststudium** und das **Einzelcoaching** gedacht und folgen **keinem festen Zeitplan**. Inhalte auf Deutsch. Das Repository ist öffentlich; alle Kursunterlagen erscheinen als Website mit Navigation auf GitHub Pages (<https://fdoebbelin.github.io/Office-365/>), dort gibt es auch die Übungsdateien zum Herunterladen.

Diese Datei ist die **einzige Quelle** für die Regeln. Claude Code liest sie über `CLAUDE.md` (`@AGENTS.md`), andere Agenten (OpenCode, Codex …) lesen sie direkt. Wer eine Regel ändert, ändert sie hier.

## Sitzungen

1. **Zu Beginn** `HANDOFF.md` lesen: Stand, nächster Schritt, offene Entscheidungen. Danach `README.md` (Kursbeschreibung) und `STRUKTUR.md` (Aufbau und Arbeitsstand) für den Überblick. Liegt Post in `inbox/`, kurz melden (siehe „Eingang“).
2. **Während der Arbeit** kleine Schritte, je abgeschlossener Einheit ein Commit (siehe unten).
3. **Am Ende** `HANDOFF.md` nachführen und committen: Stand, Erledigtes, nächster Schritt, offene Entscheidungen. Kurz halten – Details stehen in den Commits.

## Arbeitsweise

- **Erst lesen, dann schreiben.** Vor jeder Änderung den betroffenen Block bzw. die Einheit, die Nachbarblöcke (Verweise „Weiter“!) und `00 Referenz Haus Lichtblick.md` lesen.
- **Nachfragen statt raten.** Neue Blöcke, Umbauten der Struktur oder des Szenarios erst vorschlagen und bestätigen lassen.
- **Nichts erfinden.** Keine Menübefehle, Tastenkürzel oder Funktionen angeben, die nicht sicher stimmen. Ungeprüfte Angaben kennzeichnen und in `STRUKTUR.md` unter „Vor dem ersten Kurs prüfen“ eintragen.
- **Nicht löschen** ohne ausdrückliche Freigabe. Zusammenführen ist erlaubt, wenn es vereinbart ist; die Historie bewahrt das Alte. Vereinbart war: Beim Umstellen der Grundkurs-Blöcke gingen Leitfaden, Handout und Folientexte in der Lerneinheit auf und wurden danach entfernt (abgeschlossen).
- **Kein Push** ohne Freigabe.

## Aufbau

| Pfad | Inhalt |
|---|---|
| `README.md` | Link zur Website und Kursbeschreibung, keine Angaben zur Struktur |
| `STRUKTUR.md` | Aufbau, Version und Umgebung, ungeprüfte Angaben, fehlende Dateien, Herkunft |
| `IDEEN.md` | Ideen zur Weiterverfolgung (etwa aus Sendungen im Eingang), nicht auf der Website |
| `00 Referenz Haus Lichtblick.md` | **Szenario-Daten**: Gebäude, Räume, Personen, Dienstleister, Mieterliste, Inventar, Energieverbrauch, Wartungsprotokoll, Checklisten |
| `Grundkurs/` | `index.md` (Übersicht), je Block die Lerneinheit `Block-NN.md` und das Übungsblatt `Block-NN-Uebungsblatt.md`; Block 06 und 07 sind Übungsblöcke (Praxisfall, Selbsttest) ohne neuen Stoff |
| `Module-Outlook/` (später `Module-Word/`, `Module-Excel/`) | Themenmodule: `index.md` (Übersicht mit Modulliste) und je Modul die Lerneinheit `Thema.md` und das Übungsblatt `Thema-Uebungsblatt.md` |
| `Aufbau-Word/`, `Aufbau-Excel/`, `Aufbau-Verknüpfung/` | alte Aufbaumodule, werden in Themenmodule umgebaut und danach entfernt (Löschen freigegeben 2026-11-30) |
| `Materialien/Word/`, `Materialien/Excel/` | Nachschlage- und Vertiefungsmaterial ohne festen Platz im Ablauf |
| `assets/folien/block-NN/` | Folien als SVG-Abbildungen, eingebunden in die Lerneinheit |
| `_resources/` | Word- und Excel-Dateien zum Download, je Modul ein Unterordner |
| `_werkzeuge/` | Skripte, die Folien und Office-Dateien erzeugen (nicht auf der Website) |
| `index.md`, `_config.yml`, `_includes/`, `_sass/` | Startseite, Konfiguration, Bausteine und Farben der Website |
| `AGENTS.md`, `CLAUDE.md`, `HANDOFF.md` | Regeln und Übergabe für Agenten |
| `inbox/` | Eingang für Sendungen aus der Poststelle, nur lokal (siehe „Eingang“) |

## Eingang (`inbox/`)

Die Poststelle (`../00-Poststelle`, Kürzel `office-365` in `verteiler.yaml`) stellt Sendungen für diesen Kurs in `inbox/` zu: Chatprotokolle, PDFs, Entwürfe, Office-Dateien. Der Eingang wird **geleert, nicht gepflegt** – er ist keine Ablage.

- **Nur lokal:** Das Repository ist öffentlich. `.gitignore` hält alles in `inbox/` außer `.gitkeep` aus Git heraus, `_config.yml` hält den Ordner von der Website fern. Sendungen nie committen, nie mit `git add -f` erzwingen.
- **Postlage:** Fragt der Nutzer danach oder liegt zu Sitzungsbeginn Post im Eingang, die Sendungen auflisten (Name, Größe, worum es geht) und vorschlagen, wohin der Inhalt gehört (Block, Themenmodul, Referenzliste, `STRUKTUR.md`, offene Entscheidung in `HANDOFF.md`).
- **Verarbeiten:** Erst nach Bestätigung. Den Inhalt in die Kursdateien übernehmen und dabei alle Regeln dieser Datei anwenden (Szenario, Version, deutsche Oberfläche, Form). Nichts ungeprüft übernehmen: Menüwege und Funktionen aus Sendungen gelten als ungeprüft, bis sie sicher stimmen (sonst in `STRUKTUR.md` unter „Vor dem ersten Kurs prüfen“). Keine persönlichen Angaben aus Sendungen (Namen, Arbeitgeber, Adressen, Hostnamen, Zugangsdaten) in Kursdateien. Im Commit die verarbeitete Sendung mit Dateinamen nennen.
- **Sendungen selbst nicht verändern.** Wird eine Datei gebraucht (etwa eine Office-Datei), eine Kopie an den richtigen Platz legen und dort bearbeiten.
- **Leeren:** Verarbeitete oder verworfene Sendungen nur mit Freigabe des Nutzers löschen – sie liegen nicht in Git und sind danach weg. `inbox/.gitkeep` bleibt.

## Inhaltliche Regeln

### Version und Umgebung

- **Microsoft 365 Apps** (Word, Excel) als Desktop-Programme auf **Windows 11**, **neues Outlook für Windows**. Das klassische Outlook nur, wo es nötig ist (Serien-E-Mail aus Word), und dann ausdrücklich benennen.
- **Deutsche Oberfläche:** Menü-, Registerkarten- und Dialognamen so, wie sie im deutschen Microsoft 365 heißen („Tabellenentwurf“, „Bildformat“, „Diagrammentwurf“, „PivotTable-Analyse“, „Formatvorlagen“, „Bearbeitungsleiste“, „Namenfeld“).
- **Deutsche Tastenkürzel:** Fett Strg+Umschalt+F, Kursiv Strg+Umschalt+K, Unterstrichen Strg+Umschalt+U, Blocksatz Strg+B. Englische Kürzel (Strg+B/I/U für Schriftschnitte, Strg+J) sind Fehler.
- **Deutsche Funktionsnamen** in Excel (SUMME, MITTELWERT, XVERWEIS, TEXTKETTE …), Argumente mit Semikolon. Ausnahme: Formeln in Word-Tabellen verwenden englische Namen (`=SUM(ABOVE)`).
- **Excel:** XVERWEIS ist der Standard; SVERWEIS und INDEX/VERGLEICH nur, um ältere Mappen lesen zu können. TEXTKETTE/`&` statt VERKETTEN.
- **Copilot** nur als Ausblick (Block 12), keine Übungen, die eine Lizenz voraussetzen.
- Keine Versionsnummern wie „Office 2019“; das Paket heißt „Microsoft 365“.

### Szenario Haus Lichtblick

- Alle Übungen im Grundkurs und in den Aufbaumodulen spielen im Haus Lichtblick. **Daten nur aus der Referenzliste** verwenden; neue Daten (Personen, Firmen, Tabellen) zuerst dort eintragen, dann in den Übungen nutzen.
- Die Lernenden sind die **Koordination des Facility Managements** im Haus Lichtblick.
- Namen und Adressen sind erfunden. In Übungen, die wirklich E-Mails verschicken, **nur eigene Adressen** der Lernenden verwenden, nie die Szenario-Adressen.
- Rechenergebnisse und Antworten in Übungen (Summen, Filterergebnisse, Pivot-Tabellen, Lösungen) an den Übungsdateien nachprüfen, bevor sie im Text stehen.
- Die Materialien unter `Materialien/` dürfen eigene Beispiele behalten.

### Selbststudium und Coaching

- **Kein Zeitplan:** keine Uhrzeiten, keine Minutenangaben, keine Ablaufpläne, keine Pausen, keine Kurstage. Reihenfolge ergibt sich aus den Blöcken.
- **Keine Gruppenformate:** keine Vorstellungsrunde, kein Flipchart, kein Beamer, keine Partner- oder Gruppenarbeit. Jeder Block führt direkt ins Thema ein.
- **Anrede „Sie“**, gerichtet an die Lernenden. Hinweise für Coaches stehen gesammelt im Kasten „Für Coaching“.
- Didaktischer Stil: kurze Sätze, Alltagsvergleiche, Beispiele aus dem Haus Lichtblick, erst erklären und zeigen (Abbildung), dann Schritt für Schritt, dann selbst üben.

### Lerneinheit im Grundkurs (`Block-NN.md`)

Leitfaden, Handout und Folien eines Blocks sind in **einer** Seite gebündelt. Muster: `Grundkurs/Block-01.md`. Aufbau:

1. Kopfzeile (Front Matter), H1 „Block NN – Thema“ mit `{: .no_toc }`
2. Kurztabelle: Programme, Voraussetzung, Übungsblatt, Übungsdateien
3. Einführung ins Thema (zwei, drei Sätze), Kasten `lernziele`
4. Aufklappbares Inhaltsverzeichnis (`<details>` mit `{:toc}`)
5. Themenabschnitte (`##`): Folienabbildung → Erklärung → Schritt-für-Schritt-Anleitung → Kästen (`merke`, `tipp`, `achtung`, `praxis`)
6. „Jetzt üben“: Kasten `uebung` mit Link zum Übungsblatt, darunter `### Übungsdateien` mit `{: #uebungsdateien }` und dem Baustein `downloads.html`
7. „Häufige Fragen“, „Wenn es hakt“ (Tabelle Problem – Lösung), „Selbstcheck“ (Aufgabenliste `- [ ]`)
8. „Für Coaching“: Kasten `coaching` (Vorbereitung, Tempo, Bildschirm teilen, Erfolg sichtbar machen, Zusatzaufgaben)
9. „Weiter“: Link auf den nächsten Block

### Farbige Kästen (Callouts)

Schreibweise: Zeile `{: .art }` direkt vor einem Absatz oder einem Zitatblock (`> …`). Arten und Titel stehen in `_config.yml` unter `callouts`, die Hintergrundfarben in `_sass/custom/custom.scss`.

| Art | Titel | Farbe | Wofür |
|---|---|---|---|
| `lernziele` | Das lernen Sie | lila | Lernziele am Anfang |
| `merke` | Merke | blau | Begriffe, Regeln, Wichtiges |
| `tipp` | Tipp | grün | Abkürzungen, Tastenkürzel, Alternativen |
| `uebung` | Jetzt üben | grün | Verweis auf Übungsblatt |
| `achtung` | Achtung | rot | Datenverlust, typische Fehler |
| `praxis` | Im Haus Lichtblick | gelb | Beispiele aus dem Szenario |
| `coaching` | Für Coaching | grau | Hinweise für Coaches |

Sparsam einsetzen: höchstens ein, zwei Kästen je Abschnitt.

### Folien als Abbildungen

- Folien sind **SVG-Dateien** in `assets/folien/block-NN/` (Themenmodule: `assets/folien/<programm>-<thema>/`, etwa `outlook-geteilte-kalender/`), Name `NN-thema.svg` (`02-drei-programme.svg`), Format 1280 × 580 (Zeichenfläche 1280 × 720, sichtbar nur der Ausschnitt `Y0, Y1 = 90, 670`: `viewBox="0 90 1280 580"`; Inhalt zwischen y = 115 und y = 640).
- Einheitliches Layout: **keine Kopfleiste, kein sichtbarer Titel, keine Fußzeile** – der Titel steht als Überschrift (`##`) direkt über der Folie auf der Seite, in der SVG nur als `<title>`. Programmfarben Outlook `#0F6CBD`, Word `#185ABD`, Excel `#107C41`. Keine Logos, keine Bildschirmfotos fremder Herkunft.
- Jede SVG hat `<title>` und `<desc>`; im Markdown ein Alternativtext, der den Inhalt beschreibt: `![Folie: …](../assets/folien/block-NN/NN-thema.svg)`.
- Folien zeigen Schemata und Kernaussagen; der vollständige Text steht in der Lerneinheit. Keine Titelfolie, keine Zusammenfassungsfolie.
- Erzeugt mit `_werkzeuge/folien-block-NN.py` bzw. `_werkzeuge/folien-<programm>-<thema>.py`; Änderungen im Skript machen und neu erzeugen, dann als PNG ansehen (z. B. `magick`).

### Übungsblatt und Übungsdateien

- **Jeder Block hat ein eigenes Übungsblatt**: `Grundkurs/Block-NN-Uebungsblatt.md` (Titel „Übungsblatt“, Unterseite der Lerneinheit) **und** dieselben Aufgaben als Word-Datei `Block-NN-Uebungsblatt.docx` zum Ausdrucken. Beide Fassungen inhaltlich gleich halten.
- Aufbau des Übungsblatts: „Sie brauchen“, „Ihre Rolle“ (Situation im Haus Lichtblick), nummerierte Aufgaben mit Schritten, Selbstcheck, Lösungen (auf der Seite aufklappbar, in der Word-Datei auf der letzten Seite).
- **Übungsdateien** sind echte Word- und Excel-Dateien, mit denen die Aufgaben gelöst werden. Namen: `Block-NN-Thema.docx` / `.xlsx`, Lösungsdateien `Block-NN-Loesung-Thema.xlsx`. Ohne Leerzeichen und Umlaute.
- Inhalt nur aus der Referenzliste; Schrift Aptos, A4, Fußzeile mit „Übungsdatei Block NN“ und dem Hinweis, dass Namen erfunden sind.
- Excel-Dateien für Lese- oder Einstiegsübungen mit festen Werten. Formeln nur, wo die Übung sie braucht – heruntergeladene Dateien öffnen in der „Geschützten Ansicht“, ungerechnete Formeln zeigen dort nichts an.
- Lösungsdateien mit Formeln: In der Datei stehen Funktionsnamen englisch (`SUM`, `AVERAGE` – Vorgabe des Dateiformats, Excel zeigt sie deutsch an). Ergebnisse im Skript berechnen, mit `assert` gegen die Lösungen im Übungsblatt prüfen und als zwischengespeicherte Werte in die Datei schreiben (Funktion `cache_values` in `_werkzeuge/block-08-xlsx.py`). So zeigt die Datei auch in der „Geschützten Ansicht“ Ergebnisse.
- Erzeugt mit `_werkzeuge/` (`block-NN-docx.js` mit dem npm-Paket `docx`, `block-NN-xlsx.py` mit `openpyxl`). Nach dem Erzeugen prüfen: Word-Dateien gegen das Schema validieren, Excel-Werte auslesen und mit den Lösungen vergleichen.
- Die Aufbaumodule nennen zum Teil noch Dateien nach altem Schema (`Uebung-A1-…`); beim Erstellen auf das neue Namensschema wechseln und `STRUKTUR.md` („Fehlende Dateien“) nachführen.

### Themenmodule (`Module-<Programm>/`)

Die Themenmodule ersetzen die Aufbaumodule (Entscheidung 2026-11-30): je Programm eine Sammlung **kurzer Module, die nicht aufeinander aufbauen**. Jedes Modul behandelt ein Thema, setzt nur Blöcke des Grundkurses voraus und hat eigene Übungsdateien. Themenliste mit Quellen in `STRUKTUR.md`.

- **Modulliste erweitern:** In der Kopfzeile von `Module-<Programm>/index.md` steht unter `themen` je Modul `titel`, `inhalt`, `voraussetzung` und `seite` (Dateiname der Lerneinheit ohne `.md`). Der Baustein `_includes/modulliste.html` macht daraus die Tabelle; gibt es die Seite, ist das Modul verlinkt und „verfügbar“, sonst „geplant“ (`stand` überschreibt das). Neues Thema = vier Zeilen.
- **Lerneinheit** `Module-<Programm>/Thema.md` (Dateiname ohne Umlaute, Wörter mit `-`): gleicher Aufbau wie die Lerneinheit im Grundkurs (siehe oben), aber kürzer – ein Thema, wenige Abschnitte. In der Kurztabelle „Voraussetzung“ nur Grundkurs-Blöcke, nie andere Module. Kein Verweis „Weiter“, stattdessen „Zurück zur Übersicht“.
- **Kopfzeilen:** Übersicht `title: "Outlook – Themenmodule"`, `has_children: true`; Lerneinheit `parent: "Outlook – Themenmodule"`, `has_children: true`, ohne `nav_order` (alphabetisch); Übungsblatt `title: "Übungsblatt"`, `parent:` Titel der Lerneinheit, `grand_parent: "Outlook – Themenmodule"`.
- **Dateien:** Downloads in `_resources/Module-<Programm>/Thema/`, Namen `<Programm>-Thema-Uebungsblatt.docx`, `<Programm>-Thema-Inhalt.docx` / `.xlsx`; Skripte `_werkzeuge/<programm>-<thema>-docx.js` usw.
- Ein neuer Ordner `Module-<Programm>` kommt in `_config.yml` unter `module` und auf die Startseite.

### Aufbaumodule (alt)

- Werden Thema für Thema in Themenmodule umgebaut; danach den alten Ordner entfernen und Verweise (Startseite, README, Grundkurs Block 12, `STRUKTUR.md`) nachführen. Bis dahin gilt: Kopfzeile mit Übung → Erklärung mit Menüwegen → Übung im Szenario, Zeitangaben entfallen beim Umstellen.

### Form

- **Markdown für alle Texte.** Office-Dateien (`.docx`, `.dotx`, `.xlsx`, `.xltx`) nur in `_resources/`, Folien als SVG nur in `assets/folien/`, sonst keine Office-Dateien, Bilder oder PDFs.
- Eine H1-Überschrift je Datei, Gliederung mit `##`/`###`.
- Deutsche Anführungszeichen „…“, Umlaute statt ae/oe/ue (außer in Datei- und Ankernamen), Pfeile → für Menüwege („Einfügen“ → „Tabelle“).

## Website über GitHub Pages

GitHub Pages veröffentlicht den Branch `main` (Ordner `/`) mit Jekyll und dem Theme **Just the Docs** (in `_config.yml` als `remote_theme` auf eine Version gepinnt). Jede Kursdatei ist eine Seite; die Seitenleiste entsteht aus den Kopfzeilen der Dateien.

### Kopfzeilen (Front Matter)

Jede Kursdatei beginnt mit einer Kopfzeile. Sie bestimmt Titel und Platz in der Navigation.

```yaml
---
title: "Übungsblatt"
parent: "Block 01 – Orientierung in Microsoft 365"
grand_parent: "Grundkurs"
nav_order: 1
---
```

- `parent` ist der **Titel** der übergeordneten Seite, wörtlich gleich. Titel von Seiten mit Unterseiten müssen eindeutig sein.
- `nav_order` als Zahl; sie legt die Reihenfolge unter derselben übergeordneten Seite fest.
- Grundkurs: `Grundkurs/index.md` → Lerneinheit `Block-NN.md` (Titel „Block NN – Thema“, `has_children: true`) → Übungsblatt (1).
- Themenmodule: `Module-<Programm>/index.md` → Lerneinheit `Thema.md` → Übungsblatt (siehe „Themenmodule“).
- Ändert sich Titel oder Programm eines Blocks, auch die Tabelle in `Grundkurs/index.md` und die Verweise „Weiter“ der Nachbarblöcke anpassen.
- `AGENTS.md`, `CLAUDE.md`, `HANDOFF.md`, `IDEEN.md`, `README.md`, `STRUKTUR.md` haben keine Kopfzeile und stehen in `_config.yml` unter `exclude`.
- Übergangsweise blendet `_config.yml` (`defaults`) Aufbaumodule und Materialien noch aus der Navigation aus, bis sie Kopfzeilen haben.

### Gestaltung: Kursfarbe und Textlogo

Alle Kurse auf GitHub Pages haben dieselbe Gestaltung, jeder Kurs mit einer **eigenen Grundfarbe**.

- **Kursfarbe:** `$kurs-farbe` (Grundfarbe) und `$kurs-akzent` in `_sass/custom/setup.scss`. Alle übrigen Farben leiten sich davon ab: das Farbschema `kurs` (`_sass/color_schemes/kurs.scss`, in `_config.yml` `color_scheme: kurs`) und der Abschnitt „Kursmarke“ in `_sass/custom/custom.scss`. Dieser Kurs: Dunkelblau `#1F3A5F` und Bernstein `#E8A33D` wie die Folien.
- **Textlogo** links oben aus `_includes/title.html`: Farbfeld mit Kürzel, daneben Name und Zusatz. Die Texte und die Fußzeile der Seitenleiste stehen in `_config.yml` unter `kurs`. Kurz halten – der Kopf der Seitenleiste ist nur 60 px hoch, längerer Text wird abgeschnitten.
- **Neuer Kurs:** `_includes/title.html`, `_includes/nav_footer_custom.html`, `_sass/custom/setup.scss`, `_sass/color_schemes/kurs.scss` und den Abschnitt „Kursmarke“ aus `custom.scss` übernehmen, dann nur Farbe und Texte ändern. Weiße Schrift muss auf der Grundfarbe lesbar sein (Kontrast mindestens 4,5 : 1).
- Nur einfache Sass-Funktionen (`mix`, `scale-color`), kein `@use` – GitHub Pages baut mit LibSass. Variablen, die `custom.scss` braucht, gehören in `setup.scss`, sonst scheitern die Theme-Varianten „light“ und „dark“.
- Keine Schriften oder Skripte von fremden Servern (etwa Google Fonts) – Datenschutz.

### Downloads

- **Zuordnung zum Modul über den Ordner:** `_resources/Grundkurs/Block-NN/`, `_resources/Module-<Programm>/Thema/`, `_resources/Aufbau-Word/`, `_resources/Aufbau-Excel/`, `_resources/Aufbau-Verknüpfung/`, `_resources/Materialien/`. Ordnernamen genau wie die Modulordner; die Module und ihre Reihenfolge stehen in `_config.yml` unter `module`.
- Die Seiten listen die Dateien selbst auf (Baustein `_includes/downloads.html`): die Startseite alle, jede Lerneinheit die ihres Blocks. Dateien mit „Loesung“ im Namen erscheinen als Lösung.
- Office-Dateien lassen sich nicht als Text prüfen – Inhalt im Commit beschreiben.

### Technik

- **Öffentlich:** Seite und Repository sind öffentlich, Lösungen eingeschlossen (so gewollt).
- Jekyll lässt Ordner mit `_` sonst weg; `_resources` steht deshalb in `_config.yml` unter `include`. `_werkzeuge` bleibt bewusst draußen.
- Kursdateien dürfen kein `{{` oder `{%` enthalten, sonst stört das den Build. Ausnahmen: `index.md`, die Blockseiten `Grundkurs/Block-NN.md` sowie Übersichten und Lerneinheiten in `Module-<Programm>/` (für `downloads.html`, `modulliste.html` und `relative_url`).
- Anker mit Umlauten sind unzuverlässig; eigene Anker ASCII schreiben (`{: #uebungsdateien }`).
- Nach dem Push zeigt GitHub unter „Actions“ („pages build and deployment“), ob der Build geklappt hat.

## Prüfen vor dem Commit

Es gibt keine automatischen Tests. Vor jedem Commit:

```bash
git -c core.quotePath=false ls-files | grep -vE '\.md$|^_config\.yml$|^\.gitignore$|^inbox/\.gitkeep$|^_includes/.+\.html$|^_sass/.+\.scss$|^_werkzeuge/.+\.(py|js)$|^assets/folien/.+\.svg$|^_resources/.+\.(docx|dotx|xlsx|xltx)$'   # darf nichts liefern
grep -rn "2019\|2016\|Office 20\|Tabellentools\|Diagrammtools" --include=*.md .   # alte Versionen/Menüs
grep -rn "Strg *+ *[BIU]\b" --include=*.md .                      # englische Kürzel – Treffer einzeln prüfen
grep -rnE "=(SUM|AVERAGE|COUNT|IF|VLOOKUP)\(" --include=*.md Aufbau-Excel Materialien/Excel Grundkurs   # englische Funktionen in Excel
grep -rln "{{\|{%" --include=*.md . | grep -vE '^(\./)?(index|AGENTS)\.md$|^(\./)?Grundkurs/Block-[0-9]{2}\.md$|^(\./)?Module-[A-Za-z]+/[A-Za-z-]+\.md$'   # Liquid-Zeichen stören Jekyll – darf nichts liefern
git -c core.quotePath=false ls-files '*.md' | grep -vE '^(AGENTS|CLAUDE|HANDOFF|IDEEN|README|STRUKTUR)\.md$|^_resources/|^Aufbau-|^Materialien/' | while IFS= read -r f; do head -1 "$f" | grep -qx -- '---' || echo "ohne Kopfzeile: $f"; done   # darf nichts liefern
grep -rnE "[0-9]{1,2}:[0-9]{2}( |–|-)|Minuten|[0-9] Min\b|Tag [12]\b" Grundkurs/Block-[0-9][0-9].md Grundkurs/*Uebungsblatt.md | grep -vE 'Uhr|Minuten vorher'   # Zeitangaben in Lerneinheiten – darf nichts liefern (Uhrzeiten von Terminen mit „Uhr“ und Erinnerungen sind erlaubt)
```

Dazu: Verweise auf andere Dateien (Dateinamen in Backticks, Links) existieren, Folien und Übungsdateien, die eine Lerneinheit nennt, liegen vor.

## Commits

- Ein Commit je abgeschlossener Einheit (ein Block, eine Einheit, ein Material).
- Nachricht auf Deutsch, erste Zeile `Bereich: was` – z. B. `Grundkurs Block 05: Lerneinheit und Übungsblatt`, `Aufbau-Excel: Einheit Datenüberprüfung`, `Referenz: Wartungskosten Q2`. Im Text, was korrigiert oder bewusst weggelassen wurde.
- Am Ende der Sitzung eigener Commit `handoff: …`.
