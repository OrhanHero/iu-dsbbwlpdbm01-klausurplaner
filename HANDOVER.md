# HANDOVER.md – Übergabe-/Kontextdokument für einen weiterführenden Agenten

> **Zweck:** Dieses Dokument dient als Übergabe- und Kontextdokument für einen
> weiterführenden Agenten (frischer Kontext, kennt das Projekt noch nicht). Es
> fasst den aktuellen Projektstand kompakt zusammen und verweist auf die
> Detaildateien, anstatt deren Volltext zu duplizieren. Einstiegspunkt vor der
> Weiterarbeit: zuerst dieses Dokument, dann die unten verlinkten Quellen lesen.

## 1. Projekt-Steckbrief

- **Modul:** Digitale Business-Modelle (DSBBWLPDBM01), IU Internationale Hochschule
- **Thema:** Digitaler Klausurplaner für Eltern
- **Zielgruppe:** Eltern mit schulpflichtigen Kindern (insb. weiterführende Schulen)
- **Arbeitsform:** Einzelarbeit (Sonderregelung vom Dozenten genehmigt)
- **Empirische Methode:** anonymer Online-Umfragebogen für Eltern statt
  qualitativer Interviews (genehmigte Sonderregelung)
- **Dokumentations-Stack:** Kiro (CLI/IDE) + GitHub Markdown Repository +
  finaler PDF-Export für myCampus (7–10 Seiten Hauptteil, APA-Stil)

## 2. Aktueller Stand

- **Phase I (Problemdefinition) abgeschlossen.** Problem Statement und
  Nutzungskontext liegen vor (siehe `PROJECT_CONTEXT.md` und
  `docs/01_problem_brief.md`). **D1 fertig.**
- **Phase III (Marktanalyse) abgeschlossen.** **D3 (Business Model Landscape,
  `docs/04_market_landscape.md`) fertig** – mit recherchierten Wettbewerberdaten.
- **Literaturarbeit abgeschlossen:** Das Literaturverzeichnis umfasst zehn
  Quellen (IU-APA) mit dezenten In-Text-Belegen; dokumentiert in
  [`report/literatur.md`](report/literatur.md) und im Projektbericht, gespiegelt
  in der Literatur-Ansicht der Live-App.
- **Marktanalyse elternzentriert verfeinert:** D3 wurde um die Kategorie D
  (Eltern-/Familien-Schulplaner: SchulPlaner-Eltern-Modus, FamilyPlan, FamilyWall,
  Dal Cin) erweitert, die Eltern-Zugänge in Kategorie A präzisiert, der
  TimeTree-Preis auf den verifizierten deutschen App-Store-Preis (2,99 €/Monat)
  korrigiert, eine Vergleichsspalte „Kollisions-Erkennung + Prüfungsfokus“ ergänzt
  und der WebUntis/Untis-Eintrag belegt neu gefasst (untis.com; für Eltern
  kostenlos über die Schullizenz). Belege als Recherche-Notiz in
  [`docs/wettbewerber-apps-eltern-recherche.md`](docs/wettbewerber-apps-eltern-recherche.md).
  Bericht (main) und Live-App (gh-pages) sind synchron.
- **Website live (GitHub Pages, Branch `gh-pages`):**
  <https://orhanhero.github.io/iu-dsbbwlpdbm01-klausurplaner/> – die lauffähige
  Klausurplaner-App mit **integrierter Projektdokumentation** (Sidebar
  „Projektdokumentation“: Projekt, Problem, Umfrage, Markt, Business Model Canvas,
  KI-Nutzung). Zusätzlich liegt im Repository unter `website/` eine statische
  Doku-Website-Variante (reines HTML/CSS/JS).
- **Umfrage live (Microsoft Forms):**
  <https://forms.cloud.microsoft/e/PKc4b2K17L> – verschlankt auf 7 Fragen
  (6 Pflicht + 1 optionale offene Frage); manuelles Anlegen siehe
  `docs/forms_anleitung.md`.
- **Noch keine echten Umfragedaten ausgewertet.** D2 (Customer Evidence,
  `docs/03_customer_evidence.md`) = Umfrage läuft/sammelt Antworten, Auswertung
  steht noch aus. Alle empirieabhängigen Dateien enthalten bis zur Auswertung
  Platzhalter bzw. als Hypothese gekennzeichnete Annahmen; **D4 BMC v1.0** ist ein
  hypothesengetriebener Entwurf.

## 3. Repository-Struktur und Status

Deliverable-Nummern: D1 = `docs/01`, D2 = `docs/03` (Customer Evidence; der
Umfragebogen `docs/02` ist das Erhebungsinstrument und Teil von D2), D3 =
`docs/04`, D4 = `docs/05`. Die Dateinummern folgen der Ordnersortierung.

| Datei | Inhalt | Status |
| --- | --- | --- |
| [`README.md`](README.md) | Projekt-Hauptübersicht, Rahmendaten und aktueller Status | Aktuell |
| [`PROJECT_CONTEXT.md`](PROJECT_CONTEXT.md) | Autoritativer Kontext-Prompt, Problem Statement und Terminologie | Aktuell |
| [`AI_USAGE_LOG.md`](AI_USAGE_LOG.md) | Transparente Dokumentation des KI-Einsatzes (IU-Pflicht) | Fortlaufend gepflegt |
| [`NOTEBOOKLM_CONTEXT.md`](NOTEBOOKLM_CONTEXT.md) | Konsolidierter Projektkontext als Einzeldatei für NotebookLM | Aktuell |
| **D1** – [`docs/01_problem_brief.md`](docs/01_problem_brief.md) | Problemstellung und Nutzungskontext (Phase I) | Fertig |
| D2-Instrument – [`docs/02_umfragebogen.md`](docs/02_umfragebogen.md) | Fragenkatalog und Befragungskonzept (Teil von D2) | Umfrage live |
| **D2** – [`docs/03_customer_evidence.md`](docs/03_customer_evidence.md) | Auswertung der Umfrageergebnisse (Customer Evidence) | Läuft (Auswertung ausstehend) |
| **D3** – [`docs/04_market_landscape.md`](docs/04_market_landscape.md) | Business Model Landscape / Wettbewerbsanalyse (Phase III) | Fertig |
| **D4** – [`docs/05_bmc_v1.md`](docs/05_bmc_v1.md) | Business Model Canvas v1.0 (Phase V) | Entwurf, unvalidierte Hypothesen |
| [`docs/forms_anleitung.md`](docs/forms_anleitung.md) | Anleitung: Umfrage manuell in Microsoft Forms anlegen | Aktuell |
| [`docs/datenspeicherung.md`](docs/datenspeicherung.md) | Notizen zur Datenspeicherung/Datenschutz-Konzept | Aktuell |
| [`docs/wettbewerber-apps-eltern-recherche.md`](docs/wettbewerber-apps-eltern-recherche.md) | Primärquellen-Recherche zu Eltern-/Schul-Apps (Belegsammlung zu D3) | Aktuell |
| [`data/survey_responses.csv`](data/survey_responses.csv) | Anonymisierte Rohdaten der Befragung | Leere Vorlage |
| [`data/survey_results_aggregated.csv`](data/survey_results_aggregated.csv) | Aggregierte Umfrage-Zwischenergebnisse (Auswertung ausstehend) | Vorlage/Zwischenstand |
| [`report/projektbericht.md`](report/projektbericht.md) | Entwurf finaler Projektbericht (7–10 Seiten) | Gliederung/Entwurf |
| [`report/literatur.md`](report/literatur.md) | Literaturverzeichnis (IU-APA) mit zehn Quellen und In-Text-Belegen | Aktuell |
| [`report/deliverable3_business_model_landscape.html`](report/deliverable3_business_model_landscape.html) | HTML-Fassung der Marktanalyse (Deliverable 3) | Aktuell |
| [`report/README_pdf-export.md`](report/README_pdf-export.md) | Hinweise zum finalen PDF-Export für myCampus | Aktuell |
| [`website/`](website/) | Statische Projekt-Doku-Website (HTML/CSS/JS, ohne Build) | Aktuell |

## 4. Verbindliche Arbeitskonventionen und Leitplanken

- **(a) Sprache:** Alle Inhalte werden durchgehend auf **Deutsch** verfasst.
- **(b) Keine echten personenbezogenen Daten (PII):** Das Repository ist
  öffentlich und enthält **keine** echten personenbezogenen Daten. Es werden
  ausschließlich generische Platzhalter verwendet. Echte Deckblattdaten
  (Name, Matrikelnummer, Tutorangaben) gehören **nur** in den
  nicht-öffentlichen myCampus-PDF-Export **außerhalb** des Git-Repositorys.
- **(c) IU-KI-Regel für Primärdaten:** Empirische Primärdaten (Umfrageantworten,
  Zitate, Testergebnisse) werden **nicht** synthetisch erzeugt und als echt
  ausgegeben. `docs/03_customer_evidence.md` und `data/survey_responses.csv`
  bleiben bis zur tatsächlichen Erhebung reine Platzhalter.
- **(d) Annahmen kennzeichnen:** Annahmen und Hypothesen (Business Model Canvas,
  Marktanalyse) werden **explizit** als solche gekennzeichnet.
- **(e) KI-Transparenz:** Der KI-Einsatz wird in `AI_USAGE_LOG.md` fortlaufend
  dokumentiert (Arbeitsschritt, Werkzeug, Zweck, übernommen/verändert/verworfen).

## 5. Empfohlene nächste Schritte (IU-Phasenmodell)

Die Umfrage ist bereits live (Microsoft Forms) und D3 ist fertig. Offene Schritte:

1. **D2 Customer Evidence auswerten:** Rohdaten aus Forms in
   `data/survey_responses.csv` übertragen (anonymisiert) und in
   `docs/03_customer_evidence.md` auswerten – mindestens 5 zentrale Erkenntnisse
   sowie bestätigte und widerlegte Annahmen herausarbeiten.
2. **Decision Log 1 (Reality Check I)** auf Basis der Evidenz erstellen.
3. **Value Proposition (Phase IV)** ausarbeiten, inkl. der vom Tutor geforderten
   **zwei alternativen Value Propositions**.
4. **D4 finalisieren:** Business Model Canvas (`docs/05_bmc_v1.md`) nach der
   Empirie validieren und aktualisieren.
5. **Critical Assumptions** festhalten („Kill Your Business Model“).
6. **D5 Experiment Card (Phase VI)** entwerfen.
7. **Decision Log 2 + Business Model v2.0** ableiten.
8. **Business Model Stress Test** durchführen.
9. **Finalen Projektbericht ausarbeiten** in `report/projektbericht.md`
   (7–10 Seiten Hauptteil, APA-Stil) und als PDF für myCampus exportieren.

## 6. Verweise und Quellen

- [`README.md`](README.md) – Projekt-Hauptübersicht, Rahmendaten und Status.
- [`PROJECT_CONTEXT.md`](PROJECT_CONTEXT.md) – autoritativer Kontext, wörtliches
  Problem Statement und verbindliche Terminologie.
- [`AI_USAGE_LOG.md`](AI_USAGE_LOG.md) – transparente Dokumentation des
  KI-Einsatzes (IU-Pflicht).
- Öffentliches Repository:
  <https://github.com/OrhanHero/iu-dsbbwlpdbm01-klausurplaner>
