# Struktur und Arbeitsstand

Aufbau des Repositorys, Umgebung, ungeprüfte Angaben, fehlende Dateien und Herkunft des Kurses **„Microsoft 365 – Outlook, Word und Excel im Facility Management“**. Die Kursbeschreibung und den Link zur Website finden Sie in der [`README.md`](README.md).

## Aufbau

| Teil | Inhalt |
|---|---|
| [Grundkurs](Grundkurs/) | Block 01–12: Orientierung, Outlook (E-Mail, Kalender), Word (Texte, Struktur), Excel (Eingabe, Formeln, Auswertung, Diagramme), Programme verknüpfen, Abschluss mit Ausblick auf Copilot |
| [Module-Outlook](Module-Outlook/) | Themenmodule Outlook: Übersicht mit Modulliste, erstes Modul „Geteilte Kalender anlegen und nutzen“ – siehe „Themenmodule“ unten |
| [Module-Word](Module-Word/) | Themenmodule Word: Übersicht mit Modulliste, alle Module geplant (Quelle: Aufbau-Word, Aufbau-Verknüpfung) |
| [Module-Excel](Module-Excel/) | Themenmodule Excel: Übersicht mit Modulliste, alle Module geplant (Quelle: Aufbau-Excel, Aufbau-Verknüpfung, Materialien) |
| [Aufbau-Word](Aufbau-Word/) | Absätze, Bilder, Tabellen, Rechnen in Tabellen, Felder, Kopf- und Fußzeilen, Formatvorlagen und Inhaltsverzeichnis, Dokumentvorlagen, Geschäftsbrief nach DIN 5008 |
| [Aufbau-Excel](Aufbau-Excel/) | WENN, SUMMEWENN, XVERWEIS, SVERWEIS, INDEX/VERGLEICH, Text verbinden, Sortieren und Filtern mit dynamischen Arrays, bedingte Formatierung, Pivot-Tabellen |
| [Aufbau-Verknüpfung](Aufbau-Verknüpfung/) | Kassenbuch mit Datenüberprüfung und Schutz, Excel-Tabellen in Word einfügen, einbetten oder verknüpfen, Serien-E-Mail |
| [Materialien](Materialien/) | Nachschlage- und Vertiefungsmaterial: Oberflächen, Befehle, Begriffe, Zellbezüge (Handout, Arbeitsblatt, Dozentenfassung), Diagramme, Dozentenleitfaden Pivot-Tabellen |

Jeder Block des Grundkurses ist eine **Lerneinheit** auf einer Seite: Erklärungen mit Folienabbildungen, Schritt-für-Schritt-Anleitungen, farbige Hinweiskästen, Selbstcheck und Hinweise für Coaching. Dazu gehören ein **Übungsblatt** (als Seite und als Word-Datei) und **Übungsdateien** in Word und Excel. Alle zwölf Blöcke sind umgestellt; Block 06 und 07 sind Übungsblöcke (Praxisfall und Selbsttest zu Outlook und Word). Die Aufbaumodule beginnen mit `00 Ablauf.md`.

Die Gebäudedaten, Kontakte, Mieterliste, Inventar, Energieverbrauch und Checklisten des Szenarios stehen in [`00 Referenz Haus Lichtblick.md`](00%20Referenz%20Haus%20Lichtblick.md). Alle Namen, Firmen und Adressen sind erfunden.

## Themenmodule (beschlossen 2026-11-30)

Die Aufbaumodule Word, Excel und Verknüpfung werden durch **Themenmodule** ersetzt: je Programm (Outlook, Word, Excel) eine Sammlung kurzer Module, die **nicht aufeinander aufbauen**. Jedes Modul behandelt ein Thema, setzt nur den Grundkurs voraus und hat eigene Übungsdateien. Begonnen ist Outlook: [`Module-Outlook/index.md`](Module-Outlook/index.md), erstes Modul „Geteilte Kalender anlegen und nutzen“. Die Modulliste steht in der Kopfzeile der Übersicht und lässt sich mit vier Zeilen je Thema erweitern (Regeln in `AGENTS.md` unter „Themenmodule“). Die alten Aufbaumodule werden Thema für Thema umgebaut und danach entfernt (freigegeben).

Themen, gezogen aus den vorhandenen Unterlagen und bestätigt (Quelle in Klammern; „neu“ = in den Unterlagen nicht enthalten, Vorschlag):

**Outlook**

- Geteilte Kalender anlegen und nutzen (Grundkurs Block 03, „Häufige Fragen“: Kalender freigeben) – erstes Modul
- Räume buchen über Raumpostfächer (Block 03, „Häufige Fragen“; im Szenario bisher nicht vorhanden)
- Dateien als Link teilen statt anhängen (Block 11, „Den Bericht als Anhang versenden“)
- Serien-E-Mail an die Mieter (Aufbau-Verknüpfung 03; braucht das klassische Outlook)
- E-Mail-Signatur, Abwesenheitsnotiz, Kontaktlisten, Regeln für den Posteingang, Kennzeichnen und nachverfolgen, Suchen im Postfach (neu)

**Word**

- Absätze gestalten: Abstände, Einzüge, Listen (Aufbau-Word 01)
- Bilder und SmartArt (Aufbau-Word 02)
- Tabellen gestalten (Aufbau-Word 03)
- Rechnen in Word-Tabellen (Aufbau-Word 04)
- Feldfunktionen: Datum, Seitenzahl, Dokumenteigenschaften (Aufbau-Word 05)
- Kopf- und Fußzeilen (Aufbau-Word 06)
- Formatvorlagen und Inhaltsverzeichnis (Aufbau-Word 07, 07a)
- Eigene Dokumentvorlagen (Aufbau-Word 08)
- Geschäftsbrief nach DIN 5008 (Aufbau-Word 09)
- Excel-Tabelle in Word: einfügen, einbetten oder verknüpfen (Aufbau-Verknüpfung 02, 02a)

**Excel**

- Als Tabelle formatieren (Aufbau-Excel 00, Einstieg)
- Zellbezüge: relativ und absolut (Materialien/Excel, Zellbezüge; Szenario TechVision müsste ins Haus Lichtblick)
- Rechnen mit Bedingung: WENN (Aufbau-Excel 01)
- Summieren mit Bedingung: SUMMEWENN (Aufbau-Excel 01)
- Werte nachschlagen: XVERWEIS, dazu SVERWEIS und INDEX/VERGLEICH lesen (Aufbau-Excel 01)
- Texte verbinden: TEXTKETTE, TEXTVERKETTEN (Aufbau-Excel 00/01)
- Mehrstufig sortieren und filtern (Aufbau-Excel 02)
- Filtern mit Formeln: FILTER, SORTIEREN, EINDEUTIG (Aufbau-Excel 02)
- Bedingte Formatierung, auch Wochenenden hervorheben (Aufbau-Excel 03, 03a)
- Pivot-Tabellen und Pivot-Diagramme (Aufbau-Excel 04, Materialien Pivot-Leitfaden)
- Auswahllisten mit Datenüberprüfung (Aufbau-Verknüpfung 01)
- Blätter und Arbeitsmappen schützen (Aufbau-Verknüpfung 01)
- Diagramme gestalten (Materialien/Excel, Diagramme)

Nicht als Modul vorgesehen: Benutzeroberfläche, Registerkarten, Begriffe, Textformatierung, Dateneingabe, AutoAusfüllen (Materialien) – das deckt der Grundkurs ab; sie bleiben zum Nachschlagen.

## Website und Downloads

Alle Kursunterlagen stehen als Website mit Navigation und Suche auf **<https://fdoebbelin.github.io/Office-365/>** (GitHub Pages, Theme Just the Docs). Im Grundkurs hat jeder Block eine eigene Seite mit allen Unterlagen und den Übungsdateien. Die Startseite listet alle Handouts und Übungsdateien, geordnet nach Modul und im Grundkurs nach Block. Die Word- und Excel-Dateien liegen in [`_resources/`](_resources/) – je Modul ein Ordner, im Grundkurs `_resources/Grundkurs/Block-NN/`. Die Seite listet neue Dateien nach dem Push von selbst auf. Einzelheiten: [`_resources/README.md`](_resources/README.md).

## Version und Umgebung

- **Microsoft 365 Apps** (Word, Excel) als Desktop-Programme auf **Windows 11**
- **Neues Outlook für Windows**; das klassische Outlook nur dort, wo es nötig ist – für den Versand von Serien-E-Mails aus Word (Aufbau-Verknüpfung, Thema 3)
- Standardschrift **Aptos**; Übungsdateien kommen aus dem Ordner „Downloads“, eigene Dateien speichern die Lernenden in `Dokumente\Haus-Lichtblick` (ab Block 04); AutoSpeichern und OneDrive werden erklärt, aber nicht vorausgesetzt
- Menübezeichnungen und Tastenkürzel der **deutschen** Programmversionen
- **Copilot** nur als kurzer Ausblick in Block 12, ohne Übungen

## Vor dem ersten Kurs prüfen

Diese Angaben ließen sich beim Umstellen auf Microsoft 365 nicht an einer laufenden Installation prüfen und sollten auf den Kurs-PCs kontrolliert werden:

- Neues Outlook: Beschriftung der Serien-Schaltfläche im Ereignisfenster („Serie erstellen“ oder „Wiederholen“), des Felds „Teilnehmende einladen“ und der Optionen beim Ändern einer Serie
- Neues Outlook: Pfade in den Einstellungen (Zahnrad) für Zeitzone und Standard-Erinnerung
- Ob Word Serien-E-Mails inzwischen auch über das neue Outlook versenden kann
- Ob das Startmenü auf den Kurs-PCs mittig oder links steht (Windows 11 Taskleistenausrichtung)
- Block 01: Beschriftung „Alle“ im Startmenü, gelbe Leiste „Geschützte Ansicht“ mit „Bearbeitung aktivieren“ beim Öffnen heruntergeladener Dateien
- Block 02 (neues Outlook): Platzhalter „Betreff hinzufügen“, Schaltflächen „Cc“/„Bcc“ rechts neben „An“, Beschriftung „Antworten“, „Allen antworten“, „Weiterleiten“ oben im Lesebereich, Kontextmenü „Neuen Unterordner erstellen“ und „Verschieben“, Ordner „Archiv“ in der Ordnerliste, Menübandoption „Klassisches Menüband“
- Block 03 (neues Outlook): Ansichten „Tag“, „Arbeitswoche“, „Woche“, „Monat“ und „Heute“, Schalter „Ganztägig“, im Seriendialog „Monatlich“ mit „Am ersten Montag“ und Enddatum, Frage „nur dieses Ereignis / ganze Serie“ beim Ändern und Löschen, „Kategorisieren“ im Kontextmenü, Einladung mit „Zusagen“, „Mit Vorbehalt“, „Ablehnen“
- Block 04 (Word): beim ersten Strg+S „Weitere Speicheroptionen“ und „Durchsuchen“, QuickInfo „Alle anzeigen“ für ¶, Registerkarte „Layout“ → „Abstand“ mit „Vor“ und „Nach“
- Block 05 (Word): Tabellen-Registerkarten „Tabellenentwurf“ und „Layout“ (in neueren Versionen evtl. „Tabellenlayout“) mit „Darunter einfügen“ und „Löschen“ → „Zeilen löschen“, Kontextmenü „Neu beginnen mit 1“, Katalog „Tabellenformatvorlagen“
- Block 09 (Excel): im Dialog „Sortieren“ die Reihenfolge „Nach Größe (aufsteigend)“, im Filtermenü „Nach Größe sortieren (aufsteigend)“ und „Von A bis Z sortieren“, Schaltflächen „Dezimalstelle hinzufügen/löschen“, Ergebnis der Schaltfläche „1.000er-Trennzeichen“ (zwei Nachkommastellen?)
- Block 10 (Excel): „Säulen- oder Balkendiagramm einfügen“ → „Gruppierte Säulen“, „Kreis- oder Ringdiagramm einfügen“, Datenbeschriftungen → „Weitere Optionen“ mit „Prozentsatz“ und „Wert“, beim Drucken „Ausgewähltes Diagramm drucken“
- Block 11: im neuen Outlook „Einfügen“ → „Datei anfügen“ → „Diesen PC durchsuchen“; in Word die Einfügeoptionen beim Einfügen eines Excel-Diagramms (Standard eingebettet? Option „Bild“) und einer Tabelle („Ursprüngliche Formatierung beibehalten“, „Nur den Text übernehmen“)
- Block 07: E-Mail nur mit Bcc und leerem „An“ lässt sich im neuen Outlook senden
- Outlook-Modul „Geteilte Kalender“ (neues Outlook; Bezeichnungen aus den Microsoft-Hilfeseiten, nicht am Gerät geprüft): Registerkarte „Start“ → „Kalender hinzufügen“ → „Leeren Kalender erstellen“ mit „Hinzufügen zu“ und „Speichern“; „Start“ → „Kalender freigeben“ mit Fenster „Freigabe und Berechtigungen“ und Schaltfläche „Freigeben“; Stufen „Kann anzeigen, wenn ich beschäftigt bin“, „Kann Titel und Speicherorte anzeigen“, „Kann alle Details anzeigen“, „Kann bearbeiten“, „Delegieren“; „Annehmen“ in der Freigabe-E-Mail; **unsicher:** „Alle anzeigen“ in der Kalenderliste, „Geteilte Ansicht“, Auswahl des Kalenders oben im Fenster „Neues Ereignis“, Rechtsklick → „Entfernen“, ob ein zusätzlicher Kalender eine eigene Farbe bekommt

## Fehlende Dateien

Im Grundkurs fehlt nichts mehr: Folien, Übungsblätter und Übungsdateien aller zwölf Blöcke liegen vor. Die Aufbaumodule verweisen noch auf Dateien, die im Archiv nicht enthalten waren:

- **Übungen Aufbau-Word:** `Uebung-A1-Hausordnung.docx`, `Uebung-A7-Betriebshandbuch.docx` – der Text steht jeweils in der Einheit und lässt sich auch abtippen
- **Bild** der früheren Briefvorlage nach DIN 5008

## Arbeiten mit KI-Agenten

Regeln für Coding-Agenten stehen in [`AGENTS.md`](AGENTS.md) (Claude Code liest sie über `CLAUDE.md`), der Stand für die nächste Sitzung in [`HANDOFF.md`](HANDOFF.md). Sendungen aus der Poststelle (Chatprotokolle, PDFs, Entwürfe) kommen in den Eingang `inbox/`; er bleibt lokal und wird nicht veröffentlicht (Regeln in `AGENTS.md` unter „Eingang“). Ideen daraus und aus anderen Quellen sammelt `IDEEN.md`, bevor sie in die Themenliste oben kommen.

## Herkunft

Zusammengeführt aus zwei Kursen der früheren Wissensbasis: *Office-Short* (Grundkurs, Office 2019) und *Office-Basics* (Word- und Excel-Sitzungen ohne Versionsbezug). Die Historie beider Ordner ist in diesem Repository erhalten.
