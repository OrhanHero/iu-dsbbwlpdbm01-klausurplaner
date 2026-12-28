# Projekt-Website – Digitaler Klausurplaner für Eltern

Statische Projekt-Website zum IU-Projekt **Digitaler Klausurplaner für Eltern**
(Modul Digitale Business-Modelle, DSBBWLPDBM01). Sie bündelt alle Deliverables
an einem Ort, damit der betreuende Dozent die Projektarbeit übersichtlich und
ohne Werkzeuge einsehen kann.

## Website öffnen

Die Website ist reines HTML/CSS/JS **ohne Build-Schritt**:

- **Offline (file://):** Doppelklick auf `website/index.html`. Alle Seiten,
  Stile und Skripte werden lokal über relative Pfade geladen.
- **GitHub Pages:** Das `website/`-Verzeichnis lässt sich unverändert als
  statische Seite veröffentlichen (relative Pfade, keine Server-Logik).

## Keine externen Abhängigkeiten

- Es werden **keine** externen Ressourcen geladen (kein CDN, keine Web-Fonts,
  keine fremden Skripte, keine Tracker/Analytics). Die Seite nutzt einen
  System-Font-Stack.
- Das Design ist responsiv, druckfreundlich (eigenes Print-CSS) und barrierearm
  (semantisches HTML, Landmarks, `aria-current`, sichtbarer Fokus, ausreichende
  Kontraste).

## Datenschutz und Datenlage

- **Keine echte PII:** Die Website enthält keine echten personenbezogenen Daten.
  Angaben zu Person und Prüfung sind generische Platzhalter (z. B. `[Name]`,
  `[Matrikelnummer]`).
- **Keine erfundenen Primärdaten:** Es gibt keine erfundenen Umfrageergebnisse,
  Zahlen oder Zitate. Die Customer-Evidence-Seite bleibt bis zur tatsächlichen
  Datenerhebung ein sichtbarer Platzhalter. Annahmen im Business Model Canvas und
  in der Marktanalyse sind als Hypothese gekennzeichnet; Quellenhinweise aus der
  Marktanalyse bleiben erhalten.
- **Grundlagenliteratur aufgenommen:** Die acht Quellen stehen im
  Literaturverzeichnis der Seite „Projektbericht & Dokumente" (APA nach
  IU-Vorgabe; bei Online-Quellen ohne Abrufdatum). Neben den Grundlagen- und
  Marktquellen sind dort auch zwei deutsche Vorgehens-/Methodik-Quellen
  (Kandolf, 2016; Schwarz-Musch, 2016) enthalten.

## Seitenübersicht

| Seite | Datei | Inhalt |
| --- | --- | --- |
| Start | `index.html` | Projekt-Steckbrief, Deliverable-Fortschritt, wörtliches Problem Statement, Navigationseinstieg |
| Problem | `pages/problem.html` | Problemstellung, Nutzungskontext, Zielgruppe, Defizite, Hypothesen H1–H5 (D1) |
| Methodik & Umfrage | `pages/methodik-umfrage.html` | Befragungskonzept und schlanker Fragenkatalog: 7 Fragen, davon 6 Pflicht plus eine optionale offene Frage (Teil von D2) |
| Customer Evidence | `pages/customer-evidence.html` | Auswertungsgerüst mit Platzhaltern (D2, Ergebnisse folgen nach der Datenerhebung) |
| Markt & Wettbewerb | `pages/markt-wettbewerb.html` | Wettbewerberkategorien A/B/C, Marktlogik, Value-Proposition-Vergleich, Opportunity (D3) |
| Business Model Canvas | `pages/bmc.html` | 9-Felder-Canvas v1.0 (hypothesengetrieben) mit Erläuterung (D4) |
| Projektbericht & Dokumente | `pages/bericht-dokumente.html` | Formale Vorgaben, Kapitelgliederung und Links zu den Original-Markdown-Dateien |
| KI-Nutzung | `pages/ki-nutzung.html` | Einsatzprotokoll, Grundsätze und Reflexion (IU-Pflichtdokument) |

## Verzeichnisstruktur

```
website/
├── index.html
├── README.md
├── assets/
│   ├── style.css
│   └── app.js
└── pages/
    ├── problem.html
    ├── methodik-umfrage.html
    ├── customer-evidence.html
    ├── markt-wettbewerb.html
    ├── bmc.html
    ├── bericht-dokumente.html
    └── ki-nutzung.html
```
