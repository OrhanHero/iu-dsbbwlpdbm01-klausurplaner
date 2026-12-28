# PROJECT_CONTEXT.md – Digitale Business-Modelle (DSBBWLPDBM01)

> Diese Datei ist der autoritative Kontext-Prompt für Kiro / LLMs und die
> Referenzquelle für Terminologie, Zielgruppe und das wörtliche Problem
> Statement. Alle anderen Dateien im Repository müssen hierzu konsistent sein.

## 1. Rahmendaten & Sonderregelungen

- Modul: Digitale Business-Modelle (DSBBWLPDBM01) – IU Internationale Hochschule
- Projekt-Repository: https://github.com/OrhanHero/iu-dsbbwlpdbm01-klausurplaner.git
- Arbeitsform: Einzelarbeit (Sonderregelung vom Dozenten genehmigt)
- Empirische Methode: Online-Umfragebogen für Eltern (Sonderregelung: Umfrage statt qualitativer Interviews)
- Dokumentations-Stack: Kiro CLI/IDE + GitHub Markdown Repository + Finaler PDF-Export für myCampus (7–10 Seiten Hauptteil, APA-Stil)

## 2. Problemstellung & Target Audience

- Thema: Digitaler Klausurplaner für Eltern
- Zielgruppe: Eltern mit schulpflichtigen Kindern (insb. weiterführende Schulen)
- Problem Statement (Phase I): "Eltern von Schulkinder:innen haben im Schulalltag während der Prüfungsphasen das Problem, den Überblick über bevorstehende Klausurtermine, Lernumfänge und Überschneidungen ihrer Kinder zu verlieren, weil Klausurpläne dezentral über Zettel, unterschiedliche Schul-Apps (Untis, SchoolFox etc.) oder mündliche Informationen kommuniziert werden. Bisher wird dieses Problem durch manuelles Übertragen in den Familienkalender, Nachfragen bei den Kindern oder Eltern-Chatgruppen gelöst. Dabei besteht insbesondere das Defizit, dass Termine kurzfristig übersehen werden, Vorbereitungszeiten fehlen und hoher organisatorischer Stress im Familienalltag entsteht."

## 3. Markt- & Wettbewerbslandschaft (Phase III)

- Direkte B2B Schul-Apps: WebUntis, SchoolFox, Sdui, Schulmanager Online. Defizit: Schulzentriert; Eltern-Ansichten oft passiv/eingeschränkt; Klausur-Module lizenzabhängig von Schulen oft gar nicht freigeschaltet.
- Indirekte B2C Familien-Apps: TimeTree, Google/Apple Familienkalender. Defizit: Generisch; hoher manueller Übertragungsaufwand; keine schul- oder lernspezifischen Funktionen.
- Substitute: Analoge Wandkalender, Hausaufgabenhefte, WhatsApp-Elterngruppen, Kühlschranknotizen.

## 4. Methodik & Empirie (Phase II & Customer Evidence)

- Erhebung mittels anonymem Online-Umfragebogen (Ziel: 20–40 Antworten von Eltern).
- 5-Abschnitte-Struktur: 1. Screening & Demografie 2. Ist-Zustand & Informationskanäle 3. Schmerzpunkte & Belastung (Likert-Skalen 1–5 & qualitative O-Töne) 4. Bisherige Ausweichlösungen & Defizite 5. Lösungsbedarf (Problem-Solution-Fit)
- Speicherung der Rohdaten unter data/survey_responses.csv und Auswertung in docs/03_customer_evidence.md.

## 5. Meilensteine & Repository-Struktur

**Deliverable-Nummerierung (verbindlich, über alle Dateien konsistent):**
D1 = Problem Brief (`docs/01`), D2 = Customer Evidence (`docs/03`) – der
Umfragebogen (`docs/02`) ist das Erhebungsinstrument und **Teil von D2**,
D3 = Business Model Landscape (`docs/04`), D4 = Business Model Canvas v1.0
(`docs/05`). Die Dateinummern (01–05) folgen der Ordnersortierung und sind nicht
mit der Deliverable-Nummer gleichzusetzen.

**Live-Artefakte:**

- Live-App auf GitHub Pages (Branch `gh-pages`):
  https://orhanhero.github.io/iu-dsbbwlpdbm01-klausurplaner/ – enthält zusätzlich
  eine integrierte Projektdokumentation (Sidebar „Projektdokumentation“:
  Projekt, Problem, Umfrage, Markt, Business Model Canvas, KI-Nutzung).
- Online-Umfrage live (Microsoft Forms): https://forms.cloud.microsoft/e/PKc4b2K17L
  (7 Fragen: 6 Pflicht + 1 optionale offene Frage; manuelles Anlegen siehe
  `docs/forms_anleitung.md`).
- Statische Doku-Website-Variante im Ordner `website/` (reines HTML/CSS/JS).

**Status der Deliverables:** D1 fertig; D3 fertig (Website live); D2 Customer
Evidence = Umfrage läuft, Auswertung ausstehend (`docs/03` ist Platzhaltergerüst);
D4 BMC v1.0 = hypothesengetriebener Entwurf, nach Empirie zu validieren. Noch
ausstehend/geplant: Decision Log 1, Value Proposition (inkl. 2 Alternativen),
D4-Finalisierung, Critical Assumptions, D5 Experiment Card, Decision Log 2 +
Business Model v2.0, Stress Test, finaler Projektbericht/PDF.

```text
iu-dsbbwlpdbm01-klausurplaner/
├── README.md                    # Projekt-Hauptübersicht & Status
├── PROJECT_CONTEXT.md           # Dieser Kontext-Prompt für Kiro / LLMs
├── AI_USAGE_LOG.md              # Transparente KI-Dokumentation (IU-Pflicht)
├── HANDOVER.md                  # Übergabe-/Kontextdokument für weiterführende Agenten
├── NOTEBOOKLM_CONTEXT.md        # Konsolidierter Projektkontext als Einzeldatei für NotebookLM
├── docs/
│   ├── 01_problem_brief.md       # D1: Problemstellung & Kontext
│   ├── 02_umfragebogen.md        # Fragenkatalog & Befragungskonzept (Teil von D2)
│   ├── 03_customer_evidence.md   # D2: Auswertung der Umfrageergebnisse (Platzhalter)
│   ├── 04_market_landscape.md    # D3: Business Model Landscape / Wettbewerbsanalyse
│   ├── 05_bmc_v1.md              # D4: Business Model Canvas v1.0
│   └── forms_anleitung.md        # Anleitung: Umfrage manuell in Microsoft Forms anlegen
├── data/
│   └── survey_responses.csv      # Anonymisierte Rohdaten der Befragung
├── report/
│   └── projektbericht.md         # Entwurf finaler Projektbericht (7–10 S.)
└── website/                      # Statische Projekt-Doku-Website (HTML/CSS/JS)
    ├── index.html
    ├── README.md
    ├── assets/ (style.css, app.js)
    └── pages/ (problem, methodik-umfrage, customer-evidence,
        markt-wettbewerb, bmc, bericht-dokumente, ki-nutzung)
```
