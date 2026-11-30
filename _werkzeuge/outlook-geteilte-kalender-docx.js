// Word-Dateien Themenmodul Outlook „Geteilte Kalender anlegen und nutzen“ erzeugen (Terminliste, Übungsblatt).
// Voraussetzung: npm-Paket docx (npm install docx@9 in einem Arbeitsordner außerhalb des Repositorys, NODE_PATH setzen).
// Aufruf: node _werkzeuge/outlook-geteilte-kalender-docx.js _resources/Module-Outlook/Geteilte-Kalender
// Das Übungsblatt muss inhaltlich Module-Outlook/Geteilte-Kalender-Uebungsblatt.md entsprechen.
// Hilfsfunktionen wie in _werkzeuge/block-03-docx.js.
const fs = require('fs');
const path = require('path');
const d = require('docx');
const { Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell, WidthType,
  ShadingType, BorderStyle, AlignmentType, LevelFormat, Footer, PageBreak, PageNumber } = d;
const OUT = process.argv[2];
const FONT = 'Aptos';
const NAVY = '1F3A5F', LINE = 'BFC7D2', SOFT = 'EEF2F7', YELLOW = 'FFF4D6', BLUE = 'E6F0FA';
const CONTENT = 9070; // A4 width 11906 - 2*1418

const styles = {
  default: { document: { run: { font: FONT, size: 22 }, paragraph: { spacing: { after: 120, line: 288 } } } },
  paragraphStyles: [
    { id: 'Title', name: 'Title', basedOn: 'Normal', run: { font: FONT, size: 44, bold: true, color: NAVY }, paragraph: { spacing: { before: 0, after: 80 }, keepNext: true } },
    { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: FONT, size: 30, bold: true, color: NAVY }, paragraph: { spacing: { before: 320, after: 120 }, keepNext: true, outlineLevel: 0 } },
    { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: FONT, size: 24, bold: true, color: NAVY }, paragraph: { spacing: { before: 200, after: 80 }, keepNext: true, outlineLevel: 1 } },
  ],
};
const numbering = { config: [
  { reference: 'bullets', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 567, hanging: 283 } } } }] },
  { reference: 'steps', levels: [{ level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 567, hanging: 340 } } } }] },
] };

// inline **bold** parsing
function runs(s, extra = {}) {
  return s.split(/(\*\*[^*]+\*\*)/).filter(Boolean).map(t =>
    t.startsWith('**') ? new TextRun({ text: t.slice(2, -2), bold: true, ...extra }) : new TextRun({ text: t, ...extra }));
}
const P = (s, o = {}) => new Paragraph({ children: runs(s), ...o });
const H1 = s => new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun(s)] });
const H2 = s => new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun(s)] });
const TITLE = s => new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun(s)] });
const SUB = s => new Paragraph({ children: [new TextRun({ text: s, color: '5B6472', size: 24 })], spacing: { after: 240 },
  border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: NAVY, space: 6 } } });
const BUL = s => new Paragraph({ children: runs(s), numbering: { reference: 'bullets', level: 0 } });
let inst = 0;
const STEPS = arr => { inst++; return arr.map(s => new Paragraph({ children: runs(s), numbering: { reference: 'steps', level: 0, instance: inst } })); };
const BOX = (title, lines, fill = YELLOW, color = 'E8A33D') => lines.map((s, i) => new Paragraph({
  children: i === 0 && title ? [new TextRun({ text: title + ' ', bold: true }), ...runs(s)] : runs(s),
  shading: { type: ShadingType.CLEAR, color: 'auto', fill },
  border: { left: { style: BorderStyle.SINGLE, size: 24, color, space: 8 } },
  indent: { left: 170, right: 170 }, spacing: { before: i === 0 ? 120 : 0, after: i === lines.length - 1 ? 160 : 0 } }));
const CHECK = s => new Paragraph({ children: [new TextRun({ text: '☐  ', size: 26 }), ...runs(s)], indent: { left: 340 } });

const cellBorder = { style: BorderStyle.SINGLE, size: 4, color: LINE };
const borders = { top: cellBorder, bottom: cellBorder, left: cellBorder, right: cellBorder };
function table(widths, rows, { header = true, minHeight } = {}) {
  return new Table({ width: { size: widths.reduce((a, b) => a + b, 0), type: WidthType.DXA }, columnWidths: widths,
    rows: rows.map((r, ri) => new TableRow({ tableHeader: header && ri === 0, height: minHeight && ri > 0 ? { value: minHeight, rule: 'atLeast' } : undefined,
      children: r.map((c, ci) => new TableCell({ borders, width: { size: widths[ci], type: WidthType.DXA },
        shading: header && ri === 0 ? { type: ShadingType.CLEAR, color: 'auto', fill: SOFT } : undefined,
        margins: { top: 60, bottom: 60, left: 110, right: 110 },
        children: [new Paragraph({ spacing: { after: 0 }, children: runs(c, header && ri === 0 ? { bold: true } : {}) })] })) })) });
}
const footer = text => ({ default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.LEFT,
  border: { top: { style: BorderStyle.SINGLE, size: 4, color: LINE, space: 4 } },
  children: [new TextRun({ text, size: 16, color: '5B6472' }), new TextRun({ text: '\tSeite ', size: 16, color: '5B6472' }),
    new TextRun({ children: [PageNumber.CURRENT], size: 16, color: '5B6472' })],
  tabStops: [{ type: 'right', position: CONTENT }] })] }) });
const page = { size: { width: 11906, height: 16838 }, margin: { top: 1418, bottom: 1418, left: 1418, right: 1418 } };

async function save(name, title, children, foot) {
  const doc = new Document({ creator: 'Microsoft 365 im Facility Management', title, styles, numbering,
    sections: [{ properties: { page }, footers: footer(foot), children }] });
  fs.writeFileSync(path.join(OUT, name), await Packer.toBuffer(doc));
  console.log('geschrieben', name);
}
const RED = 'FBE9E7';
const ACHTUNG = s => BOX('Achtung:', [s], RED, 'B3261E');
const SUBBUL = s => new Paragraph({ children: runs(s), numbering: { reference: 'bullets', level: 0 }, indent: { left: 1134, hanging: 283 } });

const FUSS_DATEI = 'Übungsdatei Outlook · Geteilte Kalender · Microsoft 365 im Facility Management · Namen, Firmen und Adressen sind erfunden';
const FUSS_BLATT = 'Übungsblatt Outlook · Geteilte Kalender · Microsoft 365 im Facility Management';
const STUFEN = 'Zur Auswahl: „Kann anzeigen, wenn ich beschäftigt bin“, „Kann Titel und Speicherorte anzeigen“, „Kann alle Details anzeigen“, „Kann bearbeiten“.';

(async () => {
  // Terminliste
  await save('Outlook-Geteilte-Kalender-Termine.docx', 'Termine für den Teamkalender – Haus Lichtblick', [
    TITLE('Termine für den Teamkalender'),
    SUB('Kalender „Wartung Haus Lichtblick“ · Facility Management'),
    P('Diese Termine gehören in den gemeinsamen Kalender, damit das ganze Team sie sieht. Persönliche Termine bleiben im eigenen Kalender.'),
    H1('Termine'),
    table([700, 2400, 2200, 2100, 1670], [
      ['Nr.', 'Was', 'Wann', 'Wo', 'Art'],
      ['1', 'Heizungswartung, Heizungstechnik Berlin', 'jeden ersten Montag im Monat, 08:00–09:30 Uhr', 'Technikraum 1 (Heizung)', 'Serie, monatlich'],
      ['2', 'Aufzug gesperrt – Wartung Lift-Service Nord', 'ein Tag Ihrer Wahl im nächsten Monat, ganztägig', 'Personenaufzug', 'ganztägig'],
      ['3', 'Teppichreinigung 3. OG – Sauber & Rein', 'ein Samstag Ihrer Wahl, ganztägig', '3. OG', 'ganztägig'],
      ['4', 'Prüfung der Feuerlöscher (15 Stück)', 'ein Tag Ihrer Wahl, 09:00–12:00 Uhr', 'alle Etagen', 'Termin'],
    ]),
    H1('Wer braucht den Teamkalender?'),
    table([2600, 3270, 3200], [
      ['Person', 'Aufgabe im Haus', 'Was muss sie mit dem Kalender können?'],
      ['Thomas Weber', 'Hausmeister, koordiniert die Handwerker', 'Handwerkertermine eintragen und verschieben'],
      ['Jan Müller', 'Technik, betreut Heizung und Aufzüge', 'Termine für Heizung und Aufzug eintragen'],
      ['Maria Schmidt', 'Reinigung', 'wissen, wann wo gearbeitet wird'],
    ]),
    ...BOX('Hinweis:', ['Die Personen und Adressen im Haus Lichtblick sind erfunden. Geben Sie den Kalender in der Übung nur für eigene Adressen frei.']),
  ], FUSS_DATEI);

  // Übungsblatt
  await save('Outlook-Geteilte-Kalender-Uebungsblatt.docx', 'Übungsblatt – Geteilte Kalender anlegen und nutzen', [
    TITLE('Übungsblatt'),
    SUB('Outlook · Geteilte Kalender anlegen und nutzen'),
    P('**Sie brauchen:** das neue Outlook mit dem Konto Ihrer Firma, Word zum Öffnen der Übungsdatei und die Übungsdatei Outlook-Geteilte-Kalender-Termine.docx von der Seite des Moduls. Für Aufgabe 6 brauchen Sie eine zweite eigene Adresse in Ihrer Firma oder Ihre Coachin bzw. Ihren Coach.'),
    P('**Ihre Rolle:** Sie sind die Koordination des Facility Managements im Haus Lichtblick. Bisher stehen die Wartungstermine nur in Ihrem Kalender – und das Team fragt ständig nach. Sie richten deshalb einen gemeinsamen Kalender „Wartung Haus Lichtblick“ ein.'),
    ...ACHTUNG('Geben Sie den Kalender **nur für eigene Adressen** frei – oder für Ihre Coachin bzw. Ihren Coach. Thomas Weber, Maria Schmidt und Jan Müller sind erfunden. Am Ende beenden Sie die Freigabe und entfernen den Übungskalender (Aufgabe 7).'),
    H1('Aufgabe 1 – Einladen oder freigeben?'),
    P('Entscheiden Sie für jede Situation.'),
    table([600, 5470, 3000], [
      ['Nr.', 'Situation', 'Einladen oder freigeben?'],
      ['1', 'Thomas Weber soll bei der Sicherheitsbegehung am Donnerstag dabei sein.', ''],
      ['2', 'Maria Schmidt soll jederzeit sehen können, wann im 3. OG die Teppiche gereinigt werden.', ''],
      ['3', 'Jan Müller soll Termine der Heizungstechnik Berlin selbst eintragen können.', ''],
      ['4', 'Petra Schönfeld von der Hausverwaltung soll zu einer Besprechung über die Nebenkosten kommen.', ''],
    ], { minHeight: 600 }),
    H1('Aufgabe 2 – Den Teamkalender anlegen'),
    ...STEPS(['Wechseln Sie in Outlook in den **Kalender**.',
      'Klicken Sie auf der Registerkarte **„Start“** auf **„Kalender hinzufügen“** und wählen Sie **„Leeren Kalender erstellen“**.',
      'Name: Wartung Haus Lichtblick. Wählen Sie unter **„Hinzufügen zu“** die Gruppe mit Ihren eigenen Kalendern.',
      'Klicken Sie auf **„Speichern“**.',
      'Prüfen Sie: Steht der Kalender links in der Kalenderliste? Welche Farbe hat er?']),
    H1('Aufgabe 3 – Wartungen eintragen'),
    P('Öffnen Sie in Word die Übungsdatei Outlook-Geteilte-Kalender-Termine.docx. Tragen Sie die Termine 1 bis 3 in den **Teamkalender** ein.'),
    ...STEPS(['Klicken Sie auf **„Neues Ereignis“** und wählen Sie oben im Fenster den Kalender **„Wartung Haus Lichtblick“**.',
      'Nummer 1: Heizungswartung im Technikraum 1 (Heizung), am ersten Montag des nächsten Monats von 08:00 bis 09:30 Uhr, als **Serie** monatlich am ersten Montag, Ende in einem halben Jahr. **„Speichern“**.',
      'Nummer 2: Aufzug gesperrt – Wartung Lift-Service Nord, ein Tag Ihrer Wahl im nächsten Monat, **ganztägig**. **„Speichern“**.',
      'Nummer 3: Teppichreinigung 3. OG – Sauber & Rein, ein Samstag Ihrer Wahl, **ganztägig**. **„Speichern“**.',
      'Prüfen Sie im Monatsblick: Stehen alle drei Einträge in der Farbe des Teamkalenders?']),
    H1('Aufgabe 4 – Kalender ein- und ausblenden'),
    ...STEPS(['Blenden Sie in der Kalenderliste Ihren **eigenen Kalender** und den **Teamkalender** gleichzeitig ein.',
      'Woran erkennen Sie, welcher Termin in welchem Kalender steht?',
      'Schalten Sie auf die **„Geteilte Ansicht“**, sodass beide Kalender nebeneinander stehen. Schalten Sie sie wieder aus.',
      'Blenden Sie den Teamkalender aus und wieder ein.']),
    H1('Aufgabe 5 – Wer bekommt welche Berechtigung?'),
    P('In der Übungsdatei steht, was Thomas Weber, Jan Müller und Maria Schmidt mit dem Teamkalender tun müssen. Wählen Sie für jede Person die passende Stufe.'),
    table([2600, 3470, 3000], [
      ['Person', 'Was muss sie können?', 'Berechtigung'],
      ['Thomas Weber (Hausmeister)', 'Handwerkertermine eintragen und verschieben', ''],
      ['Jan Müller (Technik)', 'Termine für Heizung und Aufzug eintragen', ''],
      ['Maria Schmidt (Reinigung)', 'wissen, wann wo gearbeitet wird', ''],
    ], { minHeight: 600 }),
    P(STUFEN),
    H1('Aufgabe 6 – Freigeben und gemeinsam nutzen'),
    ...STEPS(['Wählen Sie den Teamkalender in der Kalenderliste aus und klicken Sie auf der Registerkarte **„Start“** auf **„Kalender freigeben“**.',
      'Sehen Sie sich im Fenster **„Freigabe und Berechtigungen“** die Liste der Berechtigungen an.',
      'Je nachdem, was Sie haben:']),
    SUBBUL('Mit **zweiter eigener Adresse** oder **Coach**: Tragen Sie die Adresse ein – sie steht für Thomas Weber. Wählen Sie **„Kann bearbeiten“** und klicken Sie auf **„Freigeben“**. Nehmen Sie die Freigabe im zweiten Postfach mit **„Annehmen“** an. Tragen Sie dort Nummer 4 aus der Übungsdatei ein, die **Prüfung der Feuerlöscher**, im Teamkalender. Prüfen Sie in Ihrem eigenen Outlook: Ist der Termin angekommen?'),
    SUBBUL('**Nur eine Adresse:** Schließen Sie das Fenster, ohne freizugeben. Tragen Sie Nummer 4 selbst in den Teamkalender ein.'),
    H1('Aufgabe 7 – Aufräumen'),
    ...STEPS(['Haben Sie freigegeben: Öffnen Sie wieder **„Kalender freigeben“** und entfernen Sie die Person aus der Liste.',
      'Entfernen Sie den Kalender „Wartung Haus Lichtblick“: Rechtsklick auf seinen Namen in der Kalenderliste → **„Entfernen“**.',
      'Prüfen Sie: Sind die Übungstermine verschwunden – auch die Heizungswartung?']),
    H1('Selbstcheck'),
    CHECK('Ich kann erklären, wann ich einlade und wann ich einen Kalender freigebe.'),
    CHECK('Ich habe einen zusätzlichen Kalender angelegt.'),
    CHECK('Ich habe Termine gezielt im Teamkalender gespeichert, auch eine Serie.'),
    CHECK('Ich habe mehrere Kalender ein- und ausgeblendet und nebeneinander angesehen.'),
    CHECK('Ich weiß, welche Berechtigung zu welcher Aufgabe passt.'),
    CHECK('Ich habe das Fenster „Freigabe und Berechtigungen“ geöffnet – und, wenn möglich, eine Freigabe verschickt und angenommen.'),
    CHECK('Ich habe die Freigabe beendet und den Übungskalender entfernt.'),
    H2('Notizen'),
    ...[1, 2, 3].map(() => new Paragraph({ spacing: { before: 300, after: 0 }, border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: LINE, space: 1 } }, children: [] })),
    new Paragraph({ children: [new PageBreak()] }),
    H1('Lösungen'),
    H2('Aufgabe 1'),
    ...STEPS(['Einladen – Thomas Weber soll dabei sein.', 'Freigeben – Maria Schmidt soll Bescheid wissen, der Teamkalender zeigt es ihr.',
      'Freigeben mit „Kann bearbeiten“ – Jan Müller trägt selbst ein.', 'Einladen – eine einzelne Besprechung.']),
    H2('Aufgabe 4'),
    P('An der Farbe: Jeder Kalender hat seine eigene. In der geteilten Ansicht stehen die Kalender nebeneinander, jeder in seiner Spalte.'),
    H2('Aufgabe 5'),
    table([4535, 4535], [
      ['Person', 'Berechtigung'],
      ['Thomas Weber', 'Kann bearbeiten'],
      ['Jan Müller', 'Kann bearbeiten'],
      ['Maria Schmidt', 'Kann alle Details anzeigen'],
    ]),
  ], FUSS_BLATT);
})();
