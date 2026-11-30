---
title: Start
nav_order: 1
permalink: /
---

# Microsoft 365 im Facility Management

Kurs für Einsteigerinnen und Einsteiger: Outlook, Word und Excel im Arbeitsalltag – zum Selbststudium oder im Einzelcoaching, ohne festen Zeitplan. Alle Übungen spielen im **Haus Lichtblick**, einem Berliner Bürogebäude, das Sie als Koordination des Facility Managements betreuen. Namen, Firmen und Adressen sind erfunden.

## Kursaufbau

| Teil | Inhalt |
|---|---|
| [Grundkurs]({{ "/Grundkurs/" | relative_url }}) | Block 01–12: Orientierung, Outlook (E-Mail, Kalender), Word (Texte, Struktur), Excel (Eingabe, Formeln, Auswertung, Diagramme), Programme verknüpfen, Abschluss |
| [Outlook – Themenmodule]({{ "/Module-Outlook/" | relative_url }}) | Geteilte Kalender, Signatur, Abwesenheitsnotiz, Kontaktlisten, Regeln, Serien-E-Mail und mehr |
| [Word – Themenmodule]({{ "/Module-Word/" | relative_url }}) | Absätze, Bilder, Tabellen, Felder, Kopf- und Fußzeilen, Formatvorlagen und Inhaltsverzeichnis, Dokumentvorlagen, Geschäftsbrief nach DIN 5008, Excel-Tabelle in Word |
| [Excel – Themenmodule]({{ "/Module-Excel/" | relative_url }}) | WENN, SUMMEWENN, XVERWEIS, Zellbezüge, Sortieren und Filtern, bedingte Formatierung, Pivot-Tabellen, Auswahllisten, Blattschutz, Diagramme |
| Materialien | Nachschlagen und Vertiefen: Oberflächen, Befehle, Zellbezüge, Diagramme, Pivot-Tabellen |

**So arbeiten Sie damit:** Der **Grundkurs** führt Block für Block durch die drei Programme. Danach wählen Sie aus den **Themenmodulen**, was Sie gerade brauchen: Jedes Modul behandelt ein Thema, steht für sich und setzt nur den Grundkurs voraus. Grundkurs-Blöcke und Module sind Lerneinheiten auf einer Seite – Erklärungen mit Abbildungen, Schritt-für-Schritt-Anleitungen, Selbstcheck und Hinweise für Coaching. Dazu gehören ein Übungsblatt und Übungsdateien zum Herunterladen. Die Daten des Szenarios stehen in der [Referenzliste Haus Lichtblick]({{ "/referenz/" | relative_url }}).

## Übungsblätter, Handouts und Übungsdateien

Datei anklicken – sie landet im Ordner „Downloads“. Öffnen Sie sie von dort. Oben erscheint die gelbe Leiste „Geschützte Ansicht“: Klicken Sie auf „Bearbeitung aktivieren“, wenn Sie in der Datei arbeiten wollen. Eigene Dateien speichern Sie ab Block 04 im Ordner `Dokumente\Haus-Lichtblick`. Lösungen erst ansehen, wenn Sie die Übung selbst probiert haben.

{% for m in site.module %}
{%- assign ordnerpfad = m.ordner | append: "/" -%}
{%- assign modulseiten = site.pages | where_exp: "p", "p.path contains ordnerpfad" -%}
{%- assign blaetter = modulseiten | where_exp: "p", "p.name contains 'Uebungsblatt'" -%}
{%- assign handouts = modulseiten | where_exp: "p", "p.name contains 'Handout'" -%}
{%- assign blaetter = blaetter | concat: handouts | sort: "path" -%}
<h3>{{ m.titel }}</h3>
{%- if blaetter.size > 0 %}
<ul>
{%- for p in blaetter %}<li><a href="{{ p.url | relative_url }}">{% if p.parent and p.title == "Handout" or p.parent and p.title == "Übungsblatt" %}{{ p.parent }} – {{ p.title }}{% else %}{{ p.title | default: p.name }}{% endif %}</a></li>{% endfor %}
</ul>
{%- endif %}
{% include downloads.html ordner=m.ordner %}
{% endfor %}
