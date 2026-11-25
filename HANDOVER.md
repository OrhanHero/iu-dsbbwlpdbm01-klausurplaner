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
  `docs/01_problem_brief.md`).
- **Repository-Grundgerüst aufgesetzt** und als **Pull Request #1**
  (Branch `setup/projekt-grundgeruest` → `main`) veröffentlicht.
- **Noch keine echten Umfragedaten erhoben.** Alle empirieabhängigen Dateien
  enthalten bis zur tatsächlichen Erhebung Platzhalter bzw. als Hypothese
  gekennzeichnete Annahmen.

## 3. Repository-Struktur und Status

| Datei | Inhalt | Status |
| --- | --- | --- |
| [`README.md`](README.md) | Projekt-Hauptübersicht, Rahmendaten und aktueller Status | Aktuell |
| [`PROJECT_CONTEXT.md`](PROJECT_CONTEXT.md) | Autoritativer Kontext-Prompt, Problem Statement und Terminologie | Aktuell |
| [`AI_USAGE_LOG.md`](AI_USAGE_LOG.md) | Transparente Dokumentation des KI-Einsatzes (IU-Pflicht) | Fortlaufend gepflegt |
| [`docs/01_problem_brief.md`](docs/01_problem_brief.md) | Deliverable 1: Problemstellung und Nutzungskontext (Phase I) | Abgeschlossen |
| [`docs/02_umfragebogen.md`](docs/02_umfragebogen.md) | Fragenkatalog und Befragungskonzept (Phase II) | Entwurf, bereit zum Ausrollen |
| [`docs/03_customer_evidence.md`](docs/03_customer_evidence.md) | Auswertung der Umfrageergebnisse | Gerüst/Platzhalter (bis echte Erhebung) |
| [`docs/04_market_landscape.md`](docs/04_market_landscape.md) | Wettbewerbs- und Marktanalyse (Phase III) | Entwurf, Annahmen als Hypothese gekennzeichnet |
| [`docs/05_bmc_v1.md`](docs/05_bmc_v1.md) | Business Model Canvas v1.0 (Phase V) | v1.0, unvalidierte Hypothesen |
| [`data/survey_responses.csv`](data/survey_responses.csv) | Anonymisierte Rohdaten der Befragung | Leere Vorlage |
| [`report/projektbericht.md`](report/projektbericht.md) | Entwurf finaler Projektbericht (7–10 Seiten) | Gliederung/Entwurf |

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

1. **Online-Umfrage finalisieren und ausrollen** auf Basis von
   `docs/02_umfragebogen.md` (Ziel: 20–40 anonyme Elternantworten).
2. **Rohdaten erfassen** in `data/survey_responses.csv` (anonymisiert).
3. **Auswertung** in `docs/03_customer_evidence.md`: mindestens 5 zentrale
   Erkenntnisse sowie bestätigte und widerlegte Annahmen herausarbeiten.
4. **Reality Check / Decision Log** auf Basis der Evidenz durchführen.
5. **Marktanalyse vertiefen** in `docs/04_market_landscape.md`.
6. **Business Model Canvas iterieren** (`docs/05_bmc_v1.md`) auf Basis der
   gesammelten Evidenz.
7. **Finalen Projektbericht ausarbeiten** in `report/projektbericht.md`
   (7–10 Seiten Hauptteil, APA-Stil) und als PDF für myCampus exportieren.

## 6. Verweise und Quellen

- [`README.md`](README.md) – Projekt-Hauptübersicht, Rahmendaten und Status.
- [`PROJECT_CONTEXT.md`](PROJECT_CONTEXT.md) – autoritativer Kontext, wörtliches
  Problem Statement und verbindliche Terminologie.
- [`AI_USAGE_LOG.md`](AI_USAGE_LOG.md) – transparente Dokumentation des
  KI-Einsatzes (IU-Pflicht).
- Öffentliches Repository:
  <https://github.com/OrhanHero/iu-dsbbwlpdbm01-klausurplaner>
