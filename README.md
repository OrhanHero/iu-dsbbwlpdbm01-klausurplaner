# Digitaler Klausurplaner für Eltern

Projektarbeit im Modul **Digitale Business-Modelle (DSBBWLPDBM01)** an der
**IU Internationalen Hochschule**.

## Kurzbeschreibung

Dieses Repository dokumentiert die Entwicklung und Validierung eines digitalen
Geschäftsmodells für einen **Digitalen Klausurplaner für Eltern**. Ziel ist es,
Eltern bei der Prüfungs- und Lernorganisation ihrer Kinder zu entlasten, indem
Klausurtermine, Lernumfänge und Überschneidungen zentral und übersichtlich
zusammengeführt werden.

Die Arbeit folgt dem Phasenmodell des Moduls (Problemdefinition, Empirie,
Marktanalyse, Customer Evidence, Business Model Canvas) und sammelt alle
Deliverables als Markdown-Dateien in diesem Repository. Der finale Projektbericht
wird daraus als PDF (7–10 Seiten Hauptteil, APA-Stil) für myCampus exportiert.

## Zielgruppe

**Eltern mit schulpflichtigen Kindern (insb. weiterführende Schulen).**

## Rahmendaten & Sonderregelungen

- **Arbeitsform:** Einzelarbeit (Sonderregelung vom Dozenten genehmigt).
- **Empirische Methode:** anonymer Online-Umfragebogen für Eltern
  (Sonderregelung: **Umfrage statt qualitativer Interviews**).
- **Dokumentations-Stack:** Kiro CLI/IDE + GitHub Markdown Repository + finaler
  PDF-Export für myCampus.

## Live-Website & Umfrage

- **Live-App (GitHub Pages):**
  [orhanhero.github.io/iu-dsbbwlpdbm01-klausurplaner](https://orhanhero.github.io/iu-dsbbwlpdbm01-klausurplaner/)
  – die lauffähige Klausurplaner-App, veröffentlicht aus dem Branch `gh-pages`.
  Sie enthält seit kurzem zusätzlich eine **integrierte Projektdokumentation**
  (Sidebar-Bereich „Projektdokumentation“ mit den Ansichten Projekt, Problem,
  Umfrage, Markt, Business Model Canvas und KI-Nutzung).
- **Online-Umfrage (Microsoft Forms, live):**
  [forms.cloud.microsoft/e/PKc4b2K17L](https://forms.cloud.microsoft/e/PKc4b2K17L)
  – bewusst auf **7 Fragen** verschlankt (6 Pflicht plus eine optionale offene
  Frage). Das manuelle Anlegen in Forms ist in
  [`docs/forms_anleitung.md`](docs/forms_anleitung.md) beschrieben.
- **Statische Doku-Variante:** Zusätzlich liegt im Repository unter
  [`website/`](website/) eine eigenständige statische Projekt-Website (reines
  HTML/CSS/JS, ohne Build-Schritt), die dieselben Deliverables bündelt.

## Repository-Struktur

```text
iu-dsbbwlpdbm01-klausurplaner/
├── README.md                    # Projekt-Hauptübersicht & Status (diese Datei)
├── PROJECT_CONTEXT.md           # Autoritativer Kontext-Prompt für Kiro / LLMs
├── AI_USAGE_LOG.md              # Transparente KI-Dokumentation (IU-Pflicht)
├── HANDOVER.md                  # Übergabe-/Kontextdokument für weiterführende Agenten
├── NOTEBOOKLM_CONTEXT.md        # Konsolidierter Projektkontext als Einzeldatei für NotebookLM
├── docs/
│   ├── 01_problem_brief.md       # D1: Problemstellung & Nutzungskontext (Phase I)
│   ├── 02_umfragebogen.md        # Fragenkatalog & Befragungskonzept (Erhebungsinstrument, Teil von D2)
│   ├── 03_customer_evidence.md   # D2: Auswertung der Umfrageergebnisse (Gerüst/Platzhalter)
│   ├── 04_market_landscape.md    # D3: Business Model Landscape / Wettbewerbsanalyse (Phase III)
│   ├── 05_bmc_v1.md              # D4: Business Model Canvas v1.0 (Phase V)
│   ├── datenspeicherung.md       # Laienverständliche Doku: Wie die App Daten lokal speichert
│   └── forms_anleitung.md        # Anleitung: Umfrage manuell in Microsoft Forms anlegen
├── data/
│   └── survey_responses.csv      # Anonymisierte Rohdaten-Vorlage der Befragung
├── report/
│   └── projektbericht.md         # Entwurf finaler Projektbericht (7–10 S., APA)
└── website/                      # Statische Projekt-Doku-Website (HTML/CSS/JS, ohne Build)
    ├── index.html                # Startseite: Steckbrief, Fortschritt, Problem Statement
    ├── README.md                 # Hinweise zum Öffnen/Veröffentlichen der Website
    ├── assets/
    │   ├── style.css             # Stylesheet (responsiv, Print-CSS, keine externen Fonts)
    │   └── app.js                # Kleine UI-Logik (Navigation, ohne externe Abhängigkeiten)
    └── pages/
        ├── problem.html          # Problem, Zielgruppe, Defizite, Hypothesen H1–H5 (D1)
        ├── methodik-umfrage.html # Befragungskonzept & schlanker Fragenkatalog (Teil von D2)
        ├── customer-evidence.html# Auswertungsgerüst mit Platzhaltern (D2)
        ├── markt-wettbewerb.html # Wettbewerberkategorien A/B/C & Opportunity (D3)
        ├── bmc.html              # 9-Felder Business Model Canvas v1.0 (D4)
        ├── bericht-dokumente.html# Formale Vorgaben, Gliederung, Links zu den Markdown-Dateien
        ├── datenspeicherung.html # Laienverständliche Doku zur lokalen Datenspeicherung der App
        └── ki-nutzung.html       # Einsatzprotokoll, Grundsätze, Reflexion (IU-Pflicht)
```

## Deliverables im Überblick

Die Deliverable-Nummern (D1–D4) folgen dem Modul; die Dateinummern (01–05) folgen
der Sortierung im Ordner `docs/` und sind damit nicht deckungsgleich. Der
Umfragebogen (`docs/02`) ist das Erhebungsinstrument und **Teil von D2**.

| Deliverable / Datei | Inhalt | Status |
| --- | --- | --- |
| [`PROJECT_CONTEXT.md`](PROJECT_CONTEXT.md) | Autoritativer Projektkontext, Problem Statement, Terminologie | Fortlaufend gepflegt |
| [`AI_USAGE_LOG.md`](AI_USAGE_LOG.md) | Transparente Dokumentation des KI-Einsatzes (IU-Pflicht) | Fortlaufend gepflegt |
| [`HANDOVER.md`](HANDOVER.md) | Übergabe-/Kontextdokument für weiterführende Agenten | Fortlaufend gepflegt |
| [`NOTEBOOKLM_CONTEXT.md`](NOTEBOOKLM_CONTEXT.md) | Konsolidierter Projektkontext als Einzeldatei für NotebookLM | Aktuell (Stand Phase III) |
| **D1** – [`docs/01_problem_brief.md`](docs/01_problem_brief.md) | Problemstellung & Nutzungskontext (Phase I) | Fertig |
| D2-Instrument – [`docs/02_umfragebogen.md`](docs/02_umfragebogen.md) | Fragenkatalog & Befragungskonzept (Teil von D2) | Umfrage live |
| **D2** – [`docs/03_customer_evidence.md`](docs/03_customer_evidence.md) | Auswertung der Umfrageergebnisse (Customer Evidence) | Erste Auswertung vorhanden (n=22, Zwischenstand; Erhebung läuft weiter, Ziel ≥ 40) |
| **D3** – [`docs/04_market_landscape.md`](docs/04_market_landscape.md) | Business Model Landscape / Wettbewerbsanalyse (Phase III) | Fertig |
| **D4** – [`docs/05_bmc_v1.md`](docs/05_bmc_v1.md) | Business Model Canvas v1.0 (Phase V) | Entwurf (Hypothesen) |
| [`docs/datenspeicherung.md`](docs/datenspeicherung.md) | Laienverständliche Doku: Wie die App Daten lokal im Browser speichert (lokaler Speicher, Sicherung, Übertragung) | Aktuell |
| [`docs/forms_anleitung.md`](docs/forms_anleitung.md) | Anleitung: Umfrage manuell in Microsoft Forms anlegen | Aktuell |
| [`data/survey_responses.csv`](data/survey_responses.csv) | Schema-/Datenschutzreferenz der Befragung (keine Einzeldatensätze) | Aggregatverweis |
| [`data/survey_results_aggregated.csv`](data/survey_results_aggregated.csv) | Aggregierte Umfrageergebnisse je Frage (n=22, Zwischenstand) | Aktuell |
| [`report/projektbericht.md`](report/projektbericht.md) | Entwurf finaler Projektbericht (7–10 S.) | Gliederung/Entwurf |
| [`report/literatur.md`](report/literatur.md) | Literaturverzeichnis mit zehn aufgenommenen Quellen im APA-Format nach IU-Vorgabe (inkl. Rechercheplan und Zitierregeln) | Quellen aufgenommen |
| [`website/`](website/) | Statische Projekt-Doku-Website (HTML/CSS/JS) | Aktuell |

## Aktueller Status

- **Phase I (Problemdefinition) abgeschlossen** – D1 Problem Brief fertig.
- **Phase III (Marktanalyse) abgeschlossen** – D3 Business Model Landscape fertig
  (mit recherchierten Wettbewerberdaten; Website live).
- **Phase II (Empirie) läuft** – die Online-Umfrage ist live; es liegen **erste
  echte Ergebnisse** vor und sind ausgewertet (n=22, Gelegenheitsstichprobe über
  WhatsApp-Status; Stand 28.12.2026). Die Auswertung in
  `docs/03_customer_evidence.md` ist ein belastbarer **Zwischenstand**; die
  Erhebung läuft weiter (Ziel mindestens 40 auswertbare Antworten).
- **D4 Business Model Canvas v1.0** liegt als **hypothesengetriebener Entwurf**
  vor und ist nach der Empirie zu validieren.

**Noch ausstehende Schritte (geplant, noch nicht erstellt):**

1. D2 Customer Evidence finalisieren (Erhebung bis mindestens 40 Antworten
   fortsetzen, Zwischenauswertung n=22 danach aktualisieren).
2. Decision Log 1 (Reality Check I) auf Basis der Evidenz.
3. Value Proposition (Phase IV), inkl. der geforderten zwei alternativen Value
   Propositions.
4. Finalisierung von D4 (Business Model Canvas) nach der Empirie.
5. Critical Assumptions („Kill Your Business Model“).
6. D5 Experiment Card (Phase VI).
7. Decision Log 2 + Business Model v2.0.
8. Business Model Stress Test.
9. Finaler Projektbericht (7–10 Seiten, APA) und PDF-Export für myCampus.

## Hinweise zu Daten und Datenschutz

Dieses Repository ist öffentlich. Es enthält **keine echten personenbezogenen
Daten (PII)**. Alle Beispiele und Vorlagen verwenden ausschließlich generische
Platzhalter. Die Umfrage wird anonym erhoben.
