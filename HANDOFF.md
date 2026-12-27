# Übergabe

| | |
|---|---|
| Stand | 2026-11-29 |
| Branch | main (gepusht, Änderungen über Pull Requests #1–#5) |

## Stand

Der Kurs ist auf Microsoft 365 mit dem neuen Outlook umgestellt und für **Selbststudium und Einzelcoaching ohne festen Zeitplan** ausgerichtet. Jeder Grundkurs-Block ist eine Lerneinheit (Leitfaden, Handout und Folien gebündelt, Folien als SVG, farbige Kästen) mit eigenem Übungsblatt (Seite und `.docx`) und echten Übungsdateien. Regeln in `AGENTS.md`.

**Alle zwölf Blöcke sind umgestellt und committet.** Die Website hat seit 2026-11-29 ein Textlogo, eine eigene Kursfarbe und ruhigere Folien.

## Erledigt

- Struktur, Umstellung auf Microsoft 365, Website mit Just the Docs, Downloads, Kästen (frühere Sitzungen)
- **Block 01** als Muster
- **Block 02–05** (Outlook E-Mail, Kalender, Word Texte, Word Struktur) und **Block 08–12** (Excel-Grundlagen, Rechnen und Auswerten, Diagramme, Programme verknüpfen, Abschluss mit Kurzreferenz): je Lerneinheit, Folien, Übungsblatt, Übungsdateien mit Lösungen; Skripte `_werkzeuge/folien-block-NN.py`, `block-NN-docx.js`, `block-NN-xlsx.py`
- **Block 06 „Praxis Outlook und Word“** statt Tagesrückblick und **Block 07 „Selbsttest Outlook und Word“** statt Wiederholung (Entscheidung 2026-11-27): Praxisfall „Heizung im 3. OG“ bzw. Quiz, Trainingsdokument und Outlook-Kurzaufgaben
- Eigene Dateien der Lernenden liegen jetzt in `Dokumente\Haus-Lichtblick` statt `C:\Kurs\Uebungen` (README nachgeführt)
- Excel-Lösungsdateien: Formeln mit englischen Funktionsnamen in der Datei, Ergebnisse vorberechnet und als zwischengespeicherte Werte eingetragen (`cache_values`), im Skript per `assert` gegen die Lösungen geprüft – Regel in `AGENTS.md`
- `AGENTS.md`: Prüfbefehle für Liquid-Zeichen und Zeitangaben geschärft; Abschnitte zu nicht umgestellten Blöcken entfernt
- Gepusht; der Kurs ist auf GitHub Pages bis Block 12 zu sehen
- Korrigiert u. a.: Excel-Diagramm wird in Word eingebettet, nicht als Bild eingefügt (Block 11); „Format > Absatz“ → Layout → Abstand (Block 04)

**Sitzung 2026-11-29** (über die Claude-Code-Webschnittstelle, je Änderung ein Pull Request):

- `README.md`: beginnt mit dem Link zur Website und einer Kursbeschreibung; alle Angaben zur Struktur stehen jetzt in `STRUKTUR.md` (#1)
- Startseite: Anrede „Sie“, Download-Ordner und „Geschützte Ansicht“ wie im Grundkurs statt „Lehrkraft“ und `C:\Kurs\Uebungen` (#1)
- Website: abgeschnittener Titel links oben durch Textlogo ersetzt; Kursfarbe Dunkelblau `#1F3A5F` mit Akzent Bernstein `#E8A33D`, eigenes Farbschema `kurs`, deutsche Fußzeile in der Seitenleiste; Regeln für weitere Kurse in `AGENTS.md` unter „Gestaltung“ (#2)
- Folien: Kopfleiste mit Titel und Fußzeile entfernt, Titel steht nur noch als Überschrift auf der Seite; Format jetzt 1280 × 580 (#3, #4)
- Block 01: neuer Abschnitt „Übungsdateien herunterladen und öffnen“ (#5)

**Sitzung 2026-12-27:** Eingang `inbox/` für Sendungen aus der Poststelle eingerichtet (nur lokal, per `.gitignore` aus dem öffentlichen Repo gehalten, von der Website ausgeschlossen); Regeln in `AGENTS.md` unter „Eingang“. In `00-Poststelle/verteiler.yaml` als Ziel `office-365` eingetragen (gepusht). Erste Sendung `inbox/block+blei.pdf` (Organisationsanweisung von 1970, Scan mit Textebene) ausgewertet: alle Richtlinien in eigenen Worten als Ideenliste in `IDEEN.md` (BB-01 bis BB-125, Grundsätze BB-G1 bis BB-G13). Die PDF liegt weiter im Eingang.

## Nächster Schritt

1. Alle Word- und Excel-Dateien einmal in Microsoft 365 öffnen (lokal nur gegen das Schema geprüft bzw. ausgelesen, nicht angesehen), besonders die Diagramme in `Block-10-Loesung-Diagramme.xlsx` und `Block-11-Strom.xlsx`.
2. Die Punkte unter „Vor dem ersten Kurs prüfen“ in `STRUKTUR.md` an einem PC kontrollieren (viele neue Menünamen aus Block 02–11).
3. Später: Aufbaumodule und Materialien mit Kopfzeilen in die Navigation holen (`defaults` mit `nav_exclude` in `_config.yml` entfernen).
4. Weitere Kurs-Repositorys mit derselben Gestaltung auf GitHub Pages anlegen, je Kurs eine eigene Grundfarbe (Anleitung in `AGENTS.md` unter „Gestaltung: Kursfarbe und Textlogo“).

## Offene Entscheidungen

- **Ideen aus „Block und Blei“:** Welche der sieben Bündelvorschläge am Ende von `IDEEN.md` kommen in die Themenliste von `STRUKTUR.md`? Bleibt die PDF im Eingang oder wird sie gelöscht (nur mit Freigabe)?

- **Materialien:** Zellbezüge (TechVision) und Pivot-Leitfaden (Online-Shop) ins Szenario Haus Lichtblick übertragen?
- **Veröffentlichung:** In der Wissensbasis `fdoebbelin/Knowledge` trägt die Quelle „Microsoft 365 im Facility Management – Grundkurs und Aufbaumodule“ `draft: true`. Wird der Kurs öffentlich, dort `draft` entfernen.

## Werkzeuge

- npm-Paket `docx@9` und Python mit `openpyxl`, `lxml`, `defusedxml` in einem Arbeitsordner außerhalb des Repositorys (`NODE_PATH` setzen); Word-Dateien mit dem `validate.py` der docx-Skill prüfen; Folien mit `magick` als PNG ansehen
- Block 11: Diagrammbild erst mit `block-11-xlsx.py` als SVG erzeugen, mit `magick` in PNG wandeln, dann `block-11-docx.js … <png>`
- Website lokal ansehen (die Live-Seite ist aus Cloud-Sitzungen nicht erreichbar): in einem Arbeitsordner Gemfile mit `jekyll ~> 4.3`, `just-the-docs 0.12.0`, `webrick`; in einer Kopie von `_config.yml` `remote_theme` durch `theme: just-the-docs` ersetzen, `jekyll-remote-theme` durch `jekyll-seo-tag` und unter `defaults` `layout: default` für alle Seiten ergänzen (setzt GitHub Pages sonst selbst); mit `LANG=C.UTF-8` bauen, Ausgabe in eine Datei umleiten (nicht in `head` – das bricht den Bau ab); ansehen mit Playwright. Ohne `magick` Folien ebenfalls mit Playwright ansehen.
